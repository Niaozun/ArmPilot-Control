/**
 * main.js — Electron entry. Owns the ArmEngine + KafanInput instances and the
 * config store; the renderer talks to them over a contextIsolated IPC bridge.
 */
'use strict';

const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// SerialPort ships prebuilds for Electron; fall back to an empty list if the
// native module is not available in this environment.
let SerialPort = null;
try {
  SerialPort = require('serialport');
} catch (e) {
  console.warn('[main] serialport unavailable:', e.message);
}

const { ArmEngine } = require('./src/core/arm');
const { KafanInput } = require('./src/core/kafan');
const { Store } = require('./src/core/store');
const svc = require('./src/core/service');

const isDev = !app.isPackaged;
// 开发版：配置/日志放工程目录；安装版（Program Files 只读）：放用户数据目录，保证可写
const baseDir = isDev ? __dirname : app.getPath('userData');

const store = new Store();
store.setRoot(path.join(baseDir, 'me_config'));

/**
 * 多窗口会话：每个窗口（新建连接）独享一套 ArmEngine/KafanInput 与连接状态，
 * 互不干扰，可同时连接多台机械臂。key = win.webContents.id。
 * @type {Map<number, {id: number, win: BrowserWindow, arm: instanceType<ArmEngine>, kafan: object,
 *   currentArm: object|null, currentSlot: string|null, phoneCfg: object|null}>}
 */
const sessions = new Map();

const VIRTUAL_CAM_KEYWORDS = [
  'todesk', 'virtual', 'obs', 'droidcam', 'manycam', 'ivcam', 'screen',
  'display', 'vmware', 'hyper-v', 'virtualbox', 'epoccam', 'ip webcam',
  'nvidia', 'stream',
];

/** 日志落盘辅助（kafan/arm 逐键日志 → aitask.log，全部窗口共用一个文件） */
const logDir = path.join(baseDir, 'logs');
try { fs.mkdirSync(logDir, { recursive: true }); } catch (_) {}
const aitaskPath = path.join(logDir, 'aitask.log');
function appendAitask(tag, msg) {
  try {
    const stamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    fs.appendFileSync(aitaskPath, `${stamp} [${tag}] ${msg}\n`, 'utf8');
  } catch (_) {}
}

/** 从 IPC 事件定位调用方窗口的会话；异常情况回退第一个会话 */
function sessionFor(e) {
  const id = e && e.sender && e.sender.id;
  if (id != null && sessions.has(id)) return sessions.get(id);
  return sessions.values().next().value || null;
}

/**
 * 跨机位键盘映射适配（2026-11-06）。
 * 当前机位没有自己的「键盘映射」、但框选了「键盘区域」时，找同设备下
 * 同时拥有 键盘映射 + 键盘区域 的参考机位，把每个键位按两区域比例换算到本机位：
 *   pxB = RB.x + (pxA - RA.x) / RA.w * RB.w   （y 同理）
 * 这样新机位只需框一次键盘区域即可复用整套映射，无需逐键重绑。
 * @returns {{chars: object, special: object}|null} 换算后的映射；无法适配返回 null
 */
function adaptKeyboardMap(s) {
  const cfg = (s && s.arm.config) || {};
  const RB = cfg['键盘区域'];
  if (!Array.isArray(RB) || RB.length !== 4 || RB[2] < 50 || RB[3] < 30) return null;
  const uid = s.currentArm && s.currentArm.uniqueId;
  if (!uid) return null;
  const curSlot = String(s.currentSlot || '');
  for (const slot of store.listSlots(uid)) {
    if (String(slot) === curSlot) continue;
    let other;
    try {
      other = store.readPhone(uid, slot);
    } catch (_) {
      continue;
    }
    const km = other && other['键盘映射'];
    const RA = other && other['键盘区域'];
    if (!km || !km.chars || !Object.keys(km.chars).length) continue;
    if (!Array.isArray(RA) || RA.length !== 4 || RA[2] < 50 || RA[3] < 30) continue;
    const sx = RB[2] / RA[2];
    const sy = RB[3] / RA[3];
    const conv = (p) => [Math.round(RB[0] + (p[0] - RA[0]) * sx), Math.round(RB[1] + (p[1] - RA[1]) * sy)];
    const chars = {};
    const special = {};
    for (const [c, p] of Object.entries(km.chars)) chars[c] = conv(p);
    for (const [k, p] of Object.entries(km.special || {})) special[k] = conv(p);
    const pages = (km.pages || []).map((pg) => ({
      name: pg.name || '',
      switch: pg.switch ? conv(pg.switch) : null,
      back: pg.back ? conv(pg.back) : null,
      chars: Object.fromEntries(Object.entries(pg.chars || {}).map(([c, p]) => [c, conv(p)])),
    }));
    console.log(`[inputText] keyboard map adapted from slot #${slot} (rect ${RA} -> ${RB})`);
    appendAitask('kafan:info', `keyboard map adapted from slot #${slot}`);
    return { chars, special, pages };
  }
  return null;
}

function createWindow() {
  const isFirst = sessions.size === 0;
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 1080,
    minHeight: 700,
    frame: false,
    backgroundColor: '#0a0e16',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  const arm = new ArmEngine();
  const session = {
    id: win.webContents.id,
    win,
    arm,
    kafan: new KafanInput(arm),
    currentArm: null, // {name, com, uniqueId, configDir}
    currentSlot: null,
    phoneCfg: null,
  };
  sessions.set(session.id, session);
  win.loadFile(path.join(__dirname, 'src/renderer/index.html'));
  // 渲染层 console / 崩溃转发到主进程 stdout，便于排查页面脚本错误
  win.webContents.on('console-message', (_e, level, message) => {
    if (level >= 2) console.log(`[renderer:${level === 3 ? 'error' : 'warn'}] ${message}`);
  });
  win.webContents.on('render-process-gone', (_e, d) => console.log('[renderer:gone]', JSON.stringify(d)));
  win.webContents.on('did-fail-load', (_e, code, desc) => console.log(`[renderer:fail-load] ${code} ${desc}`));
  win.once('ready-to-show', () => {
    win.show();
    // 仅在设置 ARMPILOT_DEBUG=1 时打开 DevTools；正式版/安装包默认不显示调试窗口
    if (process.env.ARMPILOT_DEBUG === '1') win.webContents.openDevTools({ mode: 'detach' });
  });
  // 引擎事件只发给本窗口；逐键日志落盘共用
  arm.on('log', (e) => {
    try { win.webContents.send('arm:event', { type: 'log', ...e }); } catch (_) {}
    // kafan 逐键日志落盘：level='key'/'info'/'warn'/'error'
    if (e && e.level && e.msg) appendAitask(`kafan:${e.level}`, e.msg);
  });
  arm.on('pos', (e) => {
    try { win.webContents.send('arm:event', { type: 'pos', ...e }); } catch (_) {}
  });
  // 窗口关闭 → 释放该会话的串口/机械臂
  win.on('closed', () => {
    sessions.delete(session.id);
    try {
      if (arm.config) {
        arm.touchUp().catch(() => {});
        arm.closePort().catch(() => {});
      }
    } catch (_) {}
  });
}

