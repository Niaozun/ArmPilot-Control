/**
 * matcher.worker.js — NCC 模板匹配 Worker 主体（自包含，无 import）。
 *
 * 用法：本文件作为普通 <script> 加载（file:// 下可靠），仅定义
 * window.MK_MATCHER_BODY；app.js 取其 toString() 包成 Blob Worker：
 *   new Worker(URL.createObjectURL(new Blob(['(' + fn.toString() + ')()'])))
 *
 * 协议：
 *   主 → worker: { id, cmd:'match', buf(RGBA ArrayBuffer, transferable), w, h,
 *                  tplBuf(灰度 Float32Array), tw, th, threshold,
 *                  region:null|[x,y,w,h], scales:[...] }
 *   worker → 主: { id, ok:true, result:{score,x,y,w,h}|null } 或 { id, ok:false, error }
 *
 * 算法（TM_CCOEFF_NORMED 等价，对亮度/对比度变化免疫）：
 *   1. RGBA→灰度；region 裁剪（null=全帧）
 *   2. 粗尺度全扫：盒式下采样（系数按算力自适应，粗模板≤24px），
 *      积分图求窗口 mean/var + 直接 ΣIT 求 NCC，取最优
 *   3. 全分辨率细化：粗定位 ±(f+1) 邻域 × scales（[0.97,1,1.03]）逐窗 NCC
 *   4. 最高分 < threshold → null；坐标加回 region 偏移（cfg 像素）
 */
