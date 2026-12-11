/**
 * core/dom.js — DOM 助手：$ / $$ / el、toast、确认弹窗、轻量事件总线。
 * 等价复刻自 app.decoded.js（$、$$、toast、showConfirm/hideConfirm/bindConfirmModal）。
 */
'use strict';
(function () {
  window.App = window.App || {};

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /** 创建元素：el('div', {class:'x', text:'y'}, [child...]) */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'html') node.innerHTML = v;
        else if (k === 'dataset') Object.assign(node.dataset, v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v);
      }
    }
    for (const c of [].concat(children || [])) {
      if (c == null) continue;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  }

  /** 右上角浮动提示。type: '' | 'ok' | 'warn' | 'err'。返回元素（带 _dismiss）。 */
  function toast(msg, type = '', ms = 3200) {
    const node = document.createElement('div');
    node.className = 'toast ' + type;
    node.textContent = msg;
    $('#toasts').appendChild(node);
    const timer = setTimeout(dismiss, ms);
    function dismiss() {
      clearTimeout(timer);
      node.classList.add('out');
      setTimeout(() => node.remove(), 320);
    }
    node._dismiss = dismiss;
    return node;
  }

  // ---- 确认弹窗（#confirmModal） -------------------------------------------
  let _confirmCb = null;
  function showConfirm({ title, message, okText, cancelText, onOk }) {
    $('#confirmTitle').textContent = title || '';
    $('#confirmMsg').textContent = message || '';
    const okBtn = $('#btnConfirmOk');
    const cancelBtn = $('#btnConfirmCancel');
    okBtn.textContent = okText || (App.i18n.lang === 'zh' ? '确定' : 'OK');
    cancelBtn.textContent = cancelText || (App.i18n.lang === 'zh' ? '取消' : 'Cancel');
    _confirmCb = onOk || null;
    $('#confirmModal').classList.add('show');
  }
  function hideConfirm() {
    $('#confirmModal').classList.remove('show');
    _confirmCb = null;
  }
  function bindConfirmModal() {
    $('#btnConfirmOk').onclick = () => {
      const cb = _confirmCb;
      hideConfirm();
      if (cb) cb();
    };
    $('#btnConfirmCancel').onclick = hideConfirm;
    $('#confirmModal').onclick = (e) => {
      if (e.target.id === 'confirmModal') hideConfirm();
    };
  }

  // ---- 事件总线（模块间解耦：lang / page / conn / connected / disconnected / arms-changed / boot） ---
  const _subs = new Map();
  const events = {
    on(name, fn) {
      if (!_subs.has(name)) _subs.set(name, []);
      _subs.get(name).push(fn);
      return () => events.off(name, fn);
    },
    off(name, fn) {
      const arr = _subs.get(name);
      if (!arr) return;
      const i = arr.indexOf(fn);
      if (i >= 0) arr.splice(i, 1);
    },
    emit(name, ...args) {
      for (const fn of _subs.get(name) || []) {
        try { fn(...args); } catch (err) { console.error('[events]', name, err); }
      }
    },
  };

  App.dom = { $, $$, el, toast, showConfirm, hideConfirm, bindConfirmModal };
  App.events = events;
})();
