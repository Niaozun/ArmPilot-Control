/**
 * service.js — JxbService (WindowsService1.exe) helper.
 *
 * The .NET WCF service listens on http://127.0.0.1:8082/MyWcfService/getstring.
 * Opening an arm's COM port: GET ?duankou=<COM>&hco=0&daima=0 -> response text
 * contains the numeric 资源号 (resource handle). All later calls pass hco=<n>.
 * Closing: GET ?duankou=<COM>&hco=0&daima=0 ... daima=0 with the arm's hco.
 */
'use strict';

const { execFile } = require('child_process');
const http = require('http');
const { DEFAULT_URL } = require('./store');

// WCF 服务对 Accept/User-Agent 等头敏感，必须用裸 http 请求（不发送任何额外头）。
function httpGet(url, params, timeoutMs = 2500) {
  const u = new URL(url);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => req.destroy(new Error('timeout')), timeoutMs);
    const req = http.get(
      { hostname: u.hostname, port: u.port, path: u.pathname + u.search },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          clearTimeout(timer);
          resolve(data);
        });
      }
    );
    req.on('error', (e) => {
      clearTimeout(timer);
      reject(e);
    });
  });
}

/** `sc query JxbService` — 1060 means not installed. */
function isServiceInstalled() {
  return new Promise((resolve) => {
    execFile('sc.exe', ['query', 'JxbService'], { windowsHide: true }, (err, stdout) => {
      if (err) return resolve({ installed: false, running: false });
      resolve({
        installed: true,
        running: /RUNNING/i.test(stdout || ''),
      });
    });
  });
}

async function pingService(url = DEFAULT_URL, timeoutMs = 1500) {
  try {
    await httpGet(url, { duankou: 0, hco: 0, daima: 0 }, timeoutMs);
    return true;
  } catch {
    return false;
  }
}

async function serviceStatus(url = DEFAULT_URL) {
  const svc = await isServiceInstalled();
  const reachable = await pingService(url);
  return { ...svc, reachable, url };
}

/**
 * 高位串口（COM10 及以上）必须用 `\\.\COM10` 形式传给服务端：
 * 服务内部按 Win32 短名打开，COM10+ 用短名会直接失败并返回 "0"（NO_HANDLE）。
 */
function servicePortName(portName) {
  const m = /^COM(\d+)$/i.exec(String(portName || '').trim());
  if (m && Number(m[1]) > 9) return `\\\\.\\COM${m[1]}`;
  return portName;
}

/**
 * Open the arm's COM port and fetch its 资源号 (mirrors Me.server_check).
 * @returns {{ok:true, hco:number}|{ok:false, error:string}}
 */
async function openPort(portName, url = DEFAULT_URL) {
  let text;
  try {
    text = await httpGet(url, { duankou: servicePortName(portName), hco: 0, daima: 0 }, 8000);
  } catch {
    return { ok: false, error: 'SERVICE_UNREACHABLE' };
  }
  const cleaned = text.replace(/[^\w]+/g, '');
  const hco = parseInt(cleaned, 10) || 0;
  if (!hco) {
    if (/被使用|占用/.test(text)) return { ok: false, error: 'PORT_BUSY', detail: text };
    if (/不存在/.test(text)) return { ok: false, error: 'PORT_MISSING', detail: text };
    return { ok: false, error: 'NO_HANDLE', detail: text };
  }
  return { ok: true, hco };
}

/** Close the port for an arm (daima=0 with hco=0 on the port). */
async function closePort(portName, url = DEFAULT_URL) {
  try {
    await httpGet(url, { duankou: servicePortName(portName), hco: 0, daima: 0 }, 1500);
    return true;
  } catch {
    return false;
  }
}

const SERVICE_NAME = 'JxbService';

function run(cmd, args, timeoutMs = 20000) {
  return new Promise((resolve) => {
    execFile(cmd, args, { windowsHide: true, timeout: timeoutMs }, (err, stdout, stderr) => {
      resolve({ code: err ? err.code ?? 1 : 0, stdout: String(stdout || ''), stderr: String(stderr || '') });
    });
  });
}

const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForState(wantRunning, tries = 20) {
  for (let i = 0; i < tries; i++) {
    const s = await isServiceInstalled();
    if (s.running === wantRunning) return true;
    await sleepMs(500);
  }
  return false;
}

async function waitForHttp(tries = 30) {
  for (let i = 0; i < tries; i++) {
    if (await pingService()) return true;
    await sleepMs(500);
  }
  return false;
}

/**
 * Restart JxbService to release a COM handle leaked by an abnormal exit
 * (the service then answers openPort with ["0"] → NO_HANDLE).
 *
 * Tries `sc.exe` directly; on access-denied it elevates once via UAC
 * (Restart-Service), so only one UAC prompt appears.
 * @returns {{ok:boolean, elevated?:boolean, canceled?:boolean, error?:string}}
 */
