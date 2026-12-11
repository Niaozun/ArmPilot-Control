/**
 * pages/aitask.js — AI 任务页（P6 实装）。
 * 行为等价复刻 app.decoded.js：
 *   atSleep / atClamp / atChatAdd / atSetUi / renderAtSlots / refreshAtPage (13963-14099)
 *   atSaveSteps / setStepStatus / renderAtSteps / atLoadSteps (14100-14215)
 *   #btnAtAddStep / #atInput Enter / #btnAtSend / #btnAtStop / #btnAtRunAll / #btnAtAbortAll
 *     (14216-14233、16621-16741)
 *   atPreflight / atStart (16568-16620)
 *   atSweepScanBands / atBuildInspectTable / atInspect / #btnAtInspect (16742-17078)
 *   #atCanvas pointermove/pointerleave（仅悬停坐标标签，17099-17129）
 * 注：atRunGoal 由 App.atloop 提供；视觉工具由 App.atvision 提供（本页只做编排）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;
  const state = App.state;
  const zh = () => App.i18n.lang === 'zh';
  const t = (k) => App.i18n.t(k);
  const logLine = (lv, m) => App.log.logLine(lv, m);
  const requireConnected = () => App.requireConnected();
  const runGoal = (goal) => App.atloop.runGoal(goal);

  if (typeof state.atTasks === 'undefined') state.atTasks = [];
  if (typeof state.atLandscape === 'undefined') state.atLandscape = false;

  // ---- 视觉工具薄包装（由 core/atvision.js 提供） --------------------------------
  const V = () => App.atvision || {};

  function atCanceled() {
    const c = state.atRunningCancel;
    return typeof c === 'function' ? !!c() : !!c;
  }

  function atSleep(ms) {
    return new Promise((resolve) => {
      const t0 = Date.now();
      const tick = () => {
        if (atCanceled() || Date.now() - t0 >= ms) resolve();
        else setTimeout(tick, 100);
      };
      tick();
    });
  }

  const atClamp = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

  function atSharpen(frame) {
    const f = V().atSharpen;
    return typeof f === 'function' ? f(frame) : frame;
  }

  function atFrameDiff(a, b) {
    const f = V().atFrameDiff;
    if (typeof f !== 'function') throw new Error('App.atvision.atFrameDiff 未接入');
    return f(a, b);
  }

  async function atWaitStable(ms) {
    const f = V().atWaitStable;
    if (typeof f !== 'function') throw new Error('App.atvision.atWaitStable 未接入');
    return f(ms);
  }

  function aiNormCoords() {
    const f = V().aiNormCoords;
    if (typeof f === 'function') return !!f();
    return String((App.ai.config && App.ai.config.provider) || '').toLowerCase() === 'qwen';
  }

  function aiMpx(v, max) {
    const f = V().aiMpx;
    if (typeof f === 'function') return f(v, max);
    const n = +v;
    if (!Number.isFinite(n)) return 0;
    return aiNormCoords() ? (n / 1000) * max : n;
  }

  function atDrawGrid(ctx, w, h, norm) {
    const f = V().atDrawGrid;
    if (typeof f === 'function') f(ctx, w, h, norm);
  }

  async function atQdbg(label, dataUrl, obj) {
    const f = V().atQdbg;
    if (typeof f === 'function') await f(label, dataUrl, obj);
  }

  async function atRefineInspectRows(frame, rows) {
    const f = V().atRefineInspectRows;
    if (typeof f === 'function') return f(frame, rows);
    return rows;
  }

  // 校准偏差（ap_at_bias_slot{slot}），优先 App.atvision.atGetBias/atSetBias。
  function atGetBias() {
    const f = V().atGetBias;
    if (typeof f === 'function') return f();
    try {
      const b = JSON.parse(localStorage.getItem('ap_at_bias_slot' + (state.slot || 1)) || 'null');
      if (b && Number.isFinite(b.dx) && Number.isFinite(b.dy)) return b;
    } catch (_) {}
    return { dx: 0, dy: 0, n: 0 };
  }

  function atSetBias(b) {
    const f = V().atSetBias;
    if (typeof f === 'function') {
      f(b);
      return;
    }
    try {
      localStorage.setItem('ap_at_bias_slot' + (state.slot || 1), JSON.stringify(b));
    } catch (_) {}
  }

  async function atCallGemini(prompt, dataUrl, attempts, timeout) {
    const f = V().atCallGemini;
    if (typeof f === 'function') return f(prompt, dataUrl, attempts, timeout);
    // 兼容：atvision 未导出时直接走 App.ai.callGeminiJson（等价重试/超时语义）
    let last = null;
    for (let i = 1; i <= (attempts || 2); i++) {
      logLine('info', '[AI-Task] → Gemini call attempt ' + i + '/' + (attempts || 2));
      try {
        return await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('gemini attempt ' + i + ' timed out')), timeout || 45000);
          App.ai
            .callGeminiJson(prompt, dataUrl)
            .then((r) => {
              clearTimeout(timer);
              resolve(r);
            })
            .catch((e) => {
              clearTimeout(timer);
              reject(e);
            });
        });
      } catch (err) {
        last = err;
        logLine('warn', '[AI-Task] Gemini attempt ' + i + ' failed: ' + err.message);
        if (i < (attempts || 2)) await atSleep(600);
      }
    }
    throw last;
  }

  function frameData() {
    const v = V();
    for (const name of ['mkGetFrameData', 'getFrameData', 'atGetFrameData', 'atFrameData']) {
      if (typeof v[name] === 'function') return v[name]();
    }
    return null;
  }

  // ---- 聊天 / 按钮态（跨文件 UI 契约） -------------------------------------------
  function chatAdd(role, text, tag) {
    const box = $('#atChat');
    if (!box) return null;
    const node = document.createElement('div');
    node.className =
      'at-msg ' +
      role +
      (role === 'ai' && tag === 'done' ? ' done' : '') +
      (role === 'ai' && tag === 'fail' ? ' fail' : '');
    node.textContent = text || '';
    if (tag && tag !== 'done' && tag !== 'fail') {
      const span = document.createElement('span');
      span.className = 'at-act' + (tag === 'failact' ? ' fail' : '');
      span.textContent = tag;
      node.appendChild(span);
    }
    box.appendChild(node);
    box.scrollTop = box.scrollHeight;
    return node;
  }

  function setUi(running) {
    state.atRunning = running;
    const sendBtn = $('#btnAtSend');
    const stopBtn = $('#btnAtStop');
    const runAllBtn = $('#btnAtRunAll');
    const addStepBtn = $('#btnAtAddStep');
    const abortAllBtn = $('#btnAtAbortAll');
    const inspectBtn = $('#btnAtInspect');
    const input = $('#atInput');
    const badge = $('#atBadge');
    if (sendBtn) sendBtn.disabled = running;
    if (stopBtn) stopBtn.disabled = !running;
    if (runAllBtn) runAllBtn.disabled = running;
    if (addStepBtn) addStepBtn.disabled = running;
    if (abortAllBtn) abortAllBtn.disabled = !running;
    if (inspectBtn) inspectBtn.disabled = running;
    if (input) input.disabled = running;
    if (badge) {
      badge.innerHTML = running
        ? '<span class="dot"></span><span>' + (zh() ? '执行中…' : 'Running…') + '</span>'
        : '<span class="dot"></span><span>' + t('at.idle') + '</span>';
      badge.classList.toggle('live', running);
    }
    if (!running) {
      state.atIter = 0;
      const iter = $('#atIter');
      if (iter) iter.textContent = zh() ? '轮次：0' : 'Round: 0';
    }
  }

  // ---- 机位行 -------------------------------------------------------------------
  function mkArm() {
    const sel = $('#armSelect');
    return state.arms[state.armIdx] || (sel ? state.arms[+sel.value] : null) || state.arms[0] || null;
  }

  async function renderAtSlots() {
    const box = $('#atSlots');
    if (!box) return;
    const arm = mkArm();
    let list = arm ? await App.api.phones.list(arm.uniqueId) : [];
    list = [...new Set(list)].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
    );
    box.innerHTML = '';
    if (!list.length) {
      box.innerHTML =
        '<span class="rec-check-empty">' + (zh() ? '无机位' : 'No slots') + '</span>';
    }
    list.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (String(s) === String(state.slot) ? ' active' : '');
      btn.style.height = '30px';
      btn.textContent = s;
      btn.addEventListener('click', async () => {
        if (state.atRunning) return;
        if (!requireConnected()) return;
        await App.slots.applySlot(String(s));
        renderAtSlots();
      });
      box.appendChild(btn);
    });
    const label = $('#atSlotLabel');
    if (label) label.textContent = state.slot ? '#' + state.slot : '--';
  }

  function refreshAitaskPage() {
    renderAtSlots();
    renderSteps();
  }

  // ---- 多步骤持久化 --------------------------------------------------------------
  function saveSteps() {
    try {
      localStorage.setItem(
        'ap_at_steps',
        JSON.stringify((state.atTasks || []).map((s) => s.text))
      );
    } catch (_) {}
  }

  function loadSteps() {
    try {
      const arr = JSON.parse(localStorage.getItem('ap_at_steps') || '[]');
      if (Array.isArray(arr)) {
        state.atTasks = arr.map((text) => ({
          id: Math.random().toString(36).slice(2),
          text: String(text || ''),
          status: 'pending',
        }));
      }
    } catch (_) {}
  }

  function setStepStatus(elm, status) {
    if (!elm) return;
    elm.classList.remove('running', 'done', 'fail');
    if (status) elm.classList.add(status);
    const st = elm.querySelector('.at-step-status');
    if (st) {
      st.textContent =
        {
          pending: zh() ? '待执行' : 'pending',
          running: zh() ? '执行中…' : 'running',
          done: '✓ ' + (zh() ? '完成' : 'done'),
          fail: '✗ ' + (zh() ? '失败' : 'failed'),
        }[status] || '';
    }
  }

  function renderSteps() {
    const box = $('#atSteps');
    if (!box) return;
    box.innerHTML = '';
    (state.atTasks || []).forEach((step, i) => {
      const div = document.createElement('div');
      div.className = 'at-step';
      div.innerHTML =
        '<div class="at-step-head"><span class="at-step-no">#' +
        (i + 1) +
        '</span><span class="at-step-status"></span><button class="at-step-del" title="' +
        (zh() ? '删除' : 'delete') +
        '">×</button></div>' +
        ('<textarea rows="2" placeholder="' +
          (zh() ? '输入这一步的要求，例如：点击微信图标' : 'Describe this step, e.g. tap the WeChat icon') +
          '"></textarea>');
      const ta = div.querySelector('textarea');
      ta.value = step.text || '';
      ta.disabled = !!state.atRunning;
      ta.addEventListener('input', () => {
        step.text = ta.value;
        saveSteps();
      });
      const delBtn = div.querySelector('.at-step-del');
      if (delBtn) delBtn.addEventListener('click', () => {
        if (state.atRunning) return;
        state.atTasks = state.atTasks.filter((s) => s.id !== step.id);
        saveSteps();
        renderSteps();
      });
      step.el = div;
      setStepStatus(div, step.status || 'pending');
      box.appendChild(div);
    });
  }

  loadSteps();

  // ---- 预检 / 执行外壳 ------------------------------------------------------------
  function atPreflight() {
    if (!App.ai.cur().apiKey) {
      toast(
        zh()
          ? '请先在 AI 配置页选择供应商并填写 API Key'
          : 'Pick a provider and set its API key in AI Config',
        'warn',
        4000
      );
      return false;
    }
    if (!requireConnected()) return false;
    if (!state.cfg) {
      toast(zh() ? '请先选择机位' : 'Pick a camera position first', 'warn');
      return false;
    }
    if (!state.camOn) {
      toast(zh() ? '摄像头未开启' : 'Camera off', 'warn');
      return false;
    }
    return true;
  }

  async function atStart(fn) {
    if (state.atRunning) return;
    if (!atPreflight()) return;
    state.atRunningCancel = () => false;
    state.atMarkers = [];
    setUi(true);
    try {
      await fn();
    } finally {
      state.atMarker = null;
      setUi(false);
      renderAtSlots();
    }
  }

  // ---- 单任务发送 ----------------------------------------------------------------
  const btnAtSend = $('#btnAtSend');
  if (btnAtSend) {
    btnAtSend.addEventListener('click', () => {
      const input = $('#atInput');
      if (!input) return;
      const goal = input.value.trim();
      if (!goal) return;
      atStart(async () => {
        chatAdd('user', goal);
        input.value = '';
        const result = await runGoal(goal);
        if (result === 'aborted') {
          chatAdd('sys', zh() ? '— 已停止 —' : '— stopped —');
        }
      });
    });
  }

  const atInput = $('#atInput');
  if (atInput) {
    atInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const send = $('#btnAtSend');
        if (send) send.click();
      }
    });
  }

  const btnAtStop = $('#btnAtStop');
  if (btnAtStop) {
    btnAtStop.addEventListener('click', () => {
      state.atRunningCancel = () => true;
      App.api.arm.call('stop', {});
    });
  }

  // ---- 多步骤编排 ----------------------------------------------------------------
  const btnAtRunAll = $('#btnAtRunAll');
  if (btnAtRunAll) {
    btnAtRunAll.addEventListener('click', () => {
      const goals = (state.atTasks || []).map((s) => (s.text || '').trim());
      const active = goals.filter((g) => g);
      if (!active.length) {
        toast(zh() ? '请先添加至少一个步骤' : 'Add at least one step', 'warn');
        return;
      }
      atStart(async () => {
        chatAdd(
          'sys',
          zh()
            ? '— 开始执行 ' + active.length + ' 个步骤 —'
            : '— running ' + active.length + ' steps —'
        );
        let n = 0;
        for (const step of state.atTasks) {
          if (atCanceled()) break;
          const goal = (step.text || '').trim();
          if (!goal) continue;
          n++;
          setStepStatus(step.el, 'running');
          if (step.el && step.el.scrollIntoView) {
            step.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
          chatAdd('user', '【' + (zh() ? '步骤' : 'step') + ' ' + n + '】' + goal);
          const result = await runGoal(goal);
          step.status = result === 'done' ? 'done' : 'fail';
          setStepStatus(step.el, step.status);
          if (result === 'aborted') break;
          if (result !== 'done') {
            chatAdd(
              'sys',
              zh()
                ? '步骤 ' + n + ' 未成功（' + result + '），已停止后续步骤'
                : 'step ' + n + ' ended (' + result + '), stopping'
            );
            break;
          }
          await atSleep(600);
        }
        chatAdd(
          'sys',
          atCanceled()
            ? zh()
              ? '— 已停止 —'
              : '— stopped —'
            : zh()
              ? '— 全部步骤结束 —'
              : '— all steps finished —'
        );
      });
    });
  }

  const btnAtAbortAll = $('#btnAtAbortAll');
  if (btnAtAbortAll) {
    btnAtAbortAll.addEventListener('click', () => {
      state.atRunningCancel = () => true;
      App.api.arm.call('stop', {});
    });
  }

  const btnAtAddStep = $('#btnAtAddStep');
  if (btnAtAddStep) {
    btnAtAddStep.addEventListener('click', () => {
      state.atTasks.push({
        id: Math.random().toString(36).slice(2),
        text: '',
        status: 'pending',
      });
      saveSteps();
      renderSteps();
      const box = $('#atSteps');
      const ta = box && box.lastElementChild && box.lastElementChild.querySelector('textarea');
      if (ta) ta.focus();
    });
  }

  // ---- 识别画面元素 --------------------------------------------------------------
  async function atSweepScanBands(frame) {
    const resW = state.resW;
    const resH = state.resH;
    const UPSCALE = 1.5;
    const BAND_H = 540;
    const bands = [
      { y0: 0, y1: Math.min(resH, BAND_H) },
      { y0: Math.max(0, Math.min(210, resH - BAND_H)), y1: Math.min(resH, 210 + BAND_H) },
      { y0: Math.max(0, resH - BAND_H), y1: resH },
    ];
    const src = document.createElement('canvas');
    src.width = frame.width;
    src.height = frame.height;
    src.getContext('2d').putImageData(atSharpen(frame), 0, 0);

    const scanBand = async (band, bi) => {
      const w = Math.round(resW * UPSCALE);
      const h = Math.round((band.y1 - band.y0) * UPSCALE);
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.filter = 'brightness(1.12) contrast(1.12) saturate(1.04)';
      ctx.drawImage(src, 0, band.y0, resW, band.y1 - band.y0, 0, 0, w, h);
      ctx.filter = 'none';
      const norm = aiNormCoords();
      atDrawGrid(ctx, w, h, norm);
      const ignore =
        bi === 0
          ? 'Ignore the status bar (top rows with time/battery/date).'
          : bi === bands.length - 1
            ? 'Ignore the system navigation bar at the very bottom.'
            : '';
      const coord = norm
        ? 'Coordinates are NORMALIZED 0..1000 LOCAL to this band: x 0=band left edge, 1000=right edge; y 0=band top edge, 1000=bottom edge, 10 equal cells per side. The blue numbers along the grid lines (0,100,…,1000) are ruler annotations, not UI text.'
        : 'Coordinates are LOCAL to this band: origin at the band\'s top-left corner, x 0-' +
          w +
          ' (top axis), y 0-' +
          h +
          ' (left axis), 10 equal cells per side. The blue numbers along the grid lines are pixel ruler annotations, not UI text.';
      const closer = norm
        ? '4. Never report two elements closer than 75 normalized units (about 40 camera pixels).'
        : '4. Never report two elements closer than 40px.';
      const generic = norm
        ? ''
        : '3. Never report generic/filler apps (Facebook, TikTok, Spotify, YouTube, Gmail, Photos, Phone, Messages, Camera, 文件管理, 手机管家, 时钟, 视频, 音乐, 支付宝, 应用宝...) unless their icon WITH its printed label is actually visible in this band.\n';
      const prompt =
        'Vertical BAND (' +
        w +
        '×' +
        h +
        'px) cropped from a smartphone screen photo, with a blue coordinate grid. ' +
        coord +
        '\nList every app icon you can SEE in THIS band (including the bottom dock bar icons like Phone, Messages, Chrome, Photos, Camera if present): report the centre of its SQUARE icon picture (not the text label), reading against the LOCAL grid. READ the exact label text printed under the icon.\n' +
        ignore +
        '\nANTI-HALLUCINATION RULES (violating any of these makes the result useless):\n1. A band may contain ZERO app icons (wallpaper / clock widget / search bar only). In that case return "elements":[] — an empty array is a CORRECT answer. NEVER invent app names that are not printed on screen.\n2. Only report an icon if you can read its printed text label. No readable label = do not report it.\n' +
        generic +
        closer +
        '\nSTRICT JSON only, no markdown: {"screen":"short description","elements":[{"label":"exact visible text","type":"app|button|tab|input|menu|link","x":0,"y":0,"conf":0.0}]}';
      try {
        const url = cv.toDataURL('image/jpeg', 0.85);
        const reply = await atCallGemini(prompt, url, 1, 60000);
        const raw = Array.isArray(reply && reply.elements) ? reply.elements : [];
        logLine(
          'info',
          '[AI-Task] 条带' + (bi + 1) + ' (y' + band.y0 + '-' + band.y1 + '): ' + raw.length + ' 个元素'
        );
        if (norm) await atQdbg('band' + (bi + 1) + '_y' + band.y0 + '-' + band.y1, url, { raw });
        let pts = raw
          .filter((e) => e && e.label)
          .map((e) => ({
            label: String(e.label),
            type: e.type || 'app',
            conf: +(e.conf || 1) || 1,
            x: norm ? aiMpx(+e.x, resW) : (+e.x || 0) / UPSCALE,
            y: norm ? band.y0 + aiMpx(+e.y, band.y1 - band.y0) : band.y0 + (+e.y || 0) / UPSCALE,
          }));
        if (norm) {
          const bh = band.y1 - band.y0;
          pts = pts.filter(
            (p) =>
              p.x >= 0 &&
              p.x <= resW + 8 &&
              p.y >= band.y0 - 8 &&
              p.y <= band.y0 + bh + 8
          );
          pts.sort((a, b) => b.conf - a.conf);
          const dedup = [];
          pts.forEach((p) => {
            if (dedup.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 26)) return;
            dedup.push(p);
          });
          if (dedup.length > 25) {
            logLine(
              'warn',
              '[AI-Task] 条带' + (bi + 1) + ' 千问返回 ' + dedup.length + ' 个元素（疑似幻觉），封顶 25'
            );
          }
          pts = dedup.slice(0, 25);
          await atQdbg('band' + (bi + 1) + '_mapped', null, {
            band: [band.y0, band.y1],
            pts: pts.map((p) => p.label + '@' + Math.round(p.x) + ',' + Math.round(p.y)),
          });
        }
        return { screen: (reply && reply.screen) || '', pts };
      } catch (err) {
        logLine('warn', '[AI-Task] 条带' + (bi + 1) + ' 识别失败: ' + err.message);
        return { screen: '', pts: [] };
      }
    };

    const results = await Promise.all(bands.map(scanBand));
    const merged = [];
    results
      .map((r) => r.pts)
      .forEach((pts) => {
        pts.forEach((p) => {
          const near = merged.find(
            (q) =>
              (q.label === p.label || q.label.includes(p.label) || p.label.includes(q.label)) &&
              Math.hypot(q.x - p.x, q.y - p.y) < 80
          );
          if (!near) {
            merged.push(p);
            return;
          }
          near.x = Math.round((near.x + p.x) / 2);
          near.y = Math.round((near.y + p.y) / 2);
          near.conf = Math.max(near.conf, p.conf);
        });
      });
    logLine(
      'info',
      '[AI-Task] 条带扫描合并: ' +
        results.map((r) => r.pts.length).join('+') +
        ' → ' +
        merged.length +
        ' 个元素'
    );
    return {
      screen: results[0].screen || (results[1] && results[1].screen) || '',
      elements: merged,
    };
  }

  async function atBuildInspectTable(frame) {
    const swept = await atSweepScanBands(frame);
    const screen = swept.screen;
    let els = swept.elements;
    const glass = state.cfg && state.cfg['手机屏幕像素区域'];
    let rows = els.filter((e) => {
      if (Array.isArray(glass) && glass.length === 4 && e.y < glass[1] + 26) return false;
      if (/周[一二三四五六日天]|\d{1,2}月\d{1,2}日/.test(e.label || '')) return false;
      return true;
    });
    {
      const dedup = [];
      for (const e of rows) {
        const near = dedup.find((q) => Math.hypot(q.x - e.x, q.y - e.y) < 34);
        if (!near) {
          dedup.push(e);
          continue;
        }
        const better =
          (/^[a-zA-Z]$/.test(near.label || '') && !/^[a-zA-Z]$/.test(e.label || '')) ||
          ((+(e.conf || 0) || 0) > (+(near.conf || 0) || 0) && !/^[a-zA-Z]$/.test(e.label || ''));
        if (better) dedup.splice(dedup.indexOf(near), 1, e);
        logLine(
          'warn',
          '[AI-Task] inspect 幻觉去重: "' +
            e.label +
            '" 与 "' +
            near.label +
            '" 坐标重叠 (' +
            Math.round(e.x) +
            ',' +
            Math.round(e.y) +
            ')，丢弃 "' +
            (better ? near.label : e.label) +
            '"'
        );
      }
      rows = dedup;
    }
    if (rows.length >= 2) {
      rows = await atRefineInspectRows(frame, rows);
    }
    let oob = [];
    if (Array.isArray(glass) && glass.length === 4 && glass[2] > glass[0] && glass[3] > glass[1]) {
      const pad = 45;
      const kept = rows.filter((e) => {
        const inside =
          e.x >= glass[0] - pad &&
          e.x <= glass[2] + pad &&
          e.y >= glass[1] - pad &&
          e.y <= glass[3] + pad;
        if (!inside) oob.push(e);
        return inside;
      });
      rows = kept;
      if (oob.length) {
        logLine(
          'warn',
          '[AI-Task] inspect 玻璃边界过滤（精修后）: 剔除 ' +
            oob.length +
            ' 个屏外元素 [' +
            oob.map((e) => e.label || '?').join('、') +
            ']——若被剔的是真实图标，请在机位设置重新标定「手机屏幕像素区域」（当前右边界可能偏小）'
        );
      }
    }
    rows = rows.filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y));
    if (aiNormCoords()) {
      await atQdbg('inspect_final', null, {
        els: rows.map(
          (e) =>
            (e.label || '?') +
            '@' +
            Math.round(e.x) +
            ',' +
            Math.round(e.y) +
            (e.unverified ? '?' : '')
        ),
      });
    }
    return { screen: screen || '', elements: rows, oobCount: oob.length };
  }

  async function atInspect() {
    if (state.atRunning) return;
    if (!App.ai.cur().apiKey) {
      toast(
        zh()
          ? '请先在 AI 配置页选择供应商并填写 API Key'
          : 'Pick a provider and set its API key in AI Config',
        'warn',
        4000
      );
      return;
    }
    if (!state.camOn) {
      toast(zh() ? '摄像头未开启' : 'Camera off', 'warn');
      return;
    }
    const btn = $('#btnAtInspect');
    if (btn) btn.disabled = true;
    try {
      chatAdd('sys', zh() ? '— 正在识别当前画面元素… —' : '— inspecting screen elements… —');
      const frame = await atWaitStable();
      if (!frame) {
        chatAdd('ai', zh() ? '无画面' : 'no frame', 'fail');
        return;
      }
      const table = await atBuildInspectTable(frame);
      const later = frameData();
      const changed = later ? atFrameDiff(frame, later) > 5 : false;
      if (changed) {
        chatAdd(
          'sys',
          zh()
            ? '⚠️ 识别期间画面发生了变化，以下元素坐标对应的是识别时的画面，可能与当前画面不匹配。'
            : '⚠️ Screen changed during recognition — coordinates below correspond to the frame at capture time, may not match current screen.'
        );
      }
      const elements = table.elements;
      state.atMarkers = elements.map((e, i) => ({
        n: i + 1,
        x: atClamp(e.x, state.resW),
        y: atClamp(e.y, state.resH),
        label: e.label || '',
        until: Date.now() + 30000,
      }));
      if (!elements.length) {
        const scr = (table && table.screen ? String(table.screen) : '').toLowerCase();
        if (
          scr.includes('none') ||
          scr.includes('physical') ||
          scr.includes('no phone') ||
          scr.includes('off')
        ) {
          chatAdd(
            'sys',
            zh()
              ? '⚠️ AI 没有看到亮起的手机屏幕（可能是熄屏/锁屏或手机不在画面内）。请点亮并解锁手机后再试。'
              : '⚠️ No lit phone screen detected (screen off/locked or phone out of view). Wake and unlock the phone, then retry.'
          );
        } else {
          chatAdd(
            'ai',
            table && table.screen ? table.screen : zh() ? '未识别到可点元素。' : 'No elements detected.',
            'fail'
          );
        }
        return;
      }
      const text =
        (table.screen ? table.screen + '\n' : '') +
        elements
          .map(
            (e, i) =>
              i +
              1 +
              '. ' +
              (e.label || '?') +
              ' (' +
              (e.type || '') +
              ', ' +
              Math.round(e.x) +
              ',' +
              Math.round(e.y) +
              (e.conf != null ? ', ' + Number(e.conf).toFixed(2) : '') +
              ')'
          )
          .join('\n');
      chatAdd('ai', text);
      logLine(
        'ok',
        '[AI-Task] inspect: ' +
          (table.screen || '') +
          ' — ' +
          elements.length +
          ' elements (' +
          table.oobCount +
          ' out-of-glass removed)'
      );
    } catch (err) {
      const timed = /timed out/i.test(err.message || '');
      chatAdd(
        'ai',
        (zh() ? '识别失败：' : 'inspect failed: ') +
          err.message +
          (timed
            ? zh()
              ? '（AI 服务响应超时，通常是网络波动，等几秒再点一次即可；识别本身不受影响）'
              : ' (AI service timeout — usually a network hiccup; wait a few seconds and try again)'
            : ''),
        'fail'
      );
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const btnAtInspect = $('#btnAtInspect');
  if (btnAtInspect) btnAtInspect.addEventListener('click', atInspect);

  // ---- 画面交互（17080-17244） -------------------------------------------------
  const atCanvasEl = $('#atCanvas');
  if (atCanvasEl) {
    const atEvt = (e) => {
      const rect = atCanvasEl.getBoundingClientRect();
      return {
        x: Math.round(((e.clientX - rect.left) / rect.width) * atCanvasEl.width),
        y: Math.round(((e.clientY - rect.top) / rect.height) * atCanvasEl.height),
      };
    };
    const atSwpDist = 12;
    let atDown = null;

    atCanvasEl.addEventListener('pointermove', (e) => {
      const p = atEvt(e);
      const label = $('#atPxLabel');
      if (label) label.textContent = 'PX: (' + p.x + ', ' + p.y + ')';
      if (atDown) {
        atDown.cur = p;
        atDown.moved = atDown.moved || Math.hypot(p.x - atDown.x, p.y - atDown.y) > atSwpDist;
      }
    });

    atCanvasEl.addEventListener('pointerleave', () => {
      const label = $('#atPxLabel');
      if (label) label.textContent = 'PX: (--, --)';
    });

    atCanvasEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (!requireConnected()) return;
      if (state.atRunning) {
        toast(zh() ? 'AI 执行中，请先停止' : 'AI running — stop first', 'warn');
        return;
      }
      const p = atEvt(e);
      if (e.shiftKey) {
        const alive = (state.atMarkers || []).filter((m) => Date.now() <= m.until);
        let marker = null;
        let best = 60;
        alive.forEach((m) => {
          const d = Math.hypot(m.x - p.x, m.y - p.y);
          if (d < best) {
            marker = m;
            best = d;
          }
        });
        if (!marker) {
          chatAdd(
            'sys',
            zh()
              ? '校准：附近 60px 内没有识别气泡。请先点「识别画面元素」，再按住 Shift 点击某个编号图标图画的正中心。'
              : 'Calibration: no marker within 60px. Run inspect first, then Shift+click the exact centre of a marked icon.'
          );
          return;
        }
        const bias = atGetBias();
        const dx = marker.x - p.x;
        const dy = marker.y - p.y;
        const n = (bias.n || 0) + 1;
        const next = {
          dx: (bias.dx * (n - 1) + dx) / n,
          dy: (bias.dy * (n - 1) + dy) / n,
          n,
        };
        atSetBias(next);
        chatAdd(
          'sys',
          zh()
            ? '校准样本 #' +
              n +
              '：「' +
              (marker.label || '#' + marker.n) +
              '」本次偏差 (' +
              (dx >= 0 ? '+' : '') +
              Math.round(dx) +
              ', ' +
              (dy >= 0 ? '+' : '') +
              Math.round(dy) +
              ')px，平均偏差 (' +
              next.dx.toFixed(1) +
              ', ' +
              next.dy.toFixed(1) +
              ')px，已注入 AI 提示词。'
            : 'Calibration #' +
              n +
              ': "' +
              (marker.label || '#' + marker.n) +
              '" offset (' +
              Math.round(dx) +
              ',' +
              Math.round(dy) +
              ')px, avg (' +
              next.dx.toFixed(1) +
              ',' +
              next.dy.toFixed(1) +
              ') — injected into AI prompts.'
        );
        logLine(
          'info',
          '[AI-Task] bias sample #' +
            n +
            ': marker=(' +
            marker.x +
            ',' +
            marker.y +
            ') truth=(' +
            p.x +
            ',' +
            p.y +
            ') → avg dx=' +
            next.dx.toFixed(1) +
            ' dy=' +
            next.dy.toFixed(1)
        );
        return;
      }
      atDown = {
        ...p,
        ts: Date.now(),
        cur: p,
        moved: false,
      };
    });

    atCanvasEl.addEventListener('pointerup', async (e) => {
      const down = atDown;
      atDown = null;
      if (!down || e.button !== 0) return;
      const p = atEvt(e);
      const label = $('#atPxLabel');
      if (label) label.textContent = 'PX: (' + p.x + ', ' + p.y + ')';
      if (down.moved && Math.hypot(p.x - down.x, p.y - down.y) > atSwpDist) {
        const dur = Math.max(200, Math.min(3000, Date.now() - down.ts));
        const result = await App.run('swipePx', {
          sx: down.x,
          sy: down.y,
          ex: p.x,
          ey: p.y,
        });
        chatAdd(
          'sys',
          (zh() ? '手动滑动' : 'manual swipe') +
            ' (' +
            down.x +
            ',' +
            down.y +
            ')→(' +
            p.x +
            ',' +
            p.y +
            ') ' +
            dur +
            'ms → ' +
            (result === true ? 'OK' : result === false ? 'BLOCKED' : 'FAIL')
        );
      } else {
        const result = await App.run('tap', { px: down.x, py: down.y });
        const [mx, my] = App.camera.px2mmLocal(down.x, down.y);
        chatAdd(
          'sys',
          (zh() ? '手动点击' : 'manual tap') +
            ' (' +
            down.x +
            ',' +
            down.y +
            ') px → mm(' +
            mx.toFixed(1) +
            ',' +
            my.toFixed(1) +
            ') → ' +
            (result === true ? 'OK' : result === false ? 'BLOCKED' : 'FAIL')
        );
        logLine(
          'info',
          '[AI-Task] manual tap px=(' +
            down.x +
            ',' +
            down.y +
            ') mm=(' +
            mx.toFixed(1) +
            ',' +
            my.toFixed(1) +
            ') → ' +
            (result === true ? 'MOVED+touched' : result === false ? 'BLOCKED' : 'NOT SENT')
        );
      }
      await App.run('centre', {});
    });

    atCanvasEl.addEventListener('pointercancel', () => {
      atDown = null;
    });
  }

  // ---- 跨文件 UI 契约 -------------------------------------------------------------
  App.aitaskUI = {
    chatAdd,
    setUi,
    saveSteps,
    loadSteps,
    renderSteps,
    buildInspectTable: atBuildInspectTable,
  };

  // ---- 页面注册 ------------------------------------------------------------------
  App.pages.register('aitask', {
    runGoal: (goal) => App.atloop.runGoal(goal),
    onShow() {
      refreshAitaskPage();
    },
    onConnected() {
      refreshAitaskPage();
    },
    onLang() {
      renderAtSlots();
      renderSteps();
      setUi(!!state.atRunning);
    },
  });
})();
