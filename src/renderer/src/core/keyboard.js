/**
 * core/keyboard.js — 键位坐标计算 + 叠加绘制（P3 实装）。
 * 等价复刻自 app.decoded.js（KB_LETTER_ROWS/KB_NUMERIC_ROWS、buildKb、
 * lightKey 逐键高亮、drawKbKeys 键位叠加层）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $ } = App.dom;
  const state = App.state;

  const KB_LETTER_ROWS = ['qwertyuiop'.split(''), 'asdfghjkl'.split(''), 'zxcvbnm'.split(''), ['123', '中英', '，', 'space', '。', '符', '发送']];
  const KB_NUMERIC_ROWS = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['123', '中英', '，', '0', '。', '符', '发送']];
  let kbNumeric = false;

  function buildKb(numeric) {
    kbNumeric = numeric;
    const rows = numeric ? KB_NUMERIC_ROWS : KB_LETTER_ROWS;
    rows.forEach((keys, i) => {
      const row = $('#kbRow' + (i + 1));
      row.innerHTML = '';
      keys.forEach((key) => {
        const node = document.createElement('span');
        node.className = 'key';
        node.dataset.key = key;
        node.textContent = key === 'space' ? '␣' : key;
        row.appendChild(node);
      });
    });
  }
  buildKb(false);

  function lightKey(key) {
    if (key === '123') {
      buildKb(!kbNumeric);
    }
    const node = $('.key[data-key="' + CSS.escape(key) + '"]');
    if (!node) {
      return;
    }
    node.classList.add('lit');
    setTimeout(() => node.classList.remove('lit'), 180);
  }

  // special 键名 → 叠加层显示标签（简短）
  const SPECIAL_LABELS_ZH = { shift: 'Aa', switch: '123/ABC', symbols: '符', emoji: '😀', globe: '🌐', space: '空格', delete: '⌫', enter: '↵', send: '发送' };
  const SPECIAL_LABELS_EN = { shift: 'Aa', switch: '123/ABC', symbols: 'SYM', emoji: '😀', globe: '🌐', space: 'Space', delete: 'Del', enter: 'Enter', send: 'Send' };

  function drawKbKeys(canvas) {
    const km = state.cfg && state.cfg['键盘映射'];
    const isZh = !(App.i18n && App.i18n.currentLang) || App.i18n.currentLang === 'zh';
    const SPECIAL_LABELS = isZh ? SPECIAL_LABELS_ZH : SPECIAL_LABELS_EN;
    const ctx = canvas.getContext('2d');
    const sx = canvas.width / state.resW;
    const sy = canvas.height / state.resH;

    // ---- 新数据路径：cfg['键盘映射']（kbconfig 页绑定的用户自定义数据） ----
    if (km) {
      const keys = []; // [label, x, y]
      // 字符键
      for (const [ch, pos] of Object.entries(km.chars || {})) {
        if (Array.isArray(pos) && isFinite(pos[0]) && isFinite(pos[1])) keys.push([ch, pos[0], pos[1]]);
      }
      // 特殊键
      for (const [name, pos] of Object.entries(km.special || {})) {
        if (Array.isArray(pos) && isFinite(pos[0]) && isFinite(pos[1])) {
          keys.push([SPECIAL_LABELS[name] || name, pos[0], pos[1]]);
        }
      }
      // 切页：switch / back 按钮 + 页内字符
      (km.pages || []).forEach((pg, pi) => {
        const tag = pg && pg.name ? pg.name : ((isZh ? '页' : 'Pg') + (pi + 1));
        if (pg && Array.isArray(pg.switch) && isFinite(pg.switch[0])) keys.push([tag + '·切', pg.switch[0], pg.switch[1]]);
        if (pg && Array.isArray(pg.back) && isFinite(pg.back[0])) keys.push([tag + '·返', pg.back[0], pg.back[1]]);
        for (const [ch, pos] of Object.entries((pg && pg.chars) || {})) {
          if (Array.isArray(pos) && isFinite(pos[0])) keys.push([ch, pos[0], pos[1]]);
        }
      });

      // 键盘区域框（cfg['键盘区域'] = [x1,y1,x2,y2]）
      const rect = state.cfg['键盘区域'];
      if (Array.isArray(rect) && rect.length === 4 && isFinite(rect[0])) {
        const w = rect[2] - rect[0];
        const h = rect[3] - rect[1];
        if (w >= 50 && h >= 30) {
          ctx.save();
          ctx.strokeStyle = 'rgba(251,191,36,0.45)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 4]);
          ctx.strokeRect(rect[0] * sx, rect[1] * sy, w * sx, h * sy);
          ctx.restore();
        }
      }

      if (keys.length === 0) {
        // 键盘映射对象已存在但尚未绑定任何键位
        ctx.save();
        ctx.fillStyle = 'rgba(251,191,36,0.9)';
        ctx.font = '600 13px "JetBrains Mono", Consolas, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(isZh ? '键位叠加：尚未绑定任何键位，请到「键盘设置」页添加' : 'KB overlay: no keys bound yet. Open "Keyboard Config" to add.', 10, 24);
        ctx.restore();
        return;
      }

      // 圈半径：根据键位分布自适应
      let r = 11;
      if (keys.length > 1) {
        let minX = Infinity, maxX = -Infinity;
        for (const [, x] of keys) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
        const spanX = Math.max(100, maxX - minX);
        r = Math.max(7, Math.min(spanX / keys.length * 0.35 * sx, 15));
      }

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const [label, x, y] of keys) {
        const px = x * sx;
        const py = y * sy;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251,191,36,0.14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(251,191,36,0.95)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '700 ' + Math.max(8, Math.round(r * 0.82)) + 'px "JetBrains Mono", Consolas, sans-serif';
        ctx.fillText(label, px, py + 0.5);
      }
      ctx.restore();
      return;
    }

    // ---- 旧数据路径：cfg['卡饭输入法键盘像素数据']（兼容老配置） ----
    const kb = state.cfg && state.cfg['卡饭输入法键盘像素数据'];
    if (!kb || !Array.isArray(kb[2]) || !Array.isArray(kb[3])) {
      ctx.save();
      ctx.fillStyle = 'rgba(251,191,36,0.9)';
      ctx.font = '600 13px "JetBrains Mono", Consolas, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(isZh ? '键位叠加：未设置键盘映射，请到「键盘设置」页绑定' : 'KB overlay: no keyboard mapping. Open "Keyboard Config" to bind.', 10, 24);
      ctx.restore();
      return;
    }
    let kbW = kb[0];
    let kbH = kb[1];
    if (!kbW || !kbH) {
      kbW = kb[3][0] - kb[2][0];
      kbH = kb[3][1] - kb[2][1];
    }
    if (!(kbW >= 120) || !(kbH >= 50)) return;
    const lt = kb[2][0];
    const tp = kb[2][1];
    const rx0 = lt + kbW * 0.0597;
    const ry0 = tp + kbH * 0.135;
    const rx1 = rx0 + kbW * 0.049;
    const ry1 = ry0 + kbH * 0.228;
    const rx2 = rx0 + kbW * 0.151;
    const ry2 = ry0 + kbH * 0.485;
    const ry3 = ry0 + kbH * 0.758;
    const keys = [];
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].forEach((k, i) => keys.push([k, rx0 + i * kbW * 0.099, ry0]));
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].forEach((k, i) => keys.push([k, rx1 + i * kbW * 0.099, ry1]));
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'].forEach((k, i) => keys.push([k, rx2 + i * kbW * 0.099, ry2]));
    keys.push(['⇧', rx0 + kbW * 0.026, ry0 + kbH * 0.4895]);
    keys.push(['123', lt + kbW * 0.084, ry3]);
    keys.push(['中英', lt + kbW * 0.221, ry3]);
    keys.push(['，', lt + kbW * 0.333, ry3]);
    keys.push(['空格', lt + kbW * 0.507, ry3]);
    keys.push(['·?', lt + kbW * 0.681, ry3]);
    keys.push(['符', lt + kbW * 0.796, ry3]);
    keys.push(['发送', lt + kbW * 0.925, ry3]);
    const r = Math.max(7, Math.min(kbW * 0.042 * sx, 15));
    ctx.save();
    ctx.strokeStyle = 'rgba(251,191,36,0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(lt * sx, tp * sy, kbW * sx, kbH * sy);
    ctx.setLineDash([]);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [label, x, y] of keys) {
      const px = x * sx;
      const py = y * sy;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(251,191,36,0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251,191,36,0.95)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 ' + Math.max(8, Math.round(r * 0.82)) + 'px "JetBrains Mono", Consolas, sans-serif';
      ctx.fillText(label, px, py + 0.5);
    }
    ctx.restore();
  }

  App.keyboard = {
    buildKb,
    lightKey,
    drawKbKeys,
    isNumeric: () => kbNumeric,
    KB_LETTER_ROWS,
    KB_NUMERIC_ROWS,
  };
})();
