// 验证帮助页渲染 + 键盘设置章节存在 + 布局特殊键卡已移到右列
'use strict';
const http = require('http');
const PORT = 9245;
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
  let id = 0; const pending = new Map();
  ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Runtime.enable');
  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result && r.result.exceptionDetails) throw new Error('eval: ' + ((r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description) || JSON.stringify(r.result.exceptionDetails)).slice(0, 400));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  for (let i = 0; i < 40; i++) { await sleep(500); if (await ev(`!!(window.App && App.pages && App.i18n)`).catch(() => false)) break; }
  console.log('\n-- 帮助页：中文渲染 --');
  await ev(`App.i18n.setLang('zh'); document.querySelector('.nav-item[data-page="help"]').click()`);
  await sleep(600);
  const zhBody = await ev(`document.getElementById('helpBody').innerText`);
  ok('中文含键盘设置页章节', zhBody.includes('键盘设置页') && zhBody.includes('切页键位') && zhBody.includes('特殊键'));
  ok('中文含跨机位适配', zhBody.includes('键盘区域') && zhBody.includes('跨机位'));
  ok('中文准备章节不再强制卡饭', zhBody.includes('支持任意手机输入法'));
  console.log('\n-- 帮助页：英文渲染 --');
  await ev(`App.i18n.setLang('en')`);
  await sleep(600);
  const enBody = await ev(`document.getElementById('helpBody').innerText`);
  ok('英文含 Keyboard Config 章节', enBody.includes('Keyboard Config page') && enBody.includes('Page-switch keys'));
  ok('英文含 cross-slot', enBody.includes('cross-slot adaptation'));
  ok('英文准备章节不再强制 Kafan', enBody.includes('supports any phone IME'));
  console.log('\n-- 键盘设置页布局：特殊键卡位置 --');
  await ev(`document.querySelector('.nav-item[data-page="kbconfig"]').click()`);
  await sleep(500);
  // 特殊键卡应在第三列 manual-io 内（与字符键位卡 manual-side 同级不同列）
  const pos = await ev(`(() => {
    const s = document.getElementById('kbcSpecials').closest('.card');
    const inIo = !!s.closest('.manual-io');
    const inSide = !!s.closest('.manual-side');
    return JSON.stringify({ inIo, inSide });
  })()`);
  ok('特殊键卡位于第三列(manual-io)', pos === '{"inIo":true,"inSide":false}', pos);
  console.log(`\n== ${pass} passed, ${fail} failed ==`);
  process.exitCode = fail ? 1 : 0;
  ws.close();
}
main().catch((e) => { console.error('FATAL', e); process.exit(2); });
