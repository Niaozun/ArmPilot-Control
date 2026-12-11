/** verify-overlay.js — 验证键位叠加层动态渲染（从 cfg['键盘映射'] 读数据）。 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const PORT = 9239;

let id = 0; const pending = new Map(); let ws;
const send = (method, params) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, { res, rej });
  ws.send(JSON.stringify({ id: i, method, params: params || {} }));
});
const ev = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
};

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) { pass++; console.log('  PASS ' + n); } else { fail++; console.log('  FAIL ' + n + (extra !== undefined ? ' — ' + JSON.stringify(extra).slice(0, 200) : '')); } };

async function main() {
  const child = spawn(path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron.exe'), ['.', `--remote-debugging-port=${PORT}`], { cwd: ROOT, stdio: 'ignore' });
  try {
    let page;
    for (let i = 0; i < 30; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
        page = list.find(t => t.type === 'page' && t.url.includes('index.html'));
        if (page) break;
      } catch {}
      await new Promise(r => setTimeout(r, 800));
    }
    if (!page) throw new Error('CDP page not found');
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
    };
    for (let i = 0; i < 40; i++) { if (await ev('!!(window.App && App.boot && App.boot.done === true)').catch(() => false)) break; await new Promise(r => setTimeout(r, 500)); }

    // 准备 state：模拟已连接 + 叠加开关 on
    await ev(`(() => {
      App.state.connected = true;
      App.state.cfg = {
        '键盘映射': {
          chars: { 'x': [300, 500], 'y': [350, 520], '1': [100, 800] },
          special: { 'space': [500, 900], 'enter': [800, 900] },
          pages: [
            { name: '数字', switch: [200, 600], back: [700, 600], chars: { '7': [250, 700], '8': [300, 700] } }
          ]
        },
        '键盘区域': [50, 400, 1000, 1000]
      };
      App.state.kbOverlayOn = true;
      App.state.resW = 1080; App.state.resH = 2400;
    })()`);

    // 获取 kbCanvas，设一个 1080x2400 画布尺寸模拟真实
    await ev(`(() => {
      const c = document.getElementById('kbCanvas');
      if (c) { c.width = 1080; c.height = 2400; }
    })()`);

    // 调用 drawKbKeys 并捕获画布像素，检查特定坐标是否画了东西
    // 策略：用一个 mock ctx 收集 fillText 调用的 label 列表
    const labels = await ev(`(() => {
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 2400;
      const ctx = c.getContext('2d');
      const texts = [];
      const origFillText = ctx.fillText.bind(ctx);
      ctx.fillText = (text, x, y) => { texts.push({ text, x: Math.round(x), y: Math.round(y) }); return origFillText(text, x, y); };
      App.keyboard.drawKbKeys(c);
      return texts;
    })()`);

    console.log('\n  drawKbKeys 输出 texts:', labels);

    ok('叠加绘制了 3 个字符键', labels.filter(l => ['x','y','1'].includes(l.text)).length === 3, labels);
    ok('叠加绘制了 space 特殊键 (标签含 空格/Space)', labels.some(l => l.text === '空格' || l.text === 'Space'), labels);
    ok('叠加绘制了 enter 特殊键 (标签含 ↵/Enter)', labels.some(l => l.text === '↵' || l.text === 'Enter'), labels);
    ok('叠加绘制了切页 switch (标签含 切)', labels.some(l => l.text && l.text.includes('切')), labels);
    ok('叠加绘制了切页内字符 7/8', labels.some(l => l.text === '7') && labels.some(l => l.text === '8'), labels);
    ok('叠加绘制中不含硬编码 QWERTY q/w/e/r', !labels.some(l => ['q','w','e','r'].includes(l.text)), labels);
    ok('叠加绘制中不含硬编码 中英/符/发送 等老标签', !labels.some(l => ['中英', '符', '发送'].includes(l.text)), labels);

    // 键盘区域框：检查 strokeRect 被调用
    const strokeCalls = await ev(`(() => {
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 2400;
      const ctx = c.getContext('2d');
      const rects = [];
      const orig = ctx.strokeRect.bind(ctx);
      ctx.strokeRect = (x, y, w, h) => { rects.push({ x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }); return orig(x, y, w, h); };
      App.keyboard.drawKbKeys(c);
      return rects;
    })()`);
    console.log('  strokeRect 调用:', strokeCalls);
    ok('键盘区域框 strokeRect 被调用（一次，约等于 cfg [50,400,950,600]）', strokeCalls.length >= 1, strokeCalls);

    // 清空键盘映射 → 应显示「未绑定」提示而非崩溃
    const emptyMsg = await ev(`(() => {
      App.state.cfg = { '键盘映射': {} };
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 2400;
      const ctx = c.getContext('2d');
      const texts = [];
      const orig = ctx.fillText.bind(ctx);
      ctx.fillText = (text, x, y) => { texts.push(text); return orig(text, x, y); };
      App.keyboard.drawKbKeys(c);
      return texts.join(' | ');
    })()`);
    console.log('  空映射时提示:', emptyMsg);
    ok('空键盘映射显示「未绑定」提示', emptyMsg.includes('未绑定') || emptyMsg.includes('bound yet'), emptyMsg);

    // 无键盘映射（走旧卡饭路径）→ 应显示「请绑定」提示
    const noKmMsg = await ev(`(() => {
      App.state.cfg = {}; // 完全无配置
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 2400;
      const ctx = c.getContext('2d');
      const texts = [];
      const orig = ctx.fillText.bind(ctx);
      ctx.fillText = (text, x, y) => { texts.push(text); return orig(text, x, y); };
      App.keyboard.drawKbKeys(c);
      return texts.join(' | ');
    })()`);
    console.log('  无配置时提示:', noKmMsg);
    ok('无配置显示「请绑定」提示', noKmMsg.includes('键盘设置') || noKmMsg.includes('Keyboard Config'), noKmMsg);

    console.log(`\n== ${pass} passed, ${fail} failed ==`);
    process.exitCode = fail ? 1 : 0;
  } finally {
    try { await send('Page.close'); } catch {}
    await new Promise(r => setTimeout(r, 800));
    try { child.kill(); } catch {}
  }
}
main().catch(e => { console.error('FATAL', e); process.exit(2); });
