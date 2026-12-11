/**
 * core/atvision.js — AI 任务的视觉/输入辅助层（行为等价复刻 app.decoded.js 14237-15507）。
 * 帧差分/稳定等待/锐化/网格/取帧 dataURL、单点精修、IME 模式检测与切换、
 * 符号输入、ASCII 拆分、逐行精修、键盘与屏幕边界提示词、Qwen 坐标换算、偏置与超时。
 * 依赖：App.ai（callGeminiJson / normCoords）、App.run（机械臂动作分发）、
 *       App.log.logLine、App.state、App.api.shot.save。
 * 页面 UI 由 pages/aitask.js 提供（App.aitaskUI），本文件不写任何页面事件绑定。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $ } = App.dom;
  const { logLine } = App.log;
  const state = App.state;
  const api = App.api;
  const zh = () => App.i18n.lang === 'zh';

  const AT_UPSCALE = 1;
  const AT_STABLE_DIFF = 1.6;

  const aiNormCoords = () => App.ai.normCoords();
  const aiMpx = (v, span) => {
    const n = +v;
    if (!Number.isFinite(n)) return 0;
    if (aiNormCoords()) return (n / 1000) * span;
    return n;
  };
  const run = (action, params, okToast) => App.run(action, params, okToast);
  const atClamp = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

  /** mkGetFrameData 等价复刻（app.decoded.js 7478-7504）：当前摄像头帧 → ImageData。 */
  function mkGetFrameData() {
    const video = $('#camVideo');
    if (!state.camOn || !video || !video.videoWidth) return null;
    const cv = mkGetFrameData._cv || (mkGetFrameData._cv = document.createElement('canvas'));
    cv.width = state.resW;
    cv.height = state.resH;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.translate(cv.width, 0);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(video, 0, 0, cv.height, cv.width);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return ctx.getImageData(0, 0, cv.width, cv.height);
  }

  /** mkArm 等价复刻（ai.js 661-663），仅 atQdbg 截图用。 */
  function mkArm() {
    const sel = $('#armSelect');
    return state.arms[state.armIdx] || (sel ? state.arms[+sel.value] : null) || state.arms[0] || null;
  }

  // ===== 14237-14283 帧差分 / 稳定等待 ==========================================
  function atFrameDiff(a, b) {
    if (!a || !b || a.width !== b.width || a.height !== b.height) {
      return 100;
    }
    const da = a.data;
    const db = b.data;
    let sum = 0;
    let n = 0;
    for (let i = 0; i < da.length; i += 16) {
      sum += Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
      n += 3;
    }
    if (n) {
      return (sum / n / 255) * 100;
    }
    return 100;
  }

  async function atWaitStable(ms = 2500) {
    let prev = mkGetFrameData();
    if (!prev) {
      return null;
    }
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      await new Promise((r) => setTimeout(r, 200));
      const cur = mkGetFrameData();
      if (!cur) {
        return prev;
      }
      if (atFrameDiff(prev, cur) < AT_STABLE_DIFF) {
        return cur;
      }
      prev = cur;
    }
    return mkGetFrameData() || prev;
  }

  // ===== 14284-14318 锐化 =======================================================
  function atSharpen(frame) {
    const w = frame.width;
    const h = frame.height;
    const src = frame.data;
    const out = new Uint8ClampedArray(src.length);
    const k = [0, -1, 0, -1, 5, -1, 0, -1, 0];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const o = (y * w + x) * 4;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          out[o] = src[o];
          out[o + 1] = src[o + 1];
          out[o + 2] = src[o + 2];
          out[o + 3] = 255;
          continue;
        }
        for (let c = 0; c < 3; c++) {
          let v = 0;
          let ki = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              v += k[ki++] * src[((y + dy) * w + (x + dx)) * 4 + c];
            }
          }
          out[o + c] = v < 0 ? 0 : v > 255 ? 255 : v;
        }
        out[o + 3] = 255;
      }
    }
    return new ImageData(out, w, h);
  }

  // ===== 14324-14344 调试转储 ===================================================
  async function atQdbg(tag, frameUrl, payload) {
    try {
      if (payload != null) {
        logLine(
          'info',
          '[AI-Task] [QWDBG] ' + tag + ': ' + (typeof payload === 'string' ? payload : JSON.stringify(payload).slice(0, 2500))
        );
      }
      if (frameUrl) {
        const arm = mkArm();
        if (arm) {
          await api.shot.save(
            arm.uniqueId,
            frameUrl,
            'ai_debug/qdbg_' + tag + '_' + (Date.now() % 1000000) + '.jpg',
            true
          );
        }
      }
    } catch (e) {
      logLine('warn', '[AI-Task] [QWDBG] ' + tag + ' dump fail: ' + e.message);
    }
  }

  // ===== 14357-14419 网格 =======================================================
  function atDrawGrid(c, w, h, norm = false) {
    c.save();
    c.strokeStyle = 'rgba(96,140,255,0.20)';
    c.lineWidth = 1;
    c.font = '600 12px "JetBrains Mono", Consolas, monospace';
    const bg = 'rgba(8,12,24,0.62)';
    for (let i = 0; i <= 10; i++) {
      const x = Math.round((w * i) / 10);
      const xx = Math.min(x, w - 1);
      c.beginPath();
      c.moveTo(xx + 0.5, 0);
      c.lineTo(xx + 0.5, h);
      c.stroke();
      const label = norm ? String(i * 100) : String(x);
      const tw = c.measureText(label).width;
      c.fillStyle = bg;
      c.fillRect(Math.min(xx + 2, w - tw - 5), 2, tw + 5, 14);
      c.fillStyle = 'rgba(170,200,255,0.95)';
      c.textAlign = 'left';
      c.textBaseline = 'top';
      c.fillText(label, Math.min(xx + 4, w - tw - 3), 3);
    }
    for (let i = 0; i <= 10; i++) {
      const y = Math.round((h * i) / 10);
      const yy = Math.min(y, h - 1);
      c.beginPath();
      c.moveTo(0, yy + 0.5);
      c.lineTo(w, yy + 0.5);
      c.stroke();
      const label = norm ? String(i * 100) : String(y);
      c.fillStyle = bg;
      c.fillRect(2, Math.min(yy + 1, h - 16), c.measureText(label).width + 6, 14);
      c.fillStyle = 'rgba(170,200,255,0.95)';
      c.textAlign = 'left';
      c.textBaseline = 'top';
      c.fillText(label, 5, Math.min(yy + 2, h - 15));
    }
    c.strokeStyle = 'rgba(96,140,255,0.5)';
    c.strokeRect(0.5, 0.5, w - 1, h - 1);
    c.restore();
  }

  // ===== 14420-14480 帧 → dataURL ===============================================
  function atFrameToDataUrl(frame) {
    if (!frame) {
      return null;
    }
    const sharp = atSharpen(frame);
    const c0 = document.createElement('canvas');
    c0.width = frame.width;
    c0.height = frame.height;
    c0.getContext('2d').putImageData(sharp, 0, 0);
    const ow = Math.round(frame.width * AT_UPSCALE);
    const oh = Math.round(frame.height * AT_UPSCALE);
    const cv = document.createElement('canvas');
    cv.width = ow;
    cv.height = oh;
    const cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.filter = 'brightness(1.12) contrast(1.12) saturate(1.04)';
    cx.drawImage(c0, 0, 0, ow, oh);
    cx.filter = 'none';
    atDrawGrid(cx, ow, oh, aiNormCoords());
    const glass = state.cfg && state.cfg['手机屏幕像素区域'];
    if (Array.isArray(glass) && glass.length === 4 && glass[2] > glass[0] && glass[3] > glass[1]) {
      cx.save();
      cx.strokeStyle = 'rgba(0,255,140,0.95)';
      cx.lineWidth = 4;
      cx.setLineDash([14, 9]);
      cx.strokeRect(
        glass[0] * AT_UPSCALE,
        glass[1] * AT_UPSCALE,
        (glass[2] - glass[0]) * AT_UPSCALE,
        (glass[3] - glass[1]) * AT_UPSCALE
      );
      cx.restore();
    }
    const kb = atKbBounds();
    logLine('info', '[AI-Task] 绘制键盘框: atKbBounds=' + (kb ? JSON.stringify(kb) : 'null'));
    if (kb && kb.x2 > kb.x1 && kb.y2 > kb.y1) {
      cx.save();
      cx.strokeStyle = 'rgba(255,165,0,0.9)';
      cx.lineWidth = 3;
      cx.setLineDash([10, 6]);
      cx.strokeRect(
        kb.x1 * AT_UPSCALE,
        kb.y1 * AT_UPSCALE,
        (kb.x2 - kb.x1) * AT_UPSCALE,
        (kb.y2 - kb.y1) * AT_UPSCALE
      );
      cx.restore();
    }
    return cv.toDataURL('image/jpeg', 0.72);
  }

  // ===== 15508-15538 Gemini 调用（重试 + 超时）===================================
  async function atCallGemini(prompt, imageDataUrl, retries = 2, timeoutMs = 45000) {
    if (!imageDataUrl) {
      throw new Error(zh() ? '摄像头未开启/无画面' : 'no camera frame');
    }
    logLine('info', '[AI-Task] PROMPT head: ' + prompt.slice(0, 400).replace(/\n/g, ' '));
    let last = null;
    for (let i = 1; i <= retries; i++) {
      logLine('info', '[AI-Task] → Gemini call attempt ' + i + '/' + retries);
      try {
        const r = await atTimeout(App.ai.callGeminiJson(prompt, imageDataUrl), timeoutMs, 'gemini attempt ' + i);
        logLine('info', '[AI-Task] ← Gemini returned OK');
        return r;
      } catch (e) {
        last = e;
        logLine('warn', '[AI-Task] Gemini attempt ' + i + ' failed: ' + e.message);
        if (i < retries) {
          await atSleep(600);
        }
      }
    }
    throw last;
  }

  // ===== 14481-14564 单点精修 ===================================================
  async function atRefineTap(frame, px, py, label) {
    if (!frame) {
      return null;
    }
    const crop = 360;
    const scale = 2;
    const x0 = Math.max(0, Math.min(state.resW - crop, Math.round(px - crop / 2)));
    const y0 = Math.max(0, Math.min(state.resH - crop, Math.round(py - crop / 2)));
    const base = document.createElement('canvas');
    base.width = frame.width;
    base.height = frame.height;
    base.getContext('2d').putImageData(frame, 0, 0);
    const cv = document.createElement('canvas');
    cv.width = crop * scale;
    cv.height = crop * scale;
    const cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(base, x0, y0, crop, crop, 0, 0, cv.width, cv.height);
    const mx = cv.width / 2;
    const my = cv.height / 2;
    if (!aiNormCoords()) {
      cx.strokeStyle = 'rgba(0,225,255,0.95)';
      cx.lineWidth = 3;
      cx.beginPath();
      cx.moveTo(mx - 28, my);
      cx.lineTo(mx - 8, my);
      cx.moveTo(mx + 8, my);
      cx.lineTo(mx + 28, my);
      cx.moveTo(mx, my - 28);
      cx.lineTo(mx, my - 8);
      cx.moveTo(mx, my + 8);
      cx.lineTo(mx, my + 28);
      cx.stroke();
    }
    const url = cv.toDataURL('image/jpeg', 0.85);
    let r;
    if (aiNormCoords()) {
      const prompt =
        'This is a zoomed crop from a phone-screen photo.\nTarget: the app icon / button "' +
        (label || 'the intended target') +
        '". Report the exact centre of its square PICTURE / touchable area in NORMALIZED coordinates of THIS crop: x 0=left edge, 1000=right edge; y 0=top edge, 1000=bottom edge. Interpolate carefully — do NOT default to the image centre. Reply STRICT JSON only, no markdown:\n{"found": true, "x": 0, "y": 0}\nIf the target is not visible anywhere in this crop, reply {"found": false, "x": 0, "y": 0}.';
      r = await atCallGemini(prompt, url, 1, 25000);
      if (!r || typeof r.found === 'undefined') {
        return null;
      }
      const dx = (aiMpx(+r.x, cv.width) - mx) / scale;
      const dy = (aiMpx(+r.y, cv.height) - my) / scale;
      return {
        found: !!r.found,
        dx,
        dy,
      };
    }
    const prompt =
      'Zoomed crop (720×720) from a phone-screen photo. The cyan cross marks the crop centre. Target: the app icon / button "' +
      (label || 'the intended target') +
      '". Is the target\'s square PICTURE centred under the cross? Reply STRICT JSON only, no markdown:\n{"found": true, "dx": 0, "dy": 0}\ndx = pixels to move the cross RIGHT (negative = left), dy = pixels to move it DOWN (negative = up), so it sits exactly on the target\'s centre, measured in THIS 720×720 crop. If the target is not visible anywhere in this crop, reply {"found": false, "dx": 0, "dy": 0}.';
    r = await atCallGemini(prompt, url, 1, 25000);
    if (!r || typeof r.found === 'undefined') {
      return null;
    }
    return {
      found: !!r.found,
      dx: (+r.dx || 0) / scale,
      dy: (+r.dy || 0) / scale,
    };
  }

  // ===== 14565-14613 应用精修位移 ===============================================
  function atApplyRefineDelta(x, y, dx, dy, label) {
    const limit = 45;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) {
      return { x, y, applied: false };
    }
    if (Math.abs(dx) > limit || Math.abs(dy) > limit) {
      logLine(
        'warn',
        '[AI-Task] ' +
          label +
          ' 精修位移过大 dx=' +
          dx.toFixed(0) +
          ' dy=' +
          dy.toFixed(0) +
          '（阈值' +
          limit +
          'px，疑似认错对象）→ 保留粗定位 (' +
          x +
          ',' +
          y +
          ')'
      );
      return { x, y, applied: false };
    }
    const nx = atClamp(Math.round(x + dx), state.resW);
    const ny = atClamp(Math.round(y + dy), state.resH);
    const glass = state.cfg && state.cfg['手机屏幕像素区域'];
    if (
      Array.isArray(glass) &&
      glass.length === 4 &&
      (nx < glass[0] - 8 || nx > glass[2] + 8 || ny < glass[1] - 8 || ny > glass[3] + 8)
    ) {
      logLine(
        'warn',
        '[AI-Task] ' +
          label +
          ' 精修结果 (' +
          nx +
          ',' +
          ny +
          ') 移出屏幕玻璃 [' +
          glass[0] +
          ',' +
          glass[1] +
          ',' +
          glass[2] +
          ',' +
          glass[3] +
          '] → 保留粗定位 (' +
          x +
          ',' +
          y +
          ')'
      );
      return { x, y, applied: false };
    }
    return { x: nx, y: ny, applied: true };
  }

  // ===== 14614-14672 IME 模式检测 ===============================================
  async function atDetectImeMode(frame) {
    if (!frame) {
      return null;
    }
    const kb = atKbBounds();
    const kx1 = kb ? kb.x1 : 79;
    const ky2 = kb ? kb.y2 : 877;
    const cw = 280;
    const ch = 54;
    const x0 = Math.max(0, Math.min((state.resW || 540) - cw, Math.round(kx1 + 8)));
    const y0 = Math.max(0, Math.min((state.resH || 960) - ch, Math.round(ky2 - ch - 14)));
    const base = document.createElement('canvas');
    base.width = frame.width;
    base.height = frame.height;
    base.getContext('2d').putImageData(frame, 0, 0);
    const scale = 3;
    const cv = document.createElement('canvas');
    cv.width = cw * scale;
    cv.height = ch * scale;
    const cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(base, x0, y0, cw, ch, 0, 0, cv.width, cv.height);
    const url = cv.toDataURL('image/jpeg', 0.85);
    const coordHint = aiNormCoords()
      ? 'x,y are NORMALIZED coordinates in THIS crop: x 0=left edge, 1000=right edge; y 0=top edge, 1000=bottom edge (integers 0-1000).'
      : 'x,y are in THIS crop pixel coordinates (0..' + cv.width + ' horizontally, 0..' + cv.height + ' vertically).';
    const prompt =
      'This is a ' +
      cv.width +
      'x' +
      cv.height +
      ' zoomed crop (scale 3x) of the BOTTOM-LEFT ROW of a Kafan (Kafan IME) Android soft keyboard, showing roughly 4 keys (123 / language-toggle / comma / space).\nDetermine the keyboard CURRENT language mode:\n- "zh" = Chinese pinyin mode: the language-toggle key label contains Chinese "中" (e.g. 中/英), punctuation keys show full-width comma/period.\n- "en" = English mode: the toggle key shows EN/ABC or "英", punctuation shows half-width "," and ".".\nALSO locate the exact centre of the LANGUAGE-TOGGLE key.\nReply STRICT JSON only, no markdown:\n{"mode":"zh","found":true,"x":0,"y":0}\n' +
      coordHint +
      ' If no language-toggle key is visible anywhere in the crop, set found=false.\nIMPORTANT: if this crop does NOT show a soft keyboard at all, reply {"mode":"","found":false}.';
    const r = await atCallGemini(prompt, url, 1, 9000);
    if (!r || (r.mode !== 'zh' && r.mode !== 'en')) {
      return null;
    }
    const found = !!r.found && Number.isFinite(+r.x) && Number.isFinite(+r.y);
    return {
      mode: r.mode,
      found,
      tx: found ? x0 + (aiNormCoords() ? aiMpx(+r.x, cw) : +r.x / scale) : 0,
      ty: found ? y0 + (aiNormCoords() ? aiMpx(+r.y, ch) : +r.y / scale) : 0,
    };
  }

  // ===== 14673-14744 IME 模式确保 ===============================================
  async function atEnsureImeMode(want) {
    const kbCal = state.cfg && state.cfg['卡饭输入法键盘像素数据'];
    let fx = 203;
    let fy = 836;
    if (Array.isArray(kbCal) && Array.isArray(kbCal[2])) {
      let kw = +kbCal[0] || 0;
      let kh = +kbCal[1] || 0;
      if ((!kw || !kh) && Array.isArray(kbCal[3])) {
        kw = kbCal[3][0] - kbCal[2][0];
        kh = kbCal[3][1] - kbCal[2][1];
      }
      if (kw > 0) {
        fx = kbCal[2][0] + kw * 0.221;
      }
      if (kh > 0) {
        fy = kbCal[2][1] + kh * 0.893;
      }
    }
    let toggled = false;
    for (let i = 0; i < 2; i++) {
      if (state.at && state.at.cancel) {
        return false;
      }
      let det = null;
      try {
        det = await atDetectImeMode(await atWaitStable(1200));
      } catch (e) {
        logLine('warn', '[AI-Task] IME 模式检测失败: ' + e.message);
        det = null;
      }
      if (det && det.mode === want) {
        return true;
      }
      if (det && !toggled) {
        const tx = det.found ? det.tx : fx;
        const ty = det.found ? det.ty : fy;
        logLine('info', '[AI-Task] IME 切换 ' + det.mode + '->' + want + '，点击 (' + Math.round(tx) + ',' + Math.round(ty) + ')');
        const r = await run('tap', { px: Math.round(tx), py: Math.round(ty) });
        if (r === null || r === false) {
          return false;
        }
        toggled = true;
        await atSleep(650);
        continue;
      }
    }
    if (toggled) {
      logLine('info', '[AI-Task] 已点击「中英」切换键一次，复核不确定，按已生效处理（绝不二次翻转）');
      return true;
    }
    logLine('warn', '[AI-Task] IME 模式检测无结果，放弃切换（回退盲切）');
    return false;
  }

  // ===== 14745-14848 符号输入 ===================================================
  async function atTypeSymbol(sym) {
    const kbCal = state.cfg && state.cfg['卡饭输入法键盘像素数据'];
    if (!Array.isArray(kbCal) || !Array.isArray(kbCal[2])) {
      logLine('warn', "[AI-Task] 符号输入 '" + sym + "' 失败：缺少键盘标定数据");
      return false;
    }
    const kw = +kbCal[0] || 0;
    const kh = +kbCal[1] || 0;
    if (kw <= 0 || kh <= 0) {
      logLine('warn', "[AI-Task] 符号输入 '" + sym + "' 失败：键盘标定宽高异常 " + kw + '×' + kh);
      return false;
    }
    const kx = +kbCal[2][0];
    const ky = +kbCal[2][1];
    const sx = Math.round(kx + kw * 0.796);
    const sy = Math.round(ky + kh * 0.893);
    logLine('info', "[AI-Task] 符号输入 '" + sym + "'：点\"符\"键 (" + sx + ',' + sy + ') 展开符号面板');
    let r = await run('tap', { px: sx, py: sy });
    if (r !== true) {
      logLine('warn', '[AI-Task] 点"符"键失败 r=' + r);
      return false;
    }
    await atSleep(800);
    const frame = await atWaitStable(900);
    if (!frame) {
      return false;
    }
    const kb = atKbBounds() || {
      x1: kx,
      y1: ky,
      x2: kx + kw,
      y2: ky + kh,
    };
    const x0 = Math.max(0, Math.round(kb.x1 - 6));
    const y0 = Math.max(0, Math.round(kb.y1 - 150));
    const x1 = Math.min(state.resW || 540, Math.round(kb.x2 + 6));
    const y1 = Math.min(state.resH || 960, Math.round(kb.y2));
    const cw = x1 - x0;
    const ch = y1 - y0;
    const scale = 2;
    const base = document.createElement('canvas');
    base.width = frame.width;
    base.height = frame.height;
    base.getContext('2d').putImageData(frame, 0, 0);
    const cv = document.createElement('canvas');
    cv.width = cw * scale;
    cv.height = ch * scale;
    const cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(base, x0, y0, cw, ch, 0, 0, cv.width, cv.height);
    const url = cv.toDataURL('image/jpeg', 0.85);
    const isDot = sym === '.';
    const prompt =
      'This is a ' +
      cv.width +
      'x' +
      cv.height +
      ' zoomed view (scale 2x) of an Android soft-keyboard SYMBOL PANEL (punctuation grid) opened from Kafan IME, while in ENGLISH mode.\nFind the key for the ASCII half-width symbol "' +
      sym +
      '"' +
      (isDot
        ? ' — a TINY solid dot, the period used in website URLs like www.baidu.com'
        : ' — the forward slash used in URLs like https://') +
      '.\nCRITICAL look-alikes to REJECT:\n' +
      (isDot
        ? '- the Chinese full-width period "。" is a LARGE hollow ring — do NOT pick it.\n- do NOT pick comma "," colon ":" or bullet "·".'
        : '- do NOT pick backslash "\\", vertical bar "|" or division sign "÷".') +
      '\nReply STRICT JSON only, no markdown:\n{"found":true,"x":0,"y":0}\n' +
      (aiNormCoords()
        ? 'x,y are the key CENTRE in NORMALIZED coordinates of THIS crop: x 0=left edge, 1000=right edge; y 0=top edge, 1000=bottom edge (integers 0-1000).'
        : 'x,y are the key CENTRE in THIS crop pixel coordinates (0..' + cv.width + ' horizontal, 0..' + cv.height + ' vertical).') +
      '\nIf the half-width "' +
      sym +
      '" key is genuinely not visible (e.g. panel not open or on another tab), reply {"found":false}.';
    const res = await atCallGemini(prompt, url, 1, 9000);
    if (!res || !res.found || !Number.isFinite(+res.x) || !Number.isFinite(+res.y)) {
      logLine('warn', "[AI-Task] 符号面板未找到半角 '" + sym + "' → 跳过（面板可能未展开或在其他分页）");
      return false;
    }
    const px = Math.round(x0 + (aiNormCoords() ? aiMpx(+res.x, cw) : +res.x / scale));
    const py = Math.round(y0 + (aiNormCoords() ? aiMpx(+res.y, ch) : +res.y / scale));
    logLine(
      'info',
      "[AI-Task] 符号 '" +
        sym +
        "' 定位在裁剪图(" +
        Math.round(+res.x) +
        ',' +
        Math.round(+res.y) +
        ') → 相机像素 (' +
        px +
        ',' +
        py +
        ')，点按'
    );
    r = await run('tap', { px, py });
    if (r !== true) {
      logLine('warn', "[AI-Task] 点符号 '" + sym + "' 失败 r=" + r);
      return false;
    }
    await atSleep(500);
    return true;
  }

  // ===== 14849-14879 ASCII 拆分 =================================================
  function atSplitAsciiForInput(text) {
    const syms = new Set(['.', '/']);
    const out = [];
    let buf = '';
    for (const ch of text) {
      if (syms.has(ch)) {
        if (buf) {
          out.push({ t: 'text', v: buf });
          buf = '';
        }
        out.push({ t: 'sym', v: ch });
      } else {
        buf += ch;
      }
    }
    if (buf) {
      out.push({ t: 'text', v: buf });
    }
    return out;
  }

  // ===== 14880-15181 逐行精修 ===================================================
  async function atRefineInspectRows(frame, items) {
    const glass = state.cfg && state.cfg['手机屏幕像素区域'];
    if (!frame || !Array.isArray(glass) || glass.length !== 4) {
      return items;
    }
    const rows = [];
    [...items]
      .sort((a, b) => a.y - b.y)
      .forEach((it) => {
        let row = rows.find((r) => Math.abs(r.cy - it.y) < 60);
        if (!row) {
          row = { items: [], sum: 0 };
          rows.push(row);
        }
        row.items.push(it);
        row.sum += it.y;
        row.cy = row.sum / row.items.length;
      });
    const base = document.createElement('canvas');
    base.width = frame.width;
    base.height = frame.height;
    base.getContext('2d').putImageData(frame, 0, 0);
    const inspectRow = async (row) => {
      const x0 = Math.max(0, Math.round(glass[0] - 8));
      const x1 = Math.min(state.resW, Math.round(glass[2] + 8));
      const half = 270;
      const y0 = Math.max(0, Math.min(state.resH - half * 2, Math.round(row.cy - half)));
      const y1 = y0 + half * 2;
      const scale = 1.5;
      const cw = Math.round((x1 - x0) * scale);
      const ch = Math.round((y1 - y0) * scale);
      const cv = document.createElement('canvas');
      cv.width = cw;
      cv.height = ch;
      const cx = cv.getContext('2d');
      cx.imageSmoothingEnabled = true;
      cx.imageSmoothingQuality = 'high';
      cx.drawImage(base, x0, y0, x1 - x0, y1 - y0, 0, 0, cw, ch);
      const labels = row.items.map((i) => i.label).filter(Boolean);
      if (!labels.length) {
        return new Map();
      }
      const url = cv.toDataURL('image/jpeg', 0.8);
      const out = new Map();
      if (aiNormCoords()) {
        for (const label of labels) {
          const prompt =
            'This is a wide vertical STRIP cropped from a phone home screen, showing app icons with text labels under them.\nFind the EXACT app whose text label reads "' +
            label +
            '". Report the centre of its SQUARE ICON PICTURE (ignore the text label) in NORMALIZED 0..1000 coordinates of THIS strip: x 0=left edge, 1000=right edge; y 0=top edge, 1000=bottom edge (integers). Interpolate carefully.\nThe home-screen Google search widget\'s decorative G logo / microphone / lens icons are NOT apps — never report them.\nIf "' +
            label +
            '" is not visible in this strip, reply {"found":false}.\nReply STRICT JSON only, no markdown: {"found":true,"x":0,"y":0}';
          const r = await atCallGemini(prompt, url, 1, 25000);
          if (r && r.found && Number.isFinite(+r.x) && Number.isFinite(+r.y)) {
            const px = x0 + aiMpx(+r.x, x1 - x0);
            const py = y0 + aiMpx(+r.y, y1 - y0);
            out.set(label, { x: px, y: py });
          }
        }
        await atQdbg('strip_single_y' + y0 + '-' + y1, url, {
          took: [...out.entries()].map(([k, v]) => k + '@' + Math.round(v.x) + ',' + Math.round(v.y)),
        });
        return out;
      }
      const hint = "Coordinates in THIS strip's pixels, origin top-left.";
      const prompt =
        'This is a wide vertical STRIP (' +
        cw +
        '×' +
        ch +
        'px, scale ' +
        scale +
        'x) cropped from a phone home screen; it may contain one or more icon rows. Square app-icon pictures have small text labels under them.\nFind these EXACT apps by reading their labels: ' +
        labels.join('、') +
        '.\nThe home-screen Google search widget\'s decorative G logo / microphone / lens icons are NOT apps — never report them.\nFor each requested app you can actually SEE, report the centre of its SQUARE PICTURE (ignore the text label). ' +
        hint +
        ' Omit labels not visible.\nSTRICT JSON only, no markdown: {"elements":[{"label":"exact label","x":0,"y":0}]}';
      const raw = await atCallGemini(prompt, url, 1, 40000);
      const els = Array.isArray(raw && raw.elements) ? raw.elements : [];
      if (aiNormCoords()) {
        await atQdbg('strip_y' + y0 + '-' + y1, url, { labels, raw: els });
      }
      const hits = [];
      els.forEach((e) => {
        if (!e || !e.label) {
          return;
        }
        const norm = aiNormCoords();
        const px = norm ? x0 + aiMpx(+e.x, x1 - x0) : x0 + (+e.x || 0) / scale;
        const py = norm ? y0 + aiMpx(+e.y, y1 - y0) : y0 + (+e.y || 0) / scale;
        const ax = norm ? px : (+e.x || 0) / AT_UPSCALE;
        const ay = norm ? py : (+e.y || 0) / AT_UPSCALE;
        row.items.forEach((it) => {
          if (!it.label) {
            return;
          }
          if (it.label === e.label || it.label.includes(e.label) || e.label.includes(it.label)) {
            const dRow = Math.hypot(px - it.x, py - it.y);
            const dAbs = Math.hypot(ax - it.x, ay - it.y);
            const useAbs = Number.isFinite(dAbs) && dAbs < dRow;
            const nx = useAbs ? ax : px;
            const ny = useAbs ? ay : py;
            hits.push({ it, cx: nx, cy: ny, d: Math.hypot(nx - it.x, ny - it.y) });
          }
        });
      });
      const byLabel = new Map();
      hits.forEach((h) => {
        if (!byLabel.has(h.it.label)) {
          byLabel.set(h.it.label, []);
        }
        byLabel.get(h.it.label).push(h);
      });
      const meds = [...byLabel.values()]
        .filter((arr) => arr.length === 1 && arr[0].d <= 260)
        .map((arr) => arr[0].cy - arr[0].it.y)
        .sort((a, b) => a - b);
      const medDy = meds.length ? meds[Math.floor(meds.length / 2)] : null;
      const used = new Set();
      const take = (h) => {
        const key = h.cx + '|' + h.cy;
        if (used.has(key) || h.d > 260) {
          return false;
        }
        used.add(key);
        out.set(h.it.label, { x: h.cx, y: h.cy });
        return true;
      };
      byLabel.forEach((arr) => {
        if (arr.length === 1) {
          take(arr[0]);
        }
      });
      byLabel.forEach((arr) => {
        if (arr.length <= 1) {
          return;
        }
        if (medDy != null) {
          arr.sort((a, b) => Math.abs(a.cy - a.it.y - medDy) - Math.abs(b.cy - b.it.y - medDy));
        } else {
          arr.sort((a, b) => a.d - b.d);
        }
        arr.some(take);
      });
      if (aiNormCoords()) {
        await atQdbg('strip_result_y' + y0 + '-' + y1, null, {
          took: [...out.entries()].map(([k, v]) => k + '@' + Math.round(v.x) + ',' + Math.round(v.y)),
          medDy: medDy == null ? null : Math.round(medDy),
        });
      }
      return out;
    };
    let maps;
    try {
      const rs = await Promise.allSettled(rows.map(inspectRow));
      maps = rs.map((r) => (r.status === 'fulfilled' ? r.value : null));
    } catch (e) {
      logLine('warn', '[AI-Task] inspect 逐行精修失败（保留粗定位）: ' + e.message);
      return items;
    }
    let verified = 0;
    const missed = [];
    const refined = items.map((it) => {
      for (const m of maps) {
        if (!m) {
          continue;
        }
        const hit = it.label && m.get(it.label);
        if (hit) {
          verified++;
          return { ...it, x: hit.x, y: hit.y };
        }
      }
      missed.push(it.label || '?');
      return { ...it, unverified: true };
    });
    if (missed.length) {
      logLine('warn', '[AI-Task] inspect 精修未验证（疑似幻觉，查表降权）: [' + missed.join('、') + ']');
    }
    logLine(
      'ok',
      '[AI-Task] inspect 逐行精修: ' + rows.length + ' 行，' + verified + '/' + items.length + ' 个元素获得精修坐标'
    );
    const byLabel = new Map();
    refined.forEach((it) => {
      const label = (it.label || '').trim();
      if (!label) {
        return;
      }
      const prev = byLabel.get(label);
      if (!prev) {
        byLabel.set(label, it);
        return;
      }
      const keep =
        (!it.unverified && prev.unverified) || (+(it.conf || 0) || 0) > (+(prev.conf || 0) || 0);
      if (keep) {
        byLabel.set(label, it);
      }
    });
    const merged = [...byLabel.values()];
    if (merged.length < refined.length) {
      logLine('warn', '[AI-Task] inspect 精修后同标签去重: ' + refined.length + ' → ' + merged.length);
    }
    return merged;
  }

  // ===== 15182-15232 键盘边界 ===================================================
  function atKbBounds() {
    const kbCal = state.cfg && state.cfg['卡饭输入法键盘像素数据'];
    if (!Array.isArray(kbCal) || kbCal.length < 4) {
      return null;
    }
    const pt = (v) => {
      if (Array.isArray(v) && v.length >= 2) {
        return [v[0], v[1]];
      }
      if (v && typeof v === 'object' && Array.isArray(v.value) && v.value.length >= 2) {
        return [v.value[0], v.value[1]];
      }
      return null;
    };
    const a = pt(kbCal[2]);
    const b = pt(kbCal[3]);
    if (a && b) {
      return { x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
    }
    if (typeof kbCal[0] === 'number' && typeof kbCal[2] === 'number' && kbCal[2] > kbCal[0]) {
      return { x1: kbCal[0], y1: kbCal[1], x2: kbCal[2], y2: kbCal[3] };
    }
    return null;
  }

  // ===== 15233-15261 屏幕边界提示词 ==============================================
  function atScreenBoundsLine(sx = 1, sy = sx, norm = false) {
    const glass = state.cfg && state.cfg['手机屏幕像素区域'];
    const unit = norm ? 'normalized units (0..1000)' : 'pixels';
    let line = '';
    if (Array.isArray(glass) && glass.length === 4 && glass[2] > glass[0] && glass[3] > glass[1]) {
      const gx = (v) => Math.round(v * sx);
      const gy = (v) => Math.round(v * sy);
      line =
        'The phone glass occupies x in [' +
        gx(glass[0]) +
        ', ' +
        gx(glass[2]) +
        '], y in [' +
        gy(glass[1]) +
        ', ' +
        gy(glass[3]) +
        '] ' +
        unit +
        " — shown as the GREEN DASHED RECTANGLE drawn on the image. Every icon/button lives INSIDE it; any element you place outside the rectangle is guaranteed wrong (bezel, not screen). Use the rectangle's LEFT edge as the anchor for the first icon column and divide the glass width by the number of columns to get true spacing. Never aim outside it.";
    } else {
      line = 'Aim only at visible phone-screen content, never at the black bezel around it.';
    }
    const kb = atKbBounds();
    if (kb) {
      const kx = (v) => Math.round(v * sx);
      const ky = (v) => Math.round(v * sy);
      line +=
        '\nKEYBOARD REGION: when a virtual keyboard is visible on screen, its keys occupy x in [' +
        kx(kb.x1) +
        ', ' +
        kx(kb.x2) +
        '], y in [' +
        ky(kb.y1) +
        ', ' +
        ky(kb.y2) +
        '] ' +
        unit +
        '. Any tap that targets a keyboard key MUST land inside this rectangle. To TYPE text, prefer the "input" action (which uses the arm\'s built-in pen input method) rather than tapping individual keys. If you must tap a specific key, read its position against the grid and ensure it falls within the keyboard region above.';
    }
    return line;
  }

  // ===== 15262-15342 坐标归一化 =================================================
  function atNormalizePts(o) {
    const keys = ['x', 'y', 'x2', 'y2'];
    if (!aiNormCoords()) {
      o.rawX = Number(o.x) || 0;
      o.rawY = Number(o.y) || 0;
    }
    let mx = 0;
    let my = 0;
    keys.forEach((k) => {
      const v = Math.abs(Number(o[k]) || 0);
      if (k[0] === 'x') {
        mx = Math.max(mx, v);
      } else {
        my = Math.max(my, v);
      }
    });
    if (aiNormCoords()) {
      return {
        up: false,
        norm1000: true,
        maxSeen: { x: mx, y: my },
        outWh: { W: state.resW, H: state.resH },
      };
    }
    const up = AT_UPSCALE > 1;
    if (up) {
      keys.forEach((k) => {
        if (Number.isFinite(Number(o[k]))) {
          o[k] = Math.round(Number(o[k]) / AT_UPSCALE);
        }
      });
      if (Array.isArray(o.candidates)) {
        o.candidates.forEach((c) => {
          if (Number.isFinite(+c.x)) {
            c.x = Math.round(+c.x / AT_UPSCALE);
          }
          if (Number.isFinite(+c.y)) {
            c.y = Math.round(+c.y / AT_UPSCALE);
          }
        });
      }
    }
    return {
      up,
      maxSeen: { x: mx, y: my },
      outWh: {
        W: Math.round(state.resW * AT_UPSCALE),
        H: Math.round(state.resH * AT_UPSCALE),
      },
    };
  }

  // ===== 15343-15401 Qwen 动作 → 相机像素 =======================================
  function atQwenActionToCam(action) {
    if (!aiNormCoords() || !action || action.__camPx) {
      return;
    }
    logLine('info', '[QWDBG] action_raw: ' + JSON.stringify(action).slice(0, 2200));
    const W = state.resW;
    const H = state.resH;
    const cv = (v, span) => (Number.isFinite(+v) ? (+v / 1000) * span : +v);
    action.rawX = Number(action.x) || 0;
    action.rawY = Number(action.y) || 0;
    if (Number.isFinite(+action.x)) {
      action.x = cv(action.x, W);
    }
    if (Number.isFinite(+action.x2)) {
      action.x2 = cv(action.x2, W);
    }
    if (Number.isFinite(+action.y)) {
      action.y = cv(action.y, H);
    }
    if (Number.isFinite(+action.y2)) {
      action.y2 = cv(action.y2, H);
    }
    if (Array.isArray(action.candidates)) {
      action.candidates.forEach((c) => {
        if (Number.isFinite(+c.x)) {
          c.x = cv(c.x, W);
        }
        if (Number.isFinite(+c.y)) {
          c.y = cv(c.y, H);
        }
      });
      const uniq = [];
      action.candidates
        .slice()
        .sort((a, b) => (+b.conf || 0) - (+a.conf || 0))
        .forEach((c) => {
          if (
            !uniq.some(
              (u) => Math.hypot((+u.x || 0) - (+c.x || 0), (+u.y || 0) - (+c.y || 0)) < 25
            )
          ) {
            uniq.push(c);
          }
        });
      action.candidates = uniq;
    }
    action.__camPx = true;
  }

  // ===== 15438-15490 偏置存储/提示 ===============================================
  function atBiasKey() {
    return 'ap_at_bias_slot' + (state.slot || 1);
  }

  function atGetBias() {
    try {
      const b = JSON.parse(localStorage.getItem(atBiasKey()) || 'null');
      if (b && Number.isFinite(b.dx) && Number.isFinite(b.dy)) {
        return b;
      }
    } catch (_) {}
    return { dx: 0, dy: 0, n: 0 };
  }

  function atSetBias(b) {
    try {
      localStorage.setItem(atBiasKey(), JSON.stringify(b));
    } catch (_) {}
  }

  function atBiasPromptLine(sx = 1, sy = sx, norm = false) {
    const b = atGetBias();
    if (!b.n || (Math.abs(b.dx) < 6 && Math.abs(b.dy) < 6)) {
      return '';
    }
    const dxImg = Math.round(b.dx * sx);
    const dyImg = Math.round(b.dy * sy);
    if (norm) {
      return (
        '\nMEASURED READING BIAS on this camera setup (from ' +
        b.n +
        ' calibration samples): your x readings average +' +
        Math.round(b.dx) +
        ' camera-pixels and y readings +' +
        Math.round(b.dy) +
        ' camera-pixels TOO FAR (540×960 camera space; about +' +
        Math.round((b.dx / 540) * 1000) +
        ' and +' +
        Math.round((b.dy / 960) * 1000) +
        ' in your 0..1000 reply space). COMPENSATE: after reading any coordinate, SUBTRACT ' +
        dxImg +
        ' from x and SUBTRACT ' +
        dyImg +
        ' from y (in your 0..1000 reply space) before returning it. This bias was measured against ground truth — trust it.'
      );
    }
    return (
      '\nMEASURED READING BIAS on this camera setup (from ' +
      b.n +
      ' calibration samples): your x readings average +' +
      Math.round(b.dx) +
      'px and y readings +' +
      Math.round(b.dy) +
      'px TOO FAR (in 540×960 camera space). COMPENSATE: after reading any coordinate, SUBTRACT ' +
      Math.round(b.dx) +
      ' from x and SUBTRACT ' +
      Math.round(b.dy) +
      ' from y (in camera space; = ' +
      dxImg +
      ' and ' +
      dyImg +
      " in this image's pixel space) before returning it. This bias was measured against ground truth — trust it."
    );
  }

  // ===== 15492-15507 超时包装 ===================================================
  function atTimeout(promise, ms, name) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(name + ' timed out after ' + ms + 'ms'));
      }, ms);
      promise
        .then((v) => {
          clearTimeout(timer);
          resolve(v);
        })
        .catch((e) => {
          clearTimeout(timer);
          reject(e);
        });
    });
  }

  // ===== 13963-13983 可取消等待 =================================================
  function atSleep(ms) {
    return new Promise((resolve) => {
      const t0 = Date.now();
      const tick = () => {
        if ((state.at && state.at.cancel) || Date.now() - t0 >= ms) {
          resolve();
        } else {
          setTimeout(tick, 100);
        }
      };
      tick();
    });
  }

  App.atvision = {
    atSleep,
    atFrameDiff,
    atWaitStable,
    atSharpen,
    atQdbg,
    atDrawGrid,
    atFrameToDataUrl,
    atRefineTap,
    atApplyRefineDelta,
    atDetectImeMode,
    atEnsureImeMode,
    atTypeSymbol,
    atSplitAsciiForInput,
    atRefineInspectRows,
    atKbBounds,
    atScreenBoundsLine,
    atNormalizePts,
    atQwenActionToCam,
    atGetBias,
    atSetBias,
    atBiasPromptLine,
    atTimeout,
  };
})();