window.MK_MATCHER_BODY = function () {
  'use strict';

  self.onmessage = function (e) {
    const d = e.data || {};
    if (d.cmd !== 'match') return;
    let result = null;
    try {
      result = doMatch(d);
    } catch (err) {
      self.postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) });
      return;
    }
    self.postMessage({ id: d.id, ok: true, result });
  };

  function doMatch(d) {
    const w = d.w | 0;
    const h = d.h | 0;
    const tw = d.tw | 0;
    const th = d.th | 0;
    const threshold = Number(d.threshold);
    const thr = Number.isFinite(threshold) ? threshold : 0.85;
    const scales = Array.isArray(d.scales) && d.scales.length ? d.scales : [0.97, 1, 1.03];
    if (!w || !h || !tw || !th || tw > w || th > h || !d.buf || !d.tplBuf) return null;

    // 1. RGBA → 灰度
    const rgba = new Uint8ClampedArray(d.buf);
    const gray = new Float32Array(w * h);
    for (let i = 0, p = 0; i < gray.length; i++, p += 4) {
      gray[i] = 0.299 * rgba[p] + 0.587 * rgba[p + 1] + 0.114 * rgba[p + 2];
    }

    // 2. region 裁剪（null = 全帧）
    let rx = 0;
    let ry = 0;
    let W = w;
    let H = h;
    let src = gray;
    if (Array.isArray(d.region) && d.region.length === 4) {
      rx = Math.max(0, d.region[0] | 0);
      ry = Math.max(0, d.region[1] | 0);
      W = Math.min(w - rx, d.region[2] | 0);
      H = Math.min(h - ry, d.region[3] | 0);
      if (W <= 0 || H <= 0 || tw > W || th > H) return null;
      src = new Float32Array(W * H);
      for (let y = 0; y < H; y++) {
        const off = (ry + y) * w + rx;
        src.set(gray.subarray(off, off + W), y * W);
      }
    }

    const tpl = new Float32Array(d.tplBuf);

    // 3. 粗尺度全扫（下采样系数按算力自适应：目标 ~4M 乘加，粗模板 ≤24px）
    const f4 = Math.ceil(Math.pow((W * H * tw * th) / 4e6, 0.25));
    let f = Math.max(1, Math.min(f4, Math.floor(tw / 6), Math.floor(th / 6)));
    if (!Number.isFinite(f) || f < 1) f = 1;
    const cw = Math.floor(W / f);
    const ch = Math.floor(H / f);
    const ctw = Math.max(2, Math.round(tw / f));
    const cth = Math.max(2, Math.round(th / f));
    if (ctw > cw || cth > ch) return null;

    const cimg = boxDown(src, W, H, f, cw, ch);
    const ctpl = boxDownTpl(tpl, tw, th, ctw, cth);
    const cstat = meanVar(ctpl, ctw * cth);
    const cInteg = integral(cimg, cw, ch);
    const cIntegSq = integralSq(cimg, cw, ch);

    let best = { score: -2, x: 0, y: 0 };
    for (let cy = 0; cy <= ch - cth; cy++) {
      for (let cx = 0; cx <= cw - ctw; cx++) {
        const wst = windowStat(cInteg, cIntegSq, cw + 1, cx, cy, ctw, cth);
        if (!wst) continue;
        const sc = nccAt(cimg, cw, cx, cy, ctw, cth, ctpl, cstat, wst);
        if (sc > best.score) best = { score: sc, x: cx, y: cy };
      }
    }
    if (best.score < -1) return null; // 全部为退化窗口（σ≈0）

    // 4. 全分辨率细化：粗定位 ±(f+1) 邻域 × scales
    const fInteg = integral(src, W, H);
    const fIntegSq = integralSq(src, W, H);
    const bx = best.x * f;
    const by = best.y * f;
    let bestFull = { score: -2, x: -1, y: -1, w: tw, h: th };
    for (let si = 0; si < scales.length; si++) {
      const s = Number(scales[si]) || 1;
      const stw = Math.max(2, Math.round(tw * s));
      const sth = Math.max(2, Math.round(th * s));
      if (stw > W || sth > H) continue;
      const stpl = resampleTpl(tpl, tw, th, stw, sth);
      const sstat = meanVar(stpl, stw * sth);
      const R = f + 1;
      for (let dy = -R; dy <= R; dy++) {
        const yy = by + dy;
        if (yy < 0 || yy + sth > H) continue;
        for (let dx = -R; dx <= R; dx++) {
          const xx = bx + dx;
          if (xx < 0 || xx + stw > W) continue;
          const wst = windowStat(fInteg, fIntegSq, W + 1, xx, yy, stw, sth);
          if (!wst) continue;
          const sc = nccAt(src, W, xx, yy, stw, sth, stpl, sstat, wst);
          if (sc > bestFull.score) bestFull = { score: sc, x: xx, y: yy, w: stw, h: sth };
        }
      }
    }

    if (bestFull.score < thr) return null;
    return {
      score: Math.round(bestFull.score * 1000) / 1000,
      x: rx + bestFull.x,
      y: ry + bestFull.y,
      w: bestFull.w,
      h: bestFull.h,
    };
  }

  // ------------------------------------------------------------ helpers

  function integral(src, W, H) {
    const iw = W + 1;
    const out = new Float64Array(iw * (H + 1));
    for (let y = 1; y <= H; y++) {
      let rowSum = 0;
      const o = y * iw;
      const p = (y - 1) * W;
      for (let x = 1; x <= W; x++) {
        rowSum += src[p + x - 1];
        out[o + x] = out[o - iw + x] + rowSum;
      }
    }
    return out;
  }

  function integralSq(src, W, H) {
    const iw = W + 1;
    const out = new Float64Array(iw * (H + 1));
    for (let y = 1; y <= H; y++) {
      let rowSum = 0;
      const o = y * iw;
      const p = (y - 1) * W;
      for (let x = 1; x <= W; x++) {
        const v = src[p + x - 1];
        rowSum += v * v;
        out[o + x] = out[o - iw + x] + rowSum;
      }
    }
    return out;
  }

  /** 窗口和/平方和；σ≈0（纯色窗口）返回 null 由调用方跳过。 */
  function windowStat(i1, i2, iw, x, y, tw, th) {
    const x2 = x + tw;
    const y2 = y + th;
    const s = i1[y2 * iw + x2] - i1[y * iw + x2] - i1[y2 * iw + x] + i1[y * iw + x];
    const sq = i2[y2 * iw + x2] - i2[y * iw + x2] - i2[y2 * iw + x] + i2[y * iw + x];
    const n = tw * th;
    const mean = s / n;
    if (sq / n - mean * mean < 1e-6) return null;
    return { s, sq };
  }

  /** TM_CCOEFF_NORMED 等价 NCC。 */
  function nccAt(img, stride, x, y, tw, th, tpl, tstat, wst) {
    const n = tw * th;
    const meanW = wst.s / n;
    const varW = wst.sq / n - meanW * meanW;
    if (varW < 1e-6 || tstat.std < 1e-3) return -1;
    let sumIT = 0;
    for (let v = 0; v < th; v++) {
      const row = (y + v) * stride + x;
      const trow = v * tw;
      for (let u = 0; u < tw; u++) sumIT += img[row + u] * tpl[trow + u];
    }
    const cov = sumIT / n - meanW * tstat.mean;
    return cov / (Math.sqrt(varW) * tstat.std);
  }

  function meanVar(arr, n) {
    let s = 0;
    for (let i = 0; i < n; i++) s += arr[i];
    const mean = s / n;
    let sq = 0;
    for (let i = 0; i < n; i++) {
      const d = arr[i] - mean;
      sq += d * d;
    }
    return { mean, std: Math.sqrt(sq / n) };
  }

  /** 盒式均值下采样（边缘 clamp）。 */
  function boxDown(src, W, H, f, cw, ch) {
    const out = new Float32Array(cw * ch);
    for (let cy = 0; cy < ch; cy++) {
      const y1 = Math.min(H, (cy + 1) * f);
      for (let cx = 0; cx < cw; cx++) {
        const x1 = Math.min(W, (cx + 1) * f);
        let sum = 0;
        let cnt = 0;
        for (let y = cy * f; y < y1; y++) {
          const row = y * W;
          for (let x = cx * f; x < x1; x++) {
            sum += src[row + x];
            cnt++;
          }
        }
        out[cy * cw + cx] = cnt ? sum / cnt : 0;
      }
    }
    return out;
  }

  /** 模板区域平均下采样 tw×th → ctw×cth。 */
  function boxDownTpl(tpl, tw, th, ctw, cth) {
    const out = new Float32Array(ctw * cth);
    for (let j = 0; j < cth; j++) {
      const y0 = Math.floor((j * th) / cth);
      const y1 = Math.max(y0 + 1, Math.floor(((j + 1) * th) / cth));
      for (let i = 0; i < ctw; i++) {
        const x0 = Math.floor((i * tw) / ctw);
        const x1 = Math.max(x0 + 1, Math.floor(((i + 1) * tw) / ctw));
        let s = 0;
        let c = 0;
        for (let y = y0; y < y1; y++) {
          const r = y * tw;
          for (let x = x0; x < x1; x++) {
            s += tpl[r + x];
            c++;
          }
        }
        out[j * ctw + i] = c ? s / c : 0;
      }
    }
    return out;
  }

  /** 模板最近邻重采样（±3% 尺度档细化用）。 */
  function resampleTpl(tpl, tw, th, stw, sth) {
    if (stw === tw && sth === th) return tpl;
    const out = new Float32Array(stw * sth);
    for (let j = 0; j < sth; j++) {
      const sy = Math.min(th - 1, Math.floor((j * th) / sth));
      for (let i = 0; i < stw; i++) {
        const sx = Math.min(tw - 1, Math.floor((i * tw) / stw));
        out[j * stw + i] = tpl[sy * tw + sx];
      }
    }
    return out;
  }
};
