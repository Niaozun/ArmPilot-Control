/**
 * core/mkexec.js — 制作页（Maker）执行引擎：模板匹配 / OCR / 12 种步骤 / 变量 / 条件 / 循环。
 *
 * 行为等价复刻自 app.decoded.js 的 7330-8420 区段（P5 引擎部分，UI 见下一轮 pages/maker.js）：
 *   mkGetFrameData (7469-7504)              → captureFrame()
 *   mkMatcherEnsure/mkMatch (7536-7619)     → match()
 *   mkTplGray (7621-7675)                   → mkTplGray()
 *   mkVision (7676-7685)                    → mkVision()
 *   mkFindOnce/mkFindLoop (7686-7740)       → findOnce()/findLoop()
 *   mkOcrRegion/mkTextOnce/mkTextLoop (7741-7867) → 找文字
 *   mkAbortErr/mkCtx/mkChild/mkSleep/mkAct/mkRegionFor/mkEvalCond (7868-8042)
 *   mkExecStep (8043-8400)                  → execStep()
 *   mkExecSteps + MK_HOME_AFTER (8401-8416) → execSteps()
 *
 * 与原版差异（均为接口适配，不改语义/文案/时序）：
 *   1. 全局 mkLog / state.mkCancel 改为 opts.log / opts.abort（opt 缺省时回退 App.state.mkCancel）。
 *   2. mkHighlight（DOM 行高亮）改为可选钩子 opts.highlight / App.maker.highlight。
 *   3. atRunGoal（AI 自动任务循环，属 P6 aitask 子系统，当前为占位）改为运行时查找
 *      App.ai.runGoal / pages.aitask.runGoal；缺失时抛"模块未接入"，其余（atMaxIter/
 *      atRunningCancel 保存恢复、saveVar 结构）与底稿一致。
 *   4. 对外 match(frame, tpl, region, threshold) 按本模块导出契约的参数顺序，
 *      内部仍按底稿 mkMatch(frame, tpl, threshold, region) 调用。
 *   5. 对外 execSteps/execStep/findOnce/findLoop 用 opts 构造 ctx；内部嵌套块沿用同一 ctx。
 */