// ----------------------------------------------------------------- lifecycle

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  for (const s of sessions.values()) {
    if (s.arm.config) s.arm.closePort().catch(() => {});
  }
  app.quit();
});

// -------------------------------------------------------------------- window

ipcMain.on('win:min', (e) => {
  const w = BrowserWindow.fromWebContents(e.sender); if (w) w.minimize();
});
ipcMain.on('win:max', (e) => {
  const w = BrowserWindow.fromWebContents(e.sender);
  if (w) (w.isMaximized() ? w.unmaximize() : w.maximize());
});
ipcMain.on('win:close', (e) => {
  const w = BrowserWindow.fromWebContents(e.sender); if (w) w.close();
});
// 新建连接：再开一个应用窗口，可独立连接另一台机械臂
ipcMain.handle('win:new', () => {
  createWindow();
  return true;
});

// 版本号：标题栏显示 / 推送升级时识别当前版本
ipcMain.handle('app:info', () => ({ version: app.getVersion(), name: app.getName() }));

// -------------------------------------------------------------------- config

ipcMain.handle('config:getRoot', () => store.root);

ipcMain.handle('config:setRoot', async (e) => {
  const w = BrowserWindow.fromWebContents(e.sender);
  const res = await dialog.showOpenDialog(w, { properties: ['openDirectory'] });
  if (res.canceled || !res.filePaths[0]) return store.root;
  store.setRoot(res.filePaths[0]);
  return store.root;
});

// ------------------------------------------------------------------- devices

/** List CH340-based arms (USB VID_1A86 PID_7523), mirroring get_ch340_pro. */
ipcMain.handle('arms:list', async () => {
  if (!SerialPort) return [];
  const ports = await SerialPort.SerialPort.list();
  const ch340 = ports.filter(
    (p) =>
      String(p.vendorId || '').toLowerCase() === '1a86' &&
      String(p.productId || '').toLowerCase() === '7523'
  );
  const arms = ch340.map((p, i) => {
    const id = (p.pnpId || p.path || '');
    return {
      name: `${i + 1}号机械臂`,
      com: p.path,
      uniqueId: (id + id).replace(/\\/g, ''),
      friendlyName: p.friendlyName || p.path,
    };
  });
  return store.syncArms(arms);
});

ipcMain.handle('service:status', () => svc.serviceStatus());
ipcMain.handle('service:restart', async () => {
  try {
    return await svc.restartService();
  } catch (err) {
    return { ok: false, error: err.message };
  }
});
/**
 * 随安装包分发的附件目录（service=机械臂驱动服务，driver=CH340驱动/VC++运行库，
 * ime=卡饭输入法APK）：
 *  - 开发版：工程内 vendor/<key>
 *  - 安装版：electron-builder extraResources 释放到 resources/<key>
 * 客户机无需另找"本地服务器/附件"文件夹。
 */
function vendorDir(key) {
  const k = ['service', 'driver', 'ime'].includes(key) ? key : '';
  if (isDev) return path.join(__dirname, 'vendor', k);
  return path.join(process.resourcesPath, k);
}

function serviceDir() {
  return vendorDir('service');
}

ipcMain.handle('service:install', async () => {
  const dir = serviceDir();
  const bat = path.join(dir, 'install-silent.bat');
  if (!fs.existsSync(bat) || !fs.existsSync(path.join(dir, 'WindowsService1.exe'))) {
    return { ok: false, error: 'SERVICE_FILES_MISSING', dir };
  }
  const { execFile } = require('child_process');
  // InstallUtil 注册服务必须管理员：通过 UAC 提权运行静默安装脚本（仅弹一次 UAC）。
  const inner =
    `Start-Process -FilePath cmd.exe -Verb RunAs -Wait -WorkingDirectory '${dir}' ` +
    `-ArgumentList '/c ""${bat}""'`;
  const run = await new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', inner],
      { windowsHide: true, timeout: 120000 },
      (err, stdout, stderr) => {
        resolve({ code: err ? err.code ?? 1 : 0, out: String(stdout || ''), err: String(stderr || '') });
      }
    );
  });
  if (/canceled by the user/i.test(run.err + run.out)) {
    return { ok: false, error: 'ELEVATION_CANCELED' };
  }
  // 等待服务注册、启动、HTTP 可达（最多约 15s）
  for (let i = 0; i < 30; i++) {
    const st = await svc.serviceStatus();
    if (st.installed && st.running && st.reachable) return { ok: true, status: st };
    await new Promise((r) => setTimeout(r, 500));
  }
  return { ok: false, error: 'SERVICE_NOT_READY', detail: `psCode=${run.code}` };
});

ipcMain.handle('service:filesInfo', () => {
  const dir = serviceDir();
  return {
    dir,
    files: ['WindowsService1.exe', 'WindowsService1.exe.config', 'Dll1.dll', '安装.bat', '卸载.bat', 'install-silent.bat']
      .map((f) => ({ f, exists: fs.existsSync(path.join(dir, f)) })),
  };
});

