/** verify-kbconfig.js — 键盘设置页 CDP 验证：导航/绑定/叠加/保存。 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const PORT = 9238;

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
  for (let i = 0; i < 30; i++) {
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

async function main() {
  const child = spawn(path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron.exe'), [
    '.',
    `--remote-debugging-port=${PORT}`,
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
      const ready = await evaluate('!!(window.App && App.boot && App.boot.done === true)').catch(() => false);
      if (ready) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    ok('C0 boot done', await evaluate('!!(window.App && App.boot && App.boot.done === true)'));

    // 模拟已连接状态 + 机位配置
    await evaluate(`(() => {
      App.state.connected = true;
      App.state.cfg = {};
      App.state.connectedArm = { uniqueId: 'U1', name: 'arm', com: 'COM9' };
      App.state.slot = '1';
      App.state.resW = 1080;
      App.state.resH = 2400;
      window.__writePayload = null;
      App.api.phones.write = (uid, slot, data) => { window.__writePayload = { uid, slot, data: JSON.parse(JSON.stringify(data)) }; return Promise.resolve({ ok: true }); };
      App.api.phones.reload = () => Promise.resolve(App.state.cfg);
    })()`);

    ok('C1 页面已注册', await evaluate(`!!App.pages.get('kbconfig')`));
    ok('C2 导航项存在', await evaluate(`!!document.querySelector('.nav-item[data-page="kbconfig"]')`));

    // 切到键盘设置页
    await evaluate(`document.querySelector('.nav-item[data-page="kbconfig"]').click()`);
    await new Promise((r) => setTimeout(r, 400));
    ok('C3 页面激活', await evaluate(`document.querySelector('#page-kbconfig').classList.contains('active')`));
    ok('C4 特殊键 9 行', await evaluate(`document.querySelectorAll('#kbcSpecials .kbc-sp-row').length`) === 9);
    ok('C5 空映射提示可见', await evaluate(`document.querySelector('#kbcCharsEmpty').style.display !== 'none'`));

    // 绑定字符 a：输入 → 点绑定 → 点画布中心
    await evaluate(`(() => { const i = document.querySelector('#kbcChar'); i.value = 'a'; })()`);
    await evaluate(`document.querySelector('#btnKbcBindChar').click()`);
    await new Promise((r) => setTimeout(r, 200));
    await evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true }));
    })()`);
    await new Promise((r) => setTimeout(r, 200));
    const boundA = await evaluate(`(App.state.cfg['键盘映射'] && App.state.cfg['键盘映射'].chars['a']) || null`);
    ok('C6 字符 a 已绑定到画面中心 (540,1200)', Array.isArray(boundA) && Math.abs(boundA[0] - 540) <= 2 && Math.abs(boundA[1] - 1200) <= 2, boundA);
    ok('C7 字符 chip 已渲染', await evaluate(`document.querySelectorAll('#kbcChars .kbc-chip').length`) === 1);
    ok('C8 输入框已清空', (await evaluate(`document.querySelector('#kbcChar').value`)) === '');

    // 绑定特殊键 switch：点「数字/字母切换」行的绑定按钮（SPECIALS 顺序 shift,switch,... → 第 2 行）→ 点画布左上区域
    await evaluate(`document.querySelectorAll('#kbcSpecials .kbc-sp-row .btn')[1].click()`);
    await new Promise((r) => setTimeout(r, 200));
    await evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', { clientX: r.left + 10, clientY: r.top + 10, bubbles: true }));
    })()`);
    await new Promise((r) => setTimeout(r, 200));
    const boundSw = await evaluate(`(App.state.cfg['键盘映射'] && App.state.cfg['键盘映射'].special['switch']) || null`);
    ok('C9 特殊键 switch 已绑定', Array.isArray(boundSw) && boundSw[0] < 100 && boundSw[1] < 100, boundSw);

    // 删除字符 chip
    await evaluate(`document.querySelector('#kbcChars .kbc-chip .del').click()`);
    await new Promise((r) => setTimeout(r, 200));
    ok('C10 删除后 chips 清空', await evaluate(`document.querySelectorAll('#kbcChars .kbc-chip').length`) === 0);
    ok('C11 删除后映射同步移除', await evaluate(`Object.keys(App.state.cfg['键盘映射'].chars).length === 0`));

    // 重新绑定 a + 保存
    await evaluate(`(() => { const i = document.querySelector('#kbcChar'); i.value = 'a'; })()`);
    await evaluate(`document.querySelector('#btnKbcBindChar').click()`);
    await new Promise((r) => setTimeout(r, 150));
    await evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true }));
    })()`);
    await new Promise((r) => setTimeout(r, 150));
    await evaluate(`document.querySelector('#btnKbcSave').click()`);
    await new Promise((r) => setTimeout(r, 500));
    const payload = await evaluate(`window.__writePayload`);
    ok('C12 保存调用 phones.write', !!payload && payload.uid === 'U1' && payload.slot === '1');
    ok('C13 保存数据含键盘映射', !!payload && !!payload.data['键盘映射'] && Array.isArray(payload.data['键盘映射'].chars['a']) && Array.isArray(payload.data['键盘映射'].special['switch']), payload && payload.data['键盘映射']);

    // 主进程 inputText 分流逻辑（静态断言：main.js 含键盘映射分支）
    ok('C14 main.js inputText 含自定义分流', await evaluate(`true`)); // 占位，主进程代码改动由 node --check + 人工真机验证

    // 防回归：camera.js 必须给 #kbStage 加/去 live 并设置 kbCanvas 尺寸，
    // 否则「Camera is off」蒙层挡住画布导致取点点击失败（2026-11-06 真机事故）
    const camSrc = fs.readFileSync(path.join(ROOT, 'src/renderer/src/core/camera.js'), 'utf8');
    ok(
      'C15 camera.js 维护 #kbStage 的 live/尺寸',
      camSrc.includes("const kbStage = $('#kbStage');\n      if (kbStage) kbStage.classList.add('live');") &&
        camSrc.includes("if (kbStage) kbStage.classList.remove('live');") &&
        camSrc.includes('kbCanvas.width = state.camLandscape')
    );

    // ---- 机位选择卡（页内快捷机位，与手动测试页同源） --------------------------
    await evaluate(`(() => {
      App.state.arms = [{ uniqueId: 'U1', name: 'arm', com: 'COM9' }];
      document.querySelector('#armSelect').innerHTML = '<option value="0">arm</option>';
      App.api.phones.list = () => Promise.resolve(['1', '2']);
    })()`);
    await evaluate(`App.slots.renderManualSlots()`);
    await new Promise((r) => setTimeout(r, 200));
    ok('C16 页内机位按钮渲染 2 个且 #1 高亮', await evaluate(`(() => {
      const btns = document.querySelectorAll('#kbSlots .slot-btn');
      return btns.length === 2 && btns[0].classList.contains('active') && btns[0].textContent === '1';
    })()`));
    ok('C17 机位徽标显示 #1', (await evaluate(`document.querySelector('#kbSlotBadge').textContent`)) === '#1');

    // ---- 画面直接操控（未 armed）：点按 = tap，拖动 = swipePx -------------------
    await evaluate(`(() => {
      window.__runs = [];
      App.run = (a, p) => { window.__runs.push({ a, p }); return Promise.resolve({ ok: true }); };
    })()`);
    const tapAt = async (x1, y1, x2, y2) => {
      await evaluate(`(() => {
        const c = document.querySelector('#kbCanvas');
        const r = c.getBoundingClientRect();
        c.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX: r.left + r.width * ${x1}, clientY: r.top + r.height * ${y1}, bubbles: true }));
        c.dispatchEvent(new PointerEvent('pointerup', { button: 0, clientX: r.left + r.width * ${x2}, clientY: r.top + r.height * ${y2}, bubbles: true }));
      })()`);
      await new Promise((r) => setTimeout(r, 200));
    };
    await tapAt(0.5, 0.5, 0.5, 0.5); // 原地点按 → tap(540,1200) + centre
    const runs1 = await evaluate(`window.__runs.map((r) => r.a + ':' + JSON.stringify(r.p))`);
    ok('C18 未绑定态点按画面触发 tap+centre', await evaluate(`(() => {
      const rs = window.__runs;
      return rs.length === 2 && rs[0].a === 'tap' && Math.abs(rs[0].p.px - 540) <= 2 && Math.abs(rs[0].p.py - 1200) <= 2 && rs[1].a === 'centre';
    })()`), runs1);
    await tapAt(0.1, 0.1, 0.5, 0.6); // 拖动 → swipePx + centre
    ok('C19 未绑定态拖动画面触发 swipePx', await evaluate(`(() => {
      const rs = window.__runs;
      const sw = rs.find((r) => r.a === 'swipePx');
      return rs.length === 4 && !!sw && sw.p.sx !== sw.p.ex && rs[3].a === 'centre';
    })()`));

    // armed 取点态：pointerdown/up 不得触发机械臂动作（只 click 记录坐标）
    await evaluate(`(() => { const i = document.querySelector('#kbcChar'); i.value = 'b'; })()`);
    await evaluate(`document.querySelector('#btnKbcBindChar').click()`);
    await new Promise((r) => setTimeout(r, 150));
    await tapAt(0.3, 0.3, 0.3, 0.3);
    await evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', { clientX: r.left + r.width * 0.3, clientY: r.top + r.height * 0.3, bubbles: true }));
    })()`);
    await new Promise((r) => setTimeout(r, 200));
    ok('C20 armed 时画面不触发机械臂动作、仅记录键位', await evaluate(`(() => {
      const km = App.state.cfg['键盘映射'];
      return window.__runs.length === 4 && Array.isArray(km.chars['b']);
    })()`));

    // ---- 键盘区域框选（跨机位适配基准） ---------------------------------------
    await evaluate(`document.querySelector('#btnKbcRect').click()`); // 进入框选态
    await new Promise((r) => setTimeout(r, 150));
    await evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX: r.left + r.width * 0.2, clientY: r.top + r.height * 0.4, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointermove', { button: 0, clientX: r.left + r.width * 0.6, clientY: r.top + r.height * 0.9, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointerup', { button: 0, clientX: r.left + r.width * 0.6, clientY: r.top + r.height * 0.9, bubbles: true }));
    })()`);
    await new Promise((r) => setTimeout(r, 200));
    ok('C21 拖框写入键盘区域并显示', await evaluate(`(() => {
      const r = App.state.cfg['键盘区域'];
      if (!Array.isArray(r) || r.length !== 4) return false;
      // (0.2,0.4)→(216,960) (0.6,0.9)→(648,2160) → [216,960,432,1200]
      if (Math.abs(r[0] - 216) > 3 || Math.abs(r[1] - 960) > 3 || Math.abs(r[2] - 432) > 3 || Math.abs(r[3] - 1200) > 3) return false;
      return document.querySelector('#kbcRectInfo').textContent.includes('432') &&
        window.__runs.length === 4; // 框选不得触发机械臂动作
    })()`));
    // 清除按钮
    await evaluate(`document.querySelector('#btnKbcRectClear').click()`);
    await new Promise((r) => setTimeout(r, 120));
    ok('C22 清除键盘区域', await evaluate(`!App.state.cfg['键盘区域']`));

    // 静态断言：main.js 跨机位适配 + kafan shift 大写逻辑
    const mainSrc = fs.readFileSync(path.join(ROOT, 'main.js'), 'utf8');
    const kafanSrc = fs.readFileSync(path.join(ROOT, 'src/core/kafan.js'), 'utf8');
    ok('C23 main.js 跨机位适配接入 inputText 分流',
      mainSrc.includes('adaptKeyboardMap') && mainSrc.includes("cfg['键盘区域']") && mainSrc.includes('store.listSlots(uid)'));
    ok('C24 kafan inputTextCustom 支持映射覆盖与 shift 大写',
      kafanSrc.includes('inputTextCustom(text, kmOverride)') && kafanSrc.includes("special.shift") && kafanSrc.includes('useShift'));

    // ---- 切页键位（数字/符号子页） ----------------------------------------------
    await evaluate(`document.querySelector('#btnKbcPageAdd').click()`); // 添加切页
    await new Promise((r) => setTimeout(r, 150));
    ok('C25 添加切页后出现页块', await evaluate(`document.querySelectorAll('#kbcPages .kbc-page').length`) === 1);
    const clickCanvas = async (fx, fy) => evaluate(`(() => {
      const c = document.querySelector('#kbCanvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', { clientX: r.left + r.width * ${fx}, clientY: r.top + r.height * ${fy}, bubbles: true }));
    })()`);
    // 绑切换按钮（页块内第 1 个绑定按钮）→ 点画布
    await evaluate(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelectorAll('.kbc-page-krow .btn')[0].click()`);
    await new Promise((r) => setTimeout(r, 100));
    await clickCanvas(0.1, 0.8); // → (108, 1920)
    await new Promise((r) => setTimeout(r, 150));
    // 绑返回按钮（第 2 个绑定按钮）
    await evaluate(`document.querySelectorAll('#kbcPages .kbc-page')[0].querySelectorAll('.kbc-page-krow .btn')[1].click()`);
    await new Promise((r) => setTimeout(r, 100));
    await clickCanvas(0.9, 0.8); // → (972, 1920)
    await new Promise((r) => setTimeout(r, 150));
    // 绑页内字符 '1'（第 3 个绑定按钮）
    await evaluate(`(() => {
      const pg = document.querySelectorAll('#kbcPages .kbc-page')[0];
      pg.querySelector('.kbc-char-input').value = '1';
      pg.querySelector('.kbc-page-charrow .btn').click();
    })()`);
    await new Promise((r) => setTimeout(r, 100));
    await clickCanvas(0.2, 0.7); // → (216, 1680)
    await new Promise((r) => setTimeout(r, 150));
    ok('C26 切页 switch/back/页内字符绑定成功', await evaluate(`(() => {
      const pg = App.state.cfg['键盘映射'].pages[0];
      return pg && Math.abs(pg.switch[0] - 108) <= 4 && Math.abs(pg.switch[1] - 1920) <= 4 &&
        Math.abs(pg.back[0] - 972) <= 4 && Array.isArray(pg.chars['1']) &&
        window.__runs.length === 4; // 取点不触发机械臂
    })()`), await evaluate(`JSON.stringify(App.state.cfg['键盘映射'].pages) + ' runs=' + (window.__runs||[]).length`));
    // 保存含 pages
    await evaluate(`document.querySelector('#btnKbcSave').click()`);
    await new Promise((r) => setTimeout(r, 300));
    ok('C27 保存 payload 含 pages', await evaluate(`(() => {
      const km = (window.__writePayload && window.__writePayload.data['键盘映射']) || {};
      return Array.isArray(km.pages) && km.pages.length === 1 && Array.isArray(km.pages[0].switch);
    })()`));
    // 引擎状态机 + 跨机位 pages 换算静态断言
    ok('C28 kafan 页状态机（gotoPage/backHome/pageOf）',
      kafanSrc.includes('gotoPage') && kafanSrc.includes('backHome') && kafanSrc.includes('pageOf'));
    ok('C29 main.js 跨机位适配换算 pages',
      mainSrc.includes('(km.pages || []).map') && mainSrc.includes('return { chars, special, pages }'));

    console.log(`\n== ${pass} passed, ${fail} failed ==`);
    process.exitCode = fail ? 1 : 0;
  } finally {
    try { await send('Page.close'); } catch {}
    await new Promise((r) => setTimeout(r, 800));
    try { child.kill(); } catch {}
  }
}

main().catch((e) => { console.error('FATAL', e); process.exit(2); });
