/**
 * core/log.js — 日志面板（#logView）+ 主进程 arm:event 订阅。
 * 等价复刻自 app.decoded.js（logLine、onArmEvent）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $ } = App.dom;

  function logLine(level, msg) {
    const view = $('#logView');
    const line = document.createElement('div');
    const cls = ['warn', 'error'].includes(level) ? level : /tap/.test(level) ? 'info' : level === 'ok' ? 'ok' : 'info';
    line.className = 'log-line ' + cls;
    const time = new Date().toTimeString().slice(0, 8);
    line.innerHTML = '<span class="t">' + time + '</span><span class="lv">' + String(level).toUpperCase() + '</span><span class="m"></span>';
    line.querySelector('.m').textContent = msg;
    if (view) {
      view.appendChild(line);
      while (view.children.length > 500) view.firstChild.remove();
      view.scrollTop = view.scrollHeight;
    }
    if (level !== 'tap') console.log('[' + level + '] ' + msg);
    // 关键日志落盘（aitask.log），与旧版一致
    if (/^\[AI-Task\]|^\[AI\]|UNCALIBRATED|envelope limit|arm:|aiError/i.test(msg) || level === 'error') {
      try {
        if (window.api && window.api.log) {
          window.api.log.write(String(level).toUpperCase() + ' ' + msg, 'aitask');
        }
      } catch (_) {}
    }
  }

  /** 订阅主进程引擎事件：log → 面板；pos → 坐标徽标。 */
  function subscribeArmEvents() {
    window.api.onArmEvent((e) => {
      if (e.type === 'log') {
        logLine(e.level, e.msg);
        if (e.level === 'tap' || e.level === 'key') {
          // 键盘高亮（P3 keyboard.js 实装）
          App.keyboard && App.keyboard.lightKey && App.keyboard.lightKey(e.msg);
        }
      } else if (e.type === 'pos') {
        App.state.lastPos = { x: e.x, y: e.y };
        const px = $('#posX');
        const py = $('#posY');
        if (px) px.textContent = Number(e.x).toFixed(1);
        if (py) py.textContent = Number(e.y).toFixed(1);
      }
    });
  }

  App.log = { logLine, subscribeArmEvents };
})();
