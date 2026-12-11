/**
 * pages/manual.js — 手动页（P3 实装）。
 * 行为等价复刻 app.decoded.js：
 *   MANUAL_MAP / manualHome / #btnManualRun (2464-2522)
 *   #btnManualTap / #mPenDown / #mPenUp / #mCentre / #mVerify (2523-2617)
 *   NAVKEY_LABEL / navCoordReady / .navkey-btn[data-navkey] (2618-2687)
 *   KB 行常量 + buildKb/lightKey (2890-2938)；键盘实现由 core/keyboard.js 负责
 *   #btnClearText / #btnType / #btnKbOverlay (2939-2981)
 *   #mCanvas 指针交互 + #mOrientBtn (4698-4774)
 *   页面注册 (onShow/onConnected/onLang)
 * 注：updateManualStatus 已由 slots.js 实现；#mCanvas 每帧绘制由 camera.js drawLoop 负责。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$, toast } = App.dom;
  const state = App.state;
  const api = App.api;
  const t = (k) => App.i18n.t(k);
  const zh = () => App.i18n.lang === 'zh';
  const logLine = (lv, m) => App.log.logLine(lv, m);
  const run = (a, p, ok) => App.run(a, p, ok);
  const requireConnected = () => App.requireConnected();

  // ===== 手势执行（2464-2522）=====
  const MANUAL_MAP = {
    up: ['swipeB', '上划起点'],
    down: ['swipeT', '下划起点'],
    left: ['swipeL', '左划起点'],
    right: ['swipeR', '右划起点'],
    pull: ['pullDown', '下拉起点'],
  };

  async function manualHome() {
    const r = await api.arm.call('centre', {});
    if (r.ok && r.data !== false) {
      logLine('info', 'manual: back at image centre');
    }
  }

  const btnManualRun = $('#btnManualRun');
  if (btnManualRun) {
    btnManualRun.addEventListener('click', () => {
      if (!requireConnected()) return;
      const g = $('#manualGesture').value;
      const [action, startKey] = MANUAL_MAP[g] || [];
      if (!action) return;
      const params = {};
      if (startKey && state.cfg) {
        const s =
          state.cfg['划动起点'] && state.cfg['划动起点'].竖屏
            ? state.cfg['划动起点'].竖屏[startKey]
            : null;
        if (Array.isArray(s) && s[0] && s[1]) {
          params.x = s[0];
          params.y = s[1];
        }
      }
      run(action, params, t('gest.' + g) + ' done');
    });
  }

  // ===== 手动笔（2523-2617）=====
  const btnManualTap = $('#btnManualTap');
  if (btnManualTap) {
    btnManualTap.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const r = await api.arm.call('penDown', {});
      if (!r.ok) {
        toast('tap failed: ' + r.error, 'err');
        logLine('error', 'manual tap: ' + r.error);
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 60));
      const up = await api.arm.call('penUp');
      if (up.ok) {
        toast('Tap done', 'ok', 1200);
        logLine('ok', 'manual tap done');
        await manualHome();
      }
    });
  }

  const mPenDown = $('#mPenDown');
  if (mPenDown) {
    mPenDown.addEventListener('click', () => {
      if (requireConnected()) {
        run('penDown', {}, 'Pen down');
      }
    });
  }

  const mPenUp = $('#mPenUp');
  if (mPenUp) {
    mPenUp.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const r = await run('penUp', {}, 'Pen up');
      if (r !== null) {
        await manualHome();
      }
    });
  }

  const mCentre = $('#mCentre');
  if (mCentre) {
    mCentre.addEventListener('click', () => {
      if (requireConnected()) {
        run('centre', {}, 'Back at image centre');
      }
    });
  }

  const mVerify = $('#mVerify');
  if (mVerify) {
    mVerify.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const ic = state.cfg && state.cfg['图像中心像素'];
      if (!Array.isArray(ic) || !(ic[0] > 0) || !(ic[1] > 0)) {
        toast(
          zh()
            ? '还没标定图像中心像素，请先在「标定机位」中点击"图像中心"'
            : 'No image centre pixel yet — calibrate first',
          'err',
          4000
        );
        return;
      }
      let mm = [NaN, NaN];
      try {
        mm = App.camera.px2mmLocal(ic[0], ic[1]);
      } catch {}
      logLine(
        'info',
        '[校准验证] tap 图像中心像素 (' +
          ic[0] +
          ',' +
          ic[1] +
          ') → px2mmLocal=(' +
          mm[0]?.toFixed(1) +
          ',' +
          mm[1]?.toFixed(1) +
          ')'
      );
      state.atMarker = {
        kind: 'tap',
        x: ic[0],
        y: ic[1],
        until: Date.now() + 5000,
      };
      const r = await run('tap', { px: ic[0], py: ic[1] });
      logLine(
        r === false ? 'warn' : r === null ? 'error' : 'ok',
        '[校准验证] arm.tap (' +
          ic[0] +
          ',' +
          ic[1] +
          ') → ' +
          (r === true ? 'MOVED+touched' : r === false ? 'BLOCKED' : 'NOT SENT: ' + r)
      );
    });
  }

  // ===== 导航键（2618-2687）=====
  const NAVKEY_LABEL = {
    back键坐标___: 'Back',
    home键坐标___: 'Home',
    menu键坐标___: 'Menu',
  };

  function navCoordReady(field) {
    const v = state.cfg && state.cfg[field];
    return Array.isArray(v) && v[0] > 0 && v[1] > 0;
  }

  $$('.navkey-btn[data-navkey]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const field = btn.dataset.navkey;
      const label = field === '__killAll__' ? t('script.killall') : NAVKEY_LABEL[field];
      if (field === '__killAll__') {
        const missing = [];
        if (!navCoordReady('menu键坐标___')) missing.push('Menu');
        if (!navCoordReady('后台全杀键坐标___')) missing.push(t('script.killall'));
        if (missing.length) {
          toast(
            zh()
              ? '缺少按键坐标：' + missing.join('、') + '。请在机位设置「脚本参数」中拾取并保存后再执行'
              : 'Missing nav-key coordinate: ' + missing.join(', ') + '. Pick & save it in Script Parameters first.',
            'warn',
            4200
          );
          return;
        }
        const r = await run('killAll', {}, label + ' done');
        if (r !== null) {
          await manualHome();
        }
        return;
      }
      if (!navCoordReady(field)) {
        toast(
          zh()
            ? '缺少 ' + label + ' 键坐标。请在机位设置「脚本参数」中点 ⌖ ' + label + ' 在画面拾取并保存'
            : label + ' key coordinate missing — pick it with ⌖ ' + label + ' in Script Parameters and save',
          'warn',
          4200
        );
        return;
      }
      const r = await run('navKey', { field }, label + ' done');
      if (r !== null && r !== false) {
        await manualHome();
      }
    });
  });

  // ===== 键位预览（2890-2938）=====
  // 键盘行常量/Build/高亮由 App.keyboard 负责；加载时先构建一次字母布局。
  if (App.keyboard && App.keyboard.buildKb) {
    App.keyboard.buildKb(false);
  }

  // ===== 文字输入（2939-2981）=====
  const btnClearText = $('#btnClearText');
  if (btnClearText) {
    btnClearText.addEventListener('click', () => {
      $('#typeText').value = '';
    });
  }

  const btnType = $('#btnType');
  if (btnType) {
    btnType.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const text = $('#typeText').value;
      if (!text) {
        return toast('Nothing to type', 'warn');
      }
      const r = await run(
        'inputText',
        { text, switchNum: $('#switchNum').checked, skipToggle: true },
        'Typed ' + text.length + ' chars'
      );
      if (r !== null) {
        await manualHome();
      }
    });
  }

  const btnKbOverlay = $('#btnKbOverlay');
  if (btnKbOverlay) {
    btnKbOverlay.addEventListener('click', () => {
      state.kbOverlayOn = !state.kbOverlayOn;
      $('#btnKbOverlay').classList.toggle('active', state.kbOverlayOn);
      toast(
        state.kbOverlayOn
          ? '键位叠加：开 — 黄色圆圈=机械臂实际要点的坐标，对照真实键盘看偏差'
          : '键位叠加：关',
        ''
      );
    });
  }

  // ===== mCanvas 指针交互 + 方向切换（4698-4774）=====
  const mCanvas = $('#mCanvas');
  if (mCanvas) {
    const mEvtToCanvas = (e) => {
      const rect = mCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * mCanvas.width,
        y: ((e.clientY - rect.top) / rect.height) * mCanvas.height,
      };
    };
    const mToCfg = (pt) =>
      state.camLandscape
        ? {
            x: Math.round((pt.y / mCanvas.height) * state.resW),
            y: Math.round((1 - pt.x / mCanvas.width) * state.resH),
          }
        : App.camera.canvasToCfg(pt, mCanvas);

    mCanvas.addEventListener('pointermove', (e) => {
      const cfg = mToCfg(mEvtToCanvas(e));
      $('#mPxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      if (state.cfg) {
        const mm = App.camera.px2mmLocal(cfg.x, cfg.y);
        $('#mMmLabel').textContent = 'MM: (' + mm[0].toFixed(1) + ', ' + mm[1].toFixed(1) + ')';
      }
    });

    mCanvas.addEventListener('pointerdown', async (e) => {
      if (e.button !== 0) return;
      if (!requireConnected()) return;
      const cfg = mToCfg(mEvtToCanvas(e));
      $('#mPxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      const mm = App.camera.px2mmLocal(cfg.x, cfg.y);
      $('#mMmLabel').textContent = 'MM: (' + mm[0].toFixed(1) + ', ' + mm[1].toFixed(1) + ')';
      logLine('info', 'manual tap @ (' + cfg.x + ', ' + cfg.y + ') px');
      const r = await run('tap', { px: cfg.x, py: cfg.y });
      if (r !== null) {
        await manualHome();
      }
    });

    const mOrientBtn = $('#mOrientBtn');
    if (mOrientBtn) {
      mOrientBtn.addEventListener('click', () => {
        state.camLandscape = !state.camLandscape;
        localStorage.setItem('ap_manual_landscape', state.camLandscape ? '1' : '0');
        App.camera.applyManualOrientation();
      });
    }
  }

  // ===== 页面注册 =====
  App.pages.register('manual', {
    onShow() {
      App.slots.renderManualSlots();
      App.slots.updateManualStatus();
    },
    onConnected() {
      App.slots.renderManualSlots();
      App.slots.updateManualStatus();
    },
    onLang() {
      App.slots.updateManualStatus();
    },
  });
})();
