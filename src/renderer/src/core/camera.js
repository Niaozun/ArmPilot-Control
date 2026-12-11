/**
 * core/camera.js — 摄像头：设备枚举/启停、对焦/曝光控制、画面分辨率弹窗、
 * 横竖屏方向、主画布绘制循环（帧 + 标定预览 + AI 可视化 + 键盘叠加钩子）、
 * 指针交互（点按/多击/触控笔/框选/拾取）、px↔mm 换算、摄像头绑定状态、拍照。
 * 行为等价复刻 app.decoded.js：
 *   视频/画布声明 (2982) / refreshCameras (2993) / startCam (3023) / applyCamControls (3096)
 *   updateCamControlBtns + AF/EXP 按钮 (3157-3238) / 三个方向函数 + updateFrameSizeLabel (3239-3366)
 *   frameModal (3367-3433) / keydown (3434，仅 frameModal/delModal/newModal 分支)
 *   stopCam + 开关 + 切换 (3472-3509) / drawAiVis (3517) / cfgPreviewShapes (3614) / drawCfgPreview (3770)
 *   drawLoop + paintFrame (3952-4358，P4/P5/P6 页面叠加层以 App.camera.extraDraw 钩子替代)
 *   evtToCanvas/canvasToCfg/指针事件 (4359-4646) / mm 换算 (4647-4697)
 *   selectedCamName/refreshCamBindState/#btnCamBind/#btnShot (6084-6215)
 * 模式回调由 pages/dashboard.js 赋值到 App.camera.handlers（pick/start/globalImg/globalRuler/applyRect/disarm）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;
  const { logLine } = App.log;
  const { t } = App.i18n;
  const state = App.state;
  const dash = () => (App.pages && App.pages.get('dashboard')) || {};
  const zh = () => App.i18n.lang === 'zh';

  /** 模式完成回调（dashboard.js 赋值覆盖；缺省 noop 保证未接线时不崩） */
  const handlers = {
    pick() {},
    start() {},
    globalImg() {},
    globalRuler() {},
    applyRect() {},
    disarm() {},
  };

  const video = $('#camVideo');
  const canvas = $('#camCanvas');
  const ctx = canvas.getContext('2d');
  const stage = $('#camStage');
  const selRect = document.createElement('div');
  selRect.id = 'selRect';
  const selRectLabel = document.createElement('div');
  selRectLabel.id = 'selRectLabel';
  selRectLabel.style.cssText =
    'position:absolute;top:-22px;left:0;background:rgba(34,211,238,.9);color:#04111a;font-size:11px;font-weight:600;padding:1px 6px;border-radius:3px;white-space:nowrap;';
  selRect.appendChild(selRectLabel);
  stage.appendChild(selRect);

  // ---- 设备枚举 / 启停 --------------------------------------------------------
  async function refreshCameras() {
    const devs = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
    const sel = $('#camSelect');
    sel.innerHTML = '';
    const blacklist = [
      'todesk', 'virtual', 'obs', 'droidcam', 'manycam', 'ivcam', 'screen', 'display',
      'vmware', 'hyper-v', 'virtualbox', 'epoccam', 'ip webcam', 'nvidia', 'stream',
    ];
    devs
      .filter((d) => !blacklist.some((b) => (d.label || '').toLowerCase().includes(b)))
      .forEach((d, i) => {
        const opt = document.createElement('option');
        opt.value = d.deviceId;
        opt.textContent = d.label || 'Camera ' + (i + 1);
        sel.appendChild(opt);
      });
    refreshCamBindState();
  }

  async function startCam() {
    try {
      const constraints = state.camDeviceId
        ? { deviceId: { exact: state.camDeviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
        : { width: { ideal: 1280 }, height: { ideal: 720 } };
      state.camStream = await navigator.mediaDevices.getUserMedia({ video: constraints });
      video.srcObject = state.camStream;
      state.camOn = true;
      stage.classList.add('live');
      const mStage = $('#mStage');
      if (mStage) mStage.classList.add('live');
      const kbStage = $('#kbStage');
      if (kbStage) kbStage.classList.add('live');
      $('#btnCamToggle').textContent = t('cam.stop');
      await refreshCameras();
      const track = state.camStream.getVideoTracks()[0];
      const settings = track.getSettings();
      if (settings.deviceId) $('#camSelect').value = settings.deviceId;
      state.camCaps = track.getCapabilities ? track.getCapabilities() : {};
      logLine('info', 'camera capabilities: ' + (Object.keys(state.camCaps).join(', ') || '(none)'));
      if (state.camCaps.focusMode) logLine('info', 'focusMode: ' + state.camCaps.focusMode.join('/'));
      if (state.camCaps.exposureMode) logLine('info', 'exposureMode: ' + state.camCaps.exposureMode.join('/'));
      await applyCamControls(track);
      refreshCamBindState();
      logLine('info', 'camera started ' + settings.width + 'x' + settings.height);
    } catch (e) {
      toast('Camera failed: ' + e.message, 'err');
    }
  }

  async function applyCamControls(track) {
    track = track || (state.camStream && state.camStream.getVideoTracks()[0]);
    if (!track) return;
    const caps = state.camCaps || (track.getCapabilities ? track.getCapabilities() : {}) || {};
    const adv = [];
    if (Array.isArray(caps.focusMode) && caps.focusMode.length) {
      const fm = state.camAfOn
        ? caps.focusMode.includes('continuous')
          ? 'continuous'
          : 'single'
        : caps.focusMode.includes('manual')
          ? 'manual'
          : caps.focusMode[0];
      adv.push({ focusMode: fm });
    }
    if (Array.isArray(caps.exposureMode) && caps.exposureMode.length) {
      if (state.camExpManual && caps.exposureMode.includes('manual')) {
        adv.push({ exposureMode: 'manual' });
        if (caps.exposureTime && 'min' in caps.exposureTime && 'max' in caps.exposureTime) {
          const mid = Math.round((caps.exposureTime.min + caps.exposureTime.max) / 2);
          adv.push({ exposureTime: mid });
        }
      } else if (!state.camExpManual && caps.exposureMode.includes('continuous')) {
        adv.push({ exposureMode: 'continuous' });
      }
    }
    if (adv.length) {
      try {
        await track.applyConstraints({ advanced: adv });
      } catch (e) {
        logLine('warn', 'camera control rejected: ' + e.message);
      }
    }
    updateCamControlBtns();
  }

  function updateCamControlBtns() {
    const afBtn = $('#btnCamAf');
    const expBtn = $('#btnCamExp');
    const caps = state.camCaps || {};
    const hasAf = Array.isArray(caps.focusMode) && caps.focusMode.length > 0;
    const hasExp = Array.isArray(caps.exposureMode) && caps.exposureMode.length > 0;
    afBtn.classList.toggle('active', !!state.camAfOn && hasAf);
    expBtn.classList.toggle('active', !!state.camExpManual && hasExp);
    if (!hasAf) {
      afBtn.textContent = zh() ? 'AF 固定焦距' : 'AF fixed';
    } else {
      afBtn.textContent = zh() ? (state.camAfOn ? 'AF 自动' : 'AF 手动') : state.camAfOn ? 'AF auto' : 'AF manual';
    }
    if (!hasExp) {
      expBtn.textContent = zh() ? 'EXP 不支持' : 'EXP N/A';
    } else {
      expBtn.textContent = zh()
        ? state.camExpManual
          ? 'EXP 手动'
          : 'EXP 自动'
        : state.camExpManual
          ? 'EXP manual'
          : 'EXP auto';
    }
  }

  $('#btnCamAf').addEventListener('click', async () => {
    const caps = state.camCaps || {};
    if (!Array.isArray(caps.focusMode) || !caps.focusMode.length) {
      toast(
        zh()
          ? '此摄像头为固定焦距镜头，无自动对焦功能，画面不会因对焦漂移（无需关闭）'
          : 'This is a fixed-focus camera — no autofocus hardware, image cannot drift (nothing to disable)',
        'info',
        4000
      );
      return;
    }
    state.camAfOn = !state.camAfOn;
    localStorage.setItem('ap_cam_af', state.camAfOn ? '1' : '0');
    await applyCamControls();
    toast(
      state.camAfOn
        ? zh()
          ? '自动对焦：开（画面可能漂移）'
          : 'Autofocus: ON (image may drift)'
        : zh()
          ? '自动对焦：关（固定焦距，适合标定）'
          : 'Autofocus: OFF (fixed focus, good for calibration)',
      '',
      2600
    );
  });

  $('#btnCamExp').addEventListener('click', async () => {
    const caps = state.camCaps || {};
    if (!Array.isArray(caps.exposureMode) || !caps.exposureMode.includes('manual')) {
      toast(zh() ? '此摄像头驱动不支持软件调节曝光模式' : 'Camera driver does not support software exposure mode', 'warn', 4000);
      return;
    }
    state.camExpManual = !state.camExpManual;
    localStorage.setItem('ap_cam_exp', state.camExpManual ? '1' : '0');
    await applyCamControls();
    toast(
      state.camExpManual ? (zh() ? '曝光：手动' : 'Exposure: manual') : zh() ? '曝光：自动' : 'Exposure: auto',
      '',
      2600
    );
  });

  // ---- 横竖屏方向 -------------------------------------------------------------
  function applyManualOrientation() {
    const mCanvas = $('#mCanvas');
    const mStage = $('#mStage');
    if (mCanvas) {
      mCanvas.width = state.camLandscape ? state.resH : state.resW;
      mCanvas.height = state.camLandscape ? state.resW : state.resH;
    }
    if (mStage) {
      mStage.style.aspectRatio = state.camLandscape
        ? state.resH + ' / ' + state.resW
        : state.resW + ' / ' + state.resH;
    }
    const page = $('#page-manual');
    if (page) page.classList.toggle('landscape', state.camLandscape);
    // 键盘设置页画布与手动测试页同方向（drawLoop 用 state.camLandscape 绘制 kbCanvas）
    const kbCanvas = $('#kbCanvas');
    const kbStage = $('#kbStage');
    if (kbCanvas) {
      kbCanvas.width = state.camLandscape ? state.resH : state.resW;
      kbCanvas.height = state.camLandscape ? state.resW : state.resH;
    }
    if (kbStage) {
      kbStage.style.aspectRatio = state.camLandscape
        ? state.resH + ' / ' + state.resW
        : state.resW + ' / ' + state.resH;
    }
    const btn = $('#mOrientBtn');
    if (btn) {
      btn.textContent = state.camLandscape ? (zh() ? '横屏' : 'Landscape') : zh() ? '竖屏' : 'Portrait';
      btn.classList.toggle('active', state.camLandscape);
    }
  }

  function applyRecordOrientation() {
    const rCanvas = $('#rCanvas');
    const rStage = $('#rStage');
    if (rCanvas) {
      rCanvas.width = state.recLandscape ? state.resH : state.resW;
      rCanvas.height = state.recLandscape ? state.resW : state.resH;
    }
    if (rStage) {
      rStage.style.aspectRatio = state.recLandscape
        ? state.resH + ' / ' + state.resW
        : state.resW + ' / ' + state.resH;
    }
    const page = $('#page-record');
    if (page) page.classList.toggle('landscape', state.recLandscape);
    const btn = $('#rOrientBtn');
    if (btn) {
      btn.textContent = state.recLandscape ? (zh() ? '横屏' : 'Landscape') : zh() ? '竖屏' : 'Portrait';
      btn.classList.toggle('active', state.recLandscape);
    }
  }

  function applyMakerOrientation() {
    const mkCanvas = $('#mkCanvas');
    const mkStage = $('#mkStage');
    if (mkCanvas) {
      mkCanvas.width = state.mkLandscape ? state.resH : state.resW;
      mkCanvas.height = state.mkLandscape ? state.resW : state.resH;
    }
    if (mkStage) {
      mkStage.style.aspectRatio = state.mkLandscape
        ? state.resH + ' / ' + state.resW
        : state.resW + ' / ' + state.resH;
    }
    const page = $('#page-maker');
    if (page) page.classList.toggle('landscape', state.mkLandscape);
    const btn = $('#mkOrientBtn');
    if (btn) {
      btn.textContent = state.mkLandscape ? (zh() ? '横屏' : 'Landscape') : zh() ? '竖屏' : 'Portrait';
      btn.classList.toggle('active', state.mkLandscape);
    }
  }

  function updateFrameSizeLabel() {
    const btn = $('#btnFrameSize');
    if (btn) btn.textContent = state.resW + '×' + state.resH;
    const camCanvas = $('#camCanvas');
    if (camCanvas) {
      camCanvas.width = state.resW;
      camCanvas.height = state.resH;
    }
    const camStage = $('#camStage');
    if (camStage) camStage.style.aspectRatio = state.resW + ' / ' + state.resH;
    applyManualOrientation();
    applyRecordOrientation();
    applyMakerOrientation();
  }

  // ---- 画面分辨率弹窗（#frameModal） ------------------------------------------
  function openFrameModal() {
    $('#frameW').value = state.resW;
    $('#frameH').value = state.resH;
    $('#frameModal').classList.add('show');
    $('#frameW').focus();
    $('#frameW').select();
  }

  function closeFrameModal() {
    $('#frameModal').classList.remove('show');
  }

  function applyFrameSize() {
    const w = parseInt($('#frameW').value, 10);
    const h = parseInt($('#frameH').value, 10);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 2 || h < 2) {
      toast(zh() ? '请输入有效的画面宽高（≥2 px）' : 'Enter valid frame width/height (≥2 px)', 'err');
      return;
    }
    state.resW = w;
    state.resH = h;
    if (state.cfg) {
      state.cfg['图像分辨率宽度像素_'] = w;
      state.cfg['图像分辨率高度像素_'] = h;
    }
    updateFrameSizeLabel();
    dash().renderCfg?.();
    closeFrameModal();
    toast(
      zh()
        ? '画面分辨率已改为 ' + w + '×' + h + '，请点"保存机位"写入配置'
        : 'Frame size set to ' + w + '×' + h + ' — save the slot to persist',
      'ok',
      3600
    );
  }

  $('#btnFrameSize').addEventListener('click', openFrameModal);
  $('#frameCancel').addEventListener('click', closeFrameModal);
  $('#frameOk').addEventListener('click', applyFrameSize);
  $('#frameModal').addEventListener('click', (e) => {
    if (e.target.id === 'frameModal') closeFrameModal();
  });

  // Escape/Enter 全局键（仅 frameModal/delModal/newModal 三个分支；
  // delModal/newModal 的关闭逻辑内联展开，等价 slots.js 的 closeDelModal/closeNewModal）
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#frameModal').classList.contains('show')) closeFrameModal();
    if (e.key === 'Escape' && $('#delModal').classList.contains('show')) $('#delModal').classList.remove('show');
    if (e.key === 'Escape' && $('#newModal').classList.contains('show')) {
      $('#newModal').classList.remove('show');
      $('#newSlotErr').textContent = '';
      $('#newSlotInput').classList.remove('input-err');
    }
    if (e.key === 'Enter' && $('#frameModal').classList.contains('show')) applyFrameSize();
  });

  function stopCam() {
    if (state.camStream) state.camStream.getTracks().forEach((tr) => tr.stop());
    state.camStream = null;
    state.camOn = false;
    stage.classList.remove('live');
    const mStage = $('#mStage');
    if (mStage) mStage.classList.remove('live');
    const kbStage = $('#kbStage');
    if (kbStage) kbStage.classList.remove('live');
    $('#btnCamToggle').textContent = t('cam.start');
  }

  $('#btnCamToggle').addEventListener('click', () => (state.camOn ? stopCam() : startCam()));

  $('#camSelect').addEventListener('change', async (e) => {
    state.camDeviceId = e.target.value;
    localStorage.setItem('ap_cam_id', state.camDeviceId || '');
    refreshCamBindState();
    if (state.camOn) {
      stopCam();
      await startCam();
    }
  });

  // ---- 制作页拾取状态（导出给 P5 maker 使用） ----------------------------------
  const mkPickState = { mode: null, resolve: null, start: null, cur: null, moved: false };

  // ---- AI 可视化叠加 -----------------------------------------------------------
  function drawAiVis(canvasEl) {
    const vis = state.aiVis;
    if (!vis) return;
    const c = canvasEl.getContext('2d');
    const sx = canvasEl.width / state.resW;
    const sy = canvasEl.height / state.resH;
    c.save();
    if (vis.screen) {
      c.strokeStyle = '#34d399';
      c.lineWidth = 2.5;
      c.setLineDash([8, 5]);
      c.strokeRect(vis.screen.x * sx, vis.screen.y * sy, vis.screen.w * sx, vis.screen.h * sy);
      c.setLineDash([]);
      c.fillStyle = 'rgba(52,211,153,0.10)';
      c.fillRect(vis.screen.x * sx, vis.screen.y * sy, vis.screen.w * sx, vis.screen.h * sy);
      c.fillStyle = '#34d399';
      c.font = '700 13px "JetBrains Mono", Consolas, sans-serif';
      c.fillText('SCREEN', vis.screen.x * sx + 6, Math.max(16, vis.screen.y * sy + 18));
    }
    if (vis.kb) {
      c.strokeStyle = '#fbbf24';
      c.lineWidth = 2.5;
      c.strokeRect(vis.kb.x1 * sx, vis.kb.y1 * sy, (vis.kb.x2 - vis.kb.x1) * sx, (vis.kb.y2 - vis.kb.y1) * sy);
      c.fillStyle = 'rgba(251,191,36,0.10)';
      c.fillRect(vis.kb.x1 * sx, vis.kb.y1 * sy, (vis.kb.x2 - vis.kb.x1) * sx, (vis.kb.y2 - vis.kb.y1) * sy);
      c.fillStyle = '#fbbf24';
      c.font = '700 13px "JetBrains Mono", Consolas, sans-serif';
      c.fillText('KB', vis.kb.x1 * sx + 6, vis.kb.y1 * sy + 18);
    }
    if (vis.edges) {
      const r = 7 + Math.sin(Date.now() / 160) * 3;
      c.fillStyle = '#f0556b';
      c.strokeStyle = '#fff';
      c.lineWidth = 1.5;
      for (const k of ['left', 'top', 'right', 'bottom']) {
        const p = vis.edges[k];
        if (!p) continue;
        c.beginPath();
        c.arc(p[0] * sx, p[1] * sy, r, 0, Math.PI * 2);
        c.fill();
        c.stroke();
      }
    }
    if (vis.center) {
      const cx = vis.center[0] * sx;
      const cy = vis.center[1] * sy;
      c.strokeStyle = '#6c8cff';
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(cx, cy, 13, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.moveTo(cx - 20, cy);
      c.lineTo(cx - 6, cy);
      c.moveTo(cx + 6, cy);
      c.lineTo(cx + 20, cy);
      c.moveTo(cx, cy - 20);
      c.lineTo(cx, cy - 6);
      c.moveTo(cx, cy + 6);
      c.lineTo(cx, cy + 20);
      c.stroke();
    }
    c.restore();
  }

  // ---- 标定预览图形（pick:/rect: 模式或保存后闪烁） -----------------------------
  function cfgPreviewShapes() {
    if (!state.cfg) return null;
    let mode = null;
    if (state.camMode && (state.camMode.startsWith('pick:') || state.camMode.startsWith('rect:'))) {
      mode = state.camMode;
    } else if (state.cfgFlash && Date.now() < state.cfgFlash.until) {
      mode = state.cfgFlash.mode;
    }
    if (!mode) return null;
    const cfg = state.cfg;
    const kind = mode.slice(0, 4) === 'pick' ? 'pick' : 'rect';
    const field = mode.slice(5);
    const out = { pts: [], rects: [] };
    const isPt = (a) => Array.isArray(a) && a.length === 2 && (a[0] > 0 || a[1] > 0);
    const isRect = (a) => Array.isArray(a) && a.length === 4 && (a[2] > a[0] || a[3] > a[1]);
    if (kind === 'rect') {
      if (field === '卡饭输入法键盘像素数据') {
        const kb = cfg['卡饭输入法键盘像素数据'];
        if (kb && isPt(kb[2]) && isPt(kb[3])) {
          out.rects.push({ l: kb[2][0], t: kb[2][1], r: kb[3][0], b: kb[3][1], color: '#fbbf24', tag: 'KB' });
        }
      } else if (field === '手机屏幕像素区域') {
        const r =
          cfg['手机屏幕像素区域'] || [
            cfg['触控笔可控区最左侧位置___'],
            cfg['触控笔可控区最顶部位置___'],
            cfg['触控笔可控区最右侧位置___'],
            cfg['触控笔可控区最底部位置___'],
          ];
        if (isRect(r) && r.every((v) => Math.abs(v) > 0 && Math.abs(v) <= Math.max(state.resW, state.resH))) {
          out.rects.push({ l: r[0], t: r[1], r: r[2], b: r[3], color: '#34d399', tag: 'SCREEN' });
        }
      } else if (field === '游戏像素区域') {
        const r = cfg['游戏像素区域'] || cfg['游戏区域'];
        if (isRect(r)) {
          out.rects.push({ l: r[0], t: r[1], r: r[2], b: r[3], color: '#22d3ee', tag: 'GAME' });
        }
      }
      return out;
    }
    if (field === '图像中心') {
      let p = cfg['图像中心像素'];
      if (!isPt(p)) p = mmAnchorPx();
      out.pts.push({ x: p[0], y: p[1], color: '#6c8cff', tag: 'IMG' });
      return out;
    }
    const EDGE_MAP = {
      触控笔可控区最左侧位置___: ['L', 'left'],
      触控笔可控区最顶部位置___: ['T', 'top'],
      触控笔可控区最右侧位置___: ['R', 'right'],
      触控笔可控区最底部位置___: ['B', 'bottom'],
    };
    if (EDGE_MAP[field]) {
      const pen = cfg['触控笔中心'];
      const ruler = cfg['标尺卡宽高像素'];
      if (Array.isArray(pen) && ruler && ruler[0] > 0) {
        const pL = mm2pxLocal(cfg['触控笔可控区最左侧位置___'], pen[1]);
        const pR = mm2pxLocal(cfg['触控笔可控区最右侧位置___'], pen[1]);
        const pT = mm2pxLocal(pen[0], cfg['触控笔可控区最顶部位置___']);
        const pB = mm2pxLocal(pen[0], cfg['触控笔可控区最底部位置___']);
        const x1 = pL[0];
        const x2 = pR[0];
        const y1 = pT[1];
        const y2 = pB[1];
        out.rects.push({ l: x1, t: y1, r: x2, b: y2, color: 'rgba(240,85,107,0.55)', tag: 'CTRL', faint: true });
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const side = EDGE_MAP[field][1];
        const ep = side === 'left' ? [x1, midY] : side === 'right' ? [x2, midY] : side === 'top' ? [midX, y1] : [midX, y2];
        out.pts.push({ x: ep[0], y: ep[1], color: '#f0556b', tag: EDGE_MAP[field][0] });
      }
      return out;
    }
    const NAV_MAP = {
      back键坐标___: 'BACK',
      home键坐标___: 'HOME',
      menu键坐标___: 'MENU',
      后台全杀键坐标___: 'KILL',
    };
    if (NAV_MAP[field] && isPt(cfg[field])) {
      out.pts.push({ x: cfg[field][0], y: cfg[field][1], color: '#c084fc', tag: NAV_MAP[field] });
    }
    return out;
  }

  function drawCfgPreview(canvasEl) {
    const shapes = cfgPreviewShapes();
    if (!shapes) return;
    const c = canvasEl.getContext('2d');
    const sx = canvasEl.width / state.resW;
    const sy = canvasEl.height / state.resH;
    const pulse = 8 + Math.sin(Date.now() / 160) * 3;
    c.save();
    for (const r of shapes.rects) {
      const x = r.l * sx;
      const y = r.t * sy;
      const w = (r.r - r.l) * sx;
      const h = (r.b - r.t) * sy;
      c.strokeStyle = r.color;
      c.lineWidth = r.faint ? 1.5 : 2.5;
      c.setLineDash(r.faint ? [4, 5] : [8, 5]);
      c.strokeRect(x, y, w, h);
      c.setLineDash([]);
      if (!r.faint) {
        const fillMap = {
          '#34d399': 'rgba(52,211,153,0.10)',
          '#22d3ee': 'rgba(34,211,238,0.10)',
          '#fbbf24': 'rgba(251,191,36,0.10)',
        };
        c.fillStyle = fillMap[r.color] || 'rgba(255,255,255,0.08)';
        c.fillRect(x, y, w, h);
      }
      c.fillStyle = r.faint ? 'rgba(240,85,107,0.8)' : r.color;
      c.font = '700 13px "JetBrains Mono", Consolas, sans-serif';
      c.fillText(r.tag, x + 6, Math.max(16, y + 18));
    }
    for (const p of shapes.pts) {
      const x = p.x * sx;
      const y = p.y * sy;
      c.strokeStyle = p.color;
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(x, y, pulse + 5, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.moveTo(x - 22, y);
      c.lineTo(x - 12, y);
      c.moveTo(x + 12, y);
      c.lineTo(x + 22, y);
      c.moveTo(x, y - 22);
      c.lineTo(x, y - 12);
      c.moveTo(x, y + 12);
      c.lineTo(x, y + 22);
      c.stroke();
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(x, y, 3.5, 0, Math.PI * 2);
      c.fill();
      c.font = '700 13px "JetBrains Mono", Consolas, sans-serif';
      c.fillText(p.tag, x + 14, y - 14);
    }
    c.restore();
  }

  // ---- 帧绘制 + 主循环 ----------------------------------------------------------
  function paintFrame(c, landscape, stretch) {
    const c2 = c.getContext('2d');
    c2.save();
    c2.fillStyle = '#05070c';
    c2.fillRect(0, 0, c.width, c.height);
    if (landscape) {
      if (stretch) {
        c2.drawImage(video, 0, 0, c.width, c.height);
      } else {
        c2.translate(c.width, c.height);
        c2.rotate(Math.PI);
        c2.drawImage(video, 0, 0, c.width, c.height);
      }
    } else {
      c2.translate(c.width, 0);
      c2.rotate(Math.PI / 2);
      c2.drawImage(video, 0, 0, c.height, c.width);
    }
    c2.restore();
    if (
      !landscape &&
      state.gDraft &&
      Array.isArray(state.gDraft.imgPx) &&
      (state.gDraft.imgPx[0] > 0 || state.gDraft.imgPx[1] > 0)
    ) {
      const gx = (state.gDraft.imgPx[0] / state.resW) * c.width;
      const gy = (state.gDraft.imgPx[1] / state.resH) * c.height;
      c2.save();
      c2.strokeStyle = '#6c8cff';
      c2.lineWidth = 2.5;
      c2.beginPath();
      c2.arc(gx, gy, 13, 0, Math.PI * 2);
      c2.stroke();
      c2.beginPath();
      c2.moveTo(gx - 20, gy);
      c2.lineTo(gx - 6, gy);
      c2.moveTo(gx + 6, gy);
      c2.lineTo(gx + 20, gy);
      c2.moveTo(gx, gy - 20);
      c2.lineTo(gx, gy - 6);
      c2.moveTo(gx, gy + 6);
      c2.lineTo(gx, gy + 20);
      c2.stroke();
      c2.fillStyle = '#6c8cff';
      c2.font = '600 15px "JetBrains Mono", Consolas, sans-serif';
      c2.fillText('IMG', gx + 17, gy - 16);
      c2.restore();
    }
  }

  function runExtraDraw(canvasEl, id) {
    for (const fn of App.camera.extraDraw) {
      try {
        fn(canvasEl, id);
      } catch (e) {}
    }
  }

  function drawLoop() {
    if (state.camOn && video.videoWidth) {
      paintFrame(canvas, false);
      drawCfgPreview(canvas);
      if (state.kbOverlayOn) App.keyboard && App.keyboard.drawKbKeys && App.keyboard.drawKbKeys(canvas);
      if (state.aiVis) drawAiVis(canvas);
      runExtraDraw(canvas, 'camCanvas');
      const mCanvas = $('#mCanvas');
      if (mCanvas) {
        paintFrame(mCanvas, state.camLandscape);
        if (state.kbOverlayOn && !state.camLandscape)
          App.keyboard && App.keyboard.drawKbKeys && App.keyboard.drawKbKeys(mCanvas);
        runExtraDraw(mCanvas, 'mCanvas');
      }
      const atCanvas = $('#atCanvas');
      if (atCanvas) {
        paintFrame(atCanvas, false);
        runExtraDraw(atCanvas, 'atCanvas');
      }
      const rCanvas = $('#rCanvas');
      if (rCanvas) {
        paintFrame(rCanvas, state.recLandscape, true);
        runExtraDraw(rCanvas, 'rCanvas');
      }
      const mkCanvas = $('#mkCanvas');
      if (mkCanvas) {
        paintFrame(mkCanvas, state.mkLandscape, true);
        runExtraDraw(mkCanvas, 'mkCanvas');
      }
      const kbCanvas = $('#kbCanvas');
      if (kbCanvas) {
        paintFrame(kbCanvas, state.camLandscape);
        runExtraDraw(kbCanvas, 'kbCanvas');
      }
    }
    requestAnimationFrame(drawLoop);
  }

  // ---- 坐标换算 -----------------------------------------------------------------
  function evtToCanvas(evt) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((evt.clientX - r.left) / r.width) * canvas.width,
      y: ((evt.clientY - r.top) / r.height) * canvas.height,
    };
  }

  function canvasToCfg(pt, c = canvas) {
    return {
      x: Math.round((pt.x / c.width) * state.resW),
      y: Math.round((pt.y / c.height) * state.resH),
    };
  }

  // ---- 指针交互 -------------------------------------------------------------------
  let dragging = null;
  let stroking = null;

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', async (evt) => {
    const pt = evtToCanvas(evt);
    if (state.camMode.startsWith('start:')) {
      handlers.start(state.camMode.slice(6), evt, pt);
      return;
    }
    if (evt.button === 2) {
      if (!App.requireConnected()) return;
      evt.preventDefault();
      const cfg = canvasToCfg(pt);
      const res = await App.api.arm.call('penStroke', { px: cfg.x, py: cfg.y, phase: 'down' });
      if (!res.ok) {
        toast('Pen stroke failed: ' + res.error, 'err');
        return;
      }
      stroking = { lastX: cfg.x, lastY: cfg.y };
      canvas.setPointerCapture(evt.pointerId);
      stage.classList.add('stroking');
      return;
    }
    if (evt.button === 1) {
      evt.preventDefault();
      if (!App.requireConnected()) return;
      const cfg = canvasToCfg(pt);
      $('#pxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      App.run('mulClick', { px: cfg.x, py: cfg.y, count: +$('#mulCount').value || 1, intv: 0 });
      return;
    }
    if (evt.button !== 0) return;
    if (state.camMode.startsWith('rect:') || state.camMode.startsWith('grect:')) {
      dragging = { start: pt, end: pt };
      canvas.setPointerCapture(evt.pointerId);
    } else if (state.camMode.startsWith('gpick:')) {
      if (state.camMode.slice(6) === 'img') handlers.globalImg(canvasToCfg(pt));
      handlers.disarm?.();
    } else if (state.camMode.startsWith('pick:')) {
      const field = state.camMode.slice(5);
      handlers.pick(field, canvasToCfg(pt));
    } else {
      if (!App.requireConnected()) return;
      const cfg = canvasToCfg(pt);
      $('#pxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      const mm = px2mmLocal(cfg.x, cfg.y);
      $('#mmLabel').textContent = 'MM: (' + mm[0].toFixed(1) + ', ' + mm[1].toFixed(1) + ')';
      const r = await App.run('tap', { px: cfg.x, py: cfg.y });
      if (r !== null) await App.run('centre', {});
    }
  });

  canvas.addEventListener('pointermove', (evt) => {
    const pt = evtToCanvas(evt);
    const cfg = canvasToCfg(pt);
    $('#pxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
    if (state.cfg) {
      const mm = px2mmLocal(cfg.x, cfg.y);
      $('#mmLabel').textContent = 'MM: (' + mm[0].toFixed(1) + ', ' + mm[1].toFixed(1) + ')';
    }
    if (stroking) {
      if ((Math.abs(cfg.x - stroking.lastX) > 2 || Math.abs(cfg.y - stroking.lastY) > 2) && cfg.x > 0 && cfg.y > 0) {
        stroking.lastX = cfg.x;
        stroking.lastY = cfg.y;
        App.api.arm.call('penStroke', { px: cfg.x, py: cfg.y, phase: 'move' });
      }
    }
    if (dragging) {
      dragging.end = pt;
      const cr = canvas.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      const left = Math.min(dragging.start.x, dragging.end.x) * (cr.width / canvas.width) + (cr.left - sr.left);
      const top = Math.min(dragging.start.y, dragging.end.y) * (cr.height / canvas.height) + (cr.top - sr.top);
      selRect.style.display = 'block';
      selRect.style.left = left + 'px';
      selRect.style.top = top + 'px';
      selRect.style.width = Math.abs(dragging.end.x - dragging.start.x) * (cr.width / canvas.width) + 'px';
      selRect.style.height = Math.abs(dragging.end.y - dragging.start.y) * (cr.height / canvas.height) + 'px';
      const w = Math.round(Math.abs(dragging.end.x - dragging.start.x));
      const h = Math.round(Math.abs(dragging.end.y - dragging.start.y));
      selRectLabel.textContent = w + ' × ' + h + ' px';
    }
  });

  async function endPenStroke() {
    if (!stroking) return false;
    stroking = null;
    stage.classList.remove('stroking');
    await App.api.arm.call('penStroke', { px: 0, py: 0, phase: 'up' });
    return true;
  }

  canvas.addEventListener('pointerup', async (evt) => {
    if (evt.button === 2 && (await endPenStroke())) return;
    if (!dragging) return;
    const a = canvasToCfg(dragging.start);
    const b = canvasToCfg(dragging.end);
    const lt = { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y) };
    const rb = { x: Math.max(a.x, b.x), y: Math.max(a.y, b.y) };
    const w = rb.x - lt.x;
    const h = rb.y - lt.y;
    selRect.style.display = 'none';
    dragging = null;
    if (w < 8 || h < 8) {
      selRect.style.display = 'none';
      dragging = null;
      return;
    }
    if (state.camMode.startsWith('grect:')) {
      handlers.globalRuler({ w, h, lt, rb });
      handlers.disarm?.();
      return;
    }
    handlers.applyRect(state.camMode.slice(5), { w, h, lt, rb });
  });

  canvas.addEventListener('pointercancel', endPenStroke);

  // ---- px ↔ mm 换算 ---------------------------------------------------------------
  function mmAnchorPx() {
    const cfg = state.cfg || {};
    const a = cfg['图像中心像素'];
    if (Array.isArray(a) && a.length === 2 && (a[0] || a[1])) return a;
    return [state.resW / 2, state.resH / 2];
  }

  function px2mmFrameAnchor(px, py) {
    const cfg = state.cfg || {};
    const ruler = cfg['标尺卡宽高像素'] || [0, 0];
    const img = cfg['图像中心'] || [0, 0];
    const sx = ruler[0] ? 50 / ruler[0] : 1;
    const sy = ruler[1] ? 50 / (ruler[1] - 9 || 1) : 1;
    return [img[0] + (px - state.resW / 2) * sx, img[1] + (py - state.resH / 2) * sy];
  }

  function px2mmLocal(px, py) {
    const cfg = state.cfg || {};
    const ruler = cfg['标尺卡宽高像素'] || [0, 0];
    const pen = cfg['触控笔中心'] || [0, 0];
    const anchor = mmAnchorPx();
    const sx = ruler[0] ? 50 / ruler[0] : 1;
    const sy = ruler[1] ? 50 / (ruler[1] - 9 || 1) : 1;
    return [pen[0] + (px - anchor[0]) * sx, pen[1] + (py - anchor[1]) * sy];
  }

  function mm2pxLocal(mmX, mmY) {
    const cfg = state.cfg || {};
    const ruler = cfg['标尺卡宽高像素'] || [0, 0];
    const pen = cfg['触控笔中心'] || [0, 0];
    const anchor = mmAnchorPx();
    const sx = ruler[0] ? 50 / ruler[0] : 1;
    const sy = ruler[1] ? 50 / (ruler[1] - 9 || 1) : 1;
    return [anchor[0] + (mmX - pen[0]) / sx, anchor[1] + (mmY - pen[1]) / sy];
  }

  // ---- 摄像头绑定状态 / 绑定按钮 / 拍照 --------------------------------------------
  function selectedCamName() {
    const sel = $('#camSelect');
    const opt = sel.options[sel.selectedIndex];
    return opt ? opt.textContent : '';
  }

  let camBindMode = 'bind';
  let camBindOwner = '';

  async function refreshCamBindState() {
    const btn = $('#btnCamBind');
    const stateEl = $('#camBindState');
    if (!btn) return;
    const arm = state.arms[+$('#armSelect').value];
    const camName = selectedCamName();
    if (!arm || !camName) {
      btn.disabled = true;
      btn.textContent = t('cam.bind');
      stateEl.textContent = '--';
      return;
    }
    btn.disabled = false;
    const meta = await App.api.armMeta.read(arm.uniqueId);
    let other = null;
    for (const a of state.arms) {
      if (a.uniqueId === arm.uniqueId) continue;
      const m = await App.api.armMeta.read(a.uniqueId);
      if (m && m.camera === camName) {
        other = m;
        break;
      }
    }
    if (meta && meta.camera === camName) {
      camBindMode = 'unbind';
      btn.textContent = t('cam.unbind');
      stateEl.textContent = t('cam.boundHere').replace('{cam}', camName);
    } else if (other) {
      camBindMode = 'swap';
      camBindOwner = other.name || '';
      btn.textContent = t('cam.rebind');
      stateEl.textContent = t('cam.boundOther').replace('{cam}', camName).replace('{arm}', camBindOwner);
    } else {
      camBindMode = 'bind';
      btn.textContent = t('cam.bind');
      stateEl.textContent = t('cam.notBound').replace('{cam}', camName);
    }
  }

  $('#btnCamBind').addEventListener('click', async () => {
    const arm = state.arms[+$('#armSelect').value];
    const camName = selectedCamName();
    if (!arm || !camName) return;
    if (camBindMode === 'unbind') {
      await App.api.cameras.unbind(arm.uniqueId);
      toast(t('cam.unbindDone'), 'ok');
    } else if (camBindMode === 'swap') {
      const res = await App.api.cameras.swap(arm.uniqueId, camName);
      toast(t('cam.swapDone').replace('{cam}', camName).replace('{arm}', arm.name), 'ok');
      logLine('ok', 'camera swap: ' + camName + ' from ' + (res.otherName || camBindOwner) + ' to ' + arm.name);
    } else {
      await App.api.cameras.bind(arm.uniqueId, camName);
      toast(t('cam.bindDone').replace('{arm}', arm.name).replace('{cam}', camName), 'ok');
    }
    refreshCamBindState();
  });

  $('#btnShot').addEventListener('click', async () => {
    if (!state.camOn) return toast(t('shot.camOff'), 'warn');
    const arm = state.arms[state.armIdx] || state.arms[+$('#armSelect').value];
    if (!arm || !state.connected) return toast('Connect an arm first', 'warn');
    const dataUrl = canvas.toDataURL('image/png');
    const res = await App.api.shot.save(arm.uniqueId, dataUrl);
    if (!res.ok) return toast('Photo failed: ' + res.error, 'err');
    toast(t('shot.saved').replace('{file}', res.file), 'ok', 4200);
    logLine('ok', 'snapshot saved ' + res.file);
  });

  // ---- 对外接口 + 启动 -------------------------------------------------------------
  App.camera = {
    refreshCameras,
    startCam,
    stopCam,
    refreshCamBindState,
    updateFrameSizeLabel,
    applyCamControls,
    updateCamControlBtns,
    applyManualOrientation,
    applyRecordOrientation,
    applyMakerOrientation,
    px2mmLocal,
    mm2pxLocal,
    mmAnchorPx,
    px2mmFrameAnchor,
    canvasToCfg,
    evtToCanvas,
    paintFrame,
    mkPickState,
    handlers,
    extraDraw: [],
    async init() {
      try {
        await refreshCameras();
        if (!state.camDeviceId) state.camDeviceId = $('#camSelect').value || null;
        await startCam();
      } catch (e) {
        logLine('warn', 'auto camera start failed: ' + e.message);
      }
    },
  };

  // 等价原版启动序列（boot 之前的立即执行部分）
  updateCamControlBtns();
  applyManualOrientation();
  applyRecordOrientation();
  updateFrameSizeLabel();

  drawLoop();
})();
