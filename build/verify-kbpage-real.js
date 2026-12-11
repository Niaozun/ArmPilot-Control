// 实测切页卡页内字符绑定：模拟真实鼠标事件序列，抓取每步状态与 console 错误
'use strict';
const { spawn } = require('child_process');
const http = require('http');
const path = require('path');

const PORT = 9241;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (name, cond, note) => {
  if (cond) { pass++; console.log(`  PASS  ${name}`); }
  else { fail++; console.log(`  FAIL  ${name}${note ? ' — ' + note : ''}`); }
};

function getJson(urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: urlPath }, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

async function main() {
  const exe = path.join(__dirname, '..', 'node_modules', 'electron', 'dist', 'electron.exe');
  const child = spawn(exe, ['.', `--remote-debugging-port=${PORT}`], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stderr.on('data', () => {});
  try {
    let targets = null;
    for (let i = 0; i < 60; i++) {
      await sleep(400);
      try { targets = await getJson('/json/list'); break; } catch (_) {}
    }
    const page = (targets || []).find((t) => t.type === 'page' && t.url.includes('index.html'));
    if (!page) throw new Error('page target not found');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0;
    const pending = new Map();
    const consoleErrors = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
      if (msg.method === 'Runtime.exceptionThrown') consoleErrors.push(JSON.stringify(msg.params.exceptionDetails).slice(0, 300));
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') consoleErrors.push(JSON.stringify(msg.params.args).slice(0, 300));
    };
    const send = (method, params = {}) => new Promise((res) => {
      const mid = ++id;
      pending.set(mid, res);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
    await send('Runtime.enable');
    const evaluate = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      const ex = (r.result && r.params && r.params.exceptionDetails) || (r.result && r.result && r.result.exceptionDetails);
      if (ex) throw new Error('eval: ' + (ex.exception && (ex.exception.description || ex.exception.value) || JSON.stringify(ex)).slice(0, 400));
      return r.result && r.result.result ? r.result.result.value : undefined;
    };
    const step = (n) => console.log(`\n-- ${n} --`);

    step('等待 App 就绪');
    let ready = false;
    for (let i = 0; i < 40; i++) {
      await sleep(500);
      ready = await evaluate(`!!(window.App && App.state && App.pages && App.api && App.api.phones)`).catch(() => false);
      if (ready) break;
    }
    if (!ready) throw new Error('App not ready');

    step('mock 连接态与机位配置');
    await evaluate(`(() => {
      App.state.connectedArm = { name: '臂A', uniqueId: 'U1' };
      App.state.slot = 1;
      App.state.cfg = { 图像中心: [345, 241.5], 触控笔中心: [295, 289.5], 键盘映射: { chars: {}, special: {}, pages: [] } };
      App.state.resW = 1080; App.state.resH = 2400;
      App.api.phones.write = (u, s, data) => { window.__writePayload = JSON.parse(JSON.stringify(data)); return Promise.resolve({ ok: true }); };
      App.run = (name, params) => { (window.__runs = window.__runs || []).push([name, params]); return Promise.resolve({ ok: true }); };
    })()`);
    await evaluate(`document.querySelector('.nav-item[data-page="kbconfig"]').click()`);
    await sleep(800);

    step('添加切页 + 输入页名（触发 change）');
    await evaluate(`document.querySelector('#btnKbcPageAdd').click()`);
    await sleep(150);
    await evaluate(`(() => {
      const name = document.querySelector('.kbc-page-name');
      name.value = '数字';
      name.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    ok('页名写回 pages[0].name', await evaluate(`App.state.cfg['键盘映射'].pages[0].name`) === '数字');

    // 真实鼠标序列：mousedown/mouseup/click
    const realClick = async (selExpr, fx, fy) => {
      if (selExpr) await evaluate(`(() => { const el = ${selExpr}; el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true})); el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true})); el.click(); })()`);
      await sleep(120);
      if (fx !== undefined) {
        await evaluate(`(() => {
          const c = document.querySelector('#kbCanvas');
          const r = c.getBoundingClientRect();
          const x = r.left + r.width * ${fx}, y = r.top + r.height * ${fy};
          c.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y, button: 0, bubbles: true }));
          c.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y, button: 0, bubbles: true }));
          c.dispatchEvent(new MouseEvent('click', { clientX: x, clientY: y, button: 0, bubbles: true }));
        })()`);
        await sleep(150);
      }
    };

    step('绑切换按钮 → 点画面 (0.1,0.8)');
    await realClick(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelectorAll('.kbc-page-krow .btn')[0]`, 0.1, 0.8);
    ok('switch 绑定', await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].switch)`) !== 'null',
      await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0])`));

    step('绑返回按钮 → 点画面 (0.9,0.8)');
    await realClick(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelectorAll('.kbc-page-krow .btn')[1]`, 0.9, 0.8);
    ok('back 绑定', await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].back)`) !== 'null',
      'switch=' + await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].switch)`) + ' back=' + await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].back)`));

    step('连续绑页内字符 1 / 2 / &');
    console.log('   canvas diag:', await evaluate(`(() => { const c = document.querySelector('#kbCanvas'); const r = c.getBoundingClientRect(); return JSON.stringify({ w: c.width, h: c.height, rw: Math.round(r.width), rh: Math.round(r.height), left: Math.round(r.left), top: Math.round(r.top), land: App.state.camLandscape, resW: App.state.resW, resH: App.state.resH, display: getComputedStyle(c).display, stageLive: document.querySelector('#kbStage').className }); })()`));
    for (const [i, ch] of ['1', '2', '&'].entries()) {
      await evaluate(`(() => {
        const pg = document.querySelectorAll('#kbcPages .kbc-page')[0];
        const inp = pg.querySelector('.kbc-char-input');
        inp.value = '${ch}';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      })()`);
      await realClick(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelector('.kbc-page-charrow .btn')`, 0.2 + i * 0.1, 0.7);
      console.log('   after bind', ch, await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].chars)`));
    }
    ok('三个页内字符全部绑定', await evaluate(`Object.keys(App.state.cfg['键盘映射'].pages[0].chars).length`) === 3,
      await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].chars)`));
    ok('chips 渲染 3 个', await evaluate(`document.querySelectorAll('#kbcPages .kbc-chip').length`) === 3);

    step('保存到机位 → payload 含 pages');
    await evaluate(`document.querySelector('#btnKbcSave').click()`);
    await sleep(400);
    ok('writePayload.pages 完整（3 字符 + switch/back）', await evaluate(`(() => {
      const p = (window.__writePayload && window.__writePayload['键盘映射'] && window.__writePayload['键盘映射'].pages) || [];
      return p.length === 1 && Object.keys(p[0].chars).length === 3 && Array.isArray(p[0].switch) && Array.isArray(p[0].back);
    })()`), await evaluate(`JSON.stringify((window.__writePayload||{}).['键盘映射']||{})`).catch(() => 'dump failed'));

    ok('无 kbconfig 相关 JS 异常', consoleErrors.filter((e) => e.includes('kbconfig') || e.includes('kbCanvas')).length === 0, consoleErrors.join(' | '));

    console.log(`\n== ${pass} passed, ${fail} failed ==`);
    process.exitCode = fail ? 1 : 0;
    try { await send('Page.close'); } catch (_) {}
    ws.close();
  } finally {
    child.kill();
  }
}
main().catch((e) => { console.error('FATAL', e); process.exit(2); });
