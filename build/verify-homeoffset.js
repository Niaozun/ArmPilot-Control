/**
 * verify-homeoffset.js — HOME 偏移全自动化（2026-11-05）的端到端验证。
 * 断言：
 *  A1 写入两中心差值有效的机位 → config.json 自动学习 homeOffset
 *  A2 再写入差值无效的机位（两中心相等）→ 已存 homeOffset 不被清零
 *  A3 global:apply 不带 homeOffset → 保留已存值，且机位图像中心按该偏移重算
 *  A4 修改触控笔中心后保存 → homeOffset 跟随变更（用户核心诉求）
 * 结束后删除 E2E-HOOK-TEST 目录，不污染真实机位数据。
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const ROOT = path.join(__dirname, '..');
const PORT = 9234;
const TEST_ARM = 'E2E-HOOK-TEST';
const ARM_DIR = path.join(ROOT, 'me_config', TEST_ARM);

let passed = 0, failed = 0;
function ok(name, cond, extra) {
  if (cond) { passed++; console.log('PASS', name); }
  else { failed++; console.log('FAIL', name, extra == null ? '' : JSON.stringify(extra)); }
}

async function connectCdp(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page' && t.url.includes('index.html'));
      if (page) return page.webSocketDebuggerUrl;
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('CDP not reachable');
}

async function main() {
  // 干净起点
  fs.rmSync(ARM_DIR, { recursive: true, force: true });

  const child = spawn(path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron.exe'), [
    '.',
    `--remote-debugging-port=${PORT}`,
  ], { cwd: ROOT, stdio: 'ignore' });

  try {
    const wsUrl = await connectCdp(PORT);
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    let id = 0;
    const pend = new Map();
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
    };
    const send = (method, params) => new Promise((res) => {
      const mid = ++id;
      pend.set(mid, res);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
    const evaluate = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
      return r.result && r.result.result ? r.result.result.value : undefined;
    };

    await send('Page.enable');
    for (let i = 0; i < 40; i++) {
      const ready = await evaluate('!!(window.App && App.pages && App.pages.get("dashboard") && App.api)');
      if (ready) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    ok('A0 boot done', await evaluate('!!(window.App && App.api && App.api.phones && App.api.phones.write)'));

    // A1: 写入差值有效机位 → 自动学习
    await evaluate(`App.api.phones.write(${JSON.stringify(TEST_ARM)}, '9', {
      '图像中心': [200, 200], '触控笔中心': [150, 250],
      '触控笔宽高极限位置': [499, 499], '屏幕宽高': [200, 400]
    })`);
    let g = await evaluate(`App.api.globalCal.read(${JSON.stringify(TEST_ARM)})`);
    ok('A1 机位保存自动学习 homeOffset=[50,-50]',
      g && Array.isArray(g.homeOffset) && g.homeOffset[0] === 50 && g.homeOffset[1] === -50, g && g.homeOffset);

    // A2: 差值无效（两中心相等）→ 不清零
    await evaluate(`App.api.phones.write(${JSON.stringify(TEST_ARM)}, '9', {
      '图像中心': [150, 250], '触控笔中心': [150, 250],
      '触控笔宽高极限位置': [499, 499], '屏幕宽高': [200, 400]
    })`);
    g = await evaluate(`App.api.globalCal.read(${JSON.stringify(TEST_ARM)})`);
    ok('A2 差值无效时保留已存 homeOffset',
      g && g.homeOffset[0] === 50 && g.homeOffset[1] === -50, g && g.homeOffset);

    // A3: 全局保存不带 homeOffset → 保留已存值并重算机位图像中心
    await evaluate(`App.api.phones.write(${JSON.stringify(TEST_ARM)}, '9', {
      '图像中心': [200, 200], '触控笔中心': [150, 250],
      '触控笔宽高极限位置': [499, 499], '屏幕宽高': [200, 400], '图像中心像素': [300, 300]
    })`);
    const applyRes = await evaluate(`App.api.globalCal.apply(${JSON.stringify(TEST_ARM)}, {
      env: [400, 400], imgPx: [300, 300], penMm: [150, 250], ruler: [289, 285]
    })`);
    ok('A3a global:apply ok', applyRes && applyRes.ok === true, applyRes);
    g = await evaluate(`App.api.globalCal.read(${JSON.stringify(TEST_ARM)})`);
    ok('A3b 全局保存后 homeOffset 保持 [50,-50]',
      g && g.homeOffset[0] === 50 && g.homeOffset[1] === -50, g && g.homeOffset);
    const slot9 = await evaluate(`App.api.phones.reload(${JSON.stringify(TEST_ARM)}, '9').then(c => ({ ic: c['图像中心'], pc: c['触控笔中心'] }))`);
    ok('A3c 机位图像中心按偏移重算（ic - pc = [50,-50]）',
      slot9 && Math.abs(slot9.ic[0] - slot9.pc[0] - 50) < 0.2 && Math.abs(slot9.ic[1] - slot9.pc[1] + 50) < 0.2, slot9);

    // A4: 只改触控笔中心 → 偏移跟随（用户核心诉求）
    await evaluate(`App.api.phones.write(${JSON.stringify(TEST_ARM)}, '9', {
      '图像中心': [200, 200], '触控笔中心': [140, 240],
      '触控笔宽高极限位置': [400, 400], '屏幕宽高': [200, 400]
    })`);
    g = await evaluate(`App.api.globalCal.read(${JSON.stringify(TEST_ARM)})`);
    ok('A4 修改触控笔中心 → homeOffset 自动变为 [60,-40]',
      g && g.homeOffset[0] === 60 && g.homeOffset[1] === -40, g && g.homeOffset);

    try { await send('Page.close'); } catch (_) {}
    try { ws.close(); } catch (_) {}
  } finally {
    try { process.platform === 'win32' && spawn('taskkill', ['/PID', String(child.pid), '/T', '/F']); } catch (_) {}
    // 清理测试目录
    try { fs.rmSync(ARM_DIR, { recursive: true, force: true }); } catch (_) {}
  }

  console.log(`\n== ${passed} passed, ${failed} failed ==`);
  process.exit(failed ? 1 : 0);
}

main().catch((e) => {
  try { fs.rmSync(ARM_DIR, { recursive: true, force: true }); } catch (_) {}
  console.error('FATAL', e);
  process.exit(2);
});
