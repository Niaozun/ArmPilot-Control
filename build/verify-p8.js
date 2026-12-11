/**
 * verify-p8.js — P8 默认轨道切换验证。
 *   A. 默认（无参数）加载新版 src/boot.js
 *   B. ?legacy=1 / localStorage.ap_legacy='1' 回退旧版 app.legacy.js
 *   C. ?legacy=1&new=1 时新版优先
 *   D. 新版全页面注册完整、无占位横幅
 * 用法: node build/verify-p8.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9230;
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
    const target = await waitFor(async () => {
      const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
      return list.find((t) => t.type === 'page' && t.url.includes('index.html'));
    }, 25000, 'CDP target');
    const base = target.url.split('?')[0];

    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails);
    };
    await send('Runtime.enable');
    await send('Page.enable');

    // ---------- A. 默认轨道 ----------
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 25000, 'default boot');
    check('A1 默认（无参数）加载新版', await evaluate(`App.boot.done === true`));
    check('A2 默认已加载 src/boot.js', await evaluate(
      `Array.prototype.some.call(document.querySelectorAll('script[src]'), function(s){return s.src.indexOf('src/boot.js')>=0;})`
    ));
    check('A3 默认未加载旧版 app.legacy.js', await evaluate(
      `!Array.prototype.some.call(document.querySelectorAll('script[src]'), function(s){return s.src.indexOf('app.legacy.js')>=0;})`
    ));

    // ---------- B. ?legacy=1 ----------
    await send('Page.navigate', { url: base + '?legacy=1' });
    await waitFor(() => evaluate(
      `document.readyState==='complete' && typeof window.App==='undefined' && document.querySelectorAll('#langSelect option').length===11`
    ), 20000, 'legacy boot');
    check('B1 ?legacy=1 加载旧版', await evaluate(`typeof window.App === 'undefined'`));
    check('B2 旧版运行时正常（语言下拉 11 项）', (await evaluate(`document.querySelectorAll('#langSelect option').length`)) === 11);
    check('B3 ?legacy=1 未加载新版 boot.js', await evaluate(
      `!Array.prototype.some.call(document.querySelectorAll('script[src]'), function(s){return s.src.indexOf('src/boot.js')>=0;})`
    ));

    // ---------- C. ?legacy=1&new=1 ----------
    await send('Page.navigate', { url: base + '?legacy=1&new=1' });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 20000, 'force new boot');
    check('C1 ?new=1 覆盖 ?legacy=1', await evaluate(`App.boot.done === true`));

    // ---------- D. localStorage 回退 ----------
    await evaluate(`localStorage.setItem('ap_legacy','1')`);
    await send('Page.navigate', { url: base });
    await waitFor(() => evaluate(
      `document.readyState==='complete' && typeof window.App==='undefined' && document.querySelectorAll('#langSelect option').length===11`
    ), 20000, 'legacy via storage');
    check('D1 localStorage.ap_legacy=1 默认进旧版', await evaluate(`typeof window.App === 'undefined'`));
    await evaluate(`localStorage.removeItem('ap_legacy')`);

    // ---------- E. 新版页面完整性 ----------
    await send('Page.navigate', { url: base });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 25000, 'final new boot');
    check('E1 九个页面全部注册', await evaluate(
      `['dashboard','manual','kbconfig','record','maker','aitask','ai','logs','help','dev'].every(function(n){return !!App.pages.get(n);})`
    ));
    check('E2 无占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('E3 语言下拉填充', (await evaluate(`document.querySelectorAll('#langSelect option').length`)) === 11);
    check('E4 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('E5 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 400) : '');

    const fails = results.filter((r) => !r.ok);
    console.log('\n==== ' + (fails.length ? `FAIL ${fails.length}/${results.length}` : `ALL PASS ${results.length}/${results.length}`) + ' ====');
    process.exitCode = fails.length ? 1 : 0;
  } catch (err) {
    console.error('VERIFY ERROR:', err.message);
    process.exitCode = 2;
  } finally {
    cleanup();
    setTimeout(() => process.exit(process.exitCode || 0), 800);
  }
}

main();
