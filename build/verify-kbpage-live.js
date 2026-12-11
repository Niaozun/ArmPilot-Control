// 真机式实测：开真相机 + Input domain 真实鼠标事件，复现切页页内字符绑定
'use strict';
const http = require('http');
const PORT = 9243;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (n, c, note) => { if (c) { pass++; console.log('  PASS ' + n); } else { fail++; console.log('  FAIL ' + n + (note ? ' — ' + note : '')); } };

function getJson(p) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (r) => {
      let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function main() {
  let targets = null;
  for (let i = 0; i < 40; i++) { await sleep(400); try { targets = await getJson('/json/list'); break; } catch (_) {} }
  const page = (targets || []).find((t) => t.type === 'page' && t.url.includes('index.html'));
  if (!page) throw new Error('page not found');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const errs = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || '').slice(0, 250));
  };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Runtime.enable');
  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    const ex = r.result && r.result.exceptionDetails;
    if (ex) throw new Error('eval: ' + (ex.exception && ex.exception.description || JSON.stringify(ex)).slice(0, 400));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  // 真实鼠标点击（视口坐标）
  const mouseClick = async (x, y) => {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await sleep(30);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    await sleep(150);
  };
  // 点元素中心
  const clickEl = async (sel) => {
    const box = await ev(`(() => { const el = ${sel}; if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    if (!box) throw new Error('element not found: ' + sel);
    await mouseClick(box.x, box.y);
  };

  console.log('\n-- 等待 App 就绪 --');
  let ready = false;
  for (let i = 0; i < 40; i++) { await sleep(500); ready = await ev(`!!(window.App && App.state && App.pages && App.api && App.api.phones)`).catch(() => false); if (ready) break; }
  if (!ready) throw new Error('App not ready');

  console.log('\n-- 开真相机（dashboard 页）--');
  await ev(`document.querySelector('.nav-item[data-page="dashboard"]').click()`);
  await sleep(400);
  await ev(`(() => { const b = document.querySelector('#btnCamToggle'); if (b && !App.state.camOn) b.click(); })()`);
  await sleep(2500);
  const camOn = await ev(`!!App.state.camOn`);
  console.log('   camOn =', camOn);

  console.log('\n-- mock 连接态（不连真机械臂）--');
  await ev(`(() => {
    App.state.connectedArm = { name: '臂A', uniqueId: 'U1' };
    App.state.slot = 1;
    App.state.cfg = { 图像中心: [345, 241.5], 触控笔中心: [295, 289.5], 键盘映射: { chars: {}, special: {}, pages: [] } };
    App.api.phones.write = (u, s, data) => { window.__wp = JSON.parse(JSON.stringify(data)); return Promise.resolve({ ok: true }); };
    App.run = (n, p) => { (window.__runs = window.__runs || []).push([n, p]); return Promise.resolve({ ok: true }); };
  })()`);

  console.log('\n-- 进键盘设置页 + 添加切页 --');
  await ev(`document.querySelector('.nav-item[data-page="kbconfig"]').click()`);
  await sleep(1000);
  console.log('   kbStage:', await ev(`(() => { const s = document.querySelector('#kbStage'); const c = document.querySelector('#kbCanvas'); const r = c.getBoundingClientRect(); return JSON.stringify({ stageCls: s.className, live: s.classList.contains('live'), cw: c.width, rw: Math.round(r.width), rh: Math.round(r.height) }); })()`));
  await clickEl(`document.querySelector('#btnKbcPageAdd')`);
  ok('切页已添加', await ev(`(App.state.cfg['键盘映射'].pages||[]).length`) === 1);

  console.log('\n-- 真实鼠标绑页内字符 "1"（真实键盘键入）--');
  // 1. 真实键盘键入字符到输入框
  await clickEl(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelector('.kbc-char-input')`);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: '1', text: '1' });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: '1' });
  await sleep(120);
  console.log('   输入框值 =', await ev(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelector('.kbc-char-input').value`));
  // 2. 真实鼠标点「绑定位置」
  await clickEl(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelector('.kbc-page-charrow .btn')`);
  const armed = await ev(`(() => { const b = document.querySelectorAll('#kbcPages .kbc-page')[0].querySelector('.kbc-page-charrow .btn'); return b.textContent + '|' + b.className; })()`);
  console.log('   绑定按钮状态:', armed);
  // 3. 真实鼠标点画布中心偏下
  const cbox = await ev(`(() => { const r = document.querySelector('#kbCanvas').getBoundingClientRect(); return { x: r.left + r.width * 0.3, y: r.top + r.height * 0.7 }; })()`);
  await mouseClick(cbox.x, cbox.y);
  const chars = await ev(`JSON.stringify(App.state.cfg['键盘映射'].pages[0].chars)`);
  console.log('   chars =', chars);
  ok('页内字符 "1" 绑定成功', await ev(`Array.isArray(App.state.cfg['键盘映射'].pages[0].chars['1'])`), 'chars=' + chars);
  ok('无异常', errs.length === 0, errs.join('|'));

  console.log(`\n== ${pass} passed, ${fail} failed ==`);
  process.exitCode = fail ? 1 : 0;
  ws.close();
}
main().catch((e) => { console.error('FATAL', e); process.exit(2); });
