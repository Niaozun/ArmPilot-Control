/**
 * verify-p1.js — P1 骨架自动化验证。
 * 启动 Electron（--remote-debugging-port），通过 CDP 验证：
 *   A. ?legacy=1 轨道仍加载旧版 app.legacy.js（window.App 不存在，langSelect 有选项）
 *   B. ?new=1 轨道：boot 完成、切页、语言切换、蒙层显隐、设备列表填充
 * 用法: node build/verify-p1.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const PORT = 9223;
const electronPath = require('electron'); // 包导出 exe 路径
const i18n = require('./_deob/i18n.json');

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
    // ---------- 阶段 A：默认旧轨 ----------
    const targets = await waitFor(async () => {
      const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
      return list.find((t) => t.type === 'page' && t.url.includes('index.html'));
    }, 25000, 'CDP target');

    ws = new WebSocket(targets.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') {
        exceptions.push(m.params.exceptionDetails);
      }
    };
    await send('Runtime.enable');
    await send('Page.enable');

    // P8 起默认加载新版，旧版走 ?legacy=1 回退轨道
    await send('Page.navigate', { url: targets.url.split('?')[0] + '?legacy=1' });
    await waitFor(
      () => evaluate(`document.readyState==='complete' && typeof window.App==='undefined' && document.querySelectorAll('#langSelect option').length===11`),
      20000,
      'legacy boot'
    );
    check('A1 ?legacy=1 轨道加载旧版（window.App 未定义）', await evaluate(`typeof window.App === 'undefined'`));
    check('A2 旧版语言下拉已填充', (await evaluate(`document.querySelectorAll('#langSelect option').length`)) === 11);

    // ---------- 阶段 B：新轨 ?new=1 ----------
    const newUrl = targets.url.split('?')[0] + '?new=1';
    await send('Page.navigate', { url: newUrl });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 20000, 'new boot done');

    check('B1 新版 boot 完成', await evaluate(`App.boot.done === true`));
    check('B2 t() 取词正确', await evaluate(`(function(){var l=App.i18n.lang;var exp=${JSON.stringify(i18n)}[l]['nav.dashboard'];return App.i18n.t('nav.dashboard')===exp;})()`));
    check('B3 设备列表已填充（option >= 1）', (await evaluate(`document.querySelectorAll('#armSelect option').length`)) >= 1);

    // 切页：logs 是无臂可访问页 → 蒙层隐藏；dashboard → 蒙层显示
    await evaluate(`document.querySelector('[data-page="logs"]').click()`);
    check('B4 切页 logs → page-logs 激活', await evaluate(`document.getElementById('page-logs').classList.contains('active')`));
    check('B5 未连接时 logs 页蒙层隐藏', await evaluate(`document.getElementById('disconnMask').classList.contains('hidden')`));
    await evaluate(`document.querySelector('[data-page="dashboard"]').click()`);
    check('B6 切回 dashboard → 蒙层显示', await evaluate(`!document.getElementById('disconnMask').classList.contains('hidden')`));

    // 语言切换 zh → en
    const prevLang = await evaluate(`App.i18n.lang`);
    await evaluate(`App.i18n.setLang('zh')`);
    const zhText = await evaluate(`document.querySelector('[data-i18n="nav.dashboard"]').textContent`);
    check('B7 切换中文后侧栏文案正确', zhText === i18n.zh['nav.dashboard'], zhText + ' vs ' + i18n.zh['nav.dashboard']);
    check('B8 connLabel 中文化', (await evaluate(`document.getElementById('connLabel').textContent`)) === i18n.zh['state.offline']);
    await evaluate(`App.i18n.setLang(${JSON.stringify(prevLang || 'en')})`);

    // 窗口按钮 & api 桥
    check('B9 App.api.win 三个按钮方法存在', await evaluate(`['min','max','close'].every(k => typeof App.api.win[k] === 'function')`));
    check('B10 全部页面已迁移、无占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));

    // 无未捕获异常
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('B11 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 200) : '');
    check('B12 主进程未收到 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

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