async function restartServiceImpl() {
  // 1) direct stop (1062 "not running" is fine)
  const stop = await run('sc.exe', ['stop', SERVICE_NAME]);
  let elevated = false;

  if (stop.code === 5) {
    // needs administrator: one elevated PowerShell doing stop+start
    elevated = true;
    const up = await run(
      'powershell.exe',
      [
        '-NoProfile', '-WindowStyle', 'Hidden', '-Command',
        `Start-Process powershell -Verb RunAs -Wait -WindowStyle Hidden ` +
          `-ArgumentList '-NoProfile -Command "Restart-Service -Name ${SERVICE_NAME} -Force"'`,
      ],
      60000
    );
    // UAC cancel surfaces as exit 1 with "canceled by the user" in the error text.
    if (up.code !== 0) {
      if (/canceled by the user/i.test(up.stderr + up.stdout)) {
        return { ok: false, elevated, canceled: true, error: 'ELEVATION_CANCELED' };
      }
      return { ok: false, elevated, error: `ELEVATE_FAILED:${up.code}` };
    }
  } else if (stop.code !== 0 && stop.code !== 1062 && !/STOP_PENDING|RUNNING/i.test(stop.stdout)) {
    return { ok: false, error: `STOP_FAILED:${stop.code}` };
  }

  if (!elevated) {
    // 服务 OnStop 需要 ~10s（原生句柄释放慢）；最多等 30s，否则 STOP_PENDING 期间 sc start 会失败
    await waitForState(false, 60);
    const start = await run('sc.exe', ['start', SERVICE_NAME]);
    if (start.code === 5) {
      // start needs elevation — elevate just the start
      elevated = true;
      const up = await run(
        'powershell.exe',
        [
          '-NoProfile', '-WindowStyle', 'Hidden', '-Command',
          `Start-Process powershell -Verb RunAs -Wait -WindowStyle Hidden ` +
            `-ArgumentList '-NoProfile -Command "Start-Service -Name ${SERVICE_NAME}"'`,
        ],
        60000
      );
      if (up.code !== 0) {
        if (/canceled by the user/i.test(up.stderr + up.stdout)) {
          return { ok: false, elevated, canceled: true, error: 'ELEVATION_CANCELED' };
        }
        return { ok: false, elevated, error: `ELEVATE_FAILED:${up.code}` };
      }
    } else if (start.code !== 0 && !/START_PENDING|RUNNING/i.test(start.stdout)) {
      // 可能仍在 STOP_PENDING 尾巴上 → 等 3s 重试一次
      await sleepMs(3000);
      const retry = await run('sc.exe', ['start', SERVICE_NAME]);
      if (retry.code !== 0 && !/START_PENDING|RUNNING/i.test(retry.stdout)) {
        return { ok: false, error: `START_FAILED:${retry.code}` };
      }
    }
  }

  if (!(await waitForState(true))) return { ok: false, elevated, error: 'SERVICE_NOT_RUNNING' };
  if (!(await waitForHttp())) return { ok: false, elevated, error: 'SERVICE_NOT_REACHABLE' };
  return { ok: true, elevated };
}

/**
 * 服务生命周期操作（start/stop/restart）单飞锁：
 * 渲染层状态轮询与 arm:connect 可能并发触发 ensureRunning/restartService，
 * 两个 sc stop/start 交叉执行会让服务反复横跳（stop 后 start 失败 → 留在停止态）。
 * 同一时刻只允许一个生命周期操作在跑，后来的调用直接复用同一个 Promise。
 */
let _lifeOp = null;
function singleFlight(impl) {
  return (...args) => {
    if (_lifeOp) return _lifeOp;
    _lifeOp = (async () => {
      try {
        return await impl(...args);
      } finally {
        _lifeOp = null;
      }
    })();
    return _lifeOp;
  };
}
const restartService = singleFlight(restartServiceImpl);
const ensureRunning = singleFlight(ensureRunningImpl);

module.exports = { serviceStatus, openPort, closePort, isServiceInstalled, pingService, restartService, ensureRunning };

/**
 * 启动时 / connect 前保证 JxbService 在跑：
 *   - 没装 → 不处理（留给用户点「安装驱动」）
 *   - 装了但停了 → sc start 拉起来（普通用户对"自己已安装的服务"有 start 权限，无需 UAC）
 *   - 正在跑 → 直接返回
 * 只有 sc start 返回 code=5（access denied）才放弃并告知上层。
 */
async function ensureRunningImpl() {
  const st = await serviceStatus();
  if (!st.installed) return { ok: false, error: 'NOT_INSTALLED' };
  if (st.running && st.reachable) return { ok: true, already: true };
  if (st.running) {
    // 跑着但 ping 不通：先重试 ping——openPort 原生打开 COM 时服务会阻塞数秒，勿误杀
    let alive = false;
    for (let i = 0; i < 2 && !alive; i++) {
      await sleepMs(1500);
      alive = await pingService(DEFAULT_URL, 3000);
    }
    if (alive) return { ok: true, recovered: true };
    // 真不通才重启
    return await restartServiceImpl();
  }
  // 已停 → sc start；标准用户默认无服务 start 权限（code=5）→ UAC 提权一次
  const s = await run('sc.exe', ['start', SERVICE_NAME]);
  if (s.code === 5) {
    const up = await run(
      'powershell.exe',
      [
        '-NoProfile', '-WindowStyle', 'Hidden', '-Command',
        `Start-Process powershell -Verb RunAs -Wait -WindowStyle Hidden ` +
          `-ArgumentList '-NoProfile -Command "Start-Service -Name ${SERVICE_NAME}"'`,
      ],
      60000
    );
    if (up.code !== 0) {
      if (/canceled by the user/i.test(up.stderr + up.stdout)) {
        return { ok: false, error: 'ELEVATION_CANCELED' };
      }
      return { ok: false, error: `ELEVATE_FAILED:${up.code}` };
    }
  } else if (s.code !== 0 && !/START_PENDING|RUNNING/i.test(s.stdout)) {
    return { ok: false, error: `START_FAILED:${s.code}` };
  }
  const up = await waitForState(true);
  if (!up) return { ok: false, error: 'NOT_RUNNING' };
  if (!(await waitForHttp())) return { ok: false, error: 'NOT_REACHABLE' };
  return { ok: true, started: true };
}
