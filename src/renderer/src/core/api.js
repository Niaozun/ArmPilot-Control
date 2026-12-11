/**
 * core/api.js — window.api（preload contextBridge）的薄封装 + 通用动作分发 run()。
 * run()/requireConnected() 等价复刻自 app.decoded.js；薄封装便于后续统一加日志/拦截。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { toast } = App.dom;
  const { logLine } = App.log;

  const raw = window.api;

  // ---- 薄封装：与 preload.js 暴露面一一对应 --------------------------------
  const api = {
    app: {
      info: () => raw.app.info(),
    },
    win: {
      min: () => raw.win.min(),
      max: () => raw.win.max(),
      close: () => raw.win.close(),
      new: () => raw.win.new(),
    },
    config: {
      getRoot: () => raw.config.getRoot(),
      chooseRoot: () => raw.config.chooseRoot(),
    },
    arms: {
      list: () => raw.arms.list(),
    },
    service: {
      status: () => raw.service.status(),
      install: () => raw.service.install(),
      restart: () => raw.service.restart(),
    },
    driver: {
      install: () => raw.driver.install(),
      installVC: () => raw.driver.installVC(),
    },
    vendor: {
      open: (key) => raw.vendor.open(key),
    },
    ai: {
      chat: (payload) => raw.ai.chat(payload),
      models: (payload) => raw.ai.models(payload),
    },
    phones: {
      list: (uniqueId) => raw.phones.list(uniqueId),
      read: (uniqueId, slot) => raw.phones.read(uniqueId, slot),
      write: (uniqueId, slot, data) => raw.phones.write(uniqueId, slot, data),
      delete: (uniqueId, slot) => raw.phones.delete(uniqueId, slot),
      reload: (uniqueId, slot) => raw.phones.reload(uniqueId, slot),
      batchGenerate: (uniqueId, text) => raw.phones.batchGenerate(uniqueId, text),
    },
    scripts: {
      list: (uniqueId) => raw.scripts.list(uniqueId),
      read: (uniqueId, id) => raw.scripts.read(uniqueId, id),
      write: (uniqueId, data) => raw.scripts.write(uniqueId, data),
      rename: (uniqueId, id, name) => raw.scripts.rename(uniqueId, id, name),
      remove: (uniqueId, id) => raw.scripts.remove(uniqueId, id),
    },
    armMeta: {
      read: (uniqueId) => raw.armMeta.read(uniqueId),
    },
    cameras: {
      bind: (uniqueId, name) => raw.cameras.bind(uniqueId, name),
      unbind: (uniqueId) => raw.cameras.unbind(uniqueId),
      swap: (uniqueId, name) => raw.cameras.swap(uniqueId, name),
    },
    limits: {
      applyAll: (uniqueId, x, y) => raw.limits.applyAll(uniqueId, x, y),
    },
    globalCal: {
      read: (uniqueId) => raw.globalCal.read(uniqueId),
      apply: (uniqueId, g) => raw.globalCal.apply(uniqueId, g),
    },
    shot: {
      save: (uniqueId, dataUrl, fileName, silent) => raw.shot.save(uniqueId, dataUrl, fileName, silent),
    },
    arm: {
      connect: (armMeta, slot) => raw.arm.connect(armMeta, slot),
      disconnect: () => raw.arm.disconnect(),
      call: (action, params) => raw.arm.call(action, params),
    },
    ocr: {
      recognize: (imageDataUrl) => raw.ocr.recognize(imageDataUrl),
    },
    app: {
      info: () => raw.app.info(),
      openExternal: (url) => raw.app.openExternal(url),
    },
    log: {
      write: (line, tag) => raw.log.write(line, tag),
    },
    lang: {
      export: (payload) => raw.lang.export(payload),
    },
    onArmEvent: (cb) => raw.onArmEvent(cb),
  };

  // ---- 通用助手 --------------------------------------------------------------

  /** 未连接拦截：toast 提示并返回 false。 */
  function requireConnected() {
    if (App.state.connected) return true;
    toast('Connect an arm first', 'warn', 1800);
    return false;
  }

  /**
   * 机械臂动作统一分发：错误映射（未标定/中止/失败/包络上限）+ 成功提示。
   * 返回 res.data；被拦截返回 null；触及包络上限返回 false。
   */
  async function run(action, params, okToast) {
    const zh = App.i18n.lang === 'zh';
    const res = await api.arm.call(action, params);
    if (!res.ok) {
      if (res.error === 'UNCALIBRATED') {
        const missing =
          Array.isArray(res.missing) && res.missing.length ? res.missing.join('、') : null;
        let msg;
        if (res.kind === 'px') {
          msg = zh
            ? '画面点击未生效：还缺【' + (missing || '标尺卡') + '】标定。请先用"①标尺卡(50mm)"在画面拖框标定像素换算。'
            : 'Tap blocked: missing [' + (missing || 'ruler card') + ']. Use "① Ruler card (50mm)" to drag a box first.';
        } else {
          msg = zh
            ? '指令未下发，还缺标定项：' + (missing || '触控笔中心/可控区') + '。请在右侧"捕捉机械臂位置"补齐，再点保存机位。'
            : 'Command blocked — missing: ' + (missing || 'pen centre/region') + '. Capture all arm positions and save the slot.';
        }
        toast(msg, 'err', 6000);
        logLine('error', action + ' blocked: not calibrated (' + res.kind + ') missing=[' + (missing || '-') + ']');
        return null;
      }
      if (res.aborted) {
        toast('Aborted', 'warn', 1600);
        logLine('warn', action + ' aborted');
      } else {
        toast(action + ' failed: ' + res.error, 'err');
        logLine('error', action + ': ' + res.error);
      }
      return null;
    }
    if (res.ok && res.data === false) {
      toast(
        zh
          ? '已经达到设置上限，如需更多距离移动请修改移动上限（状态栏 X/Y 上限）'
          : 'Envelope limit reached — increase the X/Y limit in the status bar to move further',
        'warn',
        4000
      );
      logLine('warn', action + ': blocked by movement envelope limit');
      return false;
    }
    if (okToast) {
      toast(okToast, 'ok', 1600);
      logLine('ok', okToast);
    }
    return res.data;
  }

  App.api = api;
  App.run = run;
  App.requireConnected = requireConnected;
})();
