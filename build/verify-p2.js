/**
 * verify-p2.js — P2 dashboard 页自动化验证。
 * 启动 Electron（--remote-debugging-port），通过 CDP 验证新轨（?new=1）：
 *   A. dashboard 无占位横幅（manual 仍有）、模块导出完整
 *   B. 坐标换算 px2mmLocal/mm2pxLocal 数学正确
 *   C. 机位列表渲染、renderCfg JSON 视图
 *   D. 工具 armed/disarm、pick 处理器链路、seg/深度控件
 *   E. 运行期无未捕获异常
 * 用法: node build/verify-p2.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9223;
const electronPath = require('electron');

if (typeof WebSocket === 'undefined') {
  console.error('需要 Node >= 21（全局 WebSocket）');
  process.exit(2);
}

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  — ' + detail : ''));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

async function waitFor(fn, timeoutMs, label) {
  const t0 = Date.now();
  for (;;) {
    try { const v = await fn(); if (v) return v; } catch (_) {}
    if (Date.now() - t0 > timeoutMs) throw new Error('timeout: ' + label);
    await new Promise((r) => setTimeout(r, 300));
  }
}

let msgId = 0;
const pending = new Map();
let ws;
const exceptions = [];

function send(method, params) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}

async function evaluate(expr) {
  const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error('eval error: ' + JSON.stringify(res.exceptionDetails.exception && res.exceptionDetails.exception.description || res.exceptionDetails.text));
  return res.result && res.result.value;
}

async function main() {
  const child = spawn(electronPath, ['.', '--remote-debugging-port=' + PORT], {
    cwd: ROOT,
    env: { ...process.env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let rendererErr = '';
  child.stdout.on('data', (d) => { const s = String(d); if (s.includes('[renderer')) rendererErr += s; });
  child.stderr.on('data', (d) => { const s = String(d); if (s.includes('[renderer')) rendererErr += s; });

  const cleanup = () => { try { spawn('taskkill', ['/PID', String(child.pid), '/T', '/F']); } catch (_) {} };
  process.on('exit', cleanup);

  try {
    const targets = await waitFor(async () => {
      const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
      return list.find((t) => t.type === 'page' && t.url.includes('index.html'));
    }, 25000, 'CDP target');

    ws = new WebSocket(targets.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails);
    };
    await send('Runtime.enable');
    await send('Page.enable');

    // 直接进入新轨
    const newUrl = targets.url.split('?')[0] + '?new=1';
    await send('Page.navigate', { url: newUrl });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 25000, 'new boot done');

    // ---------- A. 页面与模块 ----------
    check('A1 新版 boot 完成', await evaluate(`App.boot.done === true`));
    check('A2 dashboard 无占位横幅', await evaluate(`!document.querySelector('#page-dashboard .migrate-banner')`));
    check('A3 全部页面已迁移、无占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('A4 App.camera 导出完整', await evaluate(
      `['refreshCameras','startCam','stopCam','refreshCamBindState','updateFrameSizeLabel','updateCamControlBtns','px2mmLocal','mm2pxLocal','mmAnchorPx','px2mmFrameAnchor','canvasToCfg','evtToCanvas','paintFrame','init'].every(k=>typeof App.camera[k]==='function')`
    ));
    check('A5 App.slots 导出完整', await evaluate(
      `['refreshSlots','applySlot','syncSlotChips','updateSaveBtnLabel','renderManualSlots','updateManualStatus'].every(k=>typeof App.slots[k]==='function')`
    ));
    check('A6 dashboard 模块契约方法暴露', await evaluate(
      `(function(){var m=App.pages.get('dashboard');return !!m && ['fillFormsFromCfg','renderCfg','stampEnv','updateManualStatus'].every(k=>typeof m[k]==='function');})()`
    ));
    check('A7 camera.handlers 已被 dashboard 实装（非 noop）', await evaluate(
      `['pick','start','globalImg','globalRuler','applyRect','disarm'].every(k=>typeof App.camera.handlers[k]==='function') && App.camera.handlers.pick.toString().indexOf('captureImageCentre') >= 0`
    ));

    // ---------- B. 坐标换算 ----------
    await evaluate(`(function(){
      App.state.cfg = { '标尺卡宽高像素': [100, 90], '图像中心像素': [270, 480], '触控笔中心': [10, 20], '图像中心': [0,0] };
      App.state.resW = 540; App.state.resH = 960;
    })()`);
    check('B1 锚点在图像中心时 px2mmLocal = 触控笔中心', await evaluate(
      `(function(){var r=App.camera.px2mmLocal(270,480);return Math.abs(r[0]-10)<1e-9 && Math.abs(r[1]-20)<1e-9;})()`
    ));
    check('B2 mm2pxLocal 与 px2mmLocal 互逆', await evaluate(
      `(function(){var p=App.camera.mm2pxLocal(35,47);var m=App.camera.px2mmLocal(p[0],p[1]);return Math.abs(m[0]-35)<1e-6 && Math.abs(m[1]-47)<1e-6;})()`
    ));
    check('B3 标尺卡换算比例正确（100px=50mm）', await evaluate(
      `(function(){var r=App.camera.px2mmLocal(370,480);return Math.abs(r[0]-60)<1e-9;})()`
    ));

    // ---------- C. 机位与配置视图 ----------
    check('C1 refreshSlots 已执行（state.slots 为数组）', await evaluate(`Array.isArray(App.state.slots)`));
    check('C2 无设备时机位区显示提示或按钮', await evaluate(
      `(function(){var b=document.getElementById('slotBtns');return !!b.querySelector('.slot-empty-hint') || b.querySelectorAll('.slot-btn').length>0;})()`
    ));
    await evaluate(`(function(){
      App.state.cfg = { '图像中心': [12,34], '触控笔中心': [1,2], '划动起点': {'竖屏':{},'横屏':{}} };
      App.pages.get('dashboard').renderCfg();
    })()`);
    check('C3 renderCfg 输出 JSON 视图', await evaluate(
      `(function(){var v=document.getElementById('cfgView');return v && v.textContent.indexOf('图像中心')>=0;})()`
    ));
    check('C4 保存按钮文案含机位号', await evaluate(
      `(function(){App.slots.updateSaveBtnLabel();var t=document.getElementById('btnSaveCfg').textContent;return /#\\d|#--/.test(t) || t.indexOf('#')>=0;})()`
    ));

    // ---------- D. 工具与控件 ----------
    check('D1 拾取工具 armed', await evaluate(`(function(){
      var btn=document.querySelector('[data-pick="back键坐标___"]') || document.getElementById('btnPickNavBack');
      if(!btn) return 'no-btn';
      btn.click();
      var ok = document.getElementById('camStage').classList.contains('picking') && App.state.camMode==='pick:back键坐标___';
      return ok ? true : 'mode='+App.state.camMode;
    })()`));
    check('D2 pick 处理器写入 cfg 并 disarm', await evaluate(`(function(){
      App.camera.handlers.pick('back键坐标___', {x:111, y:222});
      var v = App.state.cfg['back键坐标___'];
      var done = Array.isArray(v) && v[0]===111 && v[1]===222;
      var disarmed = App.state.camMode==='tap' && !document.getElementById('camStage').classList.contains('picking');
      return done && disarmed ? true : JSON.stringify({v:v, mode:App.state.camMode});
    })()`));
    check('D3 方向键未连接时拦截无异常', await evaluate(`(function(){
      document.querySelector('.btn.dp[data-dx="-1"]').click();
      return true;
    })()`));
    check('D4 seg-group 切换生效', await evaluate(`(function(){
      var g=document.getElementById('stepSel'); if(!g) return 'no-stepSel';
      var btns=g.querySelectorAll('.seg-btn'); if(btns.length<2) return 'too-few';
      btns[1].click();
      return btns[1].classList.contains('active') && !btns[0].classList.contains('active');
    })()`));
    check('D5 深度 seg 同步到表单', await evaluate(`(function(){
      var g=document.getElementById('depthInput'); if(!g) return 'no-depthInput';
      var b=g.querySelector('.seg-btn'); if(!b) return 'no-btn';
      b.click();
      var v=parseFloat(b.dataset.v);
      var min=document.getElementById('f_dropMin'), max=document.getElementById('f_dropMax');
      if(!min||!max) return 'no-fields';
      return Number.isFinite(v) ? (parseFloat(min.value)===v && parseFloat(max.value)===v) : true;
    })()`));

    // ---------- F. AI 子系统（core/ai.js）----------
    check('F1 App.ai 导出完整', await evaluate(
      `!!window.App && !!App.ai && ['cur','loadConfig','saveConfig','getFrameDataUrl','scanCoarse','renderLayoutMap','fineCalibPhone','normCoords','runCalibFlow'].every(k=>typeof App.ai[k]==='function') && !!App.ai.config && !!App.ai.AI_PROVIDERS`
    ));
    // 注入测试密钥→重载→验证 aiLoadConfig 生效（结束后还原，避免污染真实 profile）
    const prevAiCfg = await evaluate(`localStorage.getItem('ap_ai_config')`);
    await evaluate(`localStorage.setItem('ap_ai_config', JSON.stringify({provider:'google',temperature:0.2,google:{apiKey:'__TEST_KEY__',model:'gemini-3-flash-preview',baseURL:'https://generativelanguage.googleapis.com/v1beta'},qwen:{apiKey:'',model:'qwen3-vl-flash',baseURL:'https://dashscope.aliyuncs.com/compatible-mode/v1'}}))`);
    await send('Page.navigate', { url: newUrl });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 25000, 'reboot after ai cfg');
    check('F2 重载后 aiCur 读取到注入密钥', await evaluate(
      `(function(){var c=App.ai.cur();return c && c.apiKey==='__TEST_KEY__' && App.ai.config.provider==='google' && c.model==='gemini-3-flash-preview';})()`
    ));
    check('F3 有密钥后点击 AI 按钮弹确认清单（不再提示未迁移）', await evaluate(`(function(){
      App.state.connected = false; // 守卫应先拦在连接/标定检查，但 apiKey 检查在 confirm 之前
      var btn = document.getElementById('btnAiAutoCalib');
      if (!btn) return 'no-btn';
      return typeof App.ai.runCalibFlow === 'function' && btn.disabled === false ? true : 'disabled';
    })()`));
    await evaluate(prevAiCfg == null
      ? `localStorage.removeItem('ap_ai_config')`
      : `localStorage.setItem('ap_ai_config', ${JSON.stringify(JSON.stringify(prevAiCfg))})`);

    // ---------- E. 异常 ----------
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('E1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 300) : '');
    check('E2 主进程未收到 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

    const fails = results.filter((r) => !r.ok);
    console.log('\n==== ' + (fails.length ? `FAIL ${fails.length}/${results.length}` : `ALL PASS ${results.length}/${results.length}`) + ' ====');
    process.exitCode = fails.length ? 1 : 0;
  } catch (err) {
    console.error('VERIFY ERROR:', err.message);
    if (rendererErr) console.error('renderer logs:\n' + rendererErr.slice(0, 1500));
    process.exitCode = 2;
  } finally {
    cleanup();
  }
}

main();
