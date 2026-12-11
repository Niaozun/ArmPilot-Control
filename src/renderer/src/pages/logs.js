/**
 * pages/logs.js — 运行日志页（P7 实装）。
 * 行为等价复刻 app.decoded.js：
 *   #btnClearLog (13770-13773) / #btnCopyLog (13774-13783)
 * 日志行的实时渲染由 core/log.js 的 logLine 负责，本页只做工具按钮。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;
  const zh = () => App.i18n.lang === 'zh';

  $('#btnClearLog').addEventListener('click', () => {
    $('#logView').innerHTML = '';
  });

  $('#btnCopyLog').addEventListener('click', async () => {
    await navigator.clipboard.writeText($('#logView').innerText);
    toast(zh() ? '日志已复制' : 'Log copied', 'ok', 1500);
  });

  App.pages.register('logs', {
    onShow() {
      const v = $('#logView');
      if (v) v.scrollTop = v.scrollHeight;
    },
    onConnected() {},
    onLang() {},
  });
})();
