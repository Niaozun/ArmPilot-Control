/**
 * pages/dev.js — Bug 反馈 / 二次开发页（P7 实装）。
 * 行为等价复刻 app.decoded.js：
 *   EXT_URLS / openExt (1384-1435) / #btnDevTg / #btnDevWa (1436-1437)
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;

  const EXT_URLS = {
    tg: 'https://t.me/niaozunmall',
    wa: 'https://wa.me/8613264588884',
  };

  async function openExt(key) {
    const url = EXT_URLS[key];
    if (!url) return;
    try {
      const res = await App.api.app.openExternal(url);
      if (res && res.ok === false) toast('Open failed: ' + res.error, '', 2500);
    } catch (err) {
      toast('Open failed: ' + err.message, '', 2500);
    }
  }

  $('#btnDevTg').addEventListener('click', () => openExt('tg'));
  $('#btnDevWa').addEventListener('click', () => openExt('wa'));
  /** help 页的 data-ext / contact 按钮复用（底稿同处一个 openExt）。 */
  App.openExt = openExt;

  App.pages.register('dev', {
    openExt,
    onShow() {},
    onConnected() {},
    onLang() {},
  });
})();