/**
 * 安装 CH340/CH341 USB 串口驱动（ch341ser.exe 为官方图形安装器，
 * UAC 提权后由用户在弹窗中点"安装"）。扫描不到机械臂端口时使用。
 */
ipcMain.handle('driver:install', async () => {
  const exe = path.join(vendorDir('driver'), 'ch341ser.exe');
  if (!fs.existsSync(exe)) return { ok: false, error: 'DRIVER_FILE_MISSING' };
  const { execFile } = require('child_process');
  const inner =
    `Start-Process -FilePath '${exe}' -Verb RunAs -Wait`;
  const run = await new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', inner],
      { windowsHide: true, timeout: 300000 },
      (err, stdout, stderr) => {
        resolve({ code: err ? err.code ?? 1 : 0, out: String(stdout || ''), err: String(stderr || '') });
      }
    );
  });
  if (/canceled by the user/i.test(run.err + run.out)) return { ok: false, error: 'ELEVATION_CANCELED' };
  return { ok: run.code === 0, code: run.code };
});

/**
 * 安装 VC++ 2005/通用 x86 运行库（Dll1.dll 依赖）。仅在服务启动异常/缺运行库时需要。
 */
ipcMain.handle('driver:installVC', async () => {
  const exe = path.join(vendorDir('driver'), 'VC_redist.x86.exe');
  if (!fs.existsSync(exe)) return { ok: false, error: 'REDIST_FILE_MISSING' };
  const { execFile } = require('child_process');
  const inner =
    `Start-Process -FilePath '${exe}' -Verb RunAs -Wait -ArgumentList '/install /quiet /norestart'`;
  const run = await new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', inner],
      { windowsHide: true, timeout: 300000 },
      (err, stdout, stderr) => {
        resolve({ code: err ? err.code ?? 1 : 0, out: String(stdout || ''), err: String(stderr || '') });
      }
    );
  });
  if (/canceled by the user/i.test(run.err + run.out)) return { ok: false, error: 'ELEVATION_CANCELED' };
  // VC 运行库退出码 0=新装成功，1638=已存在新版本，3010=需重启
  if ([0, 1638, 3010].includes(run.code)) return { ok: true, code: run.code };
  return { ok: false, code: run.code };
});

/** 在资源管理器中打开附件目录（driver=驱动程序，ime=输入法APK）。 */
ipcMain.handle('vendor:open', async (e, key) => {
  if (!['driver', 'ime', 'service'].includes(key)) return { ok: false, error: 'BAD_KEY' };
  const dir = vendorDir(key);
  if (!fs.existsSync(dir)) return { ok: false, error: 'DIR_MISSING', dir };
  const errMsg = await shell.openPath(dir);
  return errMsg ? { ok: false, error: errMsg } : { ok: true, dir };
});

// ---------------------------------------------------------------- AI chat
//
// 视觉大模型请求统一在主进程（Node）发起：火山方舟/阿里云不返回浏览器跨域头，
// 渲染进程直连会被 Chromium CORS 拦成 "Failed to fetch"；Node 端无此限制。
// 支持两种协议：gemini(Google 原生) 与 openai(通义/豆包兼容)。

/** 需要系统代理的域名：Google 系 API（国内直连不通，用户开了代理时由 Chromium 网络栈接管） */
const PROXY_HOST_RE = /(^|\.)googleapis\.com$/i;

/** Electron net 请求（Chromium 网络栈，自动继承系统代理）——Google 域名用。
 *  用户浏览器能访问 Google = 系统代理可用，AI 请求同样能通。 */
function netRequest(method, urlString, headers, bodyObj, timeoutMs) {
  return new Promise((resolve, reject) => {
    const { net } = require('electron');
    const payload = bodyObj == null ? null : Buffer.from(JSON.stringify(bodyObj));
    const req = net.request({ method, url: urlString, useSessionCookies: false });
    const hdrs = Object.assign({}, headers);
    if (payload) {
      hdrs['Content-Type'] = hdrs['Content-Type'] || 'application/json';
      // 注意：Chromium 网络栈自动计算 Content-Length，手动设置会报 net::ERR_INVALID_ARGUMENT
    }
    Object.entries(hdrs).forEach(([k, v]) => req.setHeader(k, v));
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) { settled = true; try { req.abort(); } catch (_) {} reject(new Error(`timeout after ${timeoutMs}ms`)); }
    }, timeoutMs);
    req.on('response', (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        if (settled) return;
        settled = true; clearTimeout(timer);
        resolve({ status: res.statusCode, body: data });
      });
    });
    req.on('error', (err) => {
      if (settled) return;
      settled = true; clearTimeout(timer);
      reject(new Error(`network: ${err.message}`));
    });
    if (payload) req.write(payload);
    req.end();
  });
}

/** Node https 直连——国内供应商（阿里云百炼/通义等）用，不经代理，保持原有稳定路径。 */
function nodeHttpsRequest(method, urlString, headers, bodyObj, timeoutMs) {
  return new Promise((resolve, reject) => {
    const https = require('https');
    const u = new URL(urlString);
    const payload = bodyObj == null ? null : Buffer.from(JSON.stringify(bodyObj));
    const req = https.request(
      {
        method,
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        headers: Object.assign(payload ? { 'Content-Type': 'application/json', 'Content-Length': payload.length } : {}, headers),
      },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => resolve({ status: res.statusCode, body: data }));
      }
    );
    req.on('error', (err) => reject(new Error(`network: ${err.message}`)));
    req.setTimeout(timeoutMs, () => req.destroy(new Error(`timeout after ${timeoutMs}ms`)));
    if (payload) req.write(payload);
    req.end();
  });
}

/** 分流：Google 域名走系统代理（Electron net），国内域名直连（Node https）——两个供应商都稳定可用。 */
function httpsJson(urlString, headers, bodyObj, timeoutMs = 180000) {
  const u = new URL(urlString);
  const fn = PROXY_HOST_RE.test(u.hostname) ? netRequest : nodeHttpsRequest;
  return fn('POST', urlString, headers, bodyObj, timeoutMs);
}

