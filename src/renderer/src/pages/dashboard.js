/**
 * pages/dashboard.js — 仪表盘页（P2 实装）。
 * 行为等价复刻 app.decoded.js：手势/方向键/触控笔、区域与取点工具、
 * 机位配置表单与保存/重载、全局标定卡、批量生成、AI 自动配置机位卡（部分）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$ } = App.dom;
  const state = App.state;
  const api = App.api;
  const t = (k) => App.i18n.t(k);
  const zh = () => App.i18n.lang === 'zh';
  const toast = (m, ty, ms) => App.dom.toast(m, ty, ms);
  const logLine = (lv, m) => App.log.logLine(lv, m);
  const run = (a, p, ok) => App.run(a, p, ok);
  const requireConnected = () => App.requireConnected();
  const stage = $('#camStage');

  // ===== 手势按钮（2429-2463）=====
  const GESTURES = [
    ['#gHome', 'home', null, 'Home'],
    ['#gPull', 'pullDown', '下拉起点', 'Pull-down'],
    ['#gSwipeB', 'swipeB', '上划起点', 'Swipe up'],
    ['#gSwipeT', 'swipeT', '下划起点', 'Swipe down'],
    ['#gSwipeR', 'swipeL', '左划起点', 'Swipe left'],
    ['#gSwipeL', 'swipeR', '右划起点', 'Swipe right'],
  ];
  GESTURES.forEach(([sel, action, startKey, label]) => {
    $(sel).addEventListener('click', () => {
      if (!requireConnected()) return;
      const params = {};
      if (startKey && state.cfg) {
        const s = state.cfg['划动起点'] && state.cfg['划动起点'].竖屏 ? state.cfg['划动起点'].竖屏[startKey] : null;
        if (Array.isArray(s) && s[0] && s[1]) { params.x = s[0]; params.y = s[1]; }
      }
      run(action, params, label + ' done');
    });
  });
  $('#btnStop')?.addEventListener('click', async () => {
    await api.arm.call('stop');
    toast('Abort requested', 'warn', 1600);
  });

  // ===== seg-group 通用（2688-2710）=====
  $$('.seg-group').forEach((g) => g.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn || !g.contains(btn)) return;
    g.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
  }));
  function segValue(id) {
    const el = $('#' + id + ' .seg-btn.active');
    return el ? el.dataset.v : '';
  }

  // ===== 触控笔下降深度（2711-2738）=====
  const DEPTH_MAX = 15;
  function depthValue() {
    const el = $('#depthManual');
    const v = el ? parseFloat(el.value) : NaN;
    if (Number.isFinite(v) && v > 0) return Math.min(v, DEPTH_MAX);
    return segValue('depthInput');
  }
  const depthManualEl = $('#depthManual');
  if (depthManualEl) {
    const clampDepth = () => {
      const v = parseFloat(depthManualEl.value);
      if (!Number.isFinite(v)) return;
      if (v > DEPTH_MAX) depthManualEl.value = String(DEPTH_MAX);
      else if (v <= 0) depthManualEl.value = '';
    };
    depthManualEl.addEventListener('input', () => {
      clampDepth();
      $$('#depthInput .seg-btn').forEach((b) => b.classList.remove('active'));
    });
    depthManualEl.addEventListener('change', clampDepth);
    const depthGroup = $('#depthInput');
    if (depthGroup) {
      depthGroup.addEventListener('click', (e) => {
        if (e.target.closest('.seg-btn')) depthManualEl.value = '';
      });
    }
  }

  // ===== 方向键（2739-2781）=====
  $$('.btn.dp').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const step = parseFloat(segValue('stepSel'));
      const dx = +btn.dataset.dx * step;
      const dy = +btn.dataset.dy * step;
      const pos = state.lastPos || { x: 0, y: 0 };
      const x = Math.round((pos.x + dx) * 10) / 10;
      const y = Math.round((pos.y + dy) * 10) / 10;
      const r = await run('move', { x, y });
      if (r !== false && r !== null) {
        state.lastPos = { x, y };
        $('#posX').textContent = x.toFixed(1);
        $('#posY').textContent = y.toFixed(1);
      }
    });
  });
  $('#btnClickHere').addEventListener('click', () => {
    if (!requireConnected()) return;
    const pos = state.lastPos || { x: 0, y: 0 };
    return run('click', { x: pos.x, y: pos.y, di: parseFloat(depthValue()) || null }, 'Click done');
  });
  $('#btnPenDown').addEventListener('click', () => requireConnected() && run('penDown', { di: parseFloat(depthValue()) || null }, 'Pen down'));
  $('#btnPenUp').addEventListener('click', () => requireConnected() && run('penUp', {}, 'Pen up'));
  $('#depthInput').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    const v = parseFloat(btn.dataset.v);
    if (!Number.isFinite(v)) return;
    $('#f_dropMin').value = v;
    $('#f_dropMax').value = v;
  });

  // ===== 连点 / 自定义滑动（2825-2876）=====
  $('#btnMulClick').addEventListener('click', () => {
    if (!requireConnected()) return;
    const intv = Math.max(0, +$('#mulIntv').value || 0);
    return run('mulClick', {
      px: +$('#mulX').value,
      py: +$('#mulY').value,
      count: +$('#mulCount').value,
      intv: [intv, intv],
      posOffset: +$('#mulJitter').value,
    }, 'Repeated tap finished');
  });
  $('#btnSwipeCustom').addEventListener('click', () => {
    if (!requireConnected()) return;
    const parse = (s) => s.split(/[,\s]+/).filter(Boolean).map(Number);
    const from = parse($('#swFrom').value);
    const to = parse($('#swTo').value);
    if (from.length < 2 || to.length < 2) return toast('Invalid coordinates', 'warn');
    return run('swipeCustom', {
      start: from.slice(0, 2),
      end: to.slice(0, 2),
      numberList: +$('#swPoints').value || 50,
      type: +$('#swType').value,
      cbb: +$('#swCbb').value || 0,
      delay: 0.5,
    }, 'Swipe finished');
  });

  // ===== 区域/取点工具按钮（4775-4809）=====
  $$('.btn.tool[data-rect]').forEach((btn) => {
    btn.addEventListener('click', () => armTool(btn, 'rect:' + btn.dataset.rect));
  });
  $$('.btn.tool[data-cap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cap === '图像中心' && !globalCalReady(state.gcalLast)) {
        toast(t('global.needCalibFirst'), 'warn', 4600);
        $('#gBtnImg').classList.add('flash');
        setTimeout(() => $('#gBtnImg').classList.remove('flash'), 1600);
        return;
      }
      armTool(btn, 'pick:' + btn.dataset.cap);
      showCapInfo(btn.dataset.cap);
    });
  });
  $$('.btn.tool[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => armTool(btn, 'pick:' + btn.dataset.pick));
  });
  $$('.btn.tool[data-start]').forEach((btn) => {
    btn.addEventListener('click', () => armTool(btn, 'start:' + btn.dataset.start));
  });

  // ===== armTool / disarmTool（4810-4878）=====
  function armTool(btn, mode) {
    if (state.armedBtn === btn) { disarmTool(); return; }
    if (state.armedBtn) state.armedBtn.classList.remove('armed');
    state.armedBtn = btn;
    state.camMode = mode;
    btn.classList.add('armed');
    if (mode.startsWith('rect:')) {
      $('#calibHint').textContent = t('calib.hint') + ' → ' + t('cam.hint');
      hideCapInfo();
      showRectInfo(mode.slice(5));
      $$('.nav-item').forEach((n) => n.classList.remove('active'));
      $('.nav-item[data-page="dashboard"]').classList.add('active');
      $$('.page').forEach((p) => p.classList.remove('active'));
      $('#page-dashboard').classList.add('active');
    } else {
      hideRectInfo();
      if (btn.dataset.pick) hideCapInfo();
    }
    stage.classList.add('picking');
    const banner = mode.startsWith('rect:') ? t('calib.hint') + ' → ' + t('cam.hint') : t('calib.pick') + ': ' + btn.textContent.trim();
    $('#pickBanner').textContent = banner;
  }
  function disarmTool() {
    if (state.armedBtn) state.armedBtn.classList.remove('armed');
    state.armedBtn = null;
    state.camMode = 'tap';
    hideRectInfo();
    stage.classList.remove('picking');
    $('#pickBanner').textContent = '';
  }

  // ===== 矩形信息面板（4879-4965）=====
  function showRectInfo(field) {
    const box = $('#rectInfo');
    box.classList.add('active');
    box.querySelectorAll('.rect-info-pane').forEach((p) => p.classList.toggle('show', p.dataset.info === field));
    refreshRectInfo(field);
  }
  function hideRectInfo() {
    const box = $('#rectInfo');
    if (!box) return;
    box.classList.remove('active');
    box.querySelectorAll('.rect-info-pane').forEach((p) => p.classList.remove('show'));
  }
  function refreshRectInfo(field) {
    if (!state.cfg) return;
    const setB = (dim, val) => {
      const n = document.querySelector('#rectInfo [data-dim="' + dim + '"]');
      if (n) n.textContent = val;
    };
    if (field === '标尺卡宽高像素') {
      const d = state.cfg['标尺卡宽高像素'] || [0, 0];
      if ($('#f_rulerW')) $('#f_rulerW').value = d[0] || 0;
      if ($('#f_rulerH')) $('#f_rulerH').value = d[1] || 0;
    } else if (field === '卡饭输入法键盘像素数据') {
      const d = state.cfg['卡饭输入法键盘像素数据'] || [0, 0, [0, 0], [0, 0]];
      setB('kbW', d[0]);
      setB('kbH', d[1]);
      setB('kbLt', d[2][0] + ', ' + d[2][1]);
      setB('kbRb', d[3][0] + ', ' + d[3][1]);
    } else if (field === '手机屏幕像素区域') {
      const c = state.cfg;
      const d = c['手机屏幕像素区域'] || [c['触控笔可控区最左侧位置___'] || 0, c['触控笔可控区最顶部位置___'] || 0, c['触控笔可控区最右侧位置___'] || 0, c['触控笔可控区最底部位置___'] || 0];
      setB('scrLt', d[0] + ', ' + d[1]);
      setB('scrRb', d[2] + ', ' + d[3]);
      setB('scrW', Math.max(0, d[2] - d[0]));
      setB('scrH', Math.max(0, d[3] - d[1]));
    } else if (field === '游戏像素区域') {
      const c = state.cfg;
      const d = c['游戏像素区域'] || c['游戏区域'] || [c['触控笔可控区最左侧位置___'] || 0, c['触控笔可控区最顶部位置___'] || 0, c['触控笔可控区最右侧位置___'] || 0, c['触控笔可控区最底部位置___'] || 0];
      setB('bgameLt', d[0] + ', ' + d[1]);
      setB('bgameRb', d[2] + ', ' + d[3]);
      setB('bgameW', Math.max(0, d[2] - d[0]));
      setB('bgameH', Math.max(0, d[3] - d[1]));
    }
  }

  // ===== applyRect（4966-5005）=====
  function applyRect(field, { w, h, lt, rb }) {
    if (!state.cfg) return toast('No profile loaded — connect first', 'warn');
    if (field === '标尺卡宽高像素') {
      const ratio = h > 0 ? w / h : 0;
      if (ratio < 0.4 || ratio > 2.5) {
        toast(zh()
          ? '标尺卡框选可疑：' + Math.round(w) + '×' + Math.round(h) + '（宽高应接近正方形）。请只框住 50mm 标尺卡本身，不要框整个画面。'
          : 'Suspicious ruler box: ' + Math.round(w) + '×' + Math.round(h) + ' (should be near-square). Drag around the 50mm card only.', 'warn', 6000);
      }
      state.cfg[field] = [Math.round(w), Math.round(h)];
      toast('Ruler card: ' + Math.round(w) + '×' + Math.round(h) + ' px', 'ok');
    } else if (field === '卡饭输入法键盘像素数据') {
      state.cfg[field] = [Math.round(w), Math.round(h), [lt.x, lt.y], [rb.x, rb.y]];
      toast('Keyboard rect: ' + Math.round(w) + '×' + Math.round(h) + ' @ ' + lt.x + ',' + lt.y, 'ok');
    } else {
      state.cfg[field] = [lt.x, lt.y, rb.x, rb.y];
      toast(field + ': [' + lt.x + ',' + lt.y + ',' + rb.x + ',' + rb.y + ']', 'ok');
    }
    refreshRectInfo(field);
    renderCfg();
    logLine('ok', 'rect ' + field + ': ' + w + '×' + h);
  }

  const REGION_FIELDS = ['触控笔可控区最左侧位置___', '触控笔可控区最顶部位置___', '触控笔可控区最右侧位置___', '触控笔可控区最底部位置___'];
  const CAP_SYNC = {
    图像中心: ['#f_imgX', '#f_imgY'],
    触控笔中心: ['#f_penX', '#f_penY'],
    触控笔可控区最左侧位置___: ['#f_rL'],
    触控笔可控区最顶部位置___: ['#f_rT'],
    触控笔可控区最右侧位置___: ['#f_rR'],
    触控笔可控区最底部位置___: ['#f_rB'],
  };

  // ===== requireMmConvert / syncCapForm（5015-5053）=====
  function requireMmConvert() {
    const c = state.cfg || {};
    const ruler = c['标尺卡宽高像素'] || [];
    const pen = c['触控笔中心'];
    if (!(ruler[0] > 0) || !(ruler[1] > 9) || !Array.isArray(pen) || (!pen[0] && !pen[1])) {
      toast(zh() ? '请先在「全局设置 → 触控笔定位」完成整机标定，并在本机位点击图像中心后重试' : 'Finish the rig calibration in Global Settings and pick this slot\'s image centre first', 'warn', 3800);
      return false;
    }
    return true;
  }
  function syncCapForm(cap) {
    const sels = CAP_SYNC[cap];
    if (!sels) return;
    const v = state.cfg[cap];
    if (Array.isArray(v)) {
      sels.forEach((sel, i) => { if ($(sel)) $(sel).value = v[i]; });
    } else if ($(sels[0])) {
      $(sels[0]).value = v;
    }
  }

  // ===== 全局标定就绪/推导（5054-5082）=====
  function globalCalReady(g) {
    if (!g) return false;
    const ok2 = (v, min = 1) => Array.isArray(v) && v.length === 2 && Number.isFinite(v[0]) && Number.isFinite(v[1]) && v[0] >= min && v[1] >= min;
    return ok2(g.imgPx) && ok2(g.penMm) && Array.isArray(g.ruler) && g.ruler[0] > 0 && g.ruler[1] > 9;
  }
  function derivePenMm(px, py) {
    const g = state.gcalLast;
    if (!globalCalReady(g)) return null;
    const mx = 50 / g.ruler[0];
    const my = 50 / (g.ruler[1] - 9);
    return [
      Math.round((g.penMm[0] + (px - g.imgPx[0]) * mx) * 10) / 10,
      Math.round((g.penMm[1] + (py - g.imgPx[1]) * my) * 10) / 10,
    ];
  }

  // ===== 图像中心/区域边缘捕获（5083-5179）=====
  function captureImageCentre(pt) {
    if (!state.cfg) return toast('No profile loaded — connect first', 'warn');
    state.cfg['图像中心像素'] = [pt.x, pt.y];
    const pen = derivePenMm(pt.x, pt.y);
    if (pen) {
      const ho = state.gcalLast && Array.isArray(state.gcalLast.homeOffset) ? state.gcalLast.homeOffset : [0, 0];
      const ruler = state.gcalLast && Array.isArray(state.gcalLast.ruler) ? state.gcalLast.ruler : [0, 0];
      const imgHome = [Math.round((pen[0] + ho[0]) * 10) / 10, Math.round((pen[1] + ho[1]) * 10) / 10];
      state.cfg['触控笔中心'] = pen;
      state.cfg['图像中心'] = imgHome;
      state.cfg['标尺卡宽高像素'] = ruler;
      syncCapForm('触控笔中心');
      syncCapForm('图像中心');
      $('#f_rulerW').value = ruler[0];
      $('#f_rulerH').value = ruler[1];
    }
    renderCfg();
    updateCapPane('图像中心');
    if (pen) {
      const ho = state.gcalLast && state.gcalLast.homeOffset ? state.gcalLast.homeOffset : [0, 0];
      toast(t('calib.imageCenter') + ' ← (' + pt.x + ', ' + pt.y + ') px · pen (' + pen[0] + ', ' + pen[1] + ') mm · HOME (' + (pen[0] + ho[0]) + ', ' + (pen[1] + ho[1]) + ') mm', 'ok', 3600);
      logLine('ok', '图像中心 @ ' + pt.x + ',' + pt.y + 'px → 触控笔中心 ' + pen[0] + ',' + pen[1] + 'mm → HOME ' + (pen[0] + ho[0]) + ',' + (pen[1] + ho[1]) + 'mm');
    } else {
      toast(t('global.needCalibFirst'), 'warn', 4200);
      logLine('warn', '图像中心像素已存 @ ' + pt.x + ',' + pt.y + '，但全局触控笔标定缺失，触控笔中心未推导');
    }
    state.cfgFlash = { mode: 'pick:图像中心', until: Date.now() + 1600 };
  }
  function captureRegionEdge(field, pt) {
    if (!state.cfg) return toast('No profile loaded — connect first', 'warn');
    if (!requireMmConvert()) return;
    const est = App.camera.px2mmFrameAnchor(pt.x, pt.y);
    const act = App.camera.px2mmLocal(pt.x, pt.y);
    const isX = field.includes('左') || field.includes('右');
    const v = Math.round((isX ? act[0] : act[1]) * 10) / 10;
    state.cfg[field] = v;
    state.capPick = {
      field,
      est: (isX ? est[0] : est[1]).toFixed(1),
      act: v.toFixed(1),
      off: (isX ? act[0] - est[0] : act[1] - est[1]).toFixed(1),
    };
    syncCapForm(field);
    renderCfg();
    updateCapPane(field);
    toast(t('calib.' + (field.includes('左') ? 'left' : field.includes('顶') ? 'top' : field.includes('右') ? 'right' : 'bottom')) + ' = ' + v + ' mm（自动换算）', 'ok', 2400);
    logLine('ok', 'captured ' + field + ' = ' + v + ' mm @ (' + pt.x + ',' + pt.y + ') px');
    state.cfgFlash = { mode: 'pick:' + field, until: Date.now() + 1600 };
  }

  // ===== 取点信息面板（5180-5259）=====
  function showCapInfo(cap) {
    const box = $('#capInfo');
    if (!box) return;
    box.classList.add('active');
    box.querySelectorAll('.rect-info-pane').forEach((p) => p.classList.toggle('show', p.dataset.cap === cap));
    updateCapPane(cap);
  }
  function hideCapInfo() {
    const box = $('#capInfo');
    if (box) box.classList.remove('active');
  }
  function updateCapPane(cap) {
    const pane = document.querySelector('#capInfo .rect-info-pane[data-cap="' + CSS.escape(cap) + '"]');
    if (!pane || !state.cfg) return;
    const set = (dim, val) => {
      const n = pane.querySelector('[data-capdim="' + dim + '"]');
      if (n) n.textContent = val;
    };
    const c = state.cfg;
    const fmt = (v) => (Array.isArray(v) ? v.join(', ') : v != null && v !== '' ? String(v) : '--');
    if (cap === '图像中心') {
      set('imgPx', fmt(c['图像中心像素']));
      set('imgMm', fmt(c['图像中心']));
    } else if (cap === '触控笔中心') {
      set('penMm', fmt(c['触控笔中心']));
      const ip = c['图像中心像素'];
      if (Array.isArray(ip) && Array.isArray(c['触控笔中心'])) {
        const fr = App.camera.px2mmFrameAnchor(ip[0], ip[1]);
        set('capOff', (c['触控笔中心'][0] - fr[0]).toFixed(1) + ', ' + (c['触控笔中心'][1] - fr[1]).toFixed(1));
      } else {
        set('capOff', '--');
      }
    } else {
      set('cur', fmt(c[cap]));
      const pk = state.capPick && state.capPick.field === cap ? state.capPick : null;
      set('est', pk ? pk.est : '--');
      set('act', pk ? pk.act : '--');
      set('off', pk ? pk.off : '--');
    }
  }

  // ===== applyPick（5260-5290）=====
  function applyPick(field, x, y) {
    if (!state.cfg) return toast('No profile loaded — connect first', 'warn');
    state.cfg[field] = [x, y];
    const NAV = { back键坐标___: '#f_back', home键坐标___: '#f_home', menu键坐标___: '#f_menu', 后台全杀键坐标___: '#f_kill' };
    if (NAV[field]) $(NAV[field]).value = x + ', ' + y;
    renderCfg();
    toast(field + ' ← (' + x + ', ' + y + ') px', 'ok');
    state.cfgFlash = { mode: 'pick:' + field, until: Date.now() + 1600 };
  }

  // ===== 划动起点（5291-5386）=====
  const START_SPOTS = [
    { key: '上划起点', el: '#sp-up' },
    { key: '下划起点', el: '#sp-down' },
    { key: '左划起点', el: '#sp-left' },
    { key: '右划起点', el: '#sp-right' },
    { key: '下拉起点', el: '#sp-pull' },
  ];
  const START_NAMES = { 上划起点: 'gest.up', 下划起点: 'gest.down', 左划起点: 'gest.left', 右划起点: 'gest.right', 下拉起点: 'gest.pull' };
  function updateStartLabels() {
    const m = (state.cfg && state.cfg['划动起点'] && state.cfg['划动起点'].竖屏) || {};
    START_SPOTS.forEach(({ key, el }) => {
      const v = m[key];
      $(el).textContent = Array.isArray(v) && v.length === 2 ? v[0] + ', ' + v[1] : '--';
    });
  }
  async function setSwipeStart(key, button, pt) {
    if (!state.cfg) return toast('No profile loaded — connect first', 'warn');
    const arm = state.arms[state.armIdx] || state.arms[+$('#armSelect').value];
    if (!arm || !state.slot) return toast('Connect first', 'warn');
    if (!state.cfg['划动起点']) state.cfg['划动起点'] = { 竖屏: {}, 横屏: {} };
    if (!state.cfg['划动起点'].竖屏) state.cfg['划动起点'].竖屏 = {};
    const name = t(START_NAMES[key] || key);
    if (button === 2) {
      state.cfg['划动起点'].竖屏[key] = [0, 0];
    } else {
      const c = App.camera.canvasToCfg(pt);
      const mm = App.camera.px2mmLocal(c.x, c.y).map((v) => Math.round(v * 10) / 10);
      state.cfg['划动起点'].竖屏[key] = mm;
    }
    updateStartLabels();
    renderCfg();
    await api.phones.write(arm.uniqueId, state.slot, state.cfg);
    const v = state.cfg['划动起点'].竖屏[key];
    if (button === 2) {
      toast(t('start.cleared').replace('{name}', name), 'ok');
    } else {
      toast(t('start.set').replace('{name}', name).replace('{x}', v[0]).replace('{y}', v[1]), 'ok');
    }
  }

  // ===== 表单回填（5387-5463）=====
  function fillFormsFromCfg() {
    const c = state.cfg;
    if (!c) return;
    state.resW = c['图像分辨率宽度像素_'] || 540;
    state.resH = c['图像分辨率高度像素_'] || 960;
    $('#f_hco').value = c['资源号'] ?? '';
    const pen = c['触控笔中心'] || [0, 0];
    $('#f_penX').value = pen[0];
    $('#f_penY').value = pen[1];
    const img = c['图像中心'] || [0, 0];
    $('#f_imgX').value = img[0];
    $('#f_imgY').value = img[1];
    $('#f_rL').value = c['触控笔可控区最左侧位置___'] ?? 0;
    $('#f_rT').value = c['触控笔可控区最顶部位置___'] ?? 0;
    $('#f_rR').value = c['触控笔可控区最右侧位置___'] ?? 0;
    $('#f_rB').value = c['触控笔可控区最底部位置___'] ?? 0;
    const ruler = c['标尺卡宽高像素'] || [0, 0];
    $('#f_rulerW').value = ruler[0];
    $('#f_rulerH').value = ruler[1];
    const drop = c['触控笔下降距离_'] || [4.5, 5];
    $('#f_dropMin').value = drop[0];
    $('#f_dropMax').value = drop[1];
    const depthInput = $('#depthInput');
    if (depthInput) {
      const match = depthInput.querySelector('.seg-btn[data-v="' + drop[1] + '"]');
      depthInput.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === match));
      const dm = $('#depthManual');
      if (dm) dm.value = match ? '' : String(drop[1]);
    }
    App.camera.updateFrameSizeLabel?.();
    const PLAT = { android: '安卓', ios: '苹果', harmonyos: '鸿蒙' };
    $('#f_platform').value = c['手机平台'] || PLAT[c['系统类型']] || '';
    $('#f_running').value = String(c['是否运行'] !== false);
    const join = (k) => (Array.isArray(c[k]) ? c[k].join(', ') : c[k] ?? '');
    $('#f_back').value = join('back键坐标___');
    $('#f_home').value = join('home键坐标___');
    $('#f_menu').value = join('menu键坐标___');
    $('#f_kill').value = join('后台全杀键坐标___');
    $('#mulJitter').value = c['连点偏移像素'] ?? 10;
    updateStartLabels();
    if (state.camMode && state.camMode.startsWith('rect:')) refreshRectInfo(state.camMode.slice(5));
    renderCfg();
  }

  // ===== 表单收集（5464-5530）=====
  function collectFormsToCfg() {
    const c = state.cfg;
    if (!c) return;
    const num = (v, d = 0) => {
      const n = parseFloat(v);
      return Number.isFinite(n) ? n : d;
    };
    c['资源号'] = num($('#f_hco').value, 0);
    c['触控笔中心'] = [num($('#f_penX').value), num($('#f_penY').value)];
    c['图像中心'] = [num($('#f_imgX').value), num($('#f_imgY').value)];
    c['触控笔可控区最左侧位置___'] = num($('#f_rL').value);
    c['触控笔可控区最顶部位置___'] = num($('#f_rT').value);
    c['触控笔可控区最右侧位置___'] = num($('#f_rR').value);
    c['触控笔可控区最底部位置___'] = num($('#f_rB').value);
    c['标尺卡宽高像素'] = [num($('#f_rulerW').value), num($('#f_rulerH').value)];
    // 落笔高度以「Pen depth」控件为准（预设按钮或右侧自定义输入框）。
    // 旧实现只读隐藏的 f_dropMin/f_dropMax，自定义输入不会同步过去，保存后丢失。
    const dv = parseFloat(depthValue());
    const depth = Number.isFinite(dv) && dv > 0 ? Math.min(dv, DEPTH_MAX) : 4.5;
    c['触控笔下降距离_'] = [depth, depth];
    c['触控笔宽高极限位置'] = [num($('#gEnvX').value, 499), num($('#gEnvY').value, 499)];
    c['图像分辨率宽度像素_'] = state.resW;
    c['图像分辨率高度像素_'] = state.resH;
    c['url地址'] = c['url地址'] || 'http://127.0.0.1:8082/MyWcfService/getstring';
    c['手机平台'] = $('#f_platform').value || undefined;
    c['是否运行'] = $('#f_running').value === 'true';
    const list = (s) => s.split(/[,\s]+/).filter(Boolean).map(Number);
    c['back键坐标___'] = list($('#f_back').value);
    c['home键坐标___'] = list($('#f_home').value);
    c['menu键坐标___'] = list($('#f_menu').value);
    c['后台全杀键坐标___'] = list($('#f_kill').value);
    c['连点偏移像素'] = parseInt($('#mulJitter').value, 10) || 10;
  }

  // ===== JSON 视图（5531-5535）=====
  function renderCfg() {
    $('#cfgView').textContent = state.cfg ? JSON.stringify(state.cfg, null, 2) : '--';
  }

  function saveArm() {
    return state.arms[+$('#armSelect').value] || state.arms[state.armIdx] || state.arms[0] || state.connectedArm || null;
  }

  // ===== 重载配置（5545-5563）=====
  $('#btnReloadCfg').addEventListener('click', async () => {
    const arm = saveArm();
    if (!arm || !state.slot) return toast('Connect first', 'warn');
    state.cfg = await api.phones.reload(arm.uniqueId, state.slot);
    fillFormsFromCfg();
    toast('Profile reloaded', 'ok', 1600);
  });

  // ===== 必填校验（5564-5684）=====
  const REQUIRED_FIELDS = [
    ['#f_hco', '资源号 (hco)', 'Resource no. (hco)'],
    ['#f_penX', '触控笔中心 X', 'Pen centre X'],
    ['#f_penY', '触控笔中心 Y', 'Pen centre Y'],
    ['#f_imgX', '图像中心 X', 'Image centre X'],
    ['#f_imgY', '图像中心 Y', 'Image centre Y'],
    ['#f_rL', '可控区左', 'Region left'],
    ['#f_rT', '可控区顶', 'Region top'],
    ['#f_rR', '可控区右', 'Region right'],
    ['#f_rB', '可控区底', 'Region bottom'],
    ['#f_rulerW', '标尺卡宽 (px)', 'Ruler width (px)'],
    ['#f_rulerH', '标尺卡高 (px)', 'Ruler height (px)'],
  ];
  function validateRequiredFields() {
    $$('.input-err').forEach((el) => el.classList.remove('input-err'));
    const bad = [];
    REQUIRED_FIELDS.forEach(([sel, zhName, enName]) => {
      const el = $(sel);
      if (!el) return;
      const v = parseFloat(el.value);
      if (!Number.isFinite(v) || v === 0) {
        el.classList.add('input-err');
        bad.push(zh() ? zhName : enName);
      }
    });
    return bad;
  }
  document.addEventListener('input', (e) => {
    if (e.target.classList) e.target.classList.remove('input-err');
  });
  document.addEventListener('change', (e) => {
    if (e.target.classList) e.target.classList.remove('input-err');
  });

  // ===== 保存配置（5685-5731）=====
  $('#btnSaveCfg').addEventListener('click', async () => {
    const arm = saveArm();
    if (!arm || !state.slot || !state.cfg) {
      const why = [
        !arm && (zh() ? '机械臂未就绪' : 'arm not ready'),
        !state.slot && (zh() ? '未选择机位' : 'no slot selected'),
        !state.cfg && (zh() ? '机位配置未加载' : 'profile not loaded'),
      ].filter(Boolean).join(' / ');
      logLine('warn', 'save blocked — ' + why + ' (arms=' + state.arms.length + ', armIdx=' + state.armIdx + ', sel=' + $('#armSelect').value + ', slot=' + state.slot + ', cfg=' + (state.cfg ? 'ok' : 'null') + ')');
      return toast(zh() ? '保存失败：' + why + '。请点「刷新」或重新连接设备' : 'Save failed: ' + why + ' — refresh or reconnect', 'warn', 5000);
    }
    collectFormsToCfg();
    const missing = validateRequiredFields();
    if (missing.length) {
      const msg = zh()
        ? '保存失败，缺少必备参数：' + missing.join('、') + '。请完成标定后重试（红框标记）。'
        : 'Save blocked — missing required params: ' + missing.join(', ') + '. Complete calibration (red-highlighted fields).';
      toast(msg, 'err', 6000);
      logLine('warn', 'save #' + state.slot + ' blocked, missing: ' + missing.join(', '));
      return;
    }
    await api.phones.write(arm.uniqueId, state.slot, state.cfg);
    state.cfg = await api.phones.reload(arm.uniqueId, state.slot);
    fillFormsFromCfg();
    // 机位两个中心的变化可能让 main 学到新的 HOME 偏移，刷新全局标定缓存供后续取点推导
    await refreshGlobalState();
    // 刷新机位按钮行：新保存的机位编号必须立即出现在「Phone slot」并高亮
    await App.slots.refreshSlots?.();
    App.slots.syncSlotChips?.();
    toast('Profile saved & pushed to engine', 'ok');
    logLine('ok', 'profile #' + state.slot + ' saved');
  });

  // ===== 批量生成（5732-5758）=====
  $('#btnBatchGen').addEventListener('click', async () => {
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) return toast('No arm selected', 'warn');
    const res = await api.phones.batchGenerate(arm.uniqueId, $('#batchGen').value);
    if (!res.ok) {
      toast(t('batch.' + res.error) || res.error, 'err');
      return;
    }
    toast(t('batch.ok') + ': #' + res.created.join(', #'), 'ok', 4000);
    logLine('ok', 'batch generated slots: ' + res.created.join(', '));
    await stampEnv(arm, res.created);
    await App.slots.refreshSlots?.();
  });

  // ===== 全局标定状态（5759-5860）=====
  async function refreshGlobalState() {
    const tag = $('#globalState');
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) {
      state.gcalLast = null;
      state.gDraft = null;
      if (tag) {
        tag.textContent = '--';
        tag.className = 'tag warn';
      }
      return;
    }
    let g = null;
    try {
      g = await api.globalCal.read(arm.uniqueId);
    } catch {
      g = null;
    }
    state.gcalLast = g;
    if (tag) {
      const ok = globalCalReady(g);
      tag.textContent = ok ? t('global.calDone') : t('global.calMissing');
      tag.className = 'tag ' + (ok ? 'good' : 'warn');
    }
    const env = (g && g.env) || (state.cfg && state.cfg['触控笔宽高极限位置']) || [499, 499];
    $('#gEnvX').value = env[0];
    $('#gEnvY').value = env[1];
    const c = state.cfg || {};
    state.gDraft = {
      env: [env[0], env[1]],
      homeOffset: g && Array.isArray(g.homeOffset) ? [...g.homeOffset] : [0, 0],
      imgPx: g && g.imgPx ? [...g.imgPx] : Array.isArray(c['图像中心像素']) ? [...c['图像中心像素']] : null,
      penMm: g && g.penMm ? [...g.penMm] : Array.isArray(c['触控笔中心']) && c['触控笔中心'][0] > 0 ? [...c['触控笔中心']] : null,
      ruler: g && g.ruler ? [...g.ruler] : Array.isArray(c['标尺卡宽高像素']) && c['标尺卡宽高像素'][0] > 0 ? [...c['标尺卡宽高像素']] : null,
    };
    updateGDraftVals();
  }
  function fmtPair(v) {
    return Array.isArray(v) && (v[0] || v[1]) ? v[0] + ', ' + v[1] : '--';
  }
  function blankGDraft() {
    const ho = state.gcalLast && Array.isArray(state.gcalLast.homeOffset) ? [...state.gcalLast.homeOffset] : [0, 0];
    return { env: [+$('#gEnvX').value || 499, +$('#gEnvY').value || 499], homeOffset: ho };
  }
  function updateGDraftVals() {
    const d = state.gDraft || {};
    $('#gValImg').textContent = fmtPair(d.imgPx);
    $('#gValPen').textContent = fmtPair(d.penMm);
    $('#gValRuler').textContent = fmtPair(d.ruler);
    // HOME 偏移不再展示/手填：机位保存时由「图像中心 − 触控笔中心」自动学习（main phone:write）
  }

  // ===== 全局取点模式（5861-5956）=====
  function armGlobalMode(btn, mode, hintText) {
    if (state.armedBtn === btn) {
      disarmTool();
      return;
    }
    if (state.armedBtn) state.armedBtn.classList.remove('armed');
    state.armedBtn = btn;
    state.camMode = mode;
    btn.classList.add('armed');
    hideRectInfo();
    hideCapInfo();
    $('#calibHint').textContent = hintText;
    stage.classList.add('picking');
    $('#pickBanner').textContent = hintText;
  }
  function captureGlobalImg(pt) {
    if (!state.gDraft) state.gDraft = blankGDraft();
    state.gDraft.imgPx = [pt.x, pt.y];
    updateGDraftVals();
    $('#globalErr').textContent = '';
    toast(t('global.imgSet').replace('{x}', pt.x).replace('{y}', pt.y), 'ok', 2600);
    logLine('ok', 'global anchor 图像中心像素 @ ' + pt.x + ',' + pt.y);
  }
  $('#gBtnImg').addEventListener('click', () => {
    armGlobalMode($('#gBtnImg'), 'gpick:img', t('global.pickHint'));
  });
  $('#gBtnPen').addEventListener('click', () => {
    if (!requireConnected()) {
      toast(t('global.needConnect'), 'warn');
      return;
    }
    const pos = state.lastPos;
    if (!pos) {
      toast(t('global.needConnect'), 'warn');
      return;
    }
    const pen = [Math.round(pos.x * 10) / 10, Math.round(pos.y * 10) / 10];
    if (!state.gDraft) state.gDraft = blankGDraft();
    state.gDraft.penMm = pen;
    updateGDraftVals();
    $('#globalErr').textContent = '';
    toast(t('global.penSet').replace('{x}', pen[0]).replace('{y}', pen[1]), 'ok', 2600);
    logLine('ok', 'global anchor 触控笔中心 @ ' + pen[0] + ',' + pen[1] + 'mm');
  });
  $('#gBtnRuler').addEventListener('click', () => {
    armGlobalMode($('#gBtnRuler'), 'grect:标尺卡宽高像素', t('global.rulerHint'));
  });
  function applyGlobalRuler({ w, h }) {
    const ratio = h > 0 ? w / h : 0;
    if (ratio < 0.4 || ratio > 2.5) {
      toast(zh()
        ? '标尺卡框选可疑：' + Math.round(w) + '×' + Math.round(h) + '（宽高应接近正方形）。请只框住 50mm 标尺卡本身。'
        : 'Suspicious ruler box: ' + Math.round(w) + '×' + Math.round(h) + ' (should be near-square). Drag around the 50mm card only.', 'warn', 6000);
    }
    if (!state.gDraft) state.gDraft = blankGDraft();
    state.gDraft.ruler = [Math.round(w), Math.round(h)];
    updateGDraftVals();
    toast(t('global.rulerSet').replace('{w}', Math.round(w)).replace('{h}', Math.round(h)), 'ok', 2600);
    logLine('ok', 'global ruler ' + Math.round(w) + '×' + Math.round(h) + 'px');
  }

  // ===== 全局标定保存（5985-6060）=====
  $('#btnGlobalSave').addEventListener('click', async () => {
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) return toast(t('global.needArm'), 'warn');
    const envX = parseInt($('#gEnvX').value, 10);
    const envY = parseInt($('#gEnvY').value, 10);
    const d = state.gDraft || {};
    if (!(envX >= 1) || !(envX < 500) || !(envY >= 1) || !(envY < 500)) {
      $('#globalErr').textContent = t('global.envBad');
      return;
    }
    const ok2 = (v, min = 1) => Array.isArray(v) && v.length === 2 && Number.isFinite(v[0]) && Number.isFinite(v[1]) && v[0] >= min && v[1] >= min;
    let err = '';
    if (!ok2(d.imgPx)) err = t('global.needImg');
    else if (!ok2(d.penMm)) err = t('global.needPen');
    else if (!Array.isArray(d.ruler) || !(d.ruler[0] > 0) || !(d.ruler[1] > 9)) err = t('global.needRuler');
    if (err) {
      $('#globalErr').textContent = err;
      return;
    }
    $('#globalErr').textContent = '';
    // HOME 偏移不随全局保存下发：main 侧按「学习 → 保留已存值 → [0,0]」链兜底（main.js global:apply）
    const payload = { env: [envX, envY], imgPx: d.imgPx, penMm: d.penMm, ruler: d.ruler };
    const res = await api.globalCal.apply(arm.uniqueId, payload);
    if (!res.ok) {
      $('#globalErr').textContent = t('global.' + res.error) || res.error;
      return;
    }
    state.gcalLast = res.global;
    if (state.slot) {
      state.cfg = await api.phones.reload(arm.uniqueId, state.slot);
      fillFormsFromCfg();
    }
    await refreshGlobalState();
    toast(t('global.applied').replace('{n}', res.saved), 'ok', 3600);
    logLine('ok', 'global calibration applied to ' + res.saved + ' slot(s)');
  });

  // ===== stampEnv（6061-6083）=====
  async function stampEnv(arm, slots) {
    const [w, h] = (state.gcalLast && state.gcalLast.env) || [parseFloat($('#gEnvX').value), parseFloat($('#gEnvY').value)];
    if (!arm || !Number.isFinite(w) || !Number.isFinite(h)) return;
    for (const s of slots) {
      const r = await api.phones.read(arm.uniqueId, s);
      r.data['触控笔宽高极限位置'] = [w, h];
      await api.phones.write(arm.uniqueId, s, r.data);
    }
  }

  // ===== camera 交互 handlers（契约对接 core/camera.js）=====
  // 注意：必须 Object.assign 原地修改——camera.js 内部闭包持有同一对象引用，整体替换会断链。
  App.camera = App.camera || {};
  App.camera.handlers = App.camera.handlers || {};
  Object.assign(App.camera.handlers, {
    pick(field, pt) {
      if (field === '图像中心') captureImageCentre(pt);
      else if (REGION_FIELDS.includes(field)) captureRegionEdge(field, pt);
      else applyPick(field, pt.x, pt.y);
      disarmTool();
    },
    start(field, evt, pt) {
      setSwipeStart(field, evt.button, pt);
      disarmTool();
    },
    globalImg(pt) {
      captureGlobalImg(pt);
      disarmTool();
    },
    globalRuler(rect) {
      applyGlobalRuler(rect);
      disarmTool();
    },
    applyRect(field, rect) {
      applyRect(field, rect);
    },
    disarm() {
      disarmTool();
    },
  });

  // ===== AI 自动配置机位卡（执行流已迁入 core/ai.js → App.ai.runCalibFlow）=====
  function mkArm() {
    return state.arms[state.armIdx] || state.arms[+$('#armSelect').value] || state.arms[0] || null;
  }
  async function aiAutoCalib() {
    if (App.ai && App.ai.isRunning && App.ai.isRunning()) return;
    const arm = mkArm();
    if (!arm) {
      toast(zh() ? '请先连接机械臂' : 'Connect arm first', 'warn');
      return;
    }
    if (!state.gcalLast || !globalCalReady(state.gcalLast)) {
      toast(zh() ? '请先完成全局标定（运动包络/触控笔中心/图像中心/标尺卡）' : 'Complete global calibration first', 'warn');
      return;
    }
    const cur = App.ai && typeof App.ai.cur === 'function' ? App.ai.cur() : null;
    if (!cur || !cur.apiKey) {
      toast(zh() ? '请先在 AI 配置页选择供应商并填写 API Key' : 'Pick a provider and set its API key in AI Config', 'warn');
      return;
    }
    if (!state.camOn) {
      toast(zh() ? '摄像头未开启' : 'Camera off', 'warn');
      return;
    }
    App.dom.showConfirm({
      title: zh() ? 'AI 自动配置机位 · 前置检查' : 'AI Auto-Calibration · Checklist',
      message: zh()
        ? '1. 全局标定已完成 ✓\n2. 所有手机已放置在机械臂运动范围内\n3. 每部手机已安装「卡饭输入法」并设为默认键盘\n4. 每部手机已打开「短信」→ 新建短信界面，键盘已弹出\n\n满足以上条件后点击「确定」开始自动扫描配置。'
        : '1. Global calibration done ✓\n2. All phones placed within arm range\n3. Each phone has Kafan IME installed & set as default\n4. Each phone open to SMS compose with keyboard visible\n\nClick OK to start scanning.',
      okText: zh() ? '确定' : 'OK',
      cancelText: zh() ? '取消' : 'Cancel',
      onOk: () => App.ai && App.ai.runCalibFlow(),
    });
  }
  $('#btnAiAutoCalib').addEventListener('click', aiAutoCalib);
  $('#btnAiStop').addEventListener('click', () => {
    if (App.ai) App.ai.cancel();
  });

  // ===== 事件订阅 =====
  App.events.on('arms-changed', () => refreshGlobalState());

  // ===== 页面注册 =====
  App.pages.register('dashboard', {
    onShow() {},
    onConnected() {
      fillFormsFromCfg();
      renderCfg();
      App.slots.updateSaveBtnLabel?.();
      App.slots.renderManualSlots?.();
      App.slots.updateManualStatus?.();
      App.camera.refreshCamBindState?.();
      refreshGlobalState();
    },
    onLang() {
      App.slots.updateSaveBtnLabel?.();
      App.camera.updateCamControlBtns?.();
      App.camera.refreshCamBindState?.();
      refreshGlobalState();
    },
    // 暴露给 core/slots.js 的契约方法
    fillFormsFromCfg,
    renderCfg,
    updateManualStatus: (...a) => App.slots.updateManualStatus(...a),
    stampEnv,
  });
})();
