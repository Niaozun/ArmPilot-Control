/**
 * pages/kbconfig.js — 键盘设置页（自定义输入法键位映射）。
 * 设计目标：替换内置的卡饭键盘布局预测，支持全球任意语言/输入法——
 * 用户逐字符绑定手机键盘上的点击位置（px），另绑定特殊键（数字/字母切换、空格、删除、回车、发送）。
 * 数据存到当前机位 cfg['键盘映射'] = { chars: {c:[x,y]}, special: {name:[x,y]} }，
 * 主进程 inputText 检测到非空映射时优先走自定义路径（src/core/kafan.js inputTextCustom）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;
  const { logLine } = App.log;
  const state = App.state;
  const t = (k) => App.i18n.t(k);
  const zh = () => App.i18n.lang === 'zh';

  // 特殊键（参考 Gboard 底行/功能键）：
  //   shift   大小写切换 —— 引擎遇到未单独绑定的大写字母时自动 shift+小写键
  //   switch  数字/字母页切换（?123 / ABC）
  //   symbols 符号页切换（=\< / 符）
  //   emoji   表情面板
  //   globe   键盘/语言切换（地球仪）
  //   space/delete/enter/send 常规键
  const SPECIALS = ['shift', 'switch', 'symbols', 'emoji', 'globe', 'space', 'delete', 'enter', 'send'];
  const SWIPE_DIST = 12; // cfg px：按下-拖动超过该距离判定为滑动（与脚本录制页一致）

  let armed = null; // { type: 'char'|'special', key: string } — 等待画面取点
  let pending = null; // { x, y } — 未 armed 时画面按下的起点（cfg px），松开时按位移判定 tap/swipe
  let rectArmed = false; // 框选键盘区域模式
  let rectStart = null; // { sx, sy } 拖框起点（stage DOM 坐标）

  // ---- 键盘区域（跨机位适配基准） ---------------------------------------------
  function getRect() {
    const r = state.cfg && state.cfg['键盘区域'];
    return Array.isArray(r) && r.length === 4 && r[2] > 0 && r[3] > 0 ? r : null;
  }

  function renderRect() {
    const r = getRect();
    $('#kbcRectInfo').textContent = r
      ? `x:${r[0]} y:${r[1]}  ${r[2]}×${r[3]} px`
      : t('kbc.rectNone');
  }

  function armRect() {
    if (!state.cfg) {
      toast(zh() ? '请先连接设备' : 'Connect first', 'warn');
      return;
    }
    rectArmed = !rectArmed;
    armed = null;
    $('#btnKbcRect').classList.toggle('armed', rectArmed);
    $('#btnKbcBindChar').classList.remove('armed');
    const hint = $('#kbcHint');
    hint.textContent = rectArmed
      ? zh()
        ? '在画面上按住并拖出键盘区域框'
        : 'Drag a box over the keyboard area on the image'
      : t('kbc.camHint');
    renderSpecials();
  }

  // ---- 数据 ----------------------------------------------------------------
  function getMap(create = true) {
    if (!state.cfg) return null;
    const m = state.cfg['键盘映射'];
    if (!m || typeof m !== 'object') {
      if (!create) return null;
      state.cfg['键盘映射'] = { chars: {}, special: {} };
    }
    const km = state.cfg['键盘映射'];
    if (!km.chars) km.chars = {};
    if (!km.special) km.special = {};
    if (!Array.isArray(km.pages)) km.pages = []; // 切页键位：[{name, switch:[x,y]|null, back:[x,y]|null, chars:{c:[x,y]}}]
    return km;
  }

  // ---- 渲染 ----------------------------------------------------------------
  function renderChars() {
    const box = $('#kbcChars');
    const m = getMap(false);
    const entries = m ? Object.entries(m.chars) : [];
    box.innerHTML = '';
    $('#kbcCharsEmpty').style.display = entries.length ? 'none' : '';
    for (const [ch, pos] of entries) {
      const chip = document.createElement('span');
      chip.className = 'kbc-chip';
      const b = document.createElement('b');
      b.textContent = ch === ' ' ? '␣' : ch;
      const p = document.createElement('span');
      p.className = 'pos';
      p.textContent = `${pos[0]},${pos[1]}`;
      const del = document.createElement('span');
      del.className = 'del';
      del.textContent = '✕';
      del.title = zh() ? '删除该键位' : 'Remove';
      del.addEventListener('click', () => {
        const km = getMap();
        if (!km) return;
        delete km.chars[ch];
        renderChars();
      });
      chip.appendChild(b); chip.appendChild(p); chip.appendChild(del);
      box.appendChild(chip);
    }
  }

  function renderSpecials() {
    const box = $('#kbcSpecials');
    const m = getMap(false);
    box.innerHTML = '';
    for (const name of SPECIALS) {
      const row = document.createElement('div');
      row.className = 'kbc-sp-row';
      const label = document.createElement('span');
      label.className = 'name';
      label.textContent = t('kbc.sp' + name[0].toUpperCase() + name.slice(1));
      const pos = document.createElement('span');
      pos.className = 'pos';
      const p = m && m.special[name];
      pos.textContent = p ? `${p[0]}, ${p[1]}` : '—';
      const btn = document.createElement('button');
      btn.className = 'btn ghost' + (armed && armed.type === 'special' && armed.key === name ? ' armed' : '');
      btn.textContent = t('kbc.bind');
      btn.addEventListener('click', () => arm({ type: 'special', key: name }, label.textContent));
      row.appendChild(label); row.appendChild(pos); row.appendChild(btn);
      box.appendChild(row);
    }
  }

  // ---- 切页键位（数字/符号等键盘子页，可自由添加） ------------------------------
  function renderPages() {
    const box = $('#kbcPages');
    const m = getMap(false);
    const pages = (m && m.pages) || [];
    box.innerHTML = '';
    pages.forEach((pg, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'kbc-page';
      // 头部：名称 + 删除
      const head = document.createElement('div');
      head.className = 'kbc-page-head';
      const name = document.createElement('input');
      name.className = 'kbc-page-name';
      name.value = pg.name || '';
      name.placeholder = (zh() ? '页 ' : 'Page ') + (i + 1);
      name.addEventListener('change', () => { pg.name = name.value.trim(); });
      const del = document.createElement('button');
      del.className = 'btn ghost kbc-page-del';
      del.textContent = '✕';
      del.title = zh() ? '删除该切页' : 'Remove page';
      del.addEventListener('click', () => {
        const km = getMap();
        if (!km) return;
        km.pages.splice(i, 1);
        renderPages();
      });
      head.appendChild(name); head.appendChild(del);
      wrap.appendChild(head);
      // 切换/返回按钮行
      const keyRow = (field, labelKey) => {
        const row = document.createElement('div');
        row.className = 'kbc-page-krow';
        const label = document.createElement('span');
        label.textContent = t(labelKey);
        const pos = document.createElement('span');
        pos.className = 'pt';
        const p = pg[field];
        pos.textContent = p ? `${p[0]},${p[1]}` : '—';
        const btn = document.createElement('button');
        const isArmed = armed && (armed.type === 'pageSwitch' || armed.type === 'pageBack') && armed.pageIdx === i &&
          ((armed.type === 'pageSwitch' && field === 'switch') || (armed.type === 'pageBack' && field === 'back'));
        btn.className = 'btn ghost' + (isArmed ? ' armed' : '');
        btn.textContent = t('kbc.bind');
        btn.addEventListener('click', () => arm({ type: field === 'switch' ? 'pageSwitch' : 'pageBack', pageIdx: i, key: field }, (pg.name || (zh() ? '页 ' : 'Page ') + (i + 1)) + '·' + t(labelKey)));
        row.appendChild(label); row.appendChild(pos); row.appendChild(btn);
        wrap.appendChild(row);
      };
      keyRow('switch', 'kbc.pageSwitch');
      keyRow('back', 'kbc.pageBack');
      // 页内字符绑定（与主页字符键位卡相同样式：输入框 + 主按钮 + chips）
      const crow = document.createElement('div');
      crow.className = 'row gap kbc-page-charrow';
      const input = document.createElement('input');
      input.className = 'kbc-char-input';
      input.maxLength = 1;
      input.placeholder = '1 / & / %';
      const isArmed = armed && armed.type === 'pageChar' && armed.pageIdx === i;
      const cbtn = document.createElement('button');
      cbtn.className = 'btn primary' + (isArmed ? ' armed' : '');
      cbtn.textContent = isArmed ? (zh() ? '取消绑定' : 'Cancel') : t('kbc.bind');
      cbtn.addEventListener('click', () => {
        const ch = input.value;
        if (!ch) {
          logLine('warn', '[kb] 页内绑定点击：输入框为空 (pageIdx=' + i + ')');
          toast(zh() ? '先在输入框里输入一个字符' : 'Type one character first', 'warn');
          return;
        }
        logLine('info', '[kb] 页内绑定点击 ch="' + ch + '" pageIdx=' + i);
        arm({ type: 'pageChar', pageIdx: i, key: ch }, ch);
      });
      crow.appendChild(input); crow.appendChild(cbtn);
      wrap.appendChild(crow);
      // 页内字符 chips
      const chips = document.createElement('div');
      chips.className = 'kbc-chips';
      for (const [ch, pos] of Object.entries(pg.chars || {})) {
        const chip = document.createElement('span');
        chip.className = 'kbc-chip';
        const b = document.createElement('b');
        b.textContent = ch;
        const p = document.createElement('span');
        p.className = 'pos';
        p.textContent = `${pos[0]},${pos[1]}`;
        const delc = document.createElement('span');
        delc.className = 'del';
        delc.textContent = '✕';
        delc.addEventListener('click', () => {
          delete pg.chars[ch];
          renderPages();
        });
        chip.appendChild(b); chip.appendChild(p); chip.appendChild(delc);
        chips.appendChild(chip);
      }
      wrap.appendChild(chips);
      box.appendChild(wrap);
    });
  }

  function renderAll() {
    renderChars();
    renderSpecials();
    renderPages();
    renderRect();
  }

  // ---- 绑定流程 -------------------------------------------------------------
  function arm(target, label) {
    if (!state.cfg) {
      toast(zh() ? '请先连接设备' : 'Connect first', 'warn');
      return;
    }
    rectArmed = false;
    rectStart = null;
    $('#btnKbcRect').classList.remove('armed');
    const same = armed && armed.type === target.type && armed.key === target.key && armed.pageIdx === target.pageIdx;
    armed = same ? null : target; // 再点一次取消
    updateHint(label);
    renderSpecials();
    renderPages();
    $('#btnKbcBindChar').classList.toggle('armed', !!(armed && armed.type === 'char'));
  }

  function updateHint(label) {
    const hint = $('#kbcHint');
    if (!armed) {
      hint.textContent = t('kbc.camHint');
      return;
    }
    hint.textContent = zh()
      ? `请在左侧手机键盘画面上，点击「${label}」键的位置`
      : `Tap the position of "${label}" on the phone-keyboard image.`;
  }

  function bindCanvas() {
    const c = $('#kbCanvas');
    const kbEvt = (e) => {
      const r = c.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * c.width,
        y: ((e.clientY - r.top) / r.height) * c.height,
      };
    };
    // 与手动测试页 mToCfg 一致：横屏显示时坐标旋回竖屏 cfg 坐标系
    const kbToCfg = (pt) =>
      state.camLandscape
        ? {
            x: Math.round((pt.y / c.height) * state.resW),
            y: Math.round((1 - pt.x / c.width) * state.resH),
          }
        : App.camera.canvasToCfg(pt, c);

    // armed 取点：click → 记录键位坐标（不动机械臂）
    c.addEventListener('click', (evt) => {
      if (!armed) return;
      const km = getMap();
      if (!km) return;
      const p = kbToCfg(kbEvt(evt));
      const px = [Math.round(p.x), Math.round(p.y)];
      logLine('info', '[kb] 画布取点 armed=' + armed.type + ' key=' + armed.key + ' px=' + px);
      // 坐标换算失败（画面未布局/相机未就绪时 rect 或 buffer 为 0）→ 拒绝写入无效坐标，
      // 保持 armed 让用户画面就绪后直接再点
      if (!isFinite(px[0]) || !isFinite(px[1])) {
        logLine('warn', '[kb] 取点坐标无效 NaN/Infinity，已拒绝');
        toast(zh() ? '取点失败：画面尚未就绪，请开启摄像头后再绑定' : 'Pick failed: view not ready — start the camera first', 'err');
        return;
      }
      if (armed.type === 'char') km.chars[armed.key] = px;
      else if (armed.type === 'special') km.special[armed.key] = px;
      else if (armed.type === 'pageSwitch') km.pages[armed.pageIdx].switch = px;
      else if (armed.type === 'pageBack') km.pages[armed.pageIdx].back = px;
      else if (armed.type === 'pageChar') {
        const pg = km.pages[armed.pageIdx];
        if (!pg.chars) pg.chars = {};
        pg.chars[armed.key] = px;
      }
      const doneLabel = armed.key;
      const wasPageChar = armed.type === 'pageChar';
      const pageIdx = armed.pageIdx;
      armed = null;
      updateHint();
      renderAll();
      $('#btnKbcBindChar').classList.remove('armed');
      $('#kbcChar').value = '';
      // 页内字符绑定后聚焦回本页输入框，方便连续添加下一个字符（与主页字符卡体验一致）
      if (wasPageChar) {
        const pg = document.querySelectorAll('#kbcPages .kbc-page')[pageIdx];
        const inp = pg && pg.querySelector('.kbc-char-input');
        if (inp) inp.focus();
      }
      toast((zh() ? '已绑定「' : 'Bound "') + doneLabel + (zh() ? `」→ ${px[0]},${px[1]}` : `" → ${px[0]},${px[1]}`), 'ok', 1800);
    });

    // 未 armed 时画面直接操控手机：点按 = tap，拖动 = swipePx，完成后回图像中心。
    // 用于先把输入框/键盘调出来，再进入绑定取点。
    const sel = () => $('#kbSelRect');
    c.addEventListener('pointermove', (e) => {
      const cfg = kbToCfg(kbEvt(e));
      $('#kbPxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      if (state.cfg) {
        const mm = App.camera.px2mmLocal(cfg.x, cfg.y);
        $('#kbMmLabel').textContent = 'MM: (' + mm[0].toFixed(1) + ', ' + mm[1].toFixed(1) + ')';
      }
      // 框选键盘区域：更新拖框显示
      if (rectStart) {
        const r = c.getBoundingClientRect();
        const cx = e.clientX - r.left;
        const cy = e.clientY - r.top;
        const d = sel();
        d.style.display = 'block';
        d.style.left = Math.min(rectStart.sx, cx) + 'px';
        d.style.top = Math.min(rectStart.sy, cy) + 'px';
        d.style.width = Math.abs(cx - rectStart.sx) + 'px';
        d.style.height = Math.abs(cy - rectStart.sy) + 'px';
      }
    });
    c.addEventListener('pointerleave', () => {
      $('#kbPxLabel').textContent = 'PX: (--, --)';
      $('#kbMmLabel').textContent = 'MM: (--, --)';
    });
    c.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (rectArmed) {
        const r = c.getBoundingClientRect();
        rectStart = { sx: e.clientX - r.left, sy: e.clientY - r.top };
        const d = sel();
        d.style.display = 'none';
        return;
      }
      if (armed) return;
      if (!App.requireConnected()) return;
      if (pending) return;
      const cfg = kbToCfg(kbEvt(e));
      pending = { x: cfg.x, y: cfg.y };
    });
    c.addEventListener('pointerup', async (e) => {
      if (e.button !== 0) return;
      // 框选落点：起止点换算到 cfg 坐标，规范化为 [x, y, w, h]
      if (rectArmed && rectStart) {
        const r = c.getBoundingClientRect();
        const from = kbToCfg({ x: (rectStart.sx / r.width) * c.width, y: (rectStart.sy / r.height) * c.height });
        const to = kbToCfg(kbEvt(e));
        const x = Math.min(from.x, to.x);
        const y = Math.min(from.y, to.y);
        const w = Math.abs(to.x - from.x);
        const h = Math.abs(to.y - from.y);
        rectStart = null;
        rectArmed = false;
        sel().style.display = 'none';
        $('#btnKbcRect').classList.remove('armed');
        updateHint();
        if (w >= 20 && h >= 20) {
          state.cfg['键盘区域'] = [x, y, w, h];
          renderRect();
          toast((zh() ? '键盘区域已框选 ' : 'Keyboard area set ') + `${x},${y} ${w}×${h}px` + (zh() ? '，记得保存到机位' : ' — save to slot'), 'ok', 2600);
        } else {
          toast(zh() ? '框选区域太小，请重试' : 'Area too small — drag a larger box', 'warn');
        }
        return;
      }
      if (armed) return;
      const p = pending;
      if (!p) return;
      pending = null;
      const up = kbToCfg(kbEvt(e));
      // 直接按起止点位移判定滑动：不依赖 pointermove 是否到达（快速拖动可能无 move 事件）
      if (Math.hypot(up.x - p.x, up.y - p.y) > SWIPE_DIST) {
        const r = await App.run('swipePx', { sx: p.x, sy: p.y, ex: up.x, ey: up.y });
        if (r !== null) await App.run('centre', {});
        return;
      }
      const r = await App.run('tap', { px: p.x, py: p.y });
      if (r !== null) await App.run('centre', {});
    });
  }

  // ---- 画面叠加：画出已绑定键位 + 键盘区域 -------------------------------------
  function registerOverlay() {
    App.camera.extraDraw.push((canvasEl, id) => {
      if (id !== 'kbCanvas') return;
      const m = getMap(false);
      if (!state.resW || !state.resH) return;
      const sx = canvasEl.width / state.resW;
      const sy = canvasEl.height / state.resH;
      const ctx = canvasEl.getContext('2d');
      ctx.save();
      // 键盘区域框
      const rect = getRect();
      if (rect) {
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(rect[0] * sx, rect[1] * sy, rect[2] * sx, rect[3] * sy);
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
        ctx.fillRect(rect[0] * sx, rect[1] * sy, rect[2] * sx, rect[3] * sy);
        ctx.fillStyle = '#22d3ee';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText('KB', rect[0] * sx + 3, rect[1] * sy - 3);
      }
      if (!m) { ctx.restore(); return; }
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const drawPt = (pos, label, color) => {
        const x = pos[0] * sx, y = pos[1] * sy;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.28;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.fillText(label, x, y - 12);
      };
      for (const [ch, pos] of Object.entries(m.chars)) drawPt(pos, ch === ' ' ? '␣' : ch, '#5eead4');
      for (const [name, pos] of Object.entries(m.special)) drawPt(pos, name, '#fbbf24');
      for (const pg of m.pages || []) {
        if (pg.switch) drawPt(pg.switch, '⇄', '#fb923c');
        if (pg.back) drawPt(pg.back, '↩', '#fb923c');
        for (const [ch, pos] of Object.entries(pg.chars || {})) drawPt(pos, ch, '#c084fc');
      }
      ctx.restore();
    });
  }

  // ---- 保存 / 测试 -----------------------------------------------------------
  async function save() {
    if (!state.cfg || !state.connectedArm) {
      toast(zh() ? '请先连接设备' : 'Connect first', 'warn');
      return;
    }
    // phone:write 成功返回 true（非 {ok}），失败会抛 IPC 异常——按 try/catch 判定
    try {
      await App.api.phones.write(state.connectedArm.uniqueId, state.slot, state.cfg);
      state.cfg = (await App.api.phones.reload(state.connectedArm.uniqueId, state.slot)) || state.cfg;
      toast(zh() ? '保存成功' : 'Saved', 'ok');
    } catch (e) {
      toast((zh() ? '保存失败: ' : 'Save failed: ') + (e.message || e), 'err');
    }
  }

  async function testType() {
    if (!App.requireConnected()) return;
    const text = $('#kbcTestText').value || '';
    if (!text) {
      toast(zh() ? '请输入要测试的文字' : 'Enter text to test', 'warn');
      return;
    }
    await App.api.arm.call('inputText', { text });
  }

  // ---- 初始化 ----------------------------------------------------------------
  function init() {
    $('#btnKbcBindChar').addEventListener('click', () => {
      const ch = $('#kbcChar').value;
      if (!ch) {
        toast(zh() ? '先在输入框里输入一个字符' : 'Type one character first', 'warn');
        return;
      }
      arm({ type: 'char', key: ch }, ch);
    });
    $('#btnKbcSave').addEventListener('click', save);
    $('#btnKbcTest').addEventListener('click', testType);
    $('#btnKbcRect').addEventListener('click', armRect);
    $('#btnKbcRectClear').addEventListener('click', () => {
      if (state.cfg) delete state.cfg['键盘区域'];
      renderRect();
      toast(zh() ? '键盘区域已清除，记得保存到机位' : 'Keyboard area cleared — save to slot', 'ok', 2200);
    });
    $('#btnKbcPageAdd').addEventListener('click', () => {
      const km = getMap();
      if (!km) {
        toast(zh() ? '请先连接设备' : 'Connect first', 'warn');
        return;
      }
      km.pages.push({ name: '', switch: null, back: null, chars: {} });
      renderPages();
    });
    // 页内/全局切换机位后：取消未完成的取点/框选，按新机位 cfg 刷新键位显示
    document.addEventListener('app:slot-changed', () => {
      armed = null;
      pending = null;
      rectArmed = false;
      rectStart = null;
      $('#btnKbcRect').classList.remove('armed');
      updateHint();
      renderAll();
    });
    bindCanvas();
    registerOverlay();
    renderAll();
  }

  init();
  App.pages.register('kbconfig', {
    onShow() {
      App.slots.renderManualSlots();
      App.slots.updateManualStatus();
      renderAll();
    },
    onConnected() {
      App.slots.renderManualSlots();
      App.slots.updateManualStatus();
      renderAll();
    },
    onLang: renderAll,
  });
})();
