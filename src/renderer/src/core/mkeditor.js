/**
 * core/mkeditor.js — 制作页（Maker）步骤编辑器：步骤数据模型 / 步骤表单 / 步骤树渲染 / 增删改排序。
 *
 * 行为等价复刻自 app.decoded.js 的 8442-10080 区段（不包含页面装配、画布、机位、脚本列表、运行按钮）：
 *   mkTypeLabel / MK_TYPE_CLS / mkSummary            (8442-8596)
 *   mkCountSteps / mkRenderSteps / mkStepRow          (8597-8835)
 *   mkNewStep                                        (8836-8971)
 *   mfField / mfNum / mfText / mfTextarea / mfSel /
 *   mfChk / mfOnTimeoutGroup / mfPairPick /
 *   mfSwipePick / mfRectPick / mfTplCapture /
 *   mfCondBuilder                                    (8976-9738)
 *   mkBuildForm                                      (9739-9945)
 *   mkOpenStepModal / mkStepCancel / mkStepOk         (9946-10057)
 *   #mkAddGrid .btn（data-mkadd）点击                (10058-10080)
 *
 * 与原版差异（均为跨文件接口适配，不改语义/文案/时序）：
 *   1. 全局 mkPickPoint / mkPickRect / mkPickSwipe / mkCaptureTemplate 改为
 *      App.maker.pickPoint / pickRect / pickSwipe / captureTemplate（运行时查找，缺失时 toast）。
 *   2. mkRenderSteps 末尾的 updateMkUi()（页面级刷新）与 mkStepRow 的「▶ 运行此步」按钮
 *      属于 pages/maker.js 的运行/页面职责，本文件不实现（渲染仅含序号/类型/摘要/增子/编辑/上下移/删除）。
 *   3. 目标定位由底稿的 (step, isNew, parentArr) 三元组改为 target 对象（见下），语义一一对应。
 *   4. 底稿对 #mkStepCancel/#mkStepOk/#mkAddGrid 的事件绑定为无条件绑定，这里全部补 if (el) 防护。
 *
 * target 结构（App.mkeditor 公开 API 统一使用）：
 *   { step, arr, index, isNew? }   —— step 为步骤对象，arr 为它所在的数组引用，index 为下标；
 *   或 { parent, key }             —— 插入块内（key: 'then' | 'else' | 'body' | 'elseSteps'）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;

  const state = App.state;
  if (!state.mk) {
    // 等价 app.decoded.js 7321-7330 的 Object.assign(state, { mk: {...} })
    state.mk = {
      making: false,
      steps: [],
      pending: null,
      timer: null,
      startedAt: 0,
      lastTs: 0,
      editingId: null,
    };
  }
  if (!Array.isArray(state.mk.steps)) state.mk.steps = [];

  const zh = () => App.i18n.lang === 'zh';

  /** 运行时查找 App.maker 上的能力（页面尚未加载时给出提示而非抛错）。 */
  function makerApi(name) {
    const m = window.App.maker;
    const fn = m && m[name];
    if (typeof fn !== 'function') {
      toast(zh() ? '制作页面尚未就绪' : 'Maker page is not ready', 'warn');
      return null;
    }
    return fn.bind(m);
  }

  // ===== sid / 类型标签 / 摘要（mkSid / mkTypeLabel / MK_TYPE_CLS / mkSummary）=========
  let mkSidSeq = 0;
  function mkSid() {
    return 's' + Date.now().toString(36) + (mkSidSeq++).toString(36);
  }

  function mkTypeLabel(type) {
    const zhMap = {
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
    const enMap = {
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
    return (zh() ? zhMap : enMap)[type] || type;
  }

  const MK_TYPE_CLS = {
    tap: 't-act',
    longPress: 't-act',
    swipe: 't-act',
    inputText: 't-act',
    navKey: 't-act',
    wait: 't-wait',
    findImg: 't-vision',
    findText: 't-vision',
    aiAction: 't-vision',
    if: 't-ctrl',
    loop: 't-ctrl',
    setVar: 't-ctrl',
  };

  function mkSummary(step) {
    const z = zh();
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
            ? (z ? ' · 重试×' : ' · retry×') + (Number(step.loopCount) || 1)
            : '';
        return (z ? '相似度' : 'sim') + ' ≥ ' + (Number(step.threshold) || 0.85) +
          (step.tapFound ? (z ? ' · 命中点击' : ' · tap') : '') + retry;
      }
      case 'findText': {
        const onTimeout = step.onTimeout || 'skip';
        const retry =
          onTimeout === 'loop'
            ? (z ? ' · 重试×' : ' · retry×') + (Number(step.loopCount) || 1)
            : '';
        return '"' + String(step.text || '').slice(0, 14) + '"' +
          (step.tapFound ? (z ? ' · 命中点击' : ' · tap') : '') + retry;
      }
      case 'aiAction':
        if (z) {
          return '目标：' + String(step.goal || '').slice(0, 24) +
            (Number(step.maxTurns) ? ' · ≤' + step.maxTurns + '轮' : '');
        }
        return 'goal: "' + String(step.goal || '').slice(0, 24) + '"' +
          (Number(step.maxTurns) ? ' · ≤' + step.maxTurns + ' turns' : '');
      case 'if': {
        const cond = step.cond || {};
        if (cond.kind === 'img') {
          return z
            ? '图片出现? 相似度 ≥ ' + (Number(cond.threshold) || 0.85)
            : 'image visible? sim ≥ ' + (Number(cond.threshold) || 0.85);
        }
        if (cond.kind === 'text') {
          return z
            ? '文字"' + String(cond.text || '').slice(0, 12) + '"出现?'
            : 'text "' + String(cond.text || '').slice(0, 12) + '"?';
        }
        return (cond.name || '?') + ' ' + (cond.op || 'eq') + ' ' + (cond.value ?? '?');
      }
      case 'loop':
        if (step.countVar) {
          return '×$' + step.countVar;
        }
        return '×' + (Number(step.count) || 0) +
          (Number(step.intervalMs) ? ' · ' + Number(step.intervalMs) + 'ms' : '');
      case 'setVar':
        return (step.name || '?') + ' = ' + (step.value ?? '');
      default:
        return '';
    }
  }

  function mkCountSteps(steps) {
    return (steps || []).reduce(
      (acc, s) =>
        acc + 1 +
        mkCountSteps(s.then) +
        mkCountSteps(s.else) +
        mkCountSteps(s.body),
      0
    );
  }

  // ===== 新步骤默认值（mkNewStep 8836-8971）====================================
  function mkNewStep(type) {
    const cx = Math.round(state.resW / 2);
    const cy = Math.round(state.resH / 2);
    const base = { sid: mkSid(), type };
    switch (type) {
      case 'tap':
        return { ...base, x: cx, y: cy, delay: 300 };
      case 'longPress':
        return { ...base, x: cx, y: cy, pressMs: 800, delay: 300 };
      case 'swipe':
        return {
          ...base,
          x: cx,
          y: Math.round(state.resH * 0.6),
          x2: cx,
          y2: Math.round(state.resH * 0.3),
          dur: 500,
          delay: 300,
        };
      case 'inputText':
        return { ...base, text: '', switchNum: true, delay: 300 };
      case 'navKey':
        return { ...base, field: 'back', delay: 300 };
      case 'wait':
        return { ...base, ms: 1000 };
      case 'findImg':
        return {
          ...base,
          tpl: '',
          threshold: 0.85,
          region: null,
          timeoutMs: 5000,
          pollMs: 800,
          onTimeout: 'skip',
          loopCount: 1,
          loopEnd: 'skip',
          elseSteps: [],
          tapFound: true,
          saveVar: '',
          delay: 300,
        };
      case 'findText':
        return {
          ...base,
          text: '',
          exact: false,
          region: null,
          timeoutMs: 5000,
          pollMs: 800,
          onTimeout: 'skip',
          loopCount: 1,
          loopEnd: 'skip',
          elseSteps: [],
          tapFound: true,
          saveVar: '',
          delay: 300,
        };
      case 'if':
        return {
          ...base,
          cond: {
            kind: 'img',
            tpl: '',
            threshold: 0.85,
            region: null,
            timeoutMs: 2000,
            text: '',
            exact: false,
            name: '',
            op: 'eq',
            value: '',
          },
          then: [],
          else: [],
        };
      case 'loop':
        return { ...base, count: 3, countVar: '', intervalMs: 500, body: [] };
      case 'setVar':
        return { ...base, name: '', value: '' };
      case 'aiAction':
        return { ...base, goal: '', maxTurns: 8, delay: 300 };
      default:
        return base;
    }
  }

  // ===== 弹窗状态（mkModalStep / mkModalIsNew / mkModalParentArr / mkFormReaders）=====
  let mkModalStep = null;
  let mkModalIsNew = false;
  let mkModalParentArr = null;
  let mkFormReaders = [];

  // ===== 表单控件（mfField / mfNum / mfText / mfTextarea / mfSel / mfChk）=========
  function mfField(label, control, full) {
    const wrap = document.createElement('label');
    if (full) wrap.classList.add('full');
    const span = document.createElement('span');
    span.textContent = label;
    wrap.appendChild(span);
    wrap.appendChild(control);
    return wrap;
  }

  function mfNum(obj, key, opts = {}) {
    const input = document.createElement('input');
    input.type = 'number';
    input.value = obj[key] ?? opts.def ?? '';
    if (opts.step !== undefined) input.step = opts.step;
    if (opts.min !== undefined) input.min = opts.min;
    if (opts.max !== undefined) input.max = opts.max;
    mkFormReaders.push({
      read: () => {
        const v = parseFloat(input.value);
        obj[key] = Number.isFinite(v) ? v : (opts.def ?? 0);
      },
    });
    return input;
  }

  function mfText(obj, key, opts = {}) {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = obj[key] ?? '';
    if (opts.ph) input.placeholder = opts.ph;
    mkFormReaders.push({
      read: () => {
        obj[key] = input.value;
      },
    });
    return input;
  }

  function mfTextarea(obj, key) {
    const ta = document.createElement('textarea');
    ta.rows = 2;
    ta.value = obj[key] ?? '';
    mkFormReaders.push({
      read: () => {
        obj[key] = ta.value;
      },
    });
    return ta;
  }

  function mfSel(obj, key, options) {
    const sel = document.createElement('select');
    options.forEach(([value, label]) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      sel.appendChild(opt);
    });
    sel.value = obj[key] ?? options[0][0];
    mkFormReaders.push({
      read: () => {
        obj[key] = sel.value;
      },
    });
    return sel;
  }

  function mfChk(obj, key, label) {
    const wrap = document.createElement('label');
    wrap.className = 'mk-chk';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = obj[key] !== false && obj[key] !== undefined ? !!obj[key] : false;
    const span = document.createElement('span');
    span.textContent = label;
    wrap.appendChild(input);
    wrap.appendChild(span);
    mkFormReaders.push({
      read: () => {
        obj[key] = input.checked;
      },
    });
    return wrap;
  }

  // ===== 超时 + 循环重试 + 二级步骤（mfOnTimeoutGroup 9125-9421）===============
  function mfOnTimeoutGroup(step) {
    const z = zh();
    const group = document.createElement('div');
    group.className = 'full';

    const headRow = document.createElement('label');
    headRow.className = '';
    const headText = document.createElement('span');
    headText.textContent = z ? '找不到时' : 'On timeout';
    headText.style.fontSize = '11.5px';
    headText.style.color = 'var(--muted)';

    const selTimeout = document.createElement('select');
    [
      ['skip', z ? '跳过继续' : 'skip'],
      ['abort', z ? '终止脚本' : 'abort'],
      ['loop', z ? '循环重试（执行二级步骤后再找）' : 'retry loop (run fallback then re-find)'],
    ].forEach(([value, label]) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      selTimeout.appendChild(opt);
    });
    selTimeout.value = step.onTimeout || 'skip';
    mkFormReaders.push({
      read: () => {
        step.onTimeout = selTimeout.value;
      },
    });

    const sub = document.createElement('div');
    sub.className = 'mk-cond-sub';

    const countInput = document.createElement('input');
    countInput.type = 'number';
    countInput.step = '1';
    countInput.min = '1';
    countInput.max = '999';
    countInput.value = step.loopCount ?? 1;
    mkFormReaders.push({
      read: () => {
        step.loopCount = Math.max(1, Math.round(Number(countInput.value) || 1));
      },
    });

    const selLoopEnd = document.createElement('select');
    [
      ['skip', z ? '重试结束后继续' : 'skip after retries'],
      ['abort', z ? '重试结束后终止' : 'abort after retries'],
    ].forEach(([value, label]) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      selLoopEnd.appendChild(opt);
    });
    selLoopEnd.value = step.loopEnd || 'skip';
    mkFormReaders.push({
      read: () => {
        step.loopEnd = selLoopEnd.value;
      },
    });

    const countLabel = document.createElement('label');
    countLabel.textContent = z ? '重试次数' : 'Retry count';
    countLabel.appendChild(countInput);

    const endLabel = document.createElement('label');
    endLabel.textContent = z ? '重试结束后' : 'After retries';
    endLabel.appendChild(selLoopEnd);

    sub.appendChild(countLabel);
    sub.appendChild(endLabel);

    const hint = document.createElement('div');
    hint.className = 'full';
    hint.style.cssText =
      'grid-column:1/-1;font-size:11px;color:var(--muted);line-height:1.5;padding:2px 0;';
    hint.innerHTML = z
      ? '🔁 循环范围：仅重复<b>本找图步骤</b> → 找不到 → 执行下方二级步骤 → 重新找图。找到即跳出，继续主流程后续步骤。'
      : '🔁 Loop scope: repeats <b>this find step</b> only → not found → run fallback steps → re-find. Break on found, continue main flow.';
    sub.appendChild(hint);

    const fbWrap = document.createElement('div');
    fbWrap.className = 'full';
    fbWrap.style.cssText =
      'grid-column:1/-1;border-top:1px dashed var(--stroke-strong);padding-top:10px;';

    const fbHead = document.createElement('div');
    fbHead.style.cssText =
      'display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;';
    const fbTitle = document.createElement('span');
    fbTitle.style.cssText = 'font-size:11.5px;color:var(--muted);';
    const btnAdd = document.createElement('button');
    btnAdd.type = 'button';
    btnAdd.className = 'btn xs ms-add-child';
    btnAdd.textContent = z ? '+ 添加二级步骤' : '+ Add fallback step';
    btnAdd.style.cssText = 'padding:3px 10px;font-size:11px;';
    fbHead.appendChild(fbTitle);
    fbHead.appendChild(btnAdd);

    const fbList = document.createElement('div');
    fbList.style.cssText =
      'display:flex;flex-direction:column;gap:3px;max-height:110px;overflow-y:auto;';

    fbWrap.appendChild(fbHead);
    fbWrap.appendChild(fbList);
    sub.appendChild(fbWrap);

    const renderFallback = () => {
      const arr = Array.isArray(step.elseSteps) ? step.elseSteps : [];
      fbTitle.textContent = z
        ? '找不到时执行的二级步骤（' + arr.length + '）'
        : 'Fallback steps on not-found (' + arr.length + ')';
      fbList.innerHTML = '';
      if (!arr.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:11px;color:var(--muted);font-style:italic;padding:4px 0;';
        empty.textContent = z
          ? '（暂无二级步骤，点右侧按钮添加）'
          : '(no fallback steps yet, click + to add)';
        fbList.appendChild(empty);
      } else {
        arr.forEach((child, idx) => {
          const row = document.createElement('div');
          row.style.cssText =
            'display:flex;align-items:center;gap:6px;font-size:11.5px;padding:3px 6px;border-radius:6px;background:rgba(18,24,38,.5);';
          const typ = document.createElement('span');
          typ.className = 'ms-type ' + (MK_TYPE_CLS[child.type] || 't-act');
          typ.textContent = mkTypeLabel(child.type);
          const sum = document.createElement('span');
          sum.className = 'ms-sum';
          sum.style.flex = '1';
          sum.textContent = mkSummary(child);

          const btnEdit = document.createElement('button');
          btnEdit.type = 'button';
          btnEdit.className = 'btn ghost';
          btnEdit.style.cssText = 'height:20px;padding:0 6px;font-size:11px;';
          btnEdit.textContent = '✎';
          btnEdit.title = z ? '编辑' : 'edit';
          btnEdit.addEventListener('click', () => {
            mkFormReaders.forEach((r) => {
              try {
                r.read();
              } catch (e) {}
            });
            renderSteps();
            openStepEditor({ step: child, arr, index: idx });
          });

          const btnDel = document.createElement('button');
          btnDel.type = 'button';
          btnDel.className = 'btn ghost';
          btnDel.style.cssText = 'height:20px;padding:0 6px;font-size:11px;color:#ff8296;';
          btnDel.textContent = '✕';
          btnDel.title = z ? '删除' : 'delete';
          btnDel.addEventListener('click', () => {
            arr.splice(idx, 1);
            renderFallback();
            renderSteps();
          });

          row.appendChild(typ);
          row.appendChild(sum);
          row.appendChild(btnEdit);
          row.appendChild(btnDel);
          fbList.appendChild(row);
        });
      }
    };

    btnAdd.addEventListener('click', () => {
      if (!mkEditGuard()) return;
      mkFormReaders.forEach((r) => {
        try {
          r.read();
        } catch (e) {}
      });
      if (!Array.isArray(step.elseSteps)) step.elseSteps = [];
      const child = mkNewStep('tap');
      step.elseSteps.push(child);
      renderFallback();
      renderSteps();
      openStepEditor({ step: child, arr: step.elseSteps, index: step.elseSteps.length - 1, isNew: true });
    });

    const syncSub = () => {
      sub.style.display = selTimeout.value === 'loop' ? '' : 'none';
      if (selTimeout.value === 'loop') renderFallback();
    };
    selTimeout.addEventListener('change', syncSub);

    headRow.appendChild(headText);
    headRow.appendChild(selTimeout);
    group.appendChild(headRow);
    group.appendChild(sub);
    syncSub();
    return group;
  }

  // ===== 画面取点 / 拖选滑动 / 拖选区域 / 截模板（mfPairPick/mfSwipePick/mfRectPick/mfTplCapture）===
  function mfPairPick(label, entries) {
    const z = zh();
    const wrap = document.createElement('div');
    wrap.className = 'mk-inline full';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn ghost';
    btn.textContent = label;
    btn.addEventListener('click', async () => {
      const pick = makerApi('pickPoint');
      if (!pick) return;
      const pt = await pick(z ? '点击画面取点（Esc 取消）' : 'Click the feed to pick (Esc to cancel)');
      if (!pt) return;
      entries.forEach((e) => {
        e.obj[e.key] = e.isY ? pt.y : pt.x;
        e.el.value = e.obj[e.key];
      });
    });
    wrap.appendChild(btn);
    return wrap;
  }

  function mfSwipePick(step, inputs) {
    const z = zh();
    const wrap = document.createElement('div');
    wrap.className = 'mk-inline full';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn primary';
    btn.textContent = z ? '⟿ 拖选滑动路径' : '⟿ Drag swipe path';
    const sum = document.createElement('span');
    sum.className = 'ms-sum';
    const refresh = () => {
      sum.textContent =
        '(' + (Math.round(step.x) || 0) + ',' + (Math.round(step.y) || 0) + ') → (' +
        (Math.round(step.x2) || 0) + ',' + (Math.round(step.y2) || 0) + ') px';
    };
    refresh();
    btn.addEventListener('click', async () => {
      const pick = makerApi('pickSwipe');
      if (!pick) return;
      const sw = await pick(
        z ? '在画面上从起点按住拖到终点（Esc 取消）'
          : 'Drag on the feed from start to end (Esc to cancel)'
      );
      if (!sw) return;
      step.x = sw.x;
      step.y = sw.y;
      step.x2 = sw.x2;
      step.y2 = sw.y2;
      [sw.x, sw.y, sw.x2, sw.y2].forEach((v, i) => {
        if (inputs[i]) inputs[i].value = v;
      });
      refresh();
      toast(
        z
          ? '滑动路径已设定 (' + sw.x + ',' + sw.y + ')→(' + sw.x2 + ',' + sw.y2 + ')'
          : 'swipe set (' + sw.x + ',' + sw.y + ')→(' + sw.x2 + ',' + sw.y2 + ')',
        'ok',
        2200
      );
    });
    wrap.appendChild(btn);
    wrap.appendChild(sum);
    return wrap;
  }

  function mfRectPick(step) {
    const z = zh();
    const wrap = document.createElement('div');
    wrap.className = 'mk-inline full';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn ghost';
    btn.textContent = z ? '⌗ 拖选区域' : '⌗ Drag region';
    const sum = document.createElement('span');
    sum.className = 'ms-sum';
    const refresh = () => {
      sum.textContent =
        Array.isArray(step.region) && step.region[2] > 0
          ? '[' + step.region.join(', ') + '] px'
          : z
            ? '全帧搜索'
            : 'full frame';
    };
    refresh();
    btn.addEventListener('click', async () => {
      const pick = makerApi('pickRect');
      if (!pick) return;
      const rect = await pick(
        z ? '拖选搜索区域（松开生效，Esc 取消）' : 'Drag a search region (Esc to cancel)'
      );
      if (rect && rect.w >= 8 && rect.h >= 8) {
        step.region = [rect.x, rect.y, rect.w, rect.h];
      } else if (rect) {
        toast(z ? '框太小（≥8px）' : 'Box too small (≥8px)', 'warn');
      }
      refresh();
    });
    const btnClear = document.createElement('button');
    btnClear.type = 'button';
    btnClear.className = 'btn ghost';
    btnClear.textContent = z ? '清除' : 'Clear';
    btnClear.addEventListener('click', () => {
      step.region = null;
      refresh();
    });
    wrap.appendChild(btn);
    wrap.appendChild(btnClear);
    wrap.appendChild(sum);
    return wrap;
  }

  function mfTplCapture(step) {
    const z = zh();
    const wrap = document.createElement('div');
    wrap.className = 'mk-inline full';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn primary';
    btn.textContent = z ? '⬚ 截模板' : '⬚ Capture template';
    const img = document.createElement('img');
    img.className = 'ms-tpl';
    img.style.height = '34px';
    img.style.width = '34px';
    if (step.tpl) {
      img.src = step.tpl;
    } else {
      img.style.display = 'none';
    }
    const sum = document.createElement('span');
    sum.className = 'ms-sum';
    const refresh = () => {
      sum.textContent = step.tpl
        ? z
          ? '已截取模板'
          : 'template ready'
        : z
          ? '未截取（建议 60-140px 小图）'
          : 'no template (60-140px recommended)';
    };
    refresh();
    btn.addEventListener('click', async () => {
      const pick = makerApi('pickRect');
      if (!pick) return;
      const rect = await pick(
        z ? '拖框截取模板小图（60-140px，Esc 取消）'
          : 'Drag a box to capture the template (60-140px)'
      );
      if (rect && rect.w >= 8 && rect.h >= 8) {
        const cap = makerApi('captureTemplate');
        if (!cap) return;
        const dataUrl = await cap(rect);
        if (dataUrl) {
          step.tpl = dataUrl;
          img.src = dataUrl;
          img.style.display = '';
          refresh();
          toast(
            z
              ? '模板已截取 ' + rect.w + '×' + rect.h + ' px'
              : 'template captured ' + rect.w + '×' + rect.h + ' px',
            'ok',
            2200
          );
        }
      } else if (rect) {
        toast(z ? '框太小（≥8px）' : 'Box too small (≥8px)', 'warn');
      }
    });
    wrap.appendChild(btn);
    wrap.appendChild(img);
    wrap.appendChild(sum);
    return wrap;
  }

  // ===== 条件构造器（mfCondBuilder 9663-9738）===================================
  function mfCondBuilder(step) {
    const z = zh();
    const wrap = document.createElement('div');
    wrap.className = 'full';
    const cond = step.cond;
    const selKind = mfSel(cond, 'kind', [
      ['img', z ? '找图片（A 图出现?）' : 'image (A visible?)'],
      ['text', z ? '找文字（文字出现?）' : 'text (visible?)'],
      ['var', z ? '变量比较' : 'variable compare'],
    ]);
    const body = document.createElement('div');
    body.className = 'full mk-cond-sub';

    const rebuild = () => {
      body.innerHTML = '';
      const kind = cond.kind;
      if (kind === 'img') {
        body.appendChild(mfTplCapture(cond));
        body.appendChild(
          mfField(
            z ? '相似度阈值' : 'Similarity',
            mfNum(cond, 'threshold', { def: 0.85, step: 0.01, min: 0.1, max: 0.99 })
          )
        );
        body.appendChild(mfRectPick(cond));
        body.appendChild(
          mfField(
            z ? '判定超时 (ms)' : 'Timeout (ms)',
            mfNum(cond, 'timeoutMs', { def: 2000, step: 200, min: 200 })
          )
        );
      } else if (kind === 'text') {
        body.appendChild(mfField(z ? '查找文字' : 'Text', mfText(cond, 'text'), true));
        body.appendChild(mfChk(cond, 'exact', z ? '全等匹配（默认包含）' : 'exact match (default: contains)'));
        body.appendChild(mfRectPick(cond));
        body.appendChild(
          mfField(
            z ? '判定超时 (ms)' : 'Timeout (ms)',
            mfNum(cond, 'timeoutMs', { def: 2000, step: 200, min: 200 })
          )
        );
      } else {
        body.appendChild(mfField(z ? '变量名' : 'Variable', mfText(cond, 'name', { ph: 'var' })));
        body.appendChild(
          mfField(
            z ? '比较' : 'Operator',
            mfSel(cond, 'op', [
              ['eq', '=='],
              ['ne', '!='],
              ['gt', '>'],
              ['lt', '<'],
              ['ge', '≥'],
              ['le', '≤'],
            ])
          )
        );
        body.appendChild(mfField(z ? '比较值' : 'Value', mfText(cond, 'value')));
      }
    };
    selKind.addEventListener('change', rebuild);
    wrap.appendChild(mfField(z ? '条件类型' : 'Condition', selKind, false));
    wrap.appendChild(body);
    rebuild();
    return wrap;
  }

  // ===== 步骤表单（mkBuildForm 9739-9945）=======================================
  function mkBuildForm(step) {
    mkFormReaders = [];
    const form = $('#mkStepForm');
    if (!form) return;
    form.innerHTML = '';
    const z = zh();
    const addField = (label, control, full) => form.appendChild(mfField(label, control, full));
    const addDelay = () =>
      addField(
        z ? '步骤前延时 (ms)' : 'Delay before (ms)',
        mfNum(step, 'delay', { def: 0, step: 50, min: 0 })
      );

    if (step.type === 'tap' || step.type === 'longPress') {
      const xInput = mfNum(step, 'x', { step: 1 });
      const yInput = mfNum(step, 'y', { step: 1 });
      form.appendChild(
        mfPairPick(z ? '⌖ 画面取点' : '⌖ Pick point', [
          { obj: step, key: 'x', el: xInput },
          { obj: step, key: 'y', el: yInput, isY: true },
        ])
      );
      addField('X (px)', xInput);
      addField('Y (px)', yInput);
      if (step.type === 'longPress') {
        addField(
          z ? '长按时长 (ms)' : 'Press duration (ms)',
          mfNum(step, 'pressMs', { def: 800, step: 50, min: 100, max: 10000 })
        );
      }
      addDelay();
    } else if (step.type === 'swipe') {
      const xInput = mfNum(step, 'x', { step: 1 });
      const yInput = mfNum(step, 'y', { step: 1 });
      const x2Input = mfNum(step, 'x2', { step: 1 });
      const y2Input = mfNum(step, 'y2', { step: 1 });
      form.appendChild(mfSwipePick(step, [xInput, yInput, x2Input, y2Input]));
      addField(z ? '起点 X (px)' : 'Start X (px)', xInput);
      addField(z ? '起点 Y (px)' : 'Start Y (px)', yInput);
      addField(z ? '终点 X (px)' : 'End X (px)', x2Input);
      addField(z ? '终点 Y (px)' : 'End Y (px)', y2Input);
      addField(
        z ? '滑动时长 (ms)' : 'Duration (ms)',
        mfNum(step, 'dur', { def: 500, step: 50, min: 100, max: 3000 })
      );
      addDelay();
    } else if (step.type === 'inputText') {
      addField(z ? '文字内容' : 'Text', mfTextarea(step, 'text'), true);
      form.appendChild(
        mfChk(step, 'switchNum', z ? '含数字时自动切数字键盘' : 'auto switch numeric layout for digits')
      );
      addDelay();
    } else if (step.type === 'navKey') {
      addField(
        z ? '导航键' : 'Key',
        mfSel(step, 'field', [
          ['back', z ? 'Back 返回' : 'Back'],
          ['home', z ? 'Home 主屏' : 'Home'],
          ['menu', z ? 'Menu 菜单' : 'Menu'],
        ])
      );
      addDelay();
    } else if (step.type === 'wait') {
      addField(
        z ? '等待时间 (ms)' : 'Wait (ms)',
        mfNum(step, 'ms', { def: 1000, step: 100, min: 0 })
      );
    } else if (step.type === 'findImg') {
      form.appendChild(mfTplCapture(step));
      addField(
        z ? '相似度阈值' : 'Similarity',
        mfNum(step, 'threshold', { def: 0.85, step: 0.01, min: 0.1, max: 0.99 })
      );
      addField(
        z ? '搜索超时 (ms)' : 'Timeout (ms)',
        mfNum(step, 'timeoutMs', { def: 5000, step: 500, min: 0 })
      );
      addField(
        z ? '轮询间隔 (ms)' : 'Poll (ms)',
        mfNum(step, 'pollMs', { def: 800, step: 100, min: 300 })
      );
      form.appendChild(mfRectPick(step));
      form.appendChild(mfOnTimeoutGroup(step));
      form.appendChild(mfChk(step, 'tapFound', z ? '找到后点击中心' : 'tap found centre'));
      addField(
        z ? '结果存入变量（可选）' : 'Save to variable (optional)',
        mfText(step, 'saveVar', { ph: 'var' })
      );
      addDelay();
    } else if (step.type === 'findText') {
      addField(z ? '查找文字' : 'Text', mfText(step, 'text'), true);
      form.appendChild(
        mfChk(step, 'exact', z ? '全等匹配（默认包含）' : 'exact match (default: contains)')
      );
      addField(
        z ? '搜索超时 (ms)' : 'Timeout (ms)',
        mfNum(step, 'timeoutMs', { def: 5000, step: 500, min: 0 })
      );
      addField(
        z ? '轮询间隔 (ms)' : 'Poll (ms)',
        mfNum(step, 'pollMs', { def: 800, step: 100, min: 300 })
      );
      form.appendChild(mfRectPick(step));
      form.appendChild(mfOnTimeoutGroup(step));
      form.appendChild(mfChk(step, 'tapFound', z ? '找到后点击文字中心' : 'tap found centre'));
      addField(
        z ? '结果存入变量（可选）' : 'Save to variable (optional)',
        mfText(step, 'saveVar', { ph: 'var' })
      );
      addDelay();
    } else if (step.type === 'if') {
      form.appendChild(mfCondBuilder(step));
    } else if (step.type === 'loop') {
      addField(
        z ? '循环次数' : 'Count',
        mfNum(step, 'count', { def: 3, step: 1, min: 0 })
      );
      addField(
        z ? '次数取自变量（可选）' : 'Count from variable (optional)',
        mfText(step, 'countVar', { ph: 'var' })
      );
      addField(
        z ? '每次间隔 (ms)' : 'Interval (ms)',
        mfNum(step, 'intervalMs', { def: 500, step: 100, min: 0 })
      );
    } else if (step.type === 'setVar') {
      addField(z ? '变量名' : 'Name', mfText(step, 'name'));
      addField(z ? '值（文字或数字）' : 'Value', mfText(step, 'value'));
    } else if (step.type === 'aiAction') {
      addField(
        z ? 'AI 目标（自然语言描述要做什么）' : 'AI goal (what to do)',
        mfTextarea(step, 'goal'),
        true
      );
      addField(
        z ? '最多轮次（避免卡死）' : 'Max turns',
        mfNum(step, 'maxTurns', { def: 8, step: 1, min: 1, max: 30 })
      );
      addField(
        z ? '结果存入变量（可选）' : 'Save result to variable (optional)',
        mfText(step, 'saveVar', { ph: 'var' })
      );
      addDelay();
    }
  }

  // ===== target 定位 / 编辑守卫 ===============================================
  function mkEditGuard() {
    if (state.mkRunning) {
      toast(zh() ? '执行中不能编辑步骤' : 'Cannot edit while running', 'warn');
      return false;
    }
    return true;
  }

  function arrayOf(target) {
    if (target && Array.isArray(target.arr)) return target.arr;
    if (target && target.parent && typeof target.key === 'string') {
      if (!Array.isArray(target.parent[target.key])) target.parent[target.key] = [];
      return target.parent[target.key];
    }
    return state.mk.steps;
  }

  function locateStep(step) {
    if (!step) return null;
    const search = (arr) => {
      if (!Array.isArray(arr)) return null;
      for (let i = 0; i < arr.length; i++) {
        const s = arr[i];
        if (s === step) return { step: s, arr, index: i };
        const sub = search(s.then) || search(s.else) || search(s.body) || search(s.elseSteps);
        if (sub) return sub;
      }
      return null;
    };
    return search(state.mk.steps);
  }

  // ===== 步骤行渲染（mkStepRow 8659-8835）======================================
  function mkStepRow(step, index, level, arr) {
    const z = zh();
    const row = document.createElement('div');
    row.className =
      'mk-step-row' +
      (step.type === 'if' ? ' branch' : step.type === 'loop' ? ' loop-row' : '');
    if (!step.sid) step.sid = mkSid();
    row.dataset.sid = step.sid;
    row.style.marginLeft = level * 16 + 'px';

    const idx = document.createElement('span');
    idx.className = 'ms-idx';
    idx.textContent = String(index + 1);
    row.appendChild(idx);

    const typ = document.createElement('span');
    typ.className = 'ms-type ' + (MK_TYPE_CLS[step.type] || 't-act');
    typ.textContent = mkTypeLabel(step.type);
    row.appendChild(typ);

    if (step.type === 'findImg' && step.tpl) {
      const img = document.createElement('img');
      img.className = 'ms-tpl';
      img.src = step.tpl;
      row.appendChild(img);
    }

    const sum = document.createElement('span');
    sum.className = 'ms-sum';
    sum.textContent = mkSummary(step);
    row.appendChild(sum);

    const acts = document.createElement('span');
    acts.className = 'ms-acts';

    const addBtn = (text, title, handler, extraCls) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ghost ' + (extraCls || '');
      b.textContent = text;
      if (title) b.title = title;
      b.addEventListener('click', handler);
      acts.appendChild(b);
      return b;
    };

    const addChild = (key) => {
      if (!mkEditGuard()) return;
      const child = mkNewStep('tap');
      (step[key] = step[key] || []).push(child);
      renderSteps();
      openStepEditor({ step: child, arr: step[key], index: step[key].length - 1, isNew: true });
    };

    if (step.type === 'if') {
      addBtn('+A', z ? '往 then 追加步骤' : 'add to then', () => addChild('then'), 'ms-add-child');
      addBtn('+B', z ? '往 else 追加步骤' : 'add to else', () => addChild('else'), 'ms-add-child');
    } else if (step.type === 'loop') {
      addBtn('+', z ? '往循环体追加步骤' : 'add to body', () => addChild('body'), 'ms-add-child');
    } else if (step.type === 'findImg' || step.type === 'findText') {
      addBtn(
        '+',
        z ? '往「找不到时」二级步骤追加' : 'add to fallback steps',
        () => addChild('elseSteps'),
        'ms-add-child'
      );
    }

    const runBtn = addBtn('▶', z ? '运行此步' : 'run this step', () => {
      if (state.mkRunning || state.mk.making) return;
      const m = window.App.maker;
      if (m && typeof m.runStep === 'function') m.runStep(step);
    });
    if (state.mkRunning || state.mk.making) {
      runBtn.disabled = true;
      runBtn.style.opacity = '0.4';
      runBtn.style.cursor = 'not-allowed';
    }

    addBtn('✎', z ? '编辑' : 'edit', () => {
      if (!mkEditGuard()) return;
      openStepEditor({ step, arr, index });
    });

    addBtn('↑', z ? '上移' : 'up', () => {
      if (state.mkRunning || index <= 0) return;
      arr.splice(index, 1);
      arr.splice(index - 1, 0, step);
      renderSteps();
    });

    addBtn('↓', z ? '下移' : 'down', () => {
      if (state.mkRunning || index >= arr.length - 1) return;
      arr.splice(index, 1);
      arr.splice(index + 1, 0, step);
      renderSteps();
    });

    const delBtn = addBtn('✕', z ? '删除' : 'delete', async () => {
      if (!mkEditGuard()) return;
      if (delBtn.dataset.sure === '1') {
        arr.splice(index, 1);
        renderSteps();
      } else {
        delBtn.dataset.sure = '1';
        delBtn.textContent = z ? '确认?' : 'Sure?';
        delBtn.classList.add('danger');
        setTimeout(() => {
          if (delBtn.isConnected) {
            delete delBtn.dataset.sure;
            delBtn.textContent = '✕';
            delBtn.classList.remove('danger');
          }
        }, 2400);
      }
    });

    row.appendChild(acts);
    return row;
  }

  // ===== 步骤树渲染（mkRenderSteps 8605-8644）==================================
  function renderSteps() {
    const list = $('#mkStepList');
    if (!list) return;
    list.innerHTML = '';
    const countEl = $('#mkStepCount');
    if (countEl) countEl.textContent = String(mkCountSteps(state.mk.steps));

    const walk = (arr, level) => {
      arr.forEach((step, index) => {
        list.appendChild(mkStepRow(step, index, level, arr));
        if (Array.isArray(step.then)) walk(step.then, level + 1);
        if (Array.isArray(step.else)) walk(step.else, level + 1);
        if (Array.isArray(step.body)) walk(step.body, level + 1);
        if (Array.isArray(step.elseSteps)) walk(step.elseSteps, level + 1);
      });
    };
    walk(state.mk.steps, 0);
  }

  // ===== 弹窗（mkOpenStepModal / mkStepCancel / mkStepOk 9946-10057）===========
  function openStepEditor(target) {
    target = target || {};
    if (typeof target === 'string') target = { type: target };
    if (!target.step) {
      if (target.type) return addStep(target.type, target);
      return null;
    }
    const step = target.step;
    if (!step.sid) step.sid = mkSid();
    const loc = Array.isArray(target.arr) ? null : locateStep(step);
    mkModalStep = step;
    mkModalIsNew = !!target.isNew;
    mkModalParentArr = Array.isArray(target.arr)
      ? target.arr
      : loc
        ? loc.arr
        : arrayOf(target);

    const title = $('#mkStepTitle');
    if (title) {
      title.textContent =
        (target.isNew ? (zh() ? '添加步骤：' : 'Add step: ') : zh() ? '编辑步骤：' : 'Edit step: ') +
        mkTypeLabel(step.type);
    }
    const err = $('#mkStepErr');
    if (err) err.textContent = '';
    mkBuildForm(step);
    const modal = $('#mkStepModal');
    if (modal) modal.classList.add('show');
    return step;
  }

  function mkStepCancel() {
    if (mkModalStep && mkModalIsNew && mkModalParentArr) {
      const i = mkModalParentArr.indexOf(mkModalStep);
      if (i >= 0) mkModalParentArr.splice(i, 1);
      renderSteps();
    }
    mkModalStep = null;
    const modal = $('#mkStepModal');
    if (modal) modal.classList.remove('show');
  }

  function mkStepOk() {
    const step = mkModalStep;
    if (!step) return;
    mkFormReaders.forEach((r) => {
      try {
        r.read();
      } catch (e) {}
    });
    const z = zh();
    const isImgCond = step.type === 'if' && step.cond && step.cond.kind === 'img';
    if (
      (step.type === 'findImg' || isImgCond) &&
      !(step.type === 'findImg' ? step.tpl : step.cond.tpl)
    ) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '请先「截模板」选取模板小图' : 'Capture a template image first';
      return;
    }
    if (step.type === 'findText' && !String(step.text || '').trim()) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '请输入要查找的文字' : 'Enter the text to find';
      return;
    }
    if (step.type === 'inputText' && !String(step.text || '').trim()) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '请输入要输入的文字' : 'Enter the text to type';
      return;
    }
    if (step.type === 'setVar' && !String(step.name || '').trim()) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '请输入变量名' : 'Variable name required';
      return;
    }
    if (
      step.type === 'if' &&
      step.cond &&
      step.cond.kind === 'text' &&
      !String(step.cond.text || '').trim()
    ) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '条件文字不能为空' : 'Condition text required';
      return;
    }
    if (step.type === 'aiAction' && !String(step.goal || '').trim()) {
      const err = $('#mkStepErr');
      if (err) err.textContent = z ? '请输入 AI 目标描述' : 'AI goal required';
      return;
    }
    const err = $('#mkStepErr');
    if (err) err.textContent = '';
    mkModalStep = null;
    const modal = $('#mkStepModal');
    if (modal) modal.classList.remove('show');
    renderSteps();
  }

  // ===== 增删改排序 ===========================================================
  function addStep(type, target) {
    if (!type) return null;
    if (!mkEditGuard()) return null;
    const arr = arrayOf(target);
    const step = mkNewStep(type);
    arr.push(step);
    renderSteps();
    openStepEditor({ step, arr, index: arr.length - 1, isNew: true });
    return step;
  }

  function deleteStep(target) {
    if (!mkEditGuard()) return;
    const loc =
      target && Array.isArray(target.arr) && typeof target.index === 'number'
        ? target
        : locateStep(target && (target.step || target));
    if (!loc) return;
    loc.arr.splice(loc.index, 1);
    renderSteps();
  }

  function moveStep(target, dir) {
    if (state.mkRunning) return;
    const loc =
      target && Array.isArray(target.arr) && typeof target.index === 'number'
        ? target
        : locateStep(target && (target.step || target));
    if (!loc) return;
    const { arr, index } = loc;
    const next = dir < 0 ? index - 1 : index + 1;
    if (next < 0 || next >= arr.length) return;
    arr.splice(index, 1);
    arr.splice(next, 0, loc.step);
    renderSteps();
  }

  function getSteps() {
    return state.mk.steps;
  }

  function setSteps(steps) {
    state.mk.steps = Array.isArray(steps) ? steps : [];
  }

  // ===== 步骤类型表（供 UI 网格使用）==========================================
  const STEP_TYPES = [
    { type: 'tap', label: '点击', en: 'Click', i18n: 'mk.tTap', group: 'action' },
    { type: 'longPress', label: '长按', en: 'Long press', i18n: 'mk.tLong', group: 'action' },
    { type: 'swipe', label: '滑动', en: 'Swipe', i18n: 'mk.tSwipe', group: 'action' },
    { type: 'inputText', label: '输入文字', en: 'Input text', i18n: 'mk.tInput', group: 'action' },
    { type: 'navKey', label: '导航键', en: 'Nav key', i18n: 'mk.tNav', group: 'action' },
    { type: 'wait', label: '等待', en: 'Wait', i18n: 'mk.tWait', group: 'action' },
    { type: 'findImg', label: '找图', en: 'Find image', i18n: 'mk.tImg', group: 'vision' },
    { type: 'findText', label: '找文字', en: 'Find text', i18n: 'mk.tText', group: 'vision' },
    { type: 'aiAction', label: 'AI 自动', en: 'AI auto', i18n: 'mk.tAI', group: 'vision' },
    { type: 'if', label: '条件分支', en: 'If / else', i18n: 'mk.tIf', group: 'control' },
    { type: 'loop', label: '循环', en: 'Loop', i18n: 'mk.tLoop', group: 'control' },
    { type: 'setVar', label: '设置变量', en: 'Set variable', i18n: 'mk.tVar', group: 'control' },
  ];

  // ===== DOM 绑定（均带 if (el) 防护）=========================================
  const btnCancel = $('#mkStepCancel');
  if (btnCancel) btnCancel.addEventListener('click', mkStepCancel);
  const modalEl = $('#mkStepModal');
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target.id === 'mkStepModal') mkStepCancel();
    });
  }
  const btnOk = $('#mkStepOk');
  if (btnOk) btnOk.addEventListener('click', mkStepOk);

  // Esc 关闭步骤弹窗（底稿 3459-3461：keydown → mkStepCancel）
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#mkStepModal').classList.contains('show')) mkStepCancel();
  });

  // 注：#mkAddGrid 的点击由 pages/maker.js 绑定（避免同一按钮重复追加步骤），本文件只导出 addStep。

  App.mkeditor = {
    renderSteps,
    openStepEditor,
    addStep,
    deleteStep,
    moveStep,
    getSteps,
    setSteps,
    STEP_TYPES,
  };
})();
