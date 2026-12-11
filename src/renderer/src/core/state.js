/**
 * core/state.js — 全局状态 + 连接状态切换 + 未连接蒙层。
 * 等价复刻自 app.decoded.js（state、setConnected、updateDisconnMask）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $ } = App.dom;

  /** 无需连接即可访问的页面（其余页面未连接时显示蒙层） */
  const PAGES_NO_ARM = new Set(['ai', 'logs', 'help', 'dev']);

  const state = {
    connected: false,
    camOn: false,
    kbOverlayOn: false,
    arms: [],
    armIdx: -1,
    slot: null,
    cfg: null,
    lastPos: null,
    camMode: 'tap',
    armedBtn: null,
    camStream: null,
    camDeviceId: localStorage.getItem('ap_cam_id') || null,
    camAfOn: localStorage.getItem('ap_cam_af') === '1',
    camExpManual: localStorage.getItem('ap_cam_exp') === '1',
    camCaps: null,
    camLandscape: localStorage.getItem('ap_manual_landscape') === '1',
    recLandscape: localStorage.getItem('ap_record_landscape') === '1',
    rot: 90,
    resW: 540,
    resH: 960,
    gcalLast: null,
    gDraft: null,
    hco: 0,
    connectedArm: null,
  };

  function updateDisconnMask() {
    const mask = $('#disconnMask');
    if (!mask) return;
    if (state.connected) {
      mask.classList.add('hidden');
      return;
    }
    const page =
      $('.nav-item.active')?.dataset.page ||
      $$('.nav-item').find((b) => b.classList.contains('active'))?.dataset.page ||
      'dashboard';
    mask.classList.toggle('hidden', PAGES_NO_ARM.has(page));
  }

  function setConnected(on, name, slot) {
    state.connected = on;
    $('#connDot').className = 'conn-dot ' + (on ? 'on' : '');
    $('#connLabel').textContent = on ? App.i18n.t('state.online') : App.i18n.t('state.offline');
    $('#btnConnect').disabled = on;
    $('#btnDisconnect').disabled = !on;
    updateDisconnMask();
    const armState = $('#armState');
    if (armState) {
      armState.textContent = on ? name + ' · #' + slot : '--';
      armState.className = 'tag ' + (on ? 'good' : 'warn');
    }
    const statArm = $('#statArm');
    if (statArm) statArm.classList.toggle('connected', on);
    const slotState = $('#slotState');
    if (slotState) {
      slotState.textContent = on ? '#' + slot : '--';
      slotState.className = 'tag ' + (on ? 'good' : '');
    }
    App.events.emit('conn', on);
  }

  App.state = state;
  App.conn = { PAGES_NO_ARM, setConnected, updateDisconnMask };
})();