ipcMain.handle('ai:chat', async (e, p) => {
  try {
    const { kind, baseURL, apiKey, model, temperature, prompt, imageDataUrl } = p || {};
    if (!apiKey) return { ok: false, error: 'missing api key' };
    if (!model) return { ok: false, error: 'missing model' };
    const temp = Number(temperature) || 0.2;

    let url;
    const headers = {};
    let body;

    if (kind === 'openai') {
      const base = String(baseURL || '').replace(/\/+$/, '');
      url = `${base}/chat/completions`;
      headers.Authorization = `Bearer ${apiKey}`;
      const content = [{ type: 'text', text: prompt }];
      if (imageDataUrl) content.push({ type: 'image_url', image_url: { url: imageDataUrl } });
      body = { model, temperature: temp, messages: [{ role: 'user', content }] };
      // 千问 qwen3-vl：强制合法 JSON（实测该模型批量返回时 JSON 每次必损坏，靠正则救回导致
      // 元素数量/坐标随损坏位置抖动；json_object 模式下输出 100% 可解析）。仅渲染层显式传入时开启。
      if (p.jsonMode) body.response_format = { type: 'json_object' };
    } else {
      const base = String(baseURL || '').replace(/\/+$/, '');
      url = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const parts = [{ text: prompt }];
      if (imageDataUrl) {
        const b64 = String(imageDataUrl).replace(/^data:image\/\w+;base64,/, '');
        const mime = String(imageDataUrl).match(/^data:image\/(\w+);/)?.[1] || 'jpeg';
        parts.push({ inline_data: { mime_type: `image/${mime}`, data: b64 } });
      }
      body = { contents: [{ parts }], generationConfig: { temperature: temp, responseMimeType: 'text/plain' } };
    }

    const { status, body: respText } = await httpsJson(url, headers, body);
    let json = null;
    try { json = JSON.parse(respText); } catch (_) {}
    if (status < 200 || status >= 300) {
      const detail = (json && (json.error?.message || json.message)) || respText.slice(0, 300);
      return { ok: false, status, error: `HTTP ${status}: ${String(detail).slice(0, 300)}` };
    }
    let text = '';
    if (kind === 'openai') {
      text = json?.choices?.[0]?.message?.content || '';
    } else {
      text = (json?.candidates?.[0]?.content?.parts || []).map((x) => x.text || '').join('') || '';
    }
    if (!text) return { ok: false, error: 'empty response: ' + respText.slice(0, 300) };
    return { ok: true, text };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

/**
 * 诊断：用该 Key 拉取供应商账号下"当前可用模型清单"（OpenAI 兼容 GET /models）。
 * 用于在 chat 报 404/no available models 时，区分是 Key 问题还是接入点绑定模型不可用。
 */
ipcMain.handle('ai:models', async (e, p) => {
  try {
    const { kind, baseURL, apiKey } = p || {};
    const base = String(baseURL || '').replace(/\/+$/, '');
    const urlString = kind === 'openai'
      ? `${base}/models`
      : `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey || '')}`;
    const u = new URL(urlString);
    const headers = {};
    if (kind === 'openai') headers.Authorization = `Bearer ${apiKey}`;
    const result = await (PROXY_HOST_RE.test(u.hostname) ? netRequest : nodeHttpsRequest)('GET', urlString, headers, null, 30000);
    let json = null;
    try { json = JSON.parse(result.body); } catch (_) {}
    if (result.status < 200 || result.status >= 300) {
      const detail = (json && (json.error?.message || json.message)) || result.body.slice(0, 200);
      return { ok: false, status: result.status, error: String(detail).slice(0, 200) };
    }
    // OpenAI 风格 data:[{id}]；Gemini 风格 models:[{name}]
    let ids = [];
    if (Array.isArray(json?.data)) ids = json.data.map((m) => m.id).filter(Boolean);
    else if (Array.isArray(json?.models)) ids = json.models.map((m) => (m.name || m.id || '').replace(/^models\//, '')).filter(Boolean);
    return { ok: true, status: result.status, ids: ids.slice(0, 60), count: ids.length };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------------------------------------------------------- phones

ipcMain.handle('phones:list', (e, uniqueId) => store.listSlots(uniqueId));

ipcMain.handle('phone:read', (e, { uniqueId, slot }) => ({
  slot,
  data: store.readPhone(uniqueId, slot),
}));

ipcMain.handle('phone:write', (e, { uniqueId, slot, data }) => {
  store.writePhone(uniqueId, slot, data);
  // HOME 偏移全自动化（2026-11-05）：机位落盘时若「图像中心 − 触控笔中心」差值有效（>1mm），
  // 自动学习为全局偏移并写入 config.json——用户修改任一中心，偏移随之更新，界面不再提供手填。
  const ic = data && data['图像中心'];
  const pc = data && data['触控笔中心'];
  if (Array.isArray(ic) && Array.isArray(pc) && ic[0] > 0 && ic[1] > 0 && pc[0] > 0 && pc[1] > 0) {
    const dx = Math.round((ic[0] - pc[0]) * 10) / 10;
    const dy = Math.round((ic[1] - pc[1]) * 10) / 10;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      const meta = store.readArmMeta(uniqueId) || { unique_id: uniqueId };
      meta.global = meta.global || {};
      if (!Array.isArray(meta.global.homeOffset) ||
          meta.global.homeOffset[0] !== dx || meta.global.homeOffset[1] !== dy) {
        meta.global.homeOffset = [dx, dy];
        store.writeArmMeta(uniqueId, meta);
        console.log('[phone:write] homeOffset auto-learned:', dx, dy);
      }
    }
  }
  // 保存机位同时刷新主进程内存配置：界面（键位叠加/键盘框）读的是渲染层
  // state.cfg，而机械臂点击读的是 arm.config。只落盘不同步会让「看到的键位」
  // 与「实际点的键位」错位（h 点到 y/u 的根因）。
  const s = sessionFor(e);
  if (
    s && s.currentArm && s.currentArm.uniqueId === uniqueId &&
    String(s.currentSlot) === String(slot) && s.arm.config
  ) {
    const merged = { ...data };
    // 连接时服务返回的资源号(hco)以内存为准，避免被界面里的旧值覆盖
    if (s.arm.config['资源号'] > 0) merged['资源号'] = s.arm.config['资源号'];
    s.phoneCfg = merged;
    s.arm.setConfig(merged, s.currentArm.name);
  }
  return true;
});

ipcMain.handle('phone:delete', (e, { uniqueId, slot }) => {
  store.deletePhone(uniqueId, slot);
  return true;
});

// ---------------------------------------------------------------- scripts

ipcMain.handle('scripts:list', (e, { uniqueId }) => store.listScripts(uniqueId));
ipcMain.handle('script:read', (e, { uniqueId, id }) => store.readScript(uniqueId, id));
ipcMain.handle('script:write', (e, { uniqueId, data }) => store.writeScript(uniqueId, data));
ipcMain.handle('script:rename', (e, { uniqueId, id, name }) => store.renameScript(uniqueId, id, name));
ipcMain.handle('script:delete', (e, { uniqueId, id }) => {
  store.deleteScript(uniqueId, id);
  return true;
});

/**
 * Batch-generate slots from text like `1,r,3,92` (0705 comboBox_16):
 * base slot, direction r/d, count, zero-point spacing mm.
 */
ipcMain.handle('phones:batchGenerate', (e, { uniqueId, text }) => {
  const parts = String(text || '').replace(/\s+/g, '').split(/[,，]/);
  if (parts.length !== 4) return { ok: false, error: 'BATCH_FORMAT' };
  const [baseSlot, dir, countStr, spacingStr] = parts;
  if (!/^\d+$/.test(baseSlot) || !/^-?\d+$/.test(countStr) || !/^-?\d+$/.test(spacingStr)) {
    return { ok: false, error: 'BATCH_NUMBER' };
  }
  if (dir !== 'r' && dir !== 'd') return { ok: false, error: 'BATCH_DIR' };
  // 硬约束：机位总数最多 10 个（与"新建机位"同一限制），批量生成前预检
  const existing = store.listSlots(uniqueId).length;
  if (existing + parseInt(countStr, 10) > 10) return { ok: false, error: 'BATCH_MAX' };
  try {
    const created = store.batchGenerateSlots({
      uniqueId,
      baseSlot,
      dir,
      count: parseInt(countStr, 10),
      spacing: parseInt(spacingStr, 10),
    });
    return { ok: true, created };
  } catch (err) {
    return { ok: false, error: err.code || err.message };
  }
});

// ---------------------------------------------------- arm meta / cameras

ipcMain.handle('armmeta:read', (e, { uniqueId }) => store.readArmMeta(uniqueId));

ipcMain.handle('camera:bind', (e, { uniqueId, name }) => {
  store.bindCamera(uniqueId, name);
  return store.readArmMeta(uniqueId);
});

ipcMain.handle('camera:unbind', (e, { uniqueId }) => {
  store.unbindCamera(uniqueId);
  return store.readArmMeta(uniqueId);
});

ipcMain.handle('camera:swap', (e, { uniqueId, name }) => {
  const res = store.rebindCamera(uniqueId, name);
  return { ...res, meta: store.readArmMeta(uniqueId) };
});

/** Apply the pen X/Y travel limit to every slot (0705 comboBox_17, max 499). */
ipcMain.handle('limits:applyAll', (e, { uniqueId, x, y }) => {
  const mx = parseInt(x, 10);
  const my = parseInt(y, 10);
  if (!Number.isFinite(mx) || !Number.isFinite(my)) return { ok: false, error: 'LIMIT_NUMBER' };
  if (mx >= 500 || my >= 500) return { ok: false, error: 'LIMIT_MAX' };
  const saved = store.writeLimitAll(uniqueId, mx, my);
  const s = sessionFor(e);
  if (s && s.currentArm && s.currentArm.uniqueId === uniqueId && s.phoneCfg) {
    s.phoneCfg['触控笔宽高极限位置'] = [mx, my];
  }
  return { ok: true, saved, limit: [mx, my] };
});

// ------------------------------------------- global (rig-level) calibration

ipcMain.handle('global:read', (e, { uniqueId }) => store.readGlobal(uniqueId) || null);

ipcMain.handle('global:apply', (e, { uniqueId, g }) => {
  if (!g || typeof g !== 'object') return { ok: false, error: 'GLOBAL_BAD' };
  const env = (g.env || []).map((v) => parseInt(v, 10));
  const ruler = (g.ruler || []).map((v) => parseInt(v, 10));
  const imgPx = (g.imgPx || []).map((v) => Math.round(parseFloat(v)));
  const penMm = (g.penMm || []).map((v) => Math.round(parseFloat(v) * 10) / 10);
  if (env.length !== 2 || env.some((v) => !Number.isFinite(v) || v <= 0 || v >= 500)) {
    return { ok: false, error: 'GLOBAL_ENV' };
  }
  if (ruler.length !== 2 || !(ruler[0] > 0) || !(ruler[1] > 9)) return { ok: false, error: 'GLOBAL_RULER' };
  if (imgPx.length !== 2 || imgPx.some((v) => !Number.isFinite(v) || v <= 0)) return { ok: false, error: 'GLOBAL_IMGPX' };
  // 触控笔中心不再做位置/距离校验（用户要求：保存不做任何距离限制，只保留自设的 X/Y 运动包络上限）
  if (penMm.length !== 2 || penMm.some((v) => !Number.isFinite(v))) return { ok: false, error: 'GLOBAL_PENMM' };
  // HOME 偏移全自动化（2026-11-05）：显式值仅在有效（|Δ|>1mm）时采纳——旧版隐藏输入
  // 会带入 [0,0]，直接采信会清掉已学偏移。其余按「学习 → 保留已存值 → [0,0]」兜底。
  let homeOffset = null;
  if (Array.isArray(g.homeOffset) && g.homeOffset.length === 2 &&
      g.homeOffset.every((v) => Number.isFinite(parseFloat(v)))) {
    const cand = g.homeOffset.map((v) => Math.round(parseFloat(v) * 10) / 10);
    if (Math.abs(cand[0]) > 1 || Math.abs(cand[1]) > 1) homeOffset = cand;
  }
  if (!homeOffset) homeOffset = store.learnHomeOffset(uniqueId);
  if (!homeOffset) {
    const prev = store.readGlobal(uniqueId);
    if (prev && Array.isArray(prev.homeOffset) &&
        (Math.abs(prev.homeOffset[0]) > 1 || Math.abs(prev.homeOffset[1]) > 1)) {
      homeOffset = prev.homeOffset;
    }
  }
  if (!homeOffset) homeOffset = [0, 0];
  const clean = { env, ruler, imgPx, penMm, homeOffset };
  const saved = store.applyGlobalCalibration(uniqueId, clean);
  // 实时引擎：当前连接的正是该机械臂时，同步内存中的活动配置
  const s = sessionFor(e);
  if (s && s.currentArm && s.currentArm.uniqueId === uniqueId && s.phoneCfg) {
    const phoneCfg = s.phoneCfg;
    phoneCfg['标尺卡宽高像素'] = ruler;
    phoneCfg['触控笔宽高极限位置'] = env;
    const ip = phoneCfg['图像中心像素'];
    if (Array.isArray(ip) && (ip[0] > 0 || ip[1] > 0)) {
      const fx = 50 / ruler[0];
      const fy = 50 / (ruler[1] - 9);
      const pen = [
        Math.round((penMm[0] + (ip[0] - imgPx[0]) * fx) * 10) / 10,
        Math.round((penMm[1] + (ip[1] - imgPx[1]) * fy) * 10) / 10,
      ];
      phoneCfg['触控笔中心'] = pen;
      phoneCfg['图像中心'] = [
        Math.round((pen[0] + homeOffset[0]) * 10) / 10,
        Math.round((pen[1] + homeOffset[1]) * 10) / 10,
      ];
    }
  }
  return { ok: true, saved, global: clean };
});

/**
 * Save a canvas snapshot (dataURL PNG) as this arm's 机械臂截图路径 and reveal
 * it in Explorer (0705 拍照).
 */
ipcMain.handle('shot:save', (e, { uniqueId, dataUrl, fileName, silent }) => {
  const s = sessionFor(e);
  if (!s || !s.currentArm || !s.phoneCfg) return { ok: false, error: 'NOT_CONNECTED' };
  // 支持 PNG 和 JPEG 两种 dataURL 格式
  const m = /^data:image\/(png|jpeg);base64,(.+)$/.exec(dataUrl || '');
  if (!m) return { ok: false, error: 'BAD_DATAURL' };
  const name = fileName || s.phoneCfg['机械臂截图路径'] || `${s.phoneCfg['机位_'] || 'shot'}.png`;
  const file = path.join(store.armDir(s.currentArm.uniqueId), String(name));
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(m[2], 'base64'));
    // silent=true 时不弹出资源管理器（用于批量保存调试帧）
    if (!silent) shell.showItemInFolder(file);
    return { ok: true, file };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

/** Renderer → main 落盘 app 日志，方便排查 AI 任务链路 */
ipcMain.handle('log:write', (e, { line, tag }) => {
  const dir = path.join(baseDir, 'logs');
  try {
    fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, tag ? `${tag}.log` : 'app.log');
    const stamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    fs.appendFileSync(f, `${stamp} ${line}\n`, 'utf8');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// ------------------------------------------------------------------- connect

ipcMain.handle('arm:connect', async (e, { armMeta, slot }) => {
  const s = sessionFor(e);
  if (!s) return { ok: false, error: 'NO_SESSION' };
  s.currentArm = armMeta;
  s.currentSlot = slot;
  const arm = s.arm;
  const status = await svc.serviceStatus();
  if (!status.reachable) {
    // 装了但停了 → 自动拉起（普通用户对已装服务一般有 sc start 权限，无需 UAC）
    if (status.installed) {
      const kicked = await svc.ensureRunning().catch(() => ({ ok: false }));
      if (kicked.ok) {
        // 拉起后再 ping 一次
        const recheck = await svc.serviceStatus();
        if (recheck.reachable) { /* ok, continue */ }
        else {
          return { ok: false, error: 'SERVICE_UNREACHABLE_AFTER_AUTO_START', detail: recheck };
        }
      } else {
        return { ok: false, error: 'SERVICE_UNREACHABLE', restart: kicked, status };
      }
    } else {
      return { ok: false, error: 'SERVICE_UNREACHABLE', status };
    }
  }
  let opened = await svc.openPort(armMeta.com);
  let autoRestarted = null;
  // A leaked COM handle makes the service answer ["0"] (NO_HANDLE). Restart it
  // once (may show one UAC prompt) and retry the open.
  if (!opened.ok && opened.error === 'NO_HANDLE') {
    autoRestarted = await svc.restartService().catch((err) => ({ ok: false, error: err.message }));
    if (autoRestarted.ok) opened = await svc.openPort(armMeta.com);
  }
  if (!opened.ok) {
    return {
      ok: false,
      error: opened.error,
      detail: opened.detail,
      status,
      restartAttempted: true,
      restart: autoRestarted,
    };
  }

  const phoneCfg = store.readPhone(armMeta.uniqueId, slot);
  phoneCfg['资源号'] = opened.hco;
  store.writeHco(armMeta.uniqueId, opened.hco);
  arm.setConfig(phoneCfg, armMeta.name);
  arm.abortFlag = false;
  // 端口打开后服务需要短暂时间才能接受指令；init 失败时重试 2 次。
  let initErr = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 600));
      await arm.init();
      initErr = null;
      break;
    } catch (err) {
      initErr = err;
      console.warn(`[main] arm.init attempt ${attempt + 1} failed:`, err.message);
    }
  }
  if (initErr) {
    // don't leak the fresh handle if the init command fails
    await arm.closePort().catch(() => {});
    arm.config = null;
    s.phoneCfg = null;
    return { ok: false, error: `INIT_FAILED:${initErr.message}`, restarted: autoRestarted };
  }
  s.phoneCfg = phoneCfg;
  return { ok: true, hco: opened.hco, config: phoneCfg, status, restarted: autoRestarted };
});

ipcMain.handle('arm:disconnect', async (e) => {
  const s = sessionFor(e);
  if (!s) return true;
  const arm = s.arm;
  try {
    if (arm.config) {
      await arm.touchUp().catch(() => {});
      await arm.init().catch(() => {});
      await arm.closePort();
    }
  } finally {
    arm.config = null;
    s.phoneCfg = null;
  }
  return true;
});

ipcMain.handle('phone:reload', (e, { uniqueId, slot }) => {
  const s = sessionFor(e);
  if (!s) return null;
  s.phoneCfg = store.readPhone(uniqueId, slot);
  s.arm.setConfig(s.phoneCfg, s.currentArm && s.currentArm.name);
  return s.phoneCfg;
});

// ------------------------------------------------------------------- actions

/**
 * Run one preset swipe and afterwards move the pen back to the calibrated
 * image centre — exactly what main.exe `_perform_swipe_action` does
 * unconditionally after every swipe (dis_perform.txt 310-326). Aborts and
 * calibration errors propagate before the centre move, mirroring the original
 * KeyboardInterrupt path.
 */
async function gestureAndHome(s, gestureFn) {
  const arm = s.arm;
  const data = await gestureFn();
  const center = arm.config && arm.config['图像中心'];
  if (Array.isArray(center)) await arm.move(center[0], center[1]);
  return data;
}

const ACTIONS = {
  async home(s) {
    return s.arm.init();
  },
  // Move back to the slot's calibrated image centre (main.exe gesture-end behaviour).
  async centre(s) {
    return s.arm.home();
  },
  async move(s, { x, y }) {
    return s.arm.move(x, y);
  },
  async click(s, { x, y, d1, d2, di, offset }) {
    return s.arm.click(x, y, { d1, d2, di, offset });
  },
  async tap(s, { px, py }) {
    // 诊断：打印 arm.px2mm 实际使用的 mm 坐标和关键标定参数
    // 渲染进程也会打印 px2mmLocal 的结果，两边对比排查 config 不同步或标定错误
    const arm = s.arm;
    if (arm.config) {
      let mm = [NaN, NaN];
      try { mm = arm.px2mm(Number(px), Number(py)); } catch (e) {}
      const snap = {
        imgPx: arm.config['图像中心像素'],
        penMm: arm.config['触控笔中心'],
        ruler: arm.config['标尺卡宽高像素'],
      };
      arm.log('info', `[DIAG] arm.tap px=(${px},${py}) → mm=(${mm[0]?.toFixed(1)},${mm[1]?.toFixed(1)}) imgPx=[${snap.imgPx}] penMm=[${snap.penMm}] ruler=[${snap.ruler}]`);
    }
    return s.arm.tap(px, py);
  },
  // On-screen Android nav keys: field = back/home/menu/后台全杀 coordinate key
  async navKey(s, { field }) {
    return s.arm.navKey(field);
  },
  async killAll(s) {
    return s.arm.killBackground();
  },
  // 录制脚本回放：steps=[{x,y,delay} | {x,y,x2,y2,swipe:true,dur} | {x,y,dbl:true}]，
  // 按记录间隔依次执行（像素坐标）。speed=执行倍速，只快进步骤间隔，
  // 不改变点击/滑动本身的动作速度。
  async runScript(s, { steps, speed }) {
    const arm = s.arm;
    if (!Array.isArray(steps) || !steps.length) throw new Error('script empty');
    const sp = Math.max(0.1, Number(speed) || 1);
    let n = 0;
    for (let i = 0; i < steps.length; i++) {
      arm.checkAbort();
      const st = steps[i];
      const delay = Math.max(0, Math.round((Number(st.delay) || 0) / sp));
      if (i > 0 && delay > 0) await arm.sleep(delay);
      if (st.swipe) {
        await arm.swipePx(Number(st.x), Number(st.y), Number(st.x2), Number(st.y2));
      } else {
        await arm.tap(Number(st.x), Number(st.y));
        if (st.dbl) {
          await arm.sleep(120); // 双击第二次点击：固定快速间隔，不受倍速影响
          await arm.tap(Number(st.x), Number(st.y));
        }
      }
      n++;
    }
    return { ran: n };
  },
  // 录制中的实时滑动（画面按下-拖动-松开）：像素起终点
  async swipePx(s, { sx, sy, ex, ey }) {
    return s.arm.swipePx(sx, sy, ex, ey);
  },
  async mulClick(s, { px, py, count, intv, posOffset }) {
    return s.arm.mulClick(px, py, count, intv, posOffset);
  },
  async penDown(s, { di }) {
    return s.arm.touchDown(di);
  },
  async penUp(s) {
    return s.arm.touchUp();
  },
  // 脚本制作·长按：像素坐标 → mm → move → 按住 ms → 抬笔（中止时兜底抬笔）
  async longPressPx(s, { px, py, ms }) {
    const arm = s.arm;
    arm.requirePxCalibration();
    const [mx, my] = arm.px2mm(Number(px), Number(py));
    try {
      const moved = await arm.move(mx, my);
      if (moved === false) return false;
      await arm.touchDown();
      await arm.sleep(Math.max(50, Math.min(10000, Number(ms) || 500)));
      await arm.touchUp();
      return true;
    } catch (err) {
      if (err && err.name === 'AbortError') await arm.touchUp().catch(() => {});
      throw err;
    }
  },
  async swipeB(s, { x, y, delay }) {
    return gestureAndHome(s, () => s.arm.swipeHp(x || 0, y || 0, delay || null));
  },
  async swipeT(s, { x, y, delay }) {
    return gestureAndHome(s, () => s.arm.swipeHd(x || 0, y || 0, delay || null));
  },
  async swipeL(s, { x, y, delay }) {
    return gestureAndHome(s, () => s.arm.swipeL(x || 0, y || 0, delay || null));
  },
  async swipeR(s, { x, y, delay }) {
    return gestureAndHome(s, () => s.arm.swipeR(x || 0, y || 0, delay || null));
  },
  async pullDown(s, { x, y }) {
    return gestureAndHome(s, () => s.arm.pullDown(x || 0, y || 0));
  },
  // Manual pen stroke driven by right mouse button on the video canvas.
  // px/py are camera pixels; converted to mm here.
  async penStroke(s, { px, py, phase }) {
    const arm = s.arm;
    // Lift/recentre must always work (pen recovery); only motion needs calibration.
    if (phase !== 'up') arm.requirePxCalibration();
    const [mx, my] = arm.px2mm(px, py);
    if (phase === 'down') {
      const moved = await arm.move(mx, my);
      if (moved === false) throw new Error('LIMIT');
      await arm.touchDown();
      return true;
    }
    if (phase === 'move') {
      await arm.move(mx, my);
      return true;
    }
    // up: lift pen and move back to the calibrated image centre.
    await arm.touchUp();
    await arm.home();
    return true;
  },
  async swipeCustom(s, p) {
    return s.arm.aiSwipe({ mode: 2, ...p });
  },
  async inputText(s, { text, switchNum, skipToggle }) {
    let km = s.arm.config && s.arm.config['键盘映射'];
    if (km && km.chars && Object.keys(km.chars).length) {
      return s.kafan.inputTextCustom(text);
    }
    // 当前机位无映射 → 跨机位适配：用本机位「键盘区域」+ 参考机位的映射与区域按比例换算
    const adapted = adaptKeyboardMap(s);
    if (adapted) return s.kafan.inputTextCustom(text, adapted);
    return s.kafan.inputText(text, switchNum !== false, { skipToggle: !!skipToggle });
  },
  async stop(s) {
    s.arm.stop();
    return true;
  },
  async resume(s) {
    s.arm.abortFlag = false;
    return true;
  },
  async status(s) {
    return {
      busy: s.arm.busy,
      abort: s.arm.abortFlag,
      connected: !!s.arm.config,
      device: s.arm._deviceName,
      slot: s.currentSlot,
    };
  },
};

ipcMain.handle('arm:action', async (e, { action, params }) => {
  const s = sessionFor(e);
  if (!s) return { ok: false, error: 'NO_SESSION' };
  const fn = ACTIONS[action];
  if (!fn) return { ok: false, error: `unknown action: ${action}` };
  const arm = s.arm;
  try {
    arm.busy = true;
    // 任何新动作都清除上一次"停止"留下的中止标志，否则停止后手动操控永久失效
    // （checkAbort 会一直抛 AbortError）。'stop' 本身除外。
    if (action !== 'stop') arm.abortFlag = false;
    const data = await fn(s, params || {});
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err.message,
      code: err.code || null,
      kind: err.kind || null,
      missing: Array.isArray(err.missing) ? err.missing : [],
      aborted: err.name === 'AbortError',
    };
  } finally {
    arm.busy = false;
  }
});

// ------------------------------------------------------------------ OCR（脚本制作·文字识别）

// Tesseract.js 跑在主进程（Node 原生支持本地 worker/langPath，规避渲染层 file:// 限制）。
// 语言包：electron-app/ocr/langs/*.traineddata（tessdata_fast chi_sim+eng，gzip:false）。
let ocrWorker = null;
let ocrIniting = null;
async function getOcrWorker() {
  if (ocrWorker) return ocrWorker;
  if (!ocrIniting) {
    ocrIniting = (async () => {
      const { createWorker } = require('tesseract.js');
      const langs = 'chi_sim+eng';
      const w = await createWorker(langs, 1, {
        langPath: path.join(baseDir, 'ocr', 'langs'),
        gzip: false,
      });
      ocrWorker = w;
      return w;
    })().catch((e) => {
      ocrIniting = null;
      throw e;
    });
  }
  return ocrIniting;
}

ipcMain.handle('ocr:recognize', async (e, { imageDataUrl }) => {
  try {
    const worker = await getOcrWorker();
    // dataURL → Buffer
    const b64 = String(imageDataUrl || '').replace(/^data:image\/\w+;base64,/, '');
    if (!b64) return { ok: false, error: 'empty image' };
    const { data } = await worker.recognize(Buffer.from(b64, 'base64'));
    const words = (data.words || []).map((w) => ({
      text: w.text,
      // bbox 为发送图像的像素坐标（渲染端已做裁剪与 2x 放大，由渲染端换算回 cfg 坐标）
      x: w.bbox ? w.bbox.x0 : 0,
      y: w.bbox ? w.bbox.y0 : 0,
      w: w.bbox ? w.bbox.x1 - w.bbox.x0 : 0,
      h: w.bbox ? w.bbox.y1 - w.bbox.y0 : 0,
      conf: w.confidence,
    }));
    return { ok: true, text: (data.text || '').trim(), words };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// ------------------------------------------------------------------ cameras

ipcMain.handle('cameras:known', () => VIRTUAL_CAM_KEYWORDS);
ipcMain.handle('app:info', () => ({
  version: app.getVersion(),
  isDev,
  baseDir,
  platform: process.platform,
}));

// 帮助/反馈页外链：仅允许 Telegram / WhatsApp 官方域名（账号信息不在界面展示）
const EXTERNAL_LINK_ALLOWLIST = new Set(['t.me', 'wa.me', 'api.whatsapp.com', 'web.whatsapp.com']);
ipcMain.handle('app:openExternal', async (e, rawUrl) => {
  try {
    const u = new URL(String(rawUrl || ''));
    if (u.protocol !== 'https:' || !EXTERNAL_LINK_ALLOWLIST.has(u.hostname)) {
      return { ok: false, error: 'BLOCKED_URL' };
    }
    await shell.openExternal(u.toString());
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// 语言编辑器：导出自定义词条覆盖层 JSON（客户可分享给厂商用于更新内置语言包）
ipcMain.handle('lang:export', async (e, { fileName, data }) => {
  try {
    const w = BrowserWindow.fromWebContents(e.sender);
    const res = await dialog.showSaveDialog(w, {
      defaultPath: fileName || 'armpilot-lang.json',
      filters: [{ name: 'JSON', extensions: ['json'] }],
    });
    if (res.canceled || !res.filePath) return { ok: false, canceled: true };
    fs.writeFileSync(res.filePath, JSON.stringify(data, null, 2), 'utf8');
    return { ok: true, path: res.filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});