'use strict';
(function () {
  window.App = window.App || {};

  const zh = () => App.i18n.lang === 'zh';
  const state = App.state;

  // ===== 帧截图（mkGetFrameData 7469-7504）=====================================
  let frameCv = null;
  /** 取当前摄像头帧（竖屏 resW×resH，等价 mkGetFrameData）。无摄像头返回 null。 */
  function captureFrame() {
    const video = document.getElementById('camVideo');
    if (!state.camOn || !video || !video.videoWidth) return null;
    const cv = frameCv || (frameCv = document.createElement('canvas'));
    cv.width = state.resW;
    cv.height = state.resH;
    const c = cv.getContext('2d', { willReadFrequently: true });
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = '#000';
    c.fillRect(0, 0, cv.width, cv.height);
    c.translate(cv.width, 0);
    c.rotate(Math.PI / 2);
    c.drawImage(video, 0, 0, cv.height, cv.width);
    c.setTransform(1, 0, 0, 1, 0, 0);
    return c.getImageData(0, 0, cv.width, cv.height);
  }

  // ===== 模板匹配 Worker（mkMatcherEnsure/mkMatch 7536-7619）===================
  let mkWorker = null;
  let mkWorkerSeq = 0;
  const mkPendingMatch = new Map();

  function mkMatcherEnsure() {
    if (mkWorker) return mkWorker;
    if (!window.MK_MATCHER_BODY) throw new Error('matcher worker body missing');
    const src = '(' + window.MK_MATCHER_BODY.toString() + ')()';
    const blob = new Blob([src], { type: 'application/javascript' });
    mkWorker = new Worker(URL.createObjectURL(blob));
    mkWorker.onmessage = (ev) => {
      const d = ev.data || {};
      const pending = mkPendingMatch.get(d.id);
      if (!pending) return;
      mkPendingMatch.delete(d.id);
      if (d.ok) pending.res(d.result);
      else pending.rej(new Error(d.error || 'matcher worker error'));
    };
    mkWorker.onerror = (ev) => {
      const err = new Error('matcher worker: ' + (ev.message || 'error'));
      mkPendingMatch.forEach((p) => p.rej(err));
      mkPendingMatch.clear();
    };
    return mkWorker;
  }

  function mkMatch(frame, tpl, threshold, region) {
    return new Promise((res, rej) => {
      try {
        const w = mkMatcherEnsure();
        const id = ++mkWorkerSeq;
        mkPendingMatch.set(id, { res, rej });
        w.postMessage(
          {
            id,
            cmd: 'match',
            buf: frame.data.buffer,
            w: frame.width,
            h: frame.height,
            tplBuf: tpl.gray,
            tw: tpl.w,
            th: tpl.h,
            threshold,
            region: region || null,
          },
          [frame.data.buffer]
        );
      } catch (e) {
        rej(e);
      }
    });
  }

  // ===== 模板灰度缓存（mkTplGray 7621-7675）====================================
  const mkTplGrayCache = new Map();
  async function mkTplGray(url) {
    if (!url) return null;
    const hit = mkTplGrayCache.get(url);
    if (hit) return hit;
    const img = new Image();
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = () => rej(new Error('template image decode failed'));
      img.src = url;
    });
    const cv = document.createElement('canvas');
    cv.width = img.width;
    cv.height = img.height;
    const c = cv.getContext('2d');
    c.drawImage(img, 0, 0);
    const imgData = c.getImageData(0, 0, cv.width, cv.height);
    const gray = new Float32Array(cv.width * cv.height);
    for (let i = 0, p = 0; i < gray.length; i++, p += 4) {
      gray[i] = imgData.data[p] * 0.299 + imgData.data[p + 1] * 0.587 + imgData.data[p + 2] * 0.114;
    }
    const out = { gray, w: cv.width, h: cv.height };
    mkTplGrayCache.set(url, out);
    if (mkTplGrayCache.size > 40) mkTplGrayCache.delete(mkTplGrayCache.keys().next().value);
    return out;
  }

  // ===== 视觉串行化（mkVision 7676-7685）======================================
  let mkVisionChain = Promise.resolve();
  function mkVision(fn) {
    const p = mkVisionChain.then(fn);
    mkVisionChain = p.then(() => {}, () => {});
    return p;
  }

  // ===== 找图（mkFindOnce/mkFindLoop 7686-7740）================================
  async function mkFindOnce(step) {
    const frame = captureFrame();
    if (!frame) throw new Error(zh() ? '摄像头未开启' : 'camera is off');
    const tpl = await mkTplGray(step.tpl);
    if (!tpl) return null;
    const found = await mkMatch(frame, tpl, step.threshold, step.region || null);
    return found ? { found: true, ...found } : null;
  }

  async function mkFindLoop(step, ctx) {
    const t0 = Date.now();
    const timeout = Math.max(0, Number(step.timeoutMs) || 0);
    const poll = Math.max(300, Number(step.pollMs) || 800);
    while (true) {
      ctx.check();
      let found = null;
      let err = null;
      try {
        found = await mkVision(() => mkFindOnce(step));
      } catch (e) {
        err = e;
      }
      if (err && err.name === 'MKAbort') throw err;
      if (found) return found;
      if (Date.now() - t0 >= timeout) return null;
      await mkSleep(poll, ctx);
    }
  }

  // ===== OCR（mkOcrRegion 7741-7801）===========================================
  async function mkOcrRegion(region) {
    const frame = captureFrame();
    if (!frame) throw new Error(zh() ? '摄像头未开启' : 'camera is off');
    let x = 0;
    let y = 0;
    let w = frame.width;
    let h = frame.height;
    if (Array.isArray(region) && region.length === 4 && region[2] > 0 && region[3] > 0) {
      x = Math.max(0, region[0] | 0);
      y = Math.max(0, region[1] | 0);
      w = Math.min(frame.width - x, region[2] | 0);
      h = Math.min(frame.height - y, region[3] | 0);
      if (w < 4 || h < 4) return { text: '', words: [] };
    }
    const full = document.createElement('canvas');
    full.width = frame.width;
    full.height = frame.height;
    full.getContext('2d').putImageData(frame, 0, 0);
    const crop = document.createElement('canvas');
    crop.width = w * 2;
    crop.height = h * 2;
    const cc = crop.getContext('2d');
    cc.imageSmoothingEnabled = true;
    cc.imageSmoothingQuality = 'high';
    cc.drawImage(full, x, y, w, h, 0, 0, crop.width, crop.height);
    const res = await App.api.ocr.recognize(crop.toDataURL('image/png'));
    if (!res || !res.ok) throw new Error((res && res.error) || 'ocr failed');
    const words = (res.words || []).map((word) => ({
      text: word.text,
      x: x + word.x / 2,
      y: y + word.y / 2,
      w: word.w / 2,
      h: word.h / 2,
      conf: word.conf,
    }));
    return { text: res.text, words };
  }

  // ===== 找文字（mkTextOnce/mkTextLoop 7802-7867）=============================
  async function mkTextOnce(step) {
    const want = String(step.text || '').trim();
    if (!want) return null;
    const ocr = await mkOcrRegion(step.region || null);
    const hit = (ocr.words || []).find((word) => {
      const s = String(word.text || '').trim();
      if (!s) return false;
      return step.exact ? s === want : s.includes(want);
    });
    if (!hit) return null;
    return {
      found: true,
      x: Math.round(hit.x + (hit.w || 0) / 2),
      y: Math.round(hit.y + (hit.h || 0) / 2),
      w: hit.w || 0,
      h: hit.h || 0,
      text: hit.text,
    };
  }

  async function mkTextLoop(step, ctx) {
    const t0 = Date.now();
    const timeout = Math.max(0, Number(step.timeoutMs) || 0);
    const poll = Math.max(300, Number(step.pollMs) || 800);
    while (true) {
      ctx.check();
      let found = null;
      let err = null;
      try {
        found = await mkVision(() => mkTextOnce(step));
      } catch (e) {
        err = e;
      }
      if (err && err.name === 'MKAbort') throw err;
      if (found) return found;
      if (Date.now() - t0 >= timeout) return null;
      await mkSleep(poll, ctx);
    }
  }

  // ===== 中止 / 上下文 / 休眠 / 机械臂动作（7868-7939）=======================
  function mkAbortErr() {
    const err = new Error('MK_ABORT');
    err.name = 'MKAbort';
    return err;
  }

  function mkCtx(vars, depth, opts) {
    return {
      vars,
      depth: depth || 0,
      opts,
      check() {
        if (typeof opts.abort === 'function' ? !!opts.abort() : !!state.mkCancel) throw mkAbortErr();
      },
      isAborted() {
        return typeof opts.abort === 'function' ? !!opts.abort() : !!state.mkCancel;
      },
      log(level, msg) {
        const fn =
          typeof opts.log === 'function'
            ? opts.log
            : (lv, m) => App.log && App.log.logLine && App.log.logLine(lv, m);
        if (fn) fn(level, '  '.repeat(Math.min(4, this.depth)) + msg);
      },
    };
  }

  function mkChild(ctx) {
    return mkCtx(ctx.vars, ctx.depth + 1, ctx.opts);
  }

  async function mkSleep(ms, ctx) {
    let left = Math.max(0, Number(ms) || 0);
    while (left > 0) {
      ctx.check();
      const slice = Math.min(100, left);
      await new Promise((r) => setTimeout(r, slice));
      left -= slice;
    }
  }

  async function mkAct(action, params, ctx) {
    ctx.check();
    const res = await App.api.arm.call(action, params);
    if (!res || !res.ok) {
      if (res && res.aborted) throw mkAbortErr();
      throw new Error(action + ': ' + ((res && res.error) || 'no response'));
    }
    if (res.data === false) throw new Error(zh() ? '已达运动上限' : 'envelope limit');
    return res.data;
  }

  // ===== 区域解析（mkRegionFor 7940-7962）======================================
  function mkRegionFor(region, opts) {
    const r = Array.isArray(region) && region.length === 4 && region[2] > 0 && region[3] > 0 ? region : null;
    const mode = (opts && opts.regionPolicy) || state.mkRegion || 'auto';
    if (mode === 'full') return null;
    if (mode === 'always') return r;
    if (state._mkMulti) return null;
    return r;
  }

  // ===== 条件求值（mkEvalCond 7963-8041）======================================
  async function mkEvalCond(cond, ctx) {
    if (!cond) return false;
    if (cond.kind === 'var') {
      const raw = ctx.vars.get(String(cond.name || ''));
      const v = raw && typeof raw === 'object' && 'found' in raw ? raw.found : raw;
      const target = cond.value;
      const nv = Number(v);
      const nt = Number(target);
      const numeric =
        v !== null &&
        v !== undefined &&
        typeof v !== 'object' &&
        Number.isFinite(nv) &&
        String(target).trim() !== '' &&
        Number.isFinite(nt);
      switch (cond.op) {
        case 'eq':
          return numeric ? nv === nt : String(v ?? '') === String(target ?? '');
        case 'ne':
          return numeric ? nv !== nt : String(v ?? '') !== String(target ?? '');
        case 'gt':
          return numeric && nv > nt;
        case 'lt':
          return numeric && nv < nt;
        case 'ge':
          return numeric && nv >= nt;
        case 'le':
          return numeric && nv <= nt;
        default:
          return false;
      }
    }
    try {
      if (cond.kind === 'img') {
        const found = await mkFindLoop(
          {
            tpl: cond.tpl,
            threshold: Number(cond.threshold) || 0.85,
            region: mkRegionFor(cond.region, ctx.opts),
            timeoutMs: Number(cond.timeoutMs) || 2000,
            pollMs: 400,
          },
          ctx
        );
        return !!found;
      }
      if (cond.kind === 'text') {
        const found = await mkTextLoop(
          {
            text: String(cond.text || ''),
            exact: !!cond.exact,
            region: mkRegionFor(cond.region, ctx.opts),
            timeoutMs: Number(cond.timeoutMs) || 2000,
            pollMs: 400,
          },
          ctx
        );
        return !!found;
      }
    } catch (e) {
      if (e.name === 'MKAbort') throw e;
      return false;
    }
    return false;
  }

  // ===== 单步执行（mkExecStep 8043-8400）======================================
  async function mkExecStep(step, ctx) {
    ctx.check();
    await mkSleep(Number(step.delay) || 0, ctx);
    ctx.check();
    const zhCN = zh();
    switch (step.type) {
      case 'tap': {
        ctx.log('info', '点击 tap (' + step.x + ', ' + step.y + ') px');
        await mkAct('tap', { px: Number(step.x), py: Number(step.y) }, ctx);
        break;
      }
      case 'longPress': {
        const ms = Math.max(50, Math.min(10000, Number(step.pressMs) || 800));
        ctx.log('info', '长按 long-press (' + step.x + ', ' + step.y + ') px ' + ms + 'ms');
        await mkAct('longPressPx', { px: Number(step.x), py: Number(step.y), ms }, ctx);
        break;
      }
      case 'swipe': {
        ctx.log('info', '滑动 swipe (' + step.x + ',' + step.y + ')→(' + step.x2 + ',' + step.y2 + ') px');
        await mkAct(
          'swipePx',
          { sx: Number(step.x), sy: Number(step.y), ex: Number(step.x2), ey: Number(step.y2) },
          ctx
        );
        break;
      }
      case 'inputText': {
        ctx.log('info', '输入 input "' + step.text + '"');
        await mkAct('inputText', { text: String(step.text || ''), switchNum: step.switchNum !== false }, ctx);
        break;
      }
      case 'navKey': {
        const navMap = { back: 'back键坐标___', home: 'home键坐标___', menu: 'menu键坐标___' };
        ctx.log('info', '导航键 navKey ' + step.field);
        await mkAct('navKey', { field: navMap[step.field] || step.field }, ctx);
        break;
      }
      case 'wait': {
        ctx.log('info', '等待 wait ' + (Number(step.ms) || 0) + 'ms');
        await mkSleep(Number(step.ms) || 0, ctx);
        break;
      }
      case 'findImg': {
        const region = mkRegionFor(step.region, ctx.opts);
        const timeoutMs = Number(step.timeoutMs) || 5000;
        const pollMs = Number(step.pollMs) || 800;
        const threshold = Number(step.threshold) || 0.85;
        const onTimeout = step.onTimeout || 'skip';
        const loopCount = Math.max(1, Math.round(Number(step.loopCount) || 1));
        const loopEnd = step.loopEnd || 'skip';
        const tryFind = () => mkFindLoop({ tpl: step.tpl, threshold, region, timeoutMs, pollMs }, ctx);
        ctx.log('info', '找图 find-img (阈值 ' + threshold + (region ? ', 区域内' : ', 全帧') + ')…');
        let found = null;
        if (onTimeout === 'loop') {
          for (let i = 0; i < loopCount; i++) {
            ctx.check();
            found = await tryFind();
            if (found) break;
            ctx.log(
              'warn',
              zhCN
                ? '第 ' + (i + 1) + '/' + loopCount + ' 次找不到图片，执行二级处理步骤…'
                : 'attempt ' + (i + 1) + '/' + loopCount + ' not found, running fallback steps…'
            );
            if (Array.isArray(step.elseSteps) && step.elseSteps.length) {
              await mkExecSteps(step.elseSteps, mkChild(ctx));
            }
            if (i < loopCount - 1) await mkSleep(pollMs, ctx);
          }
        } else {
          found = await tryFind();
        }
        if (found) {
          const cx = found.x + Math.round(found.w / 2);
          const cy = found.y + Math.round(found.h / 2);
          ctx.log('ok', '找到 found (' + cx + ', ' + cy + ') score ' + found.score);
          if (step.saveVar) {
            ctx.vars.set(String(step.saveVar), {
              found: true,
              x: found.x,
              y: found.y,
              w: found.w,
              h: found.h,
              score: found.score,
            });
          }
          state.mkFoundRect = {
            x: found.x,
            y: found.y,
            w: found.w,
            h: found.h,
            score: found.score,
            until: Date.now() + 1600,
          };
          if (step.tapFound) {
            await mkAct('tap', { px: cx, py: cy }, ctx);
          }
        } else {
          ctx.log(
            'warn',
            zhCN
              ? '找不到图片（等待 ' + timeoutMs + 'ms' + (onTimeout === 'loop' ? '，已重试 ' + loopCount + ' 次' : '') + '）'
              : 'image not found after ' + timeoutMs + 'ms' + (onTimeout === 'loop' ? ' ×' + loopCount : '')
          );
          if (step.saveVar) {
            ctx.vars.set(String(step.saveVar), { found: false, score: 0 });
          }
          const abort = onTimeout === 'abort' || (onTimeout === 'loop' && loopEnd === 'abort');
          if (abort) {
            throw new Error(zhCN ? '找不到图片，容错策略=终止' : 'image not found (onTimeout=abort)');
          }
          ctx.log('warn', zhCN ? '容错=跳过，继续执行' : 'onTimeout=skip → continue');
        }
        break;
      }
      case 'findText': {
        const region = mkRegionFor(step.region, ctx.opts);
        const timeoutMs = Number(step.timeoutMs) || 5000;
        const pollMs = Number(step.pollMs) || 800;
        const onTimeout = step.onTimeout || 'skip';
        const loopCount = Math.max(1, Math.round(Number(step.loopCount) || 1));
        const loopEnd = step.loopEnd || 'skip';
        const tryFind = () =>
          mkTextLoop(
            { text: String(step.text || ''), exact: !!step.exact, region, timeoutMs, pollMs },
            ctx
          );
        ctx.log('info', '找文字 find-text "' + step.text + '"…');
        let found = null;
        if (onTimeout === 'loop') {
          for (let i = 0; i < loopCount; i++) {
            ctx.check();
            found = await tryFind();
            if (found) break;
            ctx.log(
              'warn',
              zhCN
                ? '第 ' + (i + 1) + '/' + loopCount + ' 次未找到文字，执行二级处理步骤…'
                : 'attempt ' + (i + 1) + '/' + loopCount + ' not found, running fallback steps…'
            );
            if (Array.isArray(step.elseSteps) && step.elseSteps.length) {
              await mkExecSteps(step.elseSteps, mkChild(ctx));
            }
            if (i < loopCount - 1) await mkSleep(pollMs, ctx);
          }
        } else {
          found = await tryFind();
        }
        if (found) {
          ctx.log('ok', '命中 hit (' + found.x + ', ' + found.y + ') "' + found.text + '"');
          if (step.saveVar) {
            ctx.vars.set(String(step.saveVar), { found: true, x: found.x, y: found.y, text: found.text });
          }
          if (step.tapFound) {
            await mkAct('tap', { px: found.x, py: found.y }, ctx);
          }
        } else {
          ctx.log(
            'warn',
            zhCN
              ? '未找到文字（等待 ' + timeoutMs + 'ms' + (onTimeout === 'loop' ? '，已重试 ' + loopCount + ' 次' : '') + '）'
              : 'text not found after ' + timeoutMs + 'ms' + (onTimeout === 'loop' ? ' ×' + loopCount : '')
          );
          if (step.saveVar) {
            ctx.vars.set(String(step.saveVar), { found: false });
          }
          const abort = onTimeout === 'abort' || (onTimeout === 'loop' && loopEnd === 'abort');
          if (abort) {
            throw new Error(zhCN ? '找不到文字，容错策略=终止' : 'text not found (onTimeout=abort)');
          }
          ctx.log('warn', zhCN ? '容错=跳过，继续执行' : 'onTimeout=skip → continue');
        }
        break;
      }
      case 'if': {
        const ok = await mkEvalCond(step.cond, ctx);
        ctx.log('info', '条件 if → ' + (ok ? 'then' : 'else'));
        if (ok) {
          await mkExecSteps(Array.isArray(step.then) ? step.then : [], mkChild(ctx));
        } else {
          await mkExecSteps(Array.isArray(step.else) ? step.else : [], mkChild(ctx));
        }
        break;
      }
      case 'loop': {
        let count = Math.max(0, Math.round(Number(step.count) || 0));
        if (step.countVar) {
          const raw = ctx.vars.get(String(step.countVar));
          const v = raw && typeof raw === 'object' ? raw.found : raw;
          count = Math.max(0, Math.round(Number(v) || 0));
        }
        ctx.log('info', '循环 loop ×' + count);
        for (let i = 0; i < count; i++) {
          ctx.check();
          ctx.log('info', '循环 loop ' + (i + 1) + '/' + count);
          await mkExecSteps(Array.isArray(step.body) ? step.body : [], mkChild(ctx));
          if (i < count - 1) await mkSleep(Number(step.intervalMs) || 0, ctx);
        }
        break;
      }
      case 'setVar': {
        ctx.vars.set(String(step.name || ''), step.value);
        ctx.log('info', '变量 set ' + step.name + ' = ' + step.value);
        break;
      }
      case 'aiAction': {
        const goal = String(step.goal || '').trim();
        if (!goal) throw new Error(zhCN ? 'AI 自动步骤未填写目标描述' : 'AI auto step: empty goal');
        const aiCur = App.ai && App.ai.cur;
        if (!aiCur || !aiCur().apiKey) {
          throw new Error(zhCN ? '未配置 AI API Key' : 'AI API key not configured');
        }
        const maxTurns = Number(step.maxTurns) || 8;
        ctx.log('info', '🧠 AI 自动执行：' + goal + '（最多 ' + maxTurns + ' 轮）');
        const prevMax = state.atMaxIter;
        state.atMaxIter = maxTurns;
        const prevCancel = state.atRunningCancel;
        state.atRunningCancel = () => ctx.isAborted();
        try {
          const runGoal = mkRunGoal();
          const result = await runGoal(goal);
          ctx.log('ok', '🧠 AI 自动执行完成：' + result);
          if (step.saveVar) ctx.vars.set(String(step.saveVar), { result, goal });
        } finally {
          state.atMaxIter = prevMax;
          state.atRunningCancel = prevCancel;
        }
        break;
      }
      default:
        throw new Error('unknown step type: ' + step.type);
    }
  }

  /** AI 自动任务循环（底稿 atRunGoal，P6 aitask 子系统；运行时解析避免硬依赖）。 */
  function mkRunGoal() {
    const page = App.pages && App.pages.get && App.pages.get('aitask');
    const fn = (App.ai && App.ai.runGoal) || (page && (page.runGoal || page.atRunGoal));
    if (typeof fn !== 'function') {
      throw new Error(zh() ? 'AI 自动执行模块未接入（aitask 尚未实装）' : 'AI auto runner is not available');
    }
    return fn;
  }

  // ===== 顺序执行（mkExecSteps 8401-8416）=====================================
  const MK_HOME_AFTER = new Set(['tap', 'longPress', 'swipe', 'inputText', 'navKey', 'findImg', 'findText', 'aiAction']);

  function mkHighlight(sid, ctx) {
    const fn = (ctx && ctx.opts && ctx.opts.highlight) || (App.maker && App.maker.highlight);
    if (typeof fn === 'function') {
      try {
        fn(sid);
      } catch (_) {}
    }
  }

  async function mkExecSteps(steps, ctx) {
    for (const step of steps) {
      ctx.check();
      mkHighlight(step.sid, ctx);
      await mkExecStep(step, ctx);
      mkHighlight(null, ctx);
      if (MK_HOME_AFTER.has(step.type)) {
        await mkAct('centre', {}, ctx);
        await mkSleep(300, ctx);
      }
    }
  }

  // ===== 对外接口 ============================================================
  let lastVars = new Map();

  /** 顺序执行整段步骤；返回 {ran, ok, aborted, error}。ran = 成功完成的顶层步骤数。 */
  async function execSteps(steps, opts) {
    const ctx = mkCtx(new Map(), 0, opts || {});
    lastVars = ctx.vars;
    const list = Array.isArray(steps) ? steps : [];
    let ran = 0;
    let error = null;
    let aborted = false;
    try {
      for (const step of list) {
        ctx.check();
        mkHighlight(step.sid, ctx);
        await mkExecStep(step, ctx);
        mkHighlight(null, ctx);
        ran++;
        if (MK_HOME_AFTER.has(step.type)) {
          await mkAct('centre', {}, ctx);
          await mkSleep(300, ctx);
        }
      }
    } catch (e) {
      if (e && e.name === 'MKAbort') {
        aborted = true;
      } else {
        error = (e && e.message) || String(e);
      }
    }
    return { ran, ok: !error && !aborted, aborted, error };
  }

  async function execStep(step, opts) {
    const ctx = mkCtx(new Map(), 0, opts || {});
    lastVars = ctx.vars;
    await mkExecStep(step, ctx);
  }

  async function findOnce(step, opts) {
    const ctx = mkCtx(new Map(), 0, opts || {});
    lastVars = ctx.vars;
    const use = Object.assign({}, step, { region: mkRegionFor(step.region, ctx.opts) });
    const r = await mkFindOnce(use);
    if (!r) return null;
    return {
      found: true,
      x: r.x,
      y: r.y,
      w: r.w,
      h: r.h,
      score: r.score,
      rect: { x: r.x, y: r.y, w: r.w, h: r.h },
    };
  }

  async function findLoop(step, opts) {
    const ctx = mkCtx(new Map(), 0, opts || {});
    lastVars = ctx.vars;
    const use = Object.assign({}, step, { region: mkRegionFor(step.region, ctx.opts) });
    return mkFindLoop(use, ctx);
  }

  /** 导出契约顺序：match(frameData, tplData, region, threshold)。 */
  function match(frameData, tplData, region, threshold) {
    return mkMatch(frameData, tplData, threshold, region);
  }

  App.mkexec = {
    execSteps,
    execStep,
    findOnce,
    findLoop,
    match,
    captureFrame,
    get vars() {
      return lastVars;
    },
  };
})();
