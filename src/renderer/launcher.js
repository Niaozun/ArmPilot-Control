/**
 * launcher.js — 渲染层启动器（2.1.0 起默认加载新版模块化源码）。
 * 默认加载 src/boot.js?（新版）；URL 加 ?legacy=1 或 localStorage.ap_legacy='1' 时回退旧版 app.legacy.js。
 * 显式 ?new=1 始终强制新版（历史链接/回归脚本兼容）。
 * 注意：CSP(default-src 'self') 禁止内联脚本，所以启动器必须是外部文件。
 */
'use strict';
(function () {
  var forceNew = /[?&]new=1/.test(location.search);
  var legacy = /[?&]legacy=1/.test(location.search) || localStorage.getItem('ap_legacy') === '1';
  var useNew = forceNew || !legacy;
  var s = document.createElement('script');
  s.src = useNew ? 'src/boot.js?v=2.1.0' : 'app.legacy.js?v=20260915b';
  document.body.appendChild(s);
})();
