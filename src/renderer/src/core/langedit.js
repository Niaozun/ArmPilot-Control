/**
 * core/langedit.js — 语言编辑器。
 * 顶栏 ✎ 按钮打开弹窗：选语言 → 列出全部词条（Key / 中文 / English / 当前语言可编辑）→
 * 搜索过滤 → 保存写入覆盖层（localStorage.ap_lang_overrides）→ applyI18n 立即生效。
 * 编辑器自身文案按当前语言中英双语硬编码（避免新增词条进生成表）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$, toast } = App.dom;

  const TXT = {
    zh: {
      title: '语言编辑 · Language Editor',
      sub: '修改任意语言的词条。改动只存本机（覆盖层），不影响内置语言包；输入留空或改回原文即恢复默认。',
      searchPh: '搜索 key / 中文 / English / 当前语言内容…',
      colEdit: '当前语言（可编辑）',
      save: '保存并应用',
      cancel: '关闭',
      reset: '恢复该语言全部默认',
      resetConfirm: '确定清空该语言的全部自定义修改？此操作不可撤销。',
      saved: '已保存并应用',
      resetDone: '已恢复默认',
      exportBtn: '导出该语言修改',
      exportEmpty: '该语言没有自定义修改，无需导出',
      exportFail: '导出失败：',
      exported: (n, p) => `已导出 ${n} 条修改 → ${p}`,
      rows: (n) => `共 ${n} 条`,
      edited: (n) => `已自定义 ${n} 条`,
    },
    en: {
      title: 'Language Editor',
      sub: 'Edit any phrase of any language. Changes are stored locally as an override layer; clearing a field restores the built-in default.',
      searchPh: 'Filter by key / 中文 / English / current text…',
      colEdit: 'Current language (editable)',
      save: 'Save & apply',
      cancel: 'Close',
      reset: 'Reset this language',
      resetConfirm: 'Clear all custom edits for this language? This cannot be undone.',
      saved: 'Saved & applied',
      resetDone: 'Reset to defaults',
      exportBtn: 'Export edits',
      exportEmpty: 'No custom edits in this language',
      exportFail: 'Export failed: ',
      exported: (n, p) => `Exported ${n} edit(s) → ${p}`,
      rows: (n) => `${n} keys`,
      edited: (n) => `${n} customized`,
    },
  };
  const L = () => (App.i18n.lang === 'zh' ? TXT.zh : TXT.en);

  let editLang = 'zh';       // 弹窗内正在编辑的语言
  let pending = {};          // { key: value } 本次未保存的暂存修改
  let dirty = false;

  function applyStaticTexts() {
    const u = L();
    $('#leTitle').textContent = u.title;
    $('#leSub').textContent = u.sub;
    $('#leSearch').placeholder = u.searchPh;
    $('#leColEdit').textContent = u.colEdit;
    $('#btnLeSave').textContent = u.save;
    $('#btnLeCancel').textContent = u.cancel;
    $('#btnLeReset').textContent = u.reset;
    $('#btnLeExport').textContent = u.exportBtn;
  }

  function buildLangSelect() {
    const sel = $('#leLang');
    sel.innerHTML = '';
    for (const [code, label] of App.i18n.LANGUAGES) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = label;
      sel.appendChild(opt);
    }
  }

  function updateCount() {
    const keys = App.i18n.allKeys();
    const n = App.i18n.overrideCount(editLang);
    $('#leCount').textContent = L().rows(keys.length) + (n ? ' · ' + L().edited(n) : '');
  }

  function rowValue(key) {
    if (key in pending) return pending[key];
    return App.i18n.value(editLang, key);
  }

  function rowChanged(key) {
    return rowValue(key) !== App.i18n.builtin(editLang, key);
  }

  function renderRows() {
    const q = ($('#leSearch').value || '').trim().toLowerCase();
    const body = $('#leRows');
    body.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (const key of App.i18n.allKeys()) {
      const zhV = App.i18n.builtin('zh', key);
      const enV = App.i18n.builtin('en', key);
      const cur = rowValue(key);
      if (q) {
        const hay = (key + ' ' + zhV + ' ' + enV + ' ' + cur).toLowerCase();
        if (hay.indexOf(q) < 0) continue;
      }
      const tr = document.createElement('tr');
      if (rowChanged(key)) tr.className = 'le-changed';

      const tdK = document.createElement('td');
      tdK.className = 'le-k';
      tdK.textContent = key;
      const tdZh = document.createElement('td');
      tdZh.className = 'le-ref';
      tdZh.textContent = zhV;
      const tdEn = document.createElement('td');
      tdEn.className = 'le-ref';
      tdEn.textContent = enV;
      const tdEd = document.createElement('td');
      const ta = document.createElement('textarea');
      ta.value = cur;
      ta.rows = 1;
      ta.dataset.key = key;
      ta.addEventListener('input', () => {
        pending[key] = ta.value;
        dirty = true;
        tr.classList.toggle('le-changed', rowChanged(key));
      });
      tdEd.appendChild(ta);

      tr.appendChild(tdK); tr.appendChild(tdZh); tr.appendChild(tdEn); tr.appendChild(tdEd);
      frag.appendChild(tr);
    }
    body.appendChild(frag);
    updateCount();
  }

  function open() {
    editLang = App.i18n.lang;
    pending = {};
    dirty = false;
    buildLangSelect();
    $('#leLang').value = editLang;
    $('#leSearch').value = '';
    applyStaticTexts();
    renderRows();
    $('#langEditModal').classList.add('show');
  }

  function close() {
    $('#langEditModal').classList.remove('show');
    pending = {};
    dirty = false;
  }

  function save() {
    for (const key of Object.keys(pending)) {
      App.i18n.setOverride(editLang, key, pending[key]);
    }
    pending = {};
    dirty = false;
    App.i18n.applyI18n();
    toast(L().saved, 'ok', 1800);
    renderRows();
  }

  function reset() {
    if (!window.confirm(L().resetConfirm)) return;
    App.i18n.resetOverrides(editLang);
    pending = {};
    dirty = false;
    App.i18n.applyI18n();
    toast(L().resetDone, 'ok', 1800);
    renderRows();
  }

  /** 导出当前编辑语言的全部修改（含未保存的暂存修改）为 JSON，供客户分享给厂商。 */
  async function exportFile() {
    const diff = {};
    for (const key of App.i18n.allKeys()) {
      const v = rowValue(key);
      if (v !== App.i18n.builtin(editLang, key)) diff[key] = v;
    }
    const n = Object.keys(diff).length;
    if (!n) {
      toast(L().exportEmpty, 'warn', 2200);
      return;
    }
    const pair = App.i18n.LANGUAGES.find(([c]) => c === editLang);
    let version = '';
    try { version = (await App.api.app.info()).version || ''; } catch {}
    const payload = {
      app: 'ArmPilot Control',
      version,
      lang: editLang,
      label: pair ? pair[1] : editLang,
      exportedAt: new Date().toISOString(),
      overrides: diff,
    };
    const r = await App.api.lang.export({ fileName: `armpilot-lang-${editLang}.json`, data: payload });
    if (r && r.ok) toast(L().exported(n, r.path), 'ok', 5000);
    else if (r && r.canceled) { /* 用户取消选择路径，静默 */ }
    else toast(L().exportFail + ((r && r.error) || ''), 'err', 4200);
  }

  function init() {
    const btn = $('#btnLangEdit');
    if (btn) btn.addEventListener('click', open);
    $('#btnLeSave').addEventListener('click', save);
    $('#btnLeCancel').addEventListener('click', close);
    $('#btnLeReset').addEventListener('click', reset);
    $('#btnLeExport').addEventListener('click', exportFile);
    $('#leLang').addEventListener('change', () => {
      // 切换编辑语言前若有未保存修改，直接丢弃（保持简单，避免误写另一语言）
      pending = {};
      dirty = false;
      editLang = $('#leLang').value;
      renderRows();
    });
    $('#leSearch').addEventListener('input', renderRows);
    $('#langEditModal').addEventListener('click', (e) => {
      if (e.target === $('#langEditModal')) close();
    });
    // 语言切换时若弹窗开着，刷新编辑器自身文案
    App.events.on('lang', () => {
      if ($('#langEditModal').classList.contains('show')) applyStaticTexts();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
