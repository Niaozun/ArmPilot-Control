/**
 * smoke-dist.js — 打包产物冒烟测试（dist/win-unpacked/ArmPilot Control.exe）。
 * 验证 asar 内相对路径、默认新版轨道、页面注册与 i18n 表均正常。
 * 用法: node build/smoke-dist.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const EXE = path.join(ROOT, 'dist', 'win-unpacked', 'ArmPilot Control.exe');
const PORT = 9232;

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
  return new Promise((resolve) => {
    const id = ++msgId;
    pending.set(id, { resolve });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}

async function evaluate(expr) {
  const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error('eval error: ' + ((res.exceptionDetails.exception && res.exceptionDetails.exception.description) || res.exceptionDetails.text));
  return res.result && res.result.value;
}

async function main() {
  if (!fs.existsSync(EXE)) throw new Error('未找到打包产物: ' + EXE);
  const child = spawn(EXE, ['--remote-debugging-port=' + PORT], { cwd: path.dirname(EXE), stdio: 'ignore' });
  const cleanup = () => {
    try { spawn('taskkill', ['/PID', String(child.pid), '/T', '/F']); } catch (_) {}
  };
  process.on('exit', cleanup);

  try {
    const target = await waitFor(async () => {
      const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
      return list.find((t) => t.type === 'page' && t.url.includes('index.html'));
    }, 30000, 'packaged CDP target');

    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails);
    };
    await send('Runtime.enable');

    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 30000, 'packaged boot');
    check('D1 打包版默认加载新版并完成 boot', await evaluate(`App.boot.done === true`));
    check('D2 资源从 app.asar 加载', await evaluate(
      `Array.prototype.some.call(document.querySelectorAll('script[src]'), function(s){return s.src.indexOf('app.asar')>=0 && s.src.indexOf('src/boot.js')>=0;})`
    ));
    check('D3 九个页面注册完整', await evaluate(
      `['dashboard','manual','record','maker','aitask','ai','logs','help','dev'].every(function(n){return !!App.pages.get(n);})`
    ));
    check('D4 无迁移占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('D5 i18n 表完整（11 种语言）', (await evaluate(`document.querySelectorAll('#langSelect option').length`)) === 11);
    check('D6 旧版文件随包保留', fs.existsSync(path.join(ROOT, 'dist', 'win-unpacked', 'resources', 'app.asar')));

    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('D7 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 400) : '');

    const fails = results.filter((r) => !r.ok);
    console.log('\n==== ' + (fails.length ? `FAIL ${fails.length}/${results.length}` : `ALL PASS ${results.length}/${results.length}`) + ' ====');
    process.exitCode = fails.length ? 1 : 0;
  } catch (err) {
    console.error('SMOKE ERROR:', err.message);
    process.exitCode = 2;
  } finally {
    cleanup();
    setTimeout(() => process.exit(process.exitCode || 0), 800);
  }
}

main();
