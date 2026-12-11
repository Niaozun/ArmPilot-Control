/**
 * core/i18n.js — 语言表（App.I18N 来自 i18n-table.js）+ 切换 + data-i18n 应用。
 * 等价复刻自 app.decoded.js（t、applyI18n、LANGUAGES、initLangSelect、langSelect change）。
 * 页面专属的动态文案刷新（renderHelp / 机位保存按钮 / 摄像头绑定等）通过 App.events 'lang' 事件挂钩。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$ } = App.dom;

  const LANGUAGES = [
    ['zh', '中文'],
    ['en', 'English'],
    ['de', 'Deutsch'],
    ['es', 'Español'],
    ['fr', 'Français'],
    ['id', 'Bahasa Indonesia'],
    ['it', 'Italiano'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['ru', 'Русский'],
    ['th', 'ไทย'],
  ];

  let lang = localStorage.getItem('ap_lang') || 'en';

  // ---- 用户语言覆盖层 ------------------------------------------------------
  // localStorage.ap_lang_overrides = { lang: { key: text } }
  // 语言编辑器写入；t() 优先取覆盖值，其次内置表，最后 en 兜底。
  let overrides = {};
  try {
    overrides = JSON.parse(localStorage.getItem('ap_lang_overrides') || '{}') || {};
  } catch { overrides = {}; }

  function persistOverrides() {
    localStorage.setItem('ap_lang_overrides', JSON.stringify(overrides));
  }

  function t(key) {
    const o = overrides[lang];
    if (o && key in o) return o[key];
    return (App.I18N[lang] && App.I18N[lang][key]) || App.I18N.en[key] || key;
  }

  function applyI18n() {
    $$('[data-i18n]').forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    $$('[data-i18n-ph]').forEach((node) => {
      node.placeholder = t(node.dataset.i18nPh);
    });
    const connLabel = $('#connLabel');
    if (connLabel) connLabel.textContent = App.state.connected ? t('state.online') : t('state.offline');
    const camBtn = $('#btnCamToggle');
    if (camBtn) camBtn.textContent = App.state.camOn ? t('cam.stop') : t('cam.start');
    const restartBtn = $('#btnRestartSvc');
    if (restartBtn) restartBtn.title = t('svc.restart');
    document.title = 'ArmPilot Control -Niaozun';
    const sel = $('#langSelect');
    if (sel && sel.value !== lang) {
      sel.value = LANGUAGES.some(([code]) => code === lang) ? lang : 'en';
    }
    // 原 applyI18n 内的页面级刷新（updateSaveBtnLabel / renderHelp / refreshCamBindState
    // 以及方向相关的 applyXxxOrientation）由各模块订阅 lang 事件完成。
    App.events.emit('lang', lang);
  }

  function initLangSelect() {
    const sel = $('#langSelect');
    for (const [code, label] of LANGUAGES) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = label;
      sel.appendChild(opt);
    }
    sel.value = LANGUAGES.some(([code]) => code === lang) ? lang : 'en';
    sel.addEventListener('change', () => {
      lang = sel.value || 'en';
      localStorage.setItem('ap_lang', lang);
      applyI18n();
    });
  }

  App.i18n = {
    LANGUAGES,
    t,
    applyI18n,
    initLangSelect,
    // ---- 语言编辑器 API ----
    /** 全部键（以 en 表为准）。 */
    allKeys() { return Object.keys(App.I18N.en); },
    /** 某语言某键的内置值（无则 en 兜底）。 */
    builtin(l, key) { return (App.I18N[l] && App.I18N[l][key]) || App.I18N.en[key] || ''; },
    /** 当前生效值（覆盖优先）。 */
    value(l, key) {
      const o = overrides[l];
      if (o && key in o) return o[key];
      return (App.I18N[l] && App.I18N[l][key]) || App.I18N.en[key] || key;
    },
    overrideCount(l) { return overrides[l] ? Object.keys(overrides[l]).length : 0; },
    /** 写覆盖；与内置相同或空串则删除覆盖（回退默认）。 */
    setOverride(l, key, val) {
      const builtin = (App.I18N[l] && App.I18N[l][key]) || App.I18N.en[key] || '';
      if (!overrides[l]) overrides[l] = {};
      if (val === builtin || val === '') {
        delete overrides[l][key];
        if (!Object.keys(overrides[l]).length) delete overrides[l];
      } else {
        overrides[l][key] = val;
      }
      persistOverrides();
    },
    /** 清空某语言全部覆盖。 */
    resetOverrides(l) {
      if (overrides[l]) { delete overrides[l]; persistOverrides(); }
    },
    get lang() { return lang; },
    setLang(code) {
      lang = LANGUAGES.some(([c]) => c === code) ? code : 'en';
      localStorage.setItem('ap_lang', lang);
      applyI18n();
    },
  };
})();
