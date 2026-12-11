/**
 * pages/maker.js — 脚本制作页（Maker）：机位 / 脚本清单、画布拾取、区域策略、步骤树装配、
 * 单步 / 整段 / 多机位多脚本执行编排、日志。
 * 行为等价复刻 app.decoded.js：
 *   state.mk/mkSlotsSel/mkRunSlots/mkRunScripts/mkScriptsCache/mkLandscape/mkRegion (7310-7341)
 *   mkLog (7345-7372) / mkSid + ensureStepIds (7373-7406)
 *   mkPickStart/mkPickFinish/mkPickPoint/mkPickRect/mkPickSwipe (7407-7477) / mkCaptureTemplate (7505-7532)
 *   mkHighlight (8421-8441) / mkTypeLabel (8442-8482) / mkSummary (8497-8596)
 *   mkRenderSlots (10081-10140) / mkRenderRunSlots (10141-10196)
 *   mkLoadScripts + mkRenderScriptList (10197-10296) / mkRenderRunChecks (10297-10359)
 *   mkEditScript (10360-10392) / updateMkUi (10393-10434)
 *   startMaking/stopMaking/mkSaveScript/#btnMkNew (10435-10573) / #mkRegionSeg (10577-10589)
 *   mkCanvas 指针手势 + 横竖屏按钮 (10590-10876)
 *   #btnMkMgrImport 导入录制脚本 (10877-11005)
 *   #btnMkRunExec (11006-11156) / #btnMkRunAbort (11157-11169) / mkSetRunUi (11170-11196)
 *   mkRunAllSteps (11197-11255) / mkRunSingleStep (11256-11306) / #btnMkStopRun (11308-11319)
 *   refreshMakerPage (11320-11326)
 *
 * 与底稿的接口适配差异（不改语义 / 文案 / 时序）：
 *   1. 步骤树 / 步骤表单 / 条件构建器归 core/mkeditor.js：mkRenderSteps→App.mkeditor.renderSteps()，
 *      #mkAddGrid→App.mkeditor.addStep()，单步运行取 App.mkeditor.getSteps()[i]（均带缺失防护）。
 *   2. 执行引擎归 core/mkexec.js：mkExecSteps/mkExecStep→App.mkexec.execSteps/execStep，
 *      日志经 opts.log 回写本页 #mkLog；中止经 opts.abort 读 state.mkCancel。
 *      execSteps 不抛异常而是返回 {ran, ok, aborted, error}，故运行编排按返回值判定
 *      中止 / 失败（等价底稿的 MKAbort / catch 分支）。
 *   3. record 页的 renderRecSlots 在新版未导出，改为可选调用（缺失时无操作，页面不可见不影响观感）。
 *   4. 拾取提示条优先 #mkPickHint，缺失时回退底稿的 #mkBanner。
 *   5. 新增右键取消拾取（任务要求）；Esc 取消拾取在本文件补齐（底稿该分支位于 camera keydown）。
 *   6. 拾取框 / 滑动线 / 找到图矩形经 App.camera.extraDraw 钩子绘制（不自起绘制循环）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$, toast } = App.dom;
  const state = App.state;
  const api = App.api;
  const run = (a, p, ok) => App.run(a, p, ok);
  const requireConnected = () => App.requireConnected();
  const zh = () => App.i18n.lang === 'zh';

  // ---- 模块级状态（仅缺失时初始化，与 mkeditor 共享 state.mk） ---------------------
  if (!state.mk) {
    state.mk = {
      steps: [],
      editingId: null,
      making: false,
      pending: null,
      lastTs: 0,
      startedAt: 0,
      timer: null,
    };
  }
  if (!Array.isArray(state.mk.steps)) state.mk.steps = [];
  if (state.mkSlotsSel === undefined) state.mkSlotsSel = null;
  if (!state.mkRunSlots) state.mkRunSlots = new Set();
  if (!state.mkRunScripts) state.mkRunScripts = new Set();
  if (!state.mkScriptsCache) state.mkScriptsCache = [];
  if (typeof state.mkLandscape !== 'boolean') {
    state.mkLandscape = localStorage.getItem('ap_maker_landscape') === '1';
  }
  if (!state.mkRegion) state.mkRegion = 'auto';
  if (state.mkRunning === undefined) state.mkRunning = false;
  if (state.mkCancel === undefined) state.mkCancel = false;
  if (state._mkMulti === undefined) state._mkMulti = false;

  /** 当前机械臂（等价 mkArm→recArm，6232）。 */
  function mkArm() {
    return state.arms[state.armIdx] || state.arms[+$('#armSelect').value] || state.arms[0] || null;
  }

  // ---- 制作页日志（7345-7372） ----------------------------------------------------
  function mkLog(level, msg) {
    const box = $('#mkLog');
    if (!box) return;
    const line = document.createElement('div');
    line.className = 'log-line ' + (['warn', 'error', 'ok', 'tap'].includes(level) ? level : 'info');
    const time = new Date().toTimeString().slice(0, 8);
    line.innerHTML = '<span class="t">' + time + '</span><span class="m"></span>';
    line.querySelector('.m').textContent = msg;
    box.appendChild(line);
    while (box.children.length > 300) {
      box.firstChild.remove();
    }
    box.scrollTop = box.scrollHeight;
  }

  function fmtRecTime(ms) {
    const sec = Math.floor(ms / 1000);
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }

  // ---- 步骤 id（7373-7406） --------------------------------------------------------
  let mkSidSeq = 0;
  function mkSid() {
    return 's' + Date.now().toString(36) + (mkSidSeq++).toString(36);
  }
  function ensureStepIds(steps) {
    (steps || []).forEach((step) => {
      if (!step.sid) step.sid = mkSid();
      if (Array.isArray(step.then)) ensureStepIds(step.then);
      if (Array.isArray(step.else)) ensureStepIds(step.else);
      if (Array.isArray(step.body)) ensureStepIds(step.body);
    });
    return steps;
  }

  // ---- 拾取（7407-7477） -----------------------------------------------------------
  const mkPickState = App.camera.mkPickState;

  /** 提示条：#mkPickHint 优先，回退底稿 #mkBanner。 */
  function pickBanner() {
    return $('#mkPickHint') || $('#mkBanner');
  }

  function mkPickStart(mode, msg) {
    return new Promise((resolve) => {
      if (mkPickState.resolve) mkPickState.resolve(null);
      mkPickState.mode = mode;
      mkPickState.resolve = resolve;
      mkPickState.start = null;
      mkPickState.cur = null;
      mkPickState.moved = false;
      const stage = $('#mkStage');
      if (stage) stage.classList.add('picking');
      const banner = pickBanner();
      if (banner) {
        banner.textContent = msg || '';
        banner.style.display = 'block';
      }
    });
  }

  function mkPickFinish(result) {
    const resolve = mkPickState.resolve;
    mkPickState.resolve = null;
    mkPickState.mode = null;
    mkPickState.start = null;
    mkPickState.cur = null;
    const stage = $('#mkStage');
    if (stage) stage.classList.remove('picking');
    const banner = pickBanner();
    if (banner) banner.style.display = '';
    if (resolve) resolve(result || null);
  }

  function mkPickPoint(msg) {
    return mkPickStart('point', msg);
  }
  function mkPickRect(msg) {
    return mkPickStart('rect', msg);
  }
  function mkPickSwipe(msg) {
    return mkPickStart('swipe', msg);
  }

  /** 从当前摄像头帧裁剪 rect（等价 mkCaptureTemplate 7505-7532）。 */
  async function mkCaptureTemplate(rect) {
    const frame = App.mkexec.captureFrame();
    if (!frame) {
      toast(zh() ? '请先开启摄像头' : 'Start the camera first', 'warn');
      return null;
    }
    const full = document.createElement('canvas');
    full.width = frame.width;
    full.height = frame.height;
    full.getContext('2d').putImageData(frame, 0, 0);
    const crop = document.createElement('canvas');
    crop.width = rect.w;
    crop.height = rect.h;
    crop.getContext('2d').drawImage(full, rect.x, rect.y, rect.w, rect.h, 0, 0, rect.w, rect.h);
    return crop.toDataURL('image/png');
  }

  // ---- 运行行高亮（8421-8441） -----------------------------------------------------
  function mkHighlight(target) {
    $$('#mkStepList .mk-step-row').forEach((row) => row.classList.remove('running'));
    if (!target) return;
    const row =
      typeof target === 'string'
        ? $('#mkStepList [data-sid="' + target + '"]')
        : target.classList
          ? target
          : null;
    if (row) {
      row.classList.add('running');
      row.scrollIntoView({ block: 'nearest' });
    }
  }

  // ---- 步骤类型文案 / 摘要（8442-8596） ---------------------------------------------
  function mkTypeLabel(type) {
    const cn = {
      tap: '点击',
      longPress: '长按',
      swipe: '滑动',
      inputText: '输入文字',
      navKey: '导航键',
      wait: '等待',
      findImg: '找图',
      findText: '找文字',
      aiAction: 'AI 自动',
      if: '条件',
      loop: '循环',
      setVar: '变量',
    };
    const en = {
      tap: 'Tap',
      longPress: 'Long',
      swipe: 'Swipe',
      inputText: 'Input',
      navKey: 'Nav',
      wait: 'Wait',
      findImg: 'Find img',
      findText: 'Find text',
      aiAction: 'AI auto',
      if: 'If',
      loop: 'Loop',
      setVar: 'Var',
    };
    return (zh() ? cn : en)[type] || type;
  }

  function mkSummary(step) {
    const cn = zh();
    switch (step.type) {
      case 'tap':
        return '(' + step.x + ', ' + step.y + ') px';
      case 'longPress':
        return '(' + step.x + ', ' + step.y + ') px · ' + (Number(step.pressMs) || 800) + 'ms';
      case 'swipe':
        return '(' + step.x + ',' + step.y + ') → (' + step.x2 + ',' + step.y2 + ') px';
      case 'inputText':
        return '"' + String(step.text || '').slice(0, 18) + '"';
      case 'navKey':
        return String(step.field || '');
      case 'wait':
        return (Number(step.ms) || 0) + ' ms';
      case 'findImg': {
        const onTimeout = step.onTimeout || 'skip';
        const retry =
          onTimeout === 'loop'
            ? (cn ? ' · 重试×' : ' · retry×') + (Number(step.loopCount) || 1)
            : '';
        return (
          (cn ? '相似度' : 'sim') +
          ' ≥ ' +
          (Number(step.threshold) || 0.85) +
          (step.tapFound ? (cn ? ' · 命中点击' : ' · tap') : '') +
          retry
        );
      }
      case 'findText': {
        const onTimeout = step.onTimeout || 'skip';
        const retry =
          onTimeout === 'loop'
            ? (cn ? ' · 重试×' : ' · retry×') + (Number(step.loopCount) || 1)
            : '';
        return (
          '"' +
          String(step.text || '').slice(0, 14) +
          '"' +
          (step.tapFound ? (cn ? ' · 命中点击' : ' · tap') : '') +
          retry
        );
      }
      case 'aiAction':
        return cn
          ? '目标：' + String(step.goal || '').slice(0, 24) + (Number(step.maxTurns) ? ' · ≤' + step.maxTurns + '轮' : '')
          : 'goal: "' +
              String(step.goal || '').slice(0, 24) +
              '"' +
              (Number(step.maxTurns) ? ' · ≤' + step.maxTurns + ' turns' : '');
      case 'if': {
        const cond = step.cond || {};
        if (cond.kind === 'img') {
          return cn
            ? '图片出现? 相似度 ≥ ' + (Number(cond.threshold) || 0.85)
            : 'image visible? sim ≥ ' + (Number(cond.threshold) || 0.85);
        }
        if (cond.kind === 'text') {
          return cn
            ? '文字"' + String(cond.text || '').slice(0, 12) + '"出现?'
            : 'text "' + String(cond.text || '').slice(0, 12) + '"?';
        }
        return (cond.name || '?') + ' ' + (cond.op || 'eq') + ' ' + (cond.value ?? '?');
      }
      case 'loop':
        if (step.countVar) return '×$' + step.countVar;
        return (
          '×' +
          (Number(step.count) || 0) +
          (Number(step.intervalMs) ? ' · ' + Number(step.intervalMs) + 'ms' : '')
        );
      case 'setVar':
        return (step.name || '?') + ' = ' + (step.value ?? '');
      default:
        return '';
    }
  }

  // ---- 步骤树 / 执行器适配 ---------------------------------------------------------
  function getSteps() {
    if (App.mkeditor && typeof App.mkeditor.getSteps === 'function') return App.mkeditor.getSteps() || [];
    return state.mk.steps || [];
  }

  function renderSteps() {
    if (App.mkeditor && typeof App.mkeditor.renderSteps === 'function') App.mkeditor.renderSteps();
    updateMkUi();
  }

  /** mkexec 的 opts（日志 / 中止 / 机位 / 区域策略 / 行高亮）。 */
  function mkOpts() {
    return {
      log: mkLog,
      abort: () => !!state.mkCancel,
      slot: state.slot,
      regionPolicy: state.mkRegion,
      highlight: mkHighlight,
    };
  }

  // ---- 制作机位（10081-10140） ----------------------------------------------------
  async function mkRenderSlots() {
    const box = $('#mkSlots');
    if (!box) return;
    const arm = mkArm();
    let list = arm ? await api.phones.list(arm.uniqueId) : [];
    list = [...new Set(list)].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
    );
    box.innerHTML = '';
    const sel = state.mkSlotsSel ?? state.slot;
    list.forEach((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (String(slot) === String(sel) ? ' active' : '');
      btn.style.height = '30px';
      btn.style.fontSize = '13px';
      btn.textContent = slot;
      btn.addEventListener('click', async () => {
        if (!requireConnected()) return;
        if (state.mk.making) {
          toast(zh() ? '制作中不能切换机位' : 'Stop making before switching slots', 'warn');
          return;
        }
        if (state.mkRunning) {
          toast(zh() ? '执行中不能切换机位' : 'Cannot switch slots while running', 'warn');
          return;
        }
        state.mkSlotsSel = String(slot);
        await App.slots.applySlot(String(slot));
        mkRenderSlots();
        mkRenderRunSlots();
      });
      box.appendChild(btn);
    });
  }

  // ---- 运行机位勾选（10141-10196） -------------------------------------------------
  async function mkRenderRunSlots() {
    const box = $('#mkRunSlots');
    if (!box) return;
    const arm = mkArm();
    let list = arm ? await api.phones.list(arm.uniqueId) : [];
    list = [...new Set(list)].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
    );
    box.innerHTML = '';
    if (!list.length) {
      box.innerHTML = '<span class="rec-check-empty">' + (zh() ? '无机位' : 'No slots') + '</span>';
    }
    list.forEach((slot) => {
      const label = document.createElement('label');
      label.className = 'rec-check-item' + (state.mkRunSlots.has(String(slot)) ? ' on' : '');
      label.innerHTML =
        '<input type="checkbox" ' + (state.mkRunSlots.has(String(slot)) ? 'checked' : '') + ' /> #<span></span>';
      label.querySelector('span').textContent = slot;
      label.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) state.mkRunSlots.add(String(slot));
        else state.mkRunSlots.delete(String(slot));
        label.classList.toggle('on', e.target.checked);
      });
      box.appendChild(label);
    });
  }

  // ---- 制作脚本列表（10197-10296） -------------------------------------------------
  async function mkLoadScripts() {
    const arm = mkArm();
    const list = arm ? await api.scripts.list(arm.uniqueId) : [];
    state.mkScriptsCache = list.filter((s) => s.made);
    return state.mkScriptsCache;
  }

  async function mkRenderScriptList() {
    const list = await mkLoadScripts();
    const box = $('#mkScriptList');
    if (!box) return;
    box.innerHTML = '';
    if (!list.length) {
      box.innerHTML =
        '<span class="rec-check-empty">' +
        (zh() ? '还没有制作脚本——新建或导入录制脚本' : 'No made scripts yet — create or import one') +
        '</span>';
    }
    list.forEach((script) => {
      const row = document.createElement('div');
      row.className = 'rec-script-row' + (state.mkRunScripts.has(script.id) ? ' picked' : '');
      const date = new Date(script.updatedAt || script.createdAt || Date.now());
      const meta =
        script.steps +
        ' ' +
        (zh() ? '步' : 'steps') +
        ' · #' +
        (script.recordSlot ?? '-') +
        ' · ' +
        String(date.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(date.getDate()).padStart(2, '0') +
        ' ' +
        String(date.getHours()).padStart(2, '0') +
        ':' +
        String(date.getMinutes()).padStart(2, '0');
      row.innerHTML =
        '<span class="rs-name"></span><span class="rs-meta">' +
        meta +
        '</span>\n      <span class="rs-acts">\n        <button class="btn ghost" data-act="edit"></button>\n        <button class="btn ghost" data-act="del"></button>\n      </span>';
      row.querySelector('.rs-name').textContent = script.name;
      row.querySelector('[data-act="edit"]').textContent = zh() ? '编辑' : 'Edit';
      row.querySelector('[data-act="del"]').textContent = zh() ? '删除' : 'Del';
      row.querySelector('[data-act="edit"]').addEventListener('click', () => mkEditScript(script.id));
      const delBtn = row.querySelector('[data-act="del"]');
      delBtn.addEventListener('click', async () => {
        if (delBtn.dataset.sure === '1') {
          await api.scripts.remove(mkArm().uniqueId, script.id);
          state.mkRunScripts.delete(script.id);
          mkLog('warn', (zh() ? '已删除' : 'deleted') + ': ' + script.name);
          await mkRenderScriptList();
        } else {
          delBtn.dataset.sure = '1';
          delBtn.textContent = zh() ? '确认?' : 'Sure?';
          delBtn.classList.add('danger');
          setTimeout(() => {
            if (delBtn.isConnected) {
              delete delBtn.dataset.sure;
              delBtn.textContent = zh() ? '删除' : 'Del';
              delBtn.classList.remove('danger');
            }
          }, 2600);
        }
      });
      box.appendChild(row);
    });
    mkRenderRunChecks();
  }

  // ---- 运行脚本勾选（10297-10359） -------------------------------------------------
  function mkRenderRunChecks() {
    const box = $('#mkRunScripts');
    if (!box) return;
    box.innerHTML = '';
    if (!state.mkScriptsCache.length) {
      box.innerHTML = '<span class="rec-check-empty">' + (zh() ? '无脚本' : 'No scripts') + '</span>';
      return;
    }
    state.mkScriptsCache.forEach((script) => {
      const label = document.createElement('label');
      label.className = 'rec-check-item' + (state.mkRunScripts.has(script.id) ? ' on' : '');
      label.title = script.name + ' · ' + script.steps + ' steps';
      label.innerHTML =
        '<input type="checkbox" ' + (state.mkRunScripts.has(script.id) ? 'checked' : '') + ' /><span class="rs-lab"></span>';
      label.querySelector('.rs-lab').textContent = script.name + ' (' + script.steps + ')';
      label.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) state.mkRunScripts.add(script.id);
        else state.mkRunScripts.delete(script.id);
        label.classList.toggle('on', e.target.checked);
        const row = $$('#mkScriptList .rec-script-row')[state.mkScriptsCache.indexOf(script)];
        if (row) row.classList.toggle('picked', e.target.checked);
      });
      box.appendChild(label);
    });
  }

  // ---- 载入制作脚本到步骤树（10360-10392） -----------------------------------------
  async function mkEditScript(id) {
    if (state.mkRunning) {
      toast(zh() ? '执行中不能编辑' : 'Cannot edit while running', 'warn');
      return;
    }
    if (state.mk.making) {
      toast(zh() ? '请先停止制作' : 'Stop making first', 'warn');
      return;
    }
    const arm = mkArm();
    const script = await api.scripts.read(arm.uniqueId, id);
    if (!script) return;
    state.mk.steps = ensureStepIds(JSON.parse(JSON.stringify(script.steps || [])));
    state.mk.editingId = id;
    $('#mkName').value = script.name;
    renderSteps();
    mkLog('info', (zh() ? '已载入脚本' : 'loaded') + ': ' + script.name);
  }

  // ---- 制作状态 / 按钮态（10393-10434） --------------------------------------------
  function updateMkUi() {
    const mk = state.mk;
    const making = mk.making;
    $('#btnMkStart').disabled = making;
    $('#btnMkStop').disabled = !making;
    $('#btnMkNew').disabled = making;
    $('#btnMkSave').disabled = making || !mk.steps.length;
    const badge = $('#mkBadge');
    const badgeText = badge.querySelector('span:last-child');
    $('#mkStage').classList.toggle('recording', making);
    badge.classList.toggle('live', making);
    badgeText.textContent = making
      ? zh()
        ? '制作中 · ' + mk.steps.length
        : 'MAKING · ' + mk.steps.length
      : mk.steps.length
        ? zh()
          ? '待保存 · ' + mk.steps.length + ' 步'
          : mk.steps.length + ' steps'
        : zh()
          ? '空闲'
          : 'Idle';
    $('#mkCount').textContent = (zh() ? '步骤' : 'Steps') + ': ' + mk.steps.length;
    const runAll = $('#btnMkRunAll');
    if (runAll) runAll.disabled = state.mkRunning || state.mk.making || !mk.steps.length;
  }

  // ---- 开始 / 停止制作（10435-10503） ----------------------------------------------
  function startMaking() {
    if (!requireConnected()) return;
    if (!state.slot) {
      toast(zh() ? '请先选择制作机位' : 'Pick a make slot first', 'warn');
      return;
    }
    const mk = state.mk;
    mk.making = true;
    mk.lastTs = 0;
    mk.startedAt = Date.now();
    if (!$('#mkName').value.trim()) {
      $('#mkName').value =
        (zh() ? '制作' : 'made') +
        '_' +
        new Date()
          .toLocaleString('zh-CN', { hour12: false })
          .replace(/[\/:\s]/g, '')
          .slice(4);
    }
    if (mk.timer) clearInterval(mk.timer);
    mk.timer = setInterval(() => {
      $('#mkTime').textContent = fmtRecTime(Date.now() - mk.startedAt);
    }, 250);
    $('#mkLog').innerHTML = '';
    mkLog(
      'info',
      zh()
        ? '开始制作（机位 #' + state.slot + '）— 点击=点击步骤，按住≥0.6s=长按，拖动=滑动'
        : 'making started on slot #' + state.slot + ' — click = tap, hold ≥0.6s = long-press, drag = swipe'
    );
    updateMkUi();
  }

  function stopMaking() {
    const mk = state.mk;
    if (!mk.making) return;
    mk.making = false;
    if (mk.timer) {
      clearInterval(mk.timer);
      mk.timer = null;
    }
    mkLog(
      'ok',
      zh()
        ? '制作停止，共 ' + mk.steps.length + ' 步，点「保存」写入脚本'
        : 'stopped — ' + mk.steps.length + ' steps. Press Save.'
    );
    updateMkUi();
  }

  // ---- 保存制作脚本（10504-10552） -------------------------------------------------
  async function mkSaveScript() {
    const mk = state.mk;
    if (mk.making) {
      toast(zh() ? '请先停止制作' : 'Stop making first', 'warn');
      return;
    }
    if (state.mkRunning) return;
    if (!mk.steps.length) {
      toast(zh() ? '没有步骤可保存' : 'No steps to save', 'warn');
      return;
    }
    const arm = mkArm();
    if (!arm) return;
    const name = $('#mkName').value.trim() || 'made_' + Date.now();
    const saved = await api.scripts.write(arm.uniqueId, {
      name,
      made: true,
      recordSlot: state.slot ? parseInt(state.slot) : null,
      resW: state.resW,
      resH: state.resH,
      steps: mk.steps,
    });
    mk.editingId = saved.id;
    mk.steps = ensureStepIds(JSON.parse(JSON.stringify(saved.steps || [])));
    mkLog(
      'ok',
      zh()
        ? '脚本已保存：' + saved.name + '（' + saved.steps.length + ' 步）'
        : 'saved: ' + saved.name + ' (' + saved.steps.length + ' steps)'
    );
    toast(zh() ? '保存成功：' + saved.name : 'Saved: ' + saved.name, 'ok', 3000);
    updateMkUi();
    await mkRenderScriptList();
  }

  // ---- #mkAddGrid（10058-10080）→ mkeditor -----------------------------------------
  $$('#mkAddGrid .btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (App.mkeditor && typeof App.mkeditor.addStep === 'function') App.mkeditor.addStep(btn.dataset.mkadd);
    });
  });

  // ---- 新建（10553-10573） ---------------------------------------------------------
  $('#btnMkNew').addEventListener('click', () => {
    if (state.mk.making || state.mkRunning) return;
    state.mk.steps = [];
    state.mk.editingId = null;
    $('#mkTime').textContent = '00:00';
    $('#mkName').value = '';
    updateMkUi();
    renderSteps();
    mkLog(
      'info',
      zh() ? '新脚本：输入名称后点「开始制作」或用下方按钮添加步骤' : 'new script — name it, then start making or add steps below'
    );
  });

  $('#btnMkStart').addEventListener('click', startMaking);
  $('#btnMkStop').addEventListener('click', stopMaking);
  $('#btnMkSave').addEventListener('click', mkSaveScript);

  // ---- 区域策略段控件（10577-10589） ------------------------------------------------
  $$('#mkRegionSeg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mkRegion = btn.dataset.region || 'auto';
      $$('#mkRegionSeg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // ---- 画布手势 + 横竖屏（10590-10876） --------------------------------------------
  const mkCanvasEl = $('#mkCanvas');
  if (mkCanvasEl) {
    const kEvt = (evt) => {
      const r = mkCanvasEl.getBoundingClientRect();
      return {
        x: ((evt.clientX - r.left) / r.width) * mkCanvasEl.width,
        y: ((evt.clientY - r.top) / r.height) * mkCanvasEl.height,
      };
    };
    const kToCfg = (pt) =>
      state.mkLandscape
        ? {
            x: Math.round((1 - pt.y / mkCanvasEl.height) * state.resW),
            y: Math.round((pt.x / mkCanvasEl.width) * state.resH),
          }
        : App.camera.canvasToCfg(pt, mkCanvasEl);

    mkCanvasEl.addEventListener('pointermove', (evt) => {
      const cfg = kToCfg(kEvt(evt));
      $('#mkPxLabel').textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      if ((mkPickState.mode === 'rect' || mkPickState.mode === 'swipe') && mkPickState.start) {
        mkPickState.cur = cfg;
        mkPickState.moved = true;
      }
      const pending = state.mk && state.mk.pending;
      if (pending) {
        pending.cur = cfg;
        if (Math.hypot(cfg.x - pending.x, cfg.y - pending.y) > 12) pending.moved = true;
      }
    });

    mkCanvasEl.addEventListener('pointerleave', () => {
      $('#mkPxLabel').textContent = 'PX: (--, --)';
    });

    mkCanvasEl.addEventListener('pointerdown', (evt) => {
      if (evt.button !== 0) return;
      const cfg = kToCfg(kEvt(evt));
      if (mkPickState.mode === 'point') {
        mkPickFinish(cfg);
        return;
      }
      if (mkPickState.mode === 'rect') {
        mkPickState.start = cfg;
        return;
      }
      if (mkPickState.mode === 'swipe') {
        mkPickState.start = cfg;
        mkPickState.cur = cfg;
        return;
      }
      if (state.mkRunning) return;
      if (!requireConnected()) return;
      if (state.mk.pending) return;
      state.mk.pending = { x: cfg.x, y: cfg.y, ts: Date.now(), cur: cfg, moved: false };
    });

    mkCanvasEl.addEventListener('pointerup', async (evt) => {
      if (evt.button !== 0) return;
      if (mkPickState.mode === 'rect') {
        if (!mkPickState.start) return;
        const cur = kToCfg(kEvt(evt));
        const start = mkPickState.start;
        const x = Math.min(start.x, cur.x);
        const y = Math.min(start.y, cur.y);
        const w = Math.abs(cur.x - start.x);
        const h = Math.abs(cur.y - start.y);
        if (w < 6 || h < 6) return;
        mkPickFinish({ x, y, w, h });
        return;
      }
      if (mkPickState.mode === 'swipe') {
        if (!mkPickState.start) return;
        const start = mkPickState.start;
        const cur = kToCfg(kEvt(evt));
        if (Math.hypot(cur.x - start.x, cur.y - start.y) < 8) return;
        mkPickFinish({ x: start.x, y: start.y, x2: cur.x, y2: cur.y });
        return;
      }
      const pending = state.mk.pending;
      if (!pending) return;
      state.mk.pending = null;
      if (state.mkRunning) return;
      const cur = kToCfg(kEvt(evt));
      const mk = state.mk;
      const making = mk.making;
      const held = Date.now() - pending.ts;
      if (pending.moved && Math.hypot(cur.x - pending.x, cur.y - pending.y) > 12) {
        const dur = Math.max(200, Math.min(3000, held));
        const res = await run('swipePx', { sx: pending.x, sy: pending.y, ex: cur.x, ey: cur.y });
        if (res === null) {
          updateMkUi();
          return;
        }
        if (making) {
          const delay = mk.lastTs ? Math.max(0, pending.ts - mk.lastTs) : 0;
          mk.lastTs = pending.ts;
          mk.steps.push({
            sid: mkSid(),
            type: 'swipe',
            x: pending.x,
            y: pending.y,
            x2: cur.x,
            y2: cur.y,
            dur,
            delay,
          });
          mkLog(
            'tap',
            '#' + mk.steps.length + ' ' + (zh() ? '滑动' : 'swipe') + ' (' + pending.x + ',' + pending.y + ')→(' + cur.x + ',' + cur.y + ') px'
          );
        } else {
          mkLog('tap', (zh() ? '测试滑动' : 'test swipe') + ' (' + pending.x + ',' + pending.y + ')→(' + cur.x + ',' + cur.y + ') px');
        }
        updateMkUi();
        renderSteps();
        await run('centre', {});
        return;
      }
      if (held >= 600) {
        const ms = Math.max(200, Math.min(10000, held));
        const res = await run('longPressPx', { px: pending.x, py: pending.y, ms });
        if (res === null) {
          updateMkUi();
          return;
        }
        if (making) {
          const delay = mk.lastTs ? Math.max(0, pending.ts - mk.lastTs) : 0;
          mk.lastTs = pending.ts;
          mk.steps.push({
            sid: mkSid(),
            type: 'longPress',
            x: pending.x,
            y: pending.y,
            pressMs: ms,
            delay,
          });
          mkLog('tap', '#' + mk.steps.length + ' ' + (zh() ? '长按' : 'long-press') + ' (' + pending.x + ',' + pending.y + ') px ' + ms + 'ms');
        } else {
          mkLog('tap', (zh() ? '测试长按' : 'test long-press') + ' (' + pending.x + ',' + pending.y + ') px ' + ms + 'ms');
        }
      } else {
        const res = await run('tap', { px: pending.x, py: pending.y });
        if (res === null) {
          updateMkUi();
          return;
        }
        if (making) {
          const delay = mk.lastTs ? Math.max(0, pending.ts - mk.lastTs) : 0;
          mk.lastTs = pending.ts;
          mk.steps.push({
            sid: mkSid(),
            type: 'tap',
            x: pending.x,
            y: pending.y,
            delay,
          });
          mkLog('tap', '#' + mk.steps.length + ' ' + (zh() ? '点击' : 'tap') + ' (' + pending.x + ',' + pending.y + ') px');
        } else {
          mkLog('tap', (zh() ? '测试点击' : 'test tap') + ' (' + pending.x + ',' + pending.y + ') px');
        }
      }
      updateMkUi();
      renderSteps();
      await run('centre', {});
    });

    mkCanvasEl.addEventListener('pointercancel', () => {
      state.mk.pending = null;
      if (mkPickState.mode) mkPickFinish(null);
      updateMkUi();
    });

    // 右键取消拾取（任务要求；底稿无该分支）
    mkCanvasEl.addEventListener('contextmenu', (evt) => {
      evt.preventDefault();
      if (mkPickState.mode) mkPickFinish(null);
    });

    const orientBtn = $('#mkOrientBtn');
    if (orientBtn) {
      orientBtn.addEventListener('click', () => {
        state.mkLandscape = !state.mkLandscape;
        localStorage.setItem('ap_maker_landscape', state.mkLandscape ? '1' : '0');
        App.camera.applyMakerOrientation();
      });
    }
  }

  // Esc 取消拾取 / 关闭导入弹窗（底稿 3462-3467，新版 camera keydown 未含此分支）
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mkPickState.mode) mkPickFinish(null);
    if ($('#mkImportModal') && $('#mkImportModal').classList.contains('show')) {
      $('#mkImportModal').classList.remove('show');
    }
  });

  // ---- 拾取预览 + 找到图矩形（底稿 drawLoop 4290-4338，经 extraDraw 钩子） ---------
  App.camera.extraDraw.push(function drawMkOverlay(canvasEl, id) {
    if (id !== 'mkCanvas' || !canvasEl) return;
    const c = canvasEl.getContext('2d');
    const toCanvas = (px, py) =>
      state.mkLandscape
        ? [canvasEl.width * (py / state.resH), canvasEl.height * (1 - px / state.resW)]
        : [canvasEl.width * (px / state.resW), canvasEl.height * (py / state.resH)];
    const found = state.mkFoundRect;
    if (found && Date.now() < found.until) {
      const [x1, y1] = toCanvas(found.x, found.y);
      const [x2, y2] = toCanvas(found.x + found.w, found.y + found.h);
      c.save();
      c.strokeStyle = '#34d399';
      c.lineWidth = 2.5;
      c.setLineDash([5, 4]);
      c.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.setLineDash([]);
      c.fillStyle = 'rgba(52,211,153,0.95)';
      c.font = '700 12px "JetBrains Mono", Consolas, sans-serif';
      c.fillText(String(found.score ?? 0).slice(0, 5), Math.min(x1, x2), Math.min(y1, y2) - 5);
      c.restore();
    }
    if (mkPickState.mode === 'rect' && mkPickState.start && mkPickState.cur) {
      const [x1, y1] = toCanvas(mkPickState.start.x, mkPickState.start.y);
      const [x2, y2] = toCanvas(mkPickState.cur.x, mkPickState.cur.y);
      c.save();
      c.strokeStyle = '#22d3ee';
      c.lineWidth = 2;
      c.setLineDash([6, 4]);
      c.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.restore();
    }
    if (mkPickState.mode === 'swipe' && mkPickState.start && mkPickState.cur) {
      const [x1, y1] = toCanvas(mkPickState.start.x, mkPickState.start.y);
      const [x2, y2] = toCanvas(mkPickState.cur.x, mkPickState.cur.y);
      c.save();
      c.strokeStyle = '#22d3ee';
      c.lineWidth = 2.5;
      c.setLineDash([7, 5]);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#22d3ee';
      c.beginPath();
      c.arc(x1, y1, 5, 0, Math.PI * 2);
      c.fill();
      const angle = Math.atan2(y2 - y1, x2 - x1);
      c.beginPath();
      c.moveTo(x2, y2);
      c.lineTo(x2 - Math.cos(angle - 0.42) * 11, y2 - Math.sin(angle - 0.42) * 11);
      c.lineTo(x2 - Math.cos(angle + 0.42) * 11, y2 - Math.sin(angle + 0.42) * 11);
      c.closePath();
      c.fill();
      c.restore();
    }
  });

  // ---- 导入录制脚本（10877-11005） -------------------------------------------------
  $('#btnMkMgrImport').addEventListener('click', async () => {
    const arm = mkArm();
    const list = arm ? (await api.scripts.list(arm.uniqueId)).filter((s) => !s.made) : [];
    const sel = $('#mkImportSel');
    sel.innerHTML = '';
    $('#mkImportErr').textContent = '';
    if (!list.length) {
      $('#mkImportErr').textContent = zh() ? '没有可导入的录制脚本' : 'No recorded scripts to import';
    }
    list.forEach((script) => {
      const opt = document.createElement('option');
      opt.value = script.id;
      opt.textContent = script.name + ' (' + script.steps + ')';
      sel.appendChild(opt);
    });
    $('#mkImportModal').classList.add('show');
  });

  $('#mkImportCancel').addEventListener('click', () => $('#mkImportModal').classList.remove('show'));

  $('#mkImportModal').addEventListener('click', (e) => {
    if (e.target.id === 'mkImportModal') $('#mkImportModal').classList.remove('show');
  });

  $('#mkImportOk').addEventListener('click', async () => {
    const id = $('#mkImportSel').value;
    if (!id) return;
    const arm = mkArm();
    const script = await api.scripts.read(arm.uniqueId, id);
    if (!script || !Array.isArray(script.steps)) return;
    if (state.mk.making) stopMaking();
    const steps = [];
    script.steps.forEach((rec) => {
      if (rec.swipe) {
        steps.push({
          sid: mkSid(),
          type: 'swipe',
          x: rec.x,
          y: rec.y,
          x2: rec.x2,
          y2: rec.y2,
          dur: rec.dur || 500,
          delay: rec.delay || 0,
        });
      } else if (rec.dbl) {
        steps.push({ sid: mkSid(), type: 'tap', x: rec.x, y: rec.y, delay: rec.delay || 0 });
        steps.push({ sid: mkSid(), type: 'tap', x: rec.x, y: rec.y, delay: 120 });
      } else {
        steps.push({ sid: mkSid(), type: 'tap', x: rec.x, y: rec.y, delay: rec.delay || 0 });
      }
    });
    state.mk.steps = steps;
    state.mk.editingId = null;
    $('#mkName').value = script.name + '_mk';
    $('#mkImportModal').classList.remove('show');
    renderSteps();
    updateMkUi();
    mkLog('ok', (zh() ? '已导入' : 'imported') + ' ' + steps.length + ' ' + (zh() ? '步' : 'steps') + ' ← ' + script.name);
    toast(zh() ? '导入成功：' + steps.length + ' 步' : 'Imported ' + steps.length + ' steps', 'ok', 2600);
  });

  // ---- 多机位 / 多脚本执行（11006-11156） ------------------------------------------
  $('#btnMkRunExec').addEventListener('click', async () => {
    if (!requireConnected()) return;
    if (state.mkRunning || state.mk.making) return;
    const arm = mkArm();
    const slots = [...state.mkRunSlots].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
    );
    const ids = state.mkScriptsCache.map((s) => s.id).filter((id) => state.mkRunScripts.has(id));
    if (!slots.length) {
      toast(zh() ? '请勾选至少一个机位' : 'Select at least one slot', 'warn');
      return;
    }
    if (!ids.length) {
      toast(zh() ? '请勾选至少一个脚本' : 'Select at least one script', 'warn');
      return;
    }
    const scripts = [];
    for (const id of ids) {
      const script = await api.scripts.read(arm.uniqueId, id);
      if (script && Array.isArray(script.steps) && script.steps.length) {
        if (script.resW && (script.resW !== state.resW || script.resH !== state.resH)) {
          mkLog(
            'warn',
            zh()
              ? '⚠ ' + script.name + ' 落盘分辨率 ' + script.resW + '×' + script.resH + ' ≠ 当前 ' + state.resW + '×' + state.resH + '，找图模板可能失配'
              : '⚠ ' + script.name + ' saved ' + script.resW + '×' + script.resH + ' ≠ current ' + state.resW + '×' + state.resH + ' — templates may drift'
          );
        }
        scripts.push(script);
      }
    }
    if (!scripts.length) {
      toast(zh() ? '脚本为空' : 'Selected scripts are empty', 'warn');
      return;
    }
    state._mkMulti = slots.length > 1;
    state.mkRunning = true;
    state.mkCancel = false;
    $('#btnMkRunExec').disabled = true;
    $('#btnMkRunAbort').disabled = false;
    const origSlot = state.slot;
    let aborted = false;
    let failed = false;
    try {
      await api.arm.call('resume', {});
      for (const slot of slots) {
        if (state.mkCancel) {
          aborted = true;
          break;
        }
        state.cfg = await api.phones.reload(arm.uniqueId, slot);
        state.slot = slot;
        state.mkSlotsSel = String(slot);
        renderRecSlots();
        mkRenderSlots();
        const centre = state.cfg && state.cfg['图像中心'];
        if (Array.isArray(centre) && (centre[0] > 0 || centre[1] > 0)) {
          await api.arm.call('move', { x: centre[0], y: centre[1] });
        }
        for (const script of scripts) {
          if (state.mkCancel) {
            aborted = true;
            break;
          }
          mkLog('info', zh() ? '▶ 机位 #' + slot + ' · ' + script.name : '▶ slot #' + slot + ' · ' + script.name);
          ensureStepIds(script.steps);
          try {
            const result = await App.mkexec.execSteps(script.steps, mkOpts());
            if (result.aborted) {
              aborted = true;
              mkLog('warn', zh() ? '执行已中止' : 'execution aborted');
              break;
            }
            if (result.error) {
              failed = true;
              mkLog('error', '✗ ' + script.name + ': ' + result.error);
              break;
            }
            mkLog('ok', zh() ? '✓ ' + script.name + ' 完成' : '✓ ' + script.name + ' done');
          } catch (err) {
            failed = true;
            mkLog('error', '✗ ' + script.name + ': ' + (err && err.message));
            break;
          }
          await api.arm.call('centre', {});
        }
        if (aborted || failed) break;
      }
    } catch (err) {
      failed = true;
      mkLog('error', err.message);
    } finally {
      state.mkRunning = false;
      state.mkCancel = false;
      state._mkMulti = false;
      mkHighlight(null);
      if (origSlot) {
        try {
          state.cfg = await api.phones.reload(arm.uniqueId, origSlot);
          state.slot = origSlot;
          state.mkSlotsSel = String(origSlot);
          renderRecSlots();
          mkRenderSlots();
        } catch (e) {}
      }
      $('#btnMkRunExec').disabled = false;
      $('#btnMkRunAbort').disabled = true;
      mkLog(
        aborted ? 'warn' : failed ? 'error' : 'ok',
        aborted
          ? zh()
            ? '执行已中止'
            : 'aborted'
          : failed
            ? zh()
              ? '执行失败'
              : 'failed'
            : zh()
              ? '全部执行完成'
              : 'all done'
      );
    }
  });

  $('#btnMkRunAbort').addEventListener('click', async () => {
    state.mkCancel = true;
    await api.arm.call('stop', {});
    mkLog('warn', zh() ? '正在中止…' : 'aborting…');
  });

  // record 页机位行重绘（新版未导出该函数 → 可选调用）
  function renderRecSlots() {
    const page = App.pages && App.pages.get && App.pages.get('record');
    if (page && typeof page.renderRecSlots === 'function') page.renderRecSlots();
  }

  // ---- 运行按钮态（11170-11196） ---------------------------------------------------
  function mkSetRunUi(on) {
    state.mkRunning = on;
    state.mkCancel = !on ? false : state.mkCancel;
    const runAll = $('#btnMkRunAll');
    const stopRun = $('#btnMkStopRun');
    if (runAll) runAll.style.display = on ? 'none' : '';
    if (stopRun) stopRun.style.display = on ? '' : 'none';
    if (runAll) runAll.disabled = on || !state.mk.steps.length;
    if (on) renderSteps();
  }

  // ---- 运行当前步骤树全部（11197-11255） -------------------------------------------
  async function mkRunAllSteps() {
    if (!requireConnected()) return;
    if (state.mkRunning || state.mk.making) return;
    const steps = getSteps();
    if (!steps.length) {
      toast(zh() ? '没有步骤' : 'No steps', 'warn');
      return;
    }
    mkSetRunUi(true);
    let aborted = false;
    let failed = false;
    try {
      await api.arm.call('resume', {});
      mkLog('info', (zh() ? '▶ 运行全部 ' : '▶ run all ') + steps.length + (zh() ? ' 步' : ' steps'));
      try {
        const result = await App.mkexec.execSteps(steps, mkOpts());
        if (result.aborted) {
          aborted = true;
          mkLog('warn', zh() ? '已中止' : 'aborted');
        } else if (result.error) {
          failed = true;
          mkLog('error', '✗ ' + result.error);
        }
      } catch (err) {
        if (err && err.name === 'MKAbort') {
          aborted = true;
          mkLog('warn', zh() ? '已中止' : 'aborted');
        } else {
          failed = true;
          mkLog('error', '✗ ' + (err && err.message));
        }
      }
    } catch (err) {
      failed = true;
      mkLog('error', err.message);
    } finally {
      try {
        await api.arm.call('centre', {});
      } catch (e) {}
      mkSetRunUi(false);
      mkHighlight(null);
      mkLog(
        aborted ? 'warn' : failed ? 'error' : 'ok',
        aborted
          ? zh()
            ? '已中止'
            : 'aborted'
          : failed
            ? zh()
              ? '执行失败'
              : 'failed'
            : zh()
              ? '全部完成'
              : 'all done'
      );
    }
  }

  // ---- 运行单步（11256-11306） -----------------------------------------------------
  async function mkRunSingleStep(stepOrIndex) {
    if (!requireConnected()) return;
    if (state.mkRunning || state.mk.making) return;
    const steps = getSteps();
    const step = typeof stepOrIndex === 'number' ? steps[stepOrIndex] : stepOrIndex;
    if (!step) return;
    mkSetRunUi(true);
    let aborted = false;
    let failed = false;
    try {
      await api.arm.call('resume', {});
      mkLog(
        'info',
        (zh() ? '▶ 单步执行' : '▶ run step') + ': ' + mkTypeLabel(step.type) + ' ' + mkSummary(step)
      );
      mkHighlight(step.sid);
      try {
        await App.mkexec.execStep(step, mkOpts());
      } catch (err) {
        if (err && err.name === 'MKAbort') {
          aborted = true;
          mkLog('warn', zh() ? '已中止' : 'aborted');
        } else {
          failed = true;
          mkLog('error', '✗ ' + (err && err.message));
        }
      }
    } catch (err) {
      failed = true;
      mkLog('error', err.message);
    } finally {
      try {
        await api.arm.call('centre', {});
      } catch (e) {}
      mkSetRunUi(false);
      mkHighlight(null);
      mkLog(
        aborted ? 'warn' : failed ? 'error' : 'ok',
        aborted
          ? zh()
            ? '已中止'
            : 'aborted'
          : failed
            ? zh()
              ? '执行失败'
              : 'failed'
            : zh()
              ? '单步完成'
              : 'step done'
      );
    }
  }

  $('#btnMkRunAll').addEventListener('click', mkRunAllSteps);

  $('#btnMkStopRun').addEventListener('click', async () => {
    state.mkCancel = true;
    await api.arm.call('stop', {});
    mkLog('warn', zh() ? '正在停止…' : 'stopping…');
  });

  // ---- 页面刷新（11320-11326） -----------------------------------------------------
  async function refreshMakerPage() {
    mkRenderSlots();
    await mkRenderRunSlots();
    await mkRenderScriptList();
    updateMkUi();
    renderSteps();
  }

  // ---- 对外契约（mkeditor 调用） ----------------------------------------------------
  App.maker = {
    pickPoint: mkPickPoint,
    pickRect: mkPickRect,
    pickSwipe: mkPickSwipe,
    captureTemplate: mkCaptureTemplate,
    highlight: mkHighlight,
    log: mkLog,
    // 供 mkeditor 步骤行「▶」/页面按钮复用
    runStep: mkRunSingleStep,
    runAllSteps: mkRunAllSteps,
    addStep(type) {
      if (App.mkeditor && typeof App.mkeditor.addStep === 'function') return App.mkeditor.addStep(type);
      return null;
    },
  };

  // ---- 页面注册 --------------------------------------------------------------------
  App.pages.register('maker', {
    onShow() {
      refreshMakerPage();
    },
    onConnected() {
      refreshMakerPage();
    },
    onLang() {
      mkRenderSlots();
      mkRenderRunSlots();
      mkRenderScriptList();
      updateMkUi();
      renderSteps();
      App.camera.applyMakerOrientation();
    },
  });

  // 初始化方向（底稿 mkLandscape 来自 localStorage；camera 加载时该值尚不存在）
  App.camera.applyMakerOrientation();
})();
