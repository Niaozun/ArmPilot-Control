/** verify-savedepth.js — 验证手动保存：落笔高度自定义值写入 cfg + 保存后机位编号出现。 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const PORT = 9239;

let id = 0;
const pendingCalls = new Map();
let ws;

function send(method, params) {
  return new Promise((resolve, reject) => {
    const msgId = ++id;
    pendingCalls.set(msgId, { resolve, reject });
    ws.send(JSON.stringify({ id: msgId, method, params: params || {} }));
  });
}
async function evaluate(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
async function connectCdp() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page' && t.url.includes('index.html'));
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error('CDP not reachable');
}

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const child = spawn(path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron.exe'), [
    '.', `--remote-debugging-port=${PORT}`,
  ], { cwd: ROOT, stdio: 'ignore' });

  try {
    const wsUrl = await connectCdp();
    ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (msg.id && pendingCalls.has(msg.id)) {
        const { resolve, reject } = pendingCalls.get(msg.id);
        pendingCalls.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    };
    for (let i = 0; i < 40; i++) {
      if (await evaluate('!!(window.App && App.boot && App.boot.done === true)').catch(() => false)) break;
      await sleep(500);
    }
    ok('S0 boot done', await evaluate('!!(window.App && App.boot && App.boot.done === true)'));

    // 模拟已连接 + 有效机位配置；写入/列表接口用桩
    await evaluate(`(() => {
      App.state.connected = true;
      App.state.slot = '1';
      App.state.resW = 1080;
      App.state.resH = 2400;
      App.state.arms = [{ uniqueId: 'U1', name: 'arm', com: 'COM9' }];
      App.state.connectedArm = App.state.arms[0];
      const sel = document.querySelector('#armSelect');
      if (sel && !sel.options.length) { const o = document.createElement('option'); o.value = '0'; o.textContent = 'arm'; sel.appendChild(o); }
      if (sel) sel.value = '0';
      App.state.cfg = {
        '资源号': 1148, '触控笔中心': [46.1, 129.2], '图像中心': [98.1, 81.2],
        '触控笔可控区最左侧位置___': 12, '触控笔可控区最顶部位置___': 45,
        '触控笔可控区最右侧位置___': 81.2, '触控笔可控区最底部位置___': 999,
        '标尺卡宽高像素': [147, 148], '触控笔下降距离_': [4.5, 5]
      };
      window.__writePayload = null;
      window.__slotList = [];
      App.api.phones.write = (uid, slot, data) => {
        window.__writePayload = { uid, slot, data: JSON.parse(JSON.stringify(data)) };
        if (!window.__slotList.includes(String(slot))) window.__slotList.push(String(slot));
        return Promise.resolve({ ok: true });
      };
      App.api.phones.reload = () => Promise.resolve(App.state.cfg);
      App.api.phones.list = () => Promise.resolve(window.__slotList.slice());
      App.api.globalCal = App.api.globalCal || {};
      App.api.globalCal.read = () => Promise.resolve(null);
      App.pages.get('dashboard').fillFormsFromCfg();
    })()`);

    // 必填项在 fillFormsFromCfg 后应有值；补一次确保非 0
    await evaluate(`(() => {
      const set = (id, v) => { const el = document.querySelector('#' + id); if (el) el.value = v; };
      set('f_hco', 1148); set('f_penX', 46.1); set('f_penY', 129.2);
      set('f_imgX', 98.1); set('f_imgY', 81.2);
      set('f_rL', 12); set('f_rT', 45); set('f_rR', 81.2); set('f_rB', 999);
      set('f_rulerW', 147); set('f_rulerH', 148);
    })()`);

    // --- 用例1：自定义落笔高度 12 → 保存应写 [12,12] ---
    await evaluate(`(() => {
      const el = document.querySelector('#depthManual');
      el.value = '12';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await evaluate(`document.querySelector('#btnSaveCfg').click()`);
    await sleep(900);
    const payload = await evaluate('window.__writePayload && window.__writePayload.data["触控笔下降距离_"]');
    ok('S1 自定义落笔高度写入 cfg = [12,12]', JSON.stringify(payload) === '[12,12]', payload);

    // --- 用例2：保存后机位编号出现在 Phone slot 行 ---
    const chips = await evaluate(`Array.from(document.querySelectorAll('#slotBtns .slot-btn')).map(b => b.textContent)`);
    ok('S2 保存后出现机位编号按钮', Array.isArray(chips) && chips.includes('1'), chips);
    const active = await evaluate(`(document.querySelector('#slotBtns .slot-btn.active') || {}).textContent`);
    ok('S3 保存后当前机位高亮', String(active) === '1', active);

    // --- 用例3：点击预设 6.5 → 保存应写 [6.5,6.5] ---
    await evaluate(`(() => {
      const b = document.querySelector('#depthInput .seg-btn[data-v="6.5"]');
      b.click();
    })()`);
    await evaluate(`document.querySelector('#btnSaveCfg').click()`);
    await sleep(900);
    const payload2 = await evaluate('window.__writePayload && window.__writePayload.data["触控笔下降距离_"]');
    ok('S4 预设落笔高度写入 cfg = [6.5,6.5]', JSON.stringify(payload2) === '[6.5,6.5]', payload2);

    // --- 用例4：重载后自定义值回填到输入框 ---
    await evaluate(`(() => {
      App.state.cfg['触控笔下降距离_'] = [12, 12];
      App.pages.get('dashboard').fillFormsFromCfg();
    })()`);
    const back = await evaluate(`document.querySelector('#depthManual').value`);
    ok('S5 读取 cfg[12,12] 回填自定义输入框', String(back) === '12', back);
  } finally {
    try { child.kill(); } catch {}
  }
  console.log(`\n== ${pass} passed, ${fail} failed ==`);
  process.exitCode = fail ? 1 : 0;
}
main().catch((e) => { console.error('ERROR', e); process.exitCode = 1; });
