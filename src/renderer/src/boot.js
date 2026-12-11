/**
 * boot.js — 新版渲染层入口。
 * 1) 按依赖顺序动态加载 core/* 与 pages/*（file:// 下不能用 ES Module，普通 script 串行加载）。
 * 2) 全部就绪后执行 start()：i18n → 弹窗 → 路由 → 窗口按钮 → 侧栏设备连接 → 引擎事件 → 初始刷新。
 * 启动序列等价复刻 app.decoded.js 末尾的 (async function boot()。
 */
'use strict';
(function () {
  window.App = window.App || {};

  const BASE = 'src/';
  const VER = '?v=2.1.15';
  const FILES = [
    'core/dom.js',
    'core/state.js',
    'core/i18n-table.js',
    'core/i18n.js',
    'core/log.js',
    'core/api.js',
    'core/ai.js',
    'core/camera.js',
    'core/slots.js',
    'core/keyboard.js',
    'core/atvision.js',
    'core/atloop.js',
    'core/mkexec.js',
    'core/mkeditor.js',
    'core/langedit.js',
    'pages/dashboard.js',
    'pages/manual.js',
    'pages/kbconfig.js',
    'pages/record.js',
    'pages/maker.js',
    'pages/aitask.js',
    'pages/ai.js',
    'pages/logs.js',
    'pages/help.js',
    'pages/dev.js',
  ];

  function loadScript(file) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = BASE + file + VER;
      s.onload = resolve;
      s.onerror = () => reject(new Error('load failed: ' + file));
      document.body.appendChild(s);
    });
  }

  // ---- 页面注册表 + 路由 ------------------------------------------------------
  const pages = {};
  App.pages = {
    register(name, mod) {
      pages[name] = mod;
      if (mod.placeholder) injectBanner(name);
      if (mod.onLang) App.events.on('lang', mod.onLang);
      if (mod.onConnected) App.events.on('connected', mod.onConnected);
    },
    get: (name) => pages[name],
  };

  /** 占位页横幅：提示该页功能尚未接线，可随时切回旧版。 */
  function injectBanner(name) {
    const section = document.getElementById('page-' + name);
    if (!section) return;
    const head = section.querySelector('.page-head');
    const div = document.createElement('div');
    div.className = 'migrate-banner';
    div.style.cssText =
      'margin:10px 0 0;padding:8px 12px;border:1px dashed #8a6d1d;border-radius:8px;' +
      'font-size:12px;color:#c8b26a;background:rgba(138,109,29,.08)';
    div.textContent =
      '🚧 新版界面迁移中（P1 骨架），本页功能暂未接线；去掉 URL 的 ?new=1 或清除 localStorage.ap_new 即可回到旧版。' +
      ' · This page is being migrated to the new build (P1 skeleton).';
    if (head && head.parentNode === section) section.insertBefore(div, head.nextSibling);
    else section.insertBefore(div, section.firstChild);
  }

  function bindRouter() {
    const { $$ } = App.dom;
    $$('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target =
          document.getElementById('page-' + btn.dataset.page) ||
          document.getElementById('page-dashboard');
        $$('.nav-item').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.page').forEach((p) => p.classList.remove('active'));
        target.classList.add('active');
        App.conn.updateDisconnMask();
        const mod = pages[btn.dataset.page];
        if (mod && mod.onShow) mod.onShow();
      });
    });
  }

  // ---- 服务状态（JxbService） -------------------------------------------------
  async function refreshService() {
    const { $ } = App.dom;
    const { t } = App.i18n;
    const st = await App.api.service.status();
    const tag = $('#serviceState');
    if (tag) {
      if (!st.installed) {
        tag.textContent = t('svc.off');
        tag.className = 'tag bad';
      } else if (!st.reachable) {
        tag.textContent = t('svc.unreachable');
        tag.className = 'tag warn';
      } else {
        tag.textContent = '' + t('svc.reachable') + (st.running ? ' · ' + t('svc.running') : '');
        tag.className = 'tag good';
      }
    }
    const installBtn = $('#btnInstallSvc');
    if (installBtn) installBtn.style.display = st.installed ? 'none' : '';
    return st;
  }

  async function installDriverService() {
    const { toast } = App.dom;
    const zh = App.i18n.lang === 'zh';
    const pending = toast(
      zh ? '正在安装驱动服务，请在弹窗中点击"是"…' : 'Installing driver — please approve the UAC prompt…',
      '',
      120000
    );
    let res;
    try {
      res = await App.api.service.install();
    } catch (err) {
      res = { ok: false, error: err.message };
    }
    pending._dismiss();
    if (res && res.ok) {
      toast(zh ? '驱动服务安装成功' : 'Driver service installed', 'ok');
      await refreshService();
      return { ok: true };
    }
    if (res && res.error === 'ELEVATION_CANCELED') {
      toast(zh ? '已取消授权，服务未安装' : 'Authorization canceled', 'warn');
    } else if (res && res.error === 'SERVICE_FILES_MISSING') {
      toast(zh ? '安装包缺少驱动文件，请重新下载完整版' : 'Driver files missing in this installation', 'err');
    } else {
      toast((zh ? '服务安装失败：' : 'Service install failed: ') + ((res && res.error) || ''), 'err', 5000);
    }
    await refreshService();
    return { ok: false, error: res && res.error };
  }

  // ---- 设备列表 / 连接 / 断开 --------------------------------------------------
  async function refreshArms(preserve = true) {
    const { $ } = App.dom;
    const state = App.state;
    const sel = $('#armSelect');
    // 重建前记住当前选中的机械臂 uniqueId：串口枚举顺序不稳定，
    // 仅按索引恢复会在顺序变化时指向另一台臂（2026-11-07 事故：
    // AI 标定后机位列表切到另一台臂，两机位只显示一个）。
    const prevArm = state.arms[+sel.value] || state.arms[state.armIdx];
    const prevUid = preserve && prevArm ? prevArm.uniqueId : null;
    state.arms = await App.api.arms.list();
    sel.innerHTML = '';
    state.arms.forEach((arm, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = arm.name + ' · ' + arm.com;
      sel.appendChild(opt);
    });
    if (!state.arms.length) {
      const opt = document.createElement('option');
      opt.textContent = '— CH340 not detected —';
      sel.appendChild(opt);
    }
    const hint = $('#noArmHint');
    if (hint) hint.style.display = state.arms.length ? 'none' : '';
    if (preserve && state.arms.length) {
      let idx = prevUid ? state.arms.findIndex((a) => a.uniqueId === prevUid) : -1;
      if (idx < 0 && state.armIdx >= 0 && state.armIdx < state.arms.length) idx = state.armIdx;
      if (idx >= 0) {
        sel.value = idx;
        state.armIdx = idx;
      }
    }
    await App.slots.refreshSlots();
    App.camera.refreshCamBindState();
    App.events.emit('arms-changed');
  }

  function bindConnect() {
    const { $, toast, showConfirm } = App.dom;
    const { logLine } = App.log;
    const { t } = App.i18n;
    const state = App.state;

    $('#btnConnect').addEventListener('click', async () => {
      const arm = state.arms[+$('#armSelect').value];
      if (!arm) return toast('No CH340 arm detected — check cable/driver', 'err');
      const slot =
        state.slot || $('#slotBtns .slot-btn.active')?.dataset.v || '1';
      const zh = App.i18n.lang === 'zh';
      const pending = toast(zh ? '正在连接设备…' : 'Connecting…', '', 180000);
      const res = await App.api.arm.connect(arm, slot);
      pending._dismiss();
      if (!res.ok) {
        logLine('error', 'connect failed: ' + (res.error || 'unknown'));
        if (res.restartAttempted && res.restart) {
          if (res.restart.canceled) {
            toast(t('svc.restartCanceled'), 'warn');
            await refreshService();
            return;
          }
          if (!res.restart.ok) {
            toast(t('svc.restartFail').replace('{err}', res.restart.error || ''), 'err');
            await refreshService();
            return;
          }
          toast(t('svc.autoRestartStillFails').replace('{err}', res.error), 'err');
          await refreshService();
          return;
        }
        if (res.error === 'SERVICE_UNREACHABLE') {
          if (res.status && !res.status.installed) {
            showConfirm({
              title: zh ? '未检测到驱动服务' : 'Driver service not found',
              message: zh
                ? '机械臂驱动服务 JxbService 尚未安装。点击确定后会弹出系统授权（UAC），允许后自动完成安装并启动，无需另找安装文件。'
                : 'The JxbService driver service is not installed. Click OK to approve the UAC prompt and install it automatically.',
              okText: zh ? '安装服务' : 'Install service',
              cancelText: zh ? '取消' : 'Cancel',
              onOk: async () => {
                const r = await installDriverService();
                if (r.ok) $('#btnConnect').click();
              },
            });
          } else {
            toast('JxbService unreachable — is the local server running?', 'err');
          }
        } else if (res.error === 'PORT_BUSY') {
          toast('Arm port busy — close other clients using it', 'err');
        } else if (res.error === 'PORT_MISSING') {
          toast('COM port missing — replug the arm', 'err');
        } else {
          toast('Connect failed: ' + res.error, 'err');
        }
        await refreshService();
        return;
      }
      state.cfg = res.config;
      state.hco = res.hco || 0;
      state.armIdx = +$('#armSelect').value;
      state.connectedArm = arm;
      state.slot = slot;
      state.lastPos = { x: 0, y: 0 };
      if (!state.cfg['划动起点'] || typeof state.cfg['划动起点'] !== 'object') {
        state.cfg['划动起点'] = { 竖屏: {}, 横屏: {} };
      } else if (!state.cfg['划动起点'].竖屏) {
        state.cfg['划动起点'].竖屏 = {};
      }
      App.conn.setConnected(true, arm.name, slot);
      // 原 connect 成功后的页面刷新（fillFormsFromCfg / renderCfg / updateSaveBtnLabel /
      // renderManualSlots / updateManualStatus / refreshCamBindState / refreshGlobalState）
      // 由各页面/模块订阅 connected 事件完成（P2+ 实装）。
      App.events.emit('connected');
      logLine('ok', 'connected ' + arm.name + ' (' + arm.com + ') slot #' + slot + ', hco=' + res.hco);
      if (res.restarted && res.restarted.ok) {
        toast(t('svc.autoRestarted'), 'ok', 4200);
        logLine('ok', 'JxbService was auto-restarted before connect');
        await refreshService();
      }
      toast('Connected · hco ' + res.hco, 'ok');
    });

    $('#btnDisconnect').addEventListener('click', async () => {
      await App.api.arm.disconnect();
      App.conn.setConnected(false);
      App.events.emit('disconnected');
      logLine('info', 'disconnected');
      toast('Disconnected', '', 1800);
    });

    $('#btnRefreshArms').addEventListener('click', async () => {
      await refreshArms(false);
      await refreshService();
      const zh = App.i18n.lang === 'zh';
      if (!state.arms.length) {
        toast(
          zh
            ? '仍未发现机械臂端口——请先安装 CH340 驱动（设备连接区有按钮），或更换 USB 线/接口后重试'
            : 'Still no arm port — install the CH340 driver (button in the connection card) or try another USB cable/port',
          'warn',
          6000
        );
      } else {
        toast(zh ? '发现 ' + state.arms.length + ' 台机械臂' : 'Found ' + state.arms.length + ' arm(s)', 'ok', 1500);
      }
    });

    $('#btnNewConn').addEventListener('click', async () => {
      try {
        await App.api.win.new();
      } catch (err) {
        toast('New window failed: ' + err.message, '', 2500);
      }
    });

    $('#armSelect').addEventListener('change', () => {
      App.state.armIdx = +$('#armSelect').value;
      App.slots.refreshSlots();
      App.camera.refreshCamBindState();
      App.events.emit('arms-changed');
    });
  }

  function bindCh340Install() {
    const { $, toast, showConfirm } = App.dom;
    $('#btnInstallCh340').addEventListener('click', () => {
      const zh = App.i18n.lang === 'zh';
      showConfirm({
        title: zh ? '安装 CH340 串口驱动' : 'Install CH340 serial driver',
        message: zh
          ? '将启动 CH341SER 驱动安装程序：请在系统授权中点"是"，再在驱动窗口点"安装(INSTALL)"。完成后重新插拔机械臂 USB，再点「刷新」。'
          : 'This launches the CH341SER driver installer: approve the UAC prompt, then click "Install (INSTALL)". Replug the arm USB afterwards, then click Refresh.',
        okText: zh ? '启动安装程序' : 'Run installer',
        cancelText: zh ? '取消' : 'Cancel',
        onOk: async () => {
          const pending = toast(zh ? '正在启动驱动安装程序…' : 'Launching driver installer…', '', 300000);
          let res;
          try {
            res = await App.api.driver.install();
          } catch (err) {
            res = { ok: false, error: err.message };
          }
          pending._dismiss();
          if (res && res.ok) {
            toast(zh ? '安装程序已结束——请重新插拔 USB 并点击「刷新」' : 'Installer finished — replug USB and click Refresh', 'ok', 6000);
          } else {
            toast((zh ? '驱动安装失败：' : 'Driver install failed: ') + ((res && res.error) || ''), 'err', 5000);
          }
        },
      });
    });
  }

  function bindServiceButtons() {
    const { $, toast, showConfirm } = App.dom;
    const { logLine } = App.log;
    const { t } = App.i18n;

    const installBtn = $('#btnInstallSvc');
    if (installBtn) {
      installBtn.addEventListener('click', () => {
        const zh = App.i18n.lang === 'zh';
        showConfirm({
          title: zh ? '安装机械臂驱动服务' : 'Install arm driver service',
          message: zh
            ? '将安装并启动 JxbService 驱动服务（约需几秒）。点击确定后请在系统授权弹窗中选择"是"。'
            : 'This installs and starts the JxbService driver (a few seconds). Click OK, then choose "Yes" in the UAC prompt.',
          okText: zh ? '安装服务' : 'Install service',
          cancelText: zh ? '取消' : 'Cancel',
          onOk: async () => {
            const r = await installDriverService();
            if (r.ok) $('#btnConnect').click();
          },
        });
      });
    }

    const restartBtn = $('#btnRestartSvc');
    if (restartBtn) {
      restartBtn.addEventListener('click', async () => {
        restartBtn.disabled = true;
        const pending = toast(t('svc.restarting'), '', 60000);
        logLine('info', 'manually restarting JxbService');
        let res;
        try {
          res = await App.api.service.restart();
        } catch (err) {
          res = { ok: false, error: err.message };
        }
        pending._dismiss();
        restartBtn.disabled = false;
        await refreshService();
        if (res.ok) {
          toast(t('svc.restartOk'), 'ok');
          logLine('ok', 'JxbService restarted' + (res.elevated ? ' (elevated)' : ''));
        } else if (res.canceled) {
          toast(t('svc.restartCanceled'), 'warn');
        } else {
          toast(t('svc.restartFail').replace('{err}', res.error || ''), 'err');
          logLine('error', 'service restart failed: ' + res.error);
        }
      });
    }
  }

  // ---- 启动序列 -----------------------------------------------------------------
  async function start() {
    const { $ } = App.dom;
    try {
      await window.api.log.write('boot OK (new renderer P2)', 'aitask');
    } catch (err) {
      console.warn('[log:write] boot failed', err.message);
    }
    App.i18n.initLangSelect();
    App.i18n.applyI18n();
    App.dom.bindConfirmModal();
    bindRouter();
    $('#btnMin').addEventListener('click', () => App.api.win.min());
    $('#btnMax').addEventListener('click', () => App.api.win.max());
    $('#btnClose').addEventListener('click', () => App.api.win.close());
    bindCh340Install();
    bindConnect();
    bindServiceButtons();
    App.log.subscribeArmEvents();
    await refreshArms();
    await refreshService();
    // 等价原版启动序列：自动枚举摄像头并按记忆设备开启（core/camera.js init，P2 实装）
    if (App.camera && App.camera.init) await App.camera.init();
    App.conn.updateDisconnMask();
    App.log.logLine('info', 'ArmPilot ready — lang=' + App.i18n.lang + ' (new renderer P2)');
    // 标题栏显示版本号（推送升级时用于确认当前版本）
    try {
      const info = await App.api.app.info();
      App.version = info.version;
      const verEl = document.getElementById('appVer');
      if (verEl) verEl.textContent = 'v' + info.version;
      App.log.logLine('info', 'ArmPilot version ' + info.version);
    } catch (_) {}
    App.boot.done = true;
    App.events.emit('boot');
  }

  App.boot = { start, done: false };

  // 串行加载全部模块后启动
  (async () => {
    try {
      for (const f of FILES) await loadScript(f);
    } catch (err) {
      console.error('[boot]', err.message);
      document.body.insertAdjacentHTML(
        'beforeend',
        '<div style="position:fixed;left:12px;bottom:12px;z-index:9999;background:#7a1f1f;color:#fff;' +
          'padding:10px 14px;border-radius:8px;font:13px/1.5 monospace">新渲染层加载失败: ' +
          err.message +
          '<br>清除 localStorage.ap_new 可回到旧版。</div>'
      );
      return;
    }
    start().catch((err) => console.error('[boot] start failed', err));
  })();
})();
