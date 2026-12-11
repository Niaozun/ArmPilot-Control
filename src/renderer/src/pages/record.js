/**
 * pages/record.js — 录制/回放/脚本管理/编辑器弹窗（P4 实装）。
 * 行为等价复刻 app.decoded.js：
 *   state.rec/runSlots/runScripts/scriptsCache/recRunning/runSpeed (6216-6231)
 *   recArm/recLog/fmtRecTime/refreshRecordPage (6232-6281)
 *   renderRecSlots/renderRunSlots/loadScripts/renderScriptList (6282-6481)
 *   renderRunScriptChecks/updateRecUi (6482-6581)
 *   startRecording/stopRecording/saveRecording (6582-6695)
 *   #btnRecNew/录制模板控件/rCanvas 指针交互/#rOrientBtn (6696-6932)
 *   #btnRunExec/#btnRunAbort/#speedSeg/#btnMgrNew (6933-7084)
 *   脚本编辑器 seTypeLabel/seRowHtml/seBindRow/renderSeRows/openScriptEditor
 *   /#seAddRow/#seCancel/#seSave/#scriptEditModal (7085-7320)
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

  // ---- 模块级状态（仅缺失时初始化，切页不重置） ----------------------------------
  if (!state.rec) {
    state.rec = {
      active: false,
      buffer: [],
      startedAt: 0,
      lastTapAt: 0,
      timer: null,
      pending: null,
      mode: 'tap',
      abortRun: false,
    };
  }
  if (!state.runSlots) state.runSlots = new Set();
  if (!state.runScripts) state.runScripts = new Set();
  if (!state.scriptsCache) state.scriptsCache = [];
  if (state.recRunning === undefined) state.recRunning = false;
  if (state.runSpeed === undefined) state.runSpeed = 1;

  function recArm() {
    return state.arms[state.armIdx] || state.arms[+$('#armSelect').value] || state.arms[0] || null;
  }

  // ---- 录制日志（6237-6266） -----------------------------------------------------
  function recLog(level, msg) {
    const box = $('#recLog');
    if (!box) return;
    const line = document.createElement('div');
    line.className = 'log-line ' + (['tap', 'error', 'ok'].includes(level) ? level : 'info');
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

  async function refreshRecordPage() {
    renderRecSlots();
    await renderRunSlots();
    await renderScriptList();
    updateRecUi();
  }

  // ---- 录制机位按钮（6282-6333） ------------------------------------------------
  async function renderRecSlots() {
    const box = $('#recSlots');
    if (!box) return;
    const arm = recArm();
    let list = arm ? await api.phones.list(arm.uniqueId) : [];
    list = [...new Set(list)].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
    );
    box.innerHTML = '';
    list.forEach((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (String(slot) === String(state.slot) ? ' active' : '');
      btn.style.height = '30px';
      btn.style.fontSize = '13px';
      btn.textContent = slot;
      btn.addEventListener('click', async () => {
        if (!requireConnected()) return;
        if (state.rec.active) {
          toast(zh() ? '录制中不能切换机位' : 'Stop recording before switching slots', 'warn');
          return;
        }
        await App.slots.applySlot(String(slot));
        renderRecSlots();
        renderRunSlots();
      });
      box.appendChild(btn);
    });
  }

  // ---- 运行机位勾选（6334-6386） ------------------------------------------------
  async function renderRunSlots() {
    const box = $('#runSlots');
    if (!box) return;
    const arm = recArm();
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
      label.className = 'rec-check-item' + (state.runSlots.has(String(slot)) ? ' on' : '');
      label.innerHTML =
        '<input type="checkbox" ' + (state.runSlots.has(String(slot)) ? 'checked' : '') + ' /> #<span></span>';
      label.querySelector('span').textContent = slot;
      label.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) state.runSlots.add(String(slot));
        else state.runSlots.delete(String(slot));
        label.classList.toggle('on', e.target.checked);
      });
      box.appendChild(label);
    });
  }

  // ---- 脚本列表（6387-6481） -----------------------------------------------------
  async function loadScripts() {
    const arm = recArm();
    const list = arm ? await api.scripts.list(arm.uniqueId) : [];
    state.scriptsCache = list.filter((s) => !s.made);
    return state.scriptsCache;
  }

  async function renderScriptList() {
    const list = await loadScripts();
    const box = $('#scriptList');
    if (!box) return;
    box.innerHTML = '';
    if (!list.length) {
      box.innerHTML =
        '<span class="rec-check-empty">' +
        (zh() ? '还没有脚本，点上方「新建」录制一个' : 'No scripts yet — press New to record one') +
        '</span>';
    }
    list.forEach((script) => {
      const row = document.createElement('div');
      row.className = 'rec-script-row' + (state.runScripts.has(script.id) ? ' picked' : '');
      const date = new Date(script.updatedAt || script.createdAt || Date.now());
      const meta =
        script.steps +
        ' ' +
        (zh() ? '步' : 'taps') +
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
      row.querySelector('[data-act="edit"]').addEventListener('click', () => openScriptEditor(script.id));
      const delBtn = row.querySelector('[data-act="del"]');
      delBtn.addEventListener('click', async () => {
        if (delBtn.dataset.sure === '1') {
          await api.scripts.remove(recArm().uniqueId, script.id);
          state.runScripts.delete(script.id);
          recLog('warn', (zh() ? '已删除脚本' : 'deleted') + ': ' + script.name);
          await renderScriptList();
          renderRunScriptChecks();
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
    renderRunScriptChecks();
  }

  function renderRunScriptChecks() {
    const box = $('#runScripts');
    if (!box) return;
    box.innerHTML = '';
    if (!state.scriptsCache.length) {
      box.innerHTML = '<span class="rec-check-empty">' + (zh() ? '无脚本' : 'No scripts') + '</span>';
      return;
    }
    state.scriptsCache.forEach((script) => {
      const label = document.createElement('label');
      label.className = 'rec-check-item' + (state.runScripts.has(script.id) ? ' on' : '');
      label.title = script.name + ' · ' + script.steps + ' taps';
      label.innerHTML =
        '<input type="checkbox" ' + (state.runScripts.has(script.id) ? 'checked' : '') + ' /><span class="rs-lab"></span>';
      label.querySelector('.rs-lab').textContent = script.name + ' (' + script.steps + ')';
      label.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) state.runScripts.add(script.id);
        else state.runScripts.delete(script.id);
        label.classList.toggle('on', e.target.checked);
        const row = $$('#scriptList .rec-script-row')[state.scriptsCache.indexOf(script)];
        if (row) row.classList.toggle('picked', e.target.checked);
      });
      box.appendChild(label);
    });
  }

  // ---- 录制 UI 状态（6546-6581） -------------------------------------------------
  function updateRecUi() {
    const rec = state.rec;
    const on = rec.active;
    const startBtn = $('#btnRecStart');
    if (startBtn) startBtn.disabled = on;
    const stopBtn = $('#btnRecStop');
    if (stopBtn) stopBtn.disabled = !on;
    const newBtn = $('#btnRecNew');
    if (newBtn) newBtn.disabled = on;
    const saveBtn = $('#btnRecSave');
    if (saveBtn) saveBtn.disabled = on || !rec.buffer.length;
    const badge = $('#recBadge');
    if (badge) {
      const textEl = badge.querySelector('span:last-child');
      const stage = $('#rStage');
      if (stage) stage.classList.toggle('recording', on);
      badge.classList.toggle('live', on);
      if (textEl) {
        textEl.textContent = on
          ? zh()
            ? '录制中' + (rec.mode === 'dbl' ? '·双击' : '') + ' · ' + rec.buffer.length
            : 'REC' + (rec.mode === 'dbl' ? '·DBL' : '') + ' · ' + rec.buffer.length
          : rec.buffer.length
            ? zh()
              ? '待保存 · ' + rec.buffer.length + ' 点'
              : rec.buffer.length + ' taps captured'
            : zh()
              ? '空闲'
              : 'Idle';
      }
    }
    const count = $('#recCount');
    if (count) count.textContent = (zh() ? '动作' : 'Actions') + ': ' + rec.buffer.length;
  }

  // ---- 开始/停止/保存录制（6582-6695） -------------------------------------------
  function startRecording() {
    if (!requireConnected()) return;
    if (!state.slot) {
      toast(zh() ? '请先选择录制机位' : 'Pick a record slot first', 'warn');
      return;
    }
    const rec = state.rec;
    rec.active = true;
    rec.buffer = [];
    rec.pending = null;
    rec.startedAt = Date.now();
    rec.lastTapAt = 0;
    if (!$('#recName').value.trim()) {
      $('#recName').value =
        (zh() ? '脚本' : 'script') +
        '_' +
        new Date()
          .toLocaleString('zh-CN', { hour12: false })
          .replace(/[\/:\s]/g, '')
          .slice(4);
    }
    if (rec.timer) clearInterval(rec.timer);
    rec.timer = setInterval(() => {
      $('#recTime').textContent = fmtRecTime(Date.now() - rec.startedAt);
    }, 250);
    $('#recLog').innerHTML = '';
    recLog(
      'info',
      zh()
        ? '开始录制（机位 #' + state.slot + '）— 在画面上点击手机屏幕'
        : 'recording started on slot #' + state.slot + ' — tap the feed'
    );
    updateRecUi();
  }

  function stopRecording() {
    const rec = state.rec;
    if (!rec.active) return;
    rec.active = false;
    if (rec.timer) {
      clearInterval(rec.timer);
      rec.timer = null;
    }
    recLog(
      'ok',
      zh()
        ? '录制停止，共 ' + rec.buffer.length + ' 个点击，点「保存」命名并保存脚本'
        : 'stopped — ' + rec.buffer.length + ' taps captured. Press Save.'
    );
    updateRecUi();
  }

  async function saveRecording() {
    const rec = state.rec;
    if (rec.active) {
      toast(zh() ? '请先停止录制' : 'Stop recording first', 'warn');
      return;
    }
    if (!rec.buffer.length) {
      toast(zh() ? '没有点击记录' : 'No taps to save', 'warn');
      return;
    }
    const arm = recArm();
    if (!arm) return;
    const name = $('#recName').value.trim() || 'script_' + Date.now();
    const saved = await api.scripts.write(arm.uniqueId, {
      name,
      recordSlot: state.slot ? parseInt(state.slot) : null,
      resW: state.resW,
      resH: state.resH,
      steps: rec.buffer,
    });
    recLog(
      'ok',
      zh()
        ? '脚本已保存：' + saved.name + '（' + saved.steps.length + ' 步）'
        : 'saved: ' + saved.name + ' (' + saved.steps.length + ' steps)'
    );
    toast(zh() ? '保存成功：' + saved.name : 'Saved: ' + saved.name, 'ok', 3000);
    rec.buffer = [];
    $('#recTime').textContent = '00:00';
    updateRecUi();
    await renderScriptList();
  }

  // ---- 录制控制按钮/模式（6696-6739） -------------------------------------------
  const btnRecNew = $('#btnRecNew');
  if (btnRecNew) {
    btnRecNew.addEventListener('click', () => {
      if (state.rec.active) return;
      state.rec.buffer = [];
      $('#recTime').textContent = '00:00';
      $('#recName').value = '';
      $('#recName').focus();
      updateRecUi();
      recLog('info', zh() ? '新脚本：输入名称后点「开始录制」' : 'new script — name it, then press Start recording');
    });
  }
  const btnRecStart = $('#btnRecStart');
  if (btnRecStart) btnRecStart.addEventListener('click', startRecording);
  const btnRecStop = $('#btnRecStop');
  if (btnRecStop) btnRecStop.addEventListener('click', stopRecording);
  const btnRecSave = $('#btnRecSave');
  if (btnRecSave) btnRecSave.addEventListener('click', saveRecording);

  $$('#recModeSeg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rec.mode = btn.dataset.mode || 'tap';
      $$('#recModeSeg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      if (state.rec.active) {
        recLog(
          'info',
          state.rec.mode === 'dbl'
            ? zh()
              ? '已切换到双击模式：下次点击记录为双击'
              : 'double-tap mode: next click records as a double-tap'
            : zh()
              ? '已切换到单击模式'
              : 'single-tap mode'
        );
      }
    });
  });

  // ---- 录制画面指针交互（6740-6932） --------------------------------------------
  const rCanvasEl = $('#rCanvas');
  if (rCanvasEl) {
    const rEvt = (evt) => {
      const rect = rCanvasEl.getBoundingClientRect();
      return {
        x: ((evt.clientX - rect.left) / rect.width) * rCanvasEl.width,
        y: ((evt.clientY - rect.top) / rect.height) * rCanvasEl.height,
      };
    };
    const SWIPE_DIST = 12;
    const dist2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const rToCfg = (pt) =>
      state.recLandscape
        ? {
            x: Math.round((1 - pt.y / rCanvasEl.height) * state.resW),
            y: Math.round((pt.x / rCanvasEl.width) * state.resH),
          }
        : App.camera.canvasToCfg(pt, rCanvasEl);

    rCanvasEl.addEventListener('pointermove', (evt) => {
      const cfg = rToCfg(rEvt(evt));
      const label = $('#rPxLabel');
      if (label) label.textContent = 'PX: (' + cfg.x + ', ' + cfg.y + ')';
      const pending = state.rec.pending;
      if (pending) {
        pending.cur = cfg;
        if (dist2(cfg, pending) > SWIPE_DIST) pending.moved = true;
      }
    });

    rCanvasEl.addEventListener('pointerleave', () => {
      const label = $('#rPxLabel');
      if (label) label.textContent = 'PX: (--, --)';
    });

    rCanvasEl.addEventListener('pointerdown', (evt) => {
      if (evt.button !== 0) return;
      if (!requireConnected()) return;
      if (state.rec.pending) return;
      const cfg = rToCfg(rEvt(evt));
      state.rec.pending = {
        x: cfg.x,
        y: cfg.y,
        ts: Date.now(),
        cur: cfg,
        moved: false,
      };
      updateRecUi();
    });

    rCanvasEl.addEventListener('pointerup', async (evt) => {
      const pending = state.rec.pending;
      if (!pending || evt.button !== 0) return;
      state.rec.pending = null;
      const up = rToCfg(rEvt(evt));
      const rec = state.rec;
      const wasActive = rec.active;
      const delay = wasActive && rec.lastTapAt ? Math.max(0, pending.ts - rec.lastTapAt) : 0;

      if (pending.moved && dist2(up, pending) > SWIPE_DIST) {
        const res = await run('swipePx', {
          sx: pending.x,
          sy: pending.y,
          ex: up.x,
          ey: up.y,
        });
        if (res === null) {
          updateRecUi();
          return;
        }
        if (wasActive) {
          rec.lastTapAt = pending.ts;
          rec.buffer.push({
            x: pending.x,
            y: pending.y,
            x2: up.x,
            y2: up.y,
            swipe: true,
            dur: Math.max(200, Math.min(3000, Date.now() - pending.ts)),
            delay,
          });
          recLog(
            'tap',
            '#' +
              rec.buffer.length +
              ' ' +
              (zh() ? '滑动' : 'swipe') +
              '  (' +
              pending.x +
              ',' +
              pending.y +
              ')→(' +
              up.x +
              ',' +
              up.y +
              ') px' +
              (rec.buffer.length > 1 ? '  +' + (delay / 1000).toFixed(2) + 's' : '')
          );
        } else {
          recLog(
            'tap',
            (zh() ? '滑动（未录制）' : 'swipe (not recording)') +
              '  (' +
              pending.x +
              ',' +
              pending.y +
              ')→(' +
              up.x +
              ',' +
              up.y +
              ') px'
          );
        }
        updateRecUi();
        await run('centre', {});
        return;
      }

      const tapped = await run('tap', { px: pending.x, py: pending.y });
      if (tapped === null) {
        updateRecUi();
        return;
      }
      if (wasActive) {
        rec.lastTapAt = pending.ts;
        if (rec.mode === 'dbl') {
          await new Promise((r) => setTimeout(r, 130));
          await run('tap', { px: pending.x, py: pending.y });
          rec.buffer.push({ x: pending.x, y: pending.y, delay, dbl: true });
          recLog(
            'tap',
            '#' +
              rec.buffer.length +
              ' ' +
              (zh() ? '双击' : 'double-tap') +
              '  (' +
              pending.x +
              ', ' +
              pending.y +
              ') px'
          );
        } else {
          rec.buffer.push({ x: pending.x, y: pending.y, delay });
          recLog(
            'tap',
            '#' +
              rec.buffer.length +
              '  (' +
              pending.x +
              ', ' +
              pending.y +
              ') px' +
              (rec.buffer.length > 1 ? '  +' + (delay / 1000).toFixed(2) + 's' : '')
          );
        }
      } else {
        recLog(
          'tap',
          (zh() ? '点击（未录制）' : 'tap (not recording)') +
            '  (' +
            pending.x +
            ', ' +
            pending.y +
            ') px'
        );
      }
      updateRecUi();
      await run('centre', {});
    });

    rCanvasEl.addEventListener('pointercancel', () => {
      state.rec.pending = null;
      updateRecUi();
    });

    const orientBtn = $('#rOrientBtn');
    if (orientBtn) {
      orientBtn.addEventListener('click', () => {
        state.recLandscape = !state.recLandscape;
        localStorage.setItem('ap_record_landscape', state.recLandscape ? '1' : '0');
        App.camera.applyRecordOrientation();
        updateRecUi();
      });
    }
  }

  // ---- 执行脚本（6933-7044） -----------------------------------------------------
  const btnRunExec = $('#btnRunExec');
  if (btnRunExec) {
    btnRunExec.addEventListener('click', async () => {
      if (!requireConnected()) return;
      const arm = recArm();
      const slots = [...state.runSlots].sort(
        (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b)
      );
      const ids = state.scriptsCache.map((s) => s.id).filter((id) => state.runScripts.has(id));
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
        if (script && Array.isArray(script.steps) && script.steps.length) scripts.push(script);
      }
      if (!scripts.length) {
        toast(zh() ? '脚本为空' : 'Selected scripts are empty', 'warn');
        return;
      }
      state.recRunning = true;
      btnRunExec.disabled = true;
      const abortBtn = $('#btnRunAbort');
      if (abortBtn) abortBtn.disabled = false;
      const origSlot = state.slot;
      let aborted = false;
      try {
        for (const slot of slots) {
          if (state.rec.abortRun) break;
          state.cfg = await api.phones.reload(arm.uniqueId, slot);
          state.slot = slot;
          renderRecSlots();
          const centre = state.cfg['图像中心'];
          if (Array.isArray(centre) && (centre[0] > 0 || centre[1] > 0)) {
            await run('move', { x: centre[0], y: centre[1] });
          }
          recLog(
            'info',
            zh() ? '▶ 机位 #' + slot + ' 开始执行' : '▶ slot #' + slot + ' start'
          );
          for (const script of scripts) {
            if (state.rec.abortRun) {
              aborted = true;
              break;
            }
            recLog(
              'info',
              zh()
                ? '  执行脚本：' + script.name + '（' + script.steps.length + ' 步）'
                : '  run: ' + script.name + ' (' + script.steps + ')'
            );
            const result = await run('runScript', {
              steps: script.steps,
              speed: state.runSpeed,
            });
            if (result === null) {
              aborted = true;
              break;
            }
            recLog(
              'ok',
              zh()
                ? '  ✓ ' + script.name + ' 完成（' + result.ran + ' 步）'
                : '  ✓ ' + script.name + ' done (' + result.ran + ')'
            );
            await run('centre', {});
          }
          if (aborted || state.rec.abortRun) break;
        }
      } finally {
        state.rec.abortRun = false;
        if (origSlot) {
          state.cfg = await api.phones.reload(arm.uniqueId, origSlot);
          state.slot = origSlot;
          renderRecSlots();
        }
        state.recRunning = false;
        btnRunExec.disabled = false;
        if (abortBtn) abortBtn.disabled = true;
        recLog(
          aborted ? 'warn' : 'ok',
          aborted ? (zh() ? '执行已中止' : 'execution aborted') : zh() ? '全部执行完成' : 'all done'
        );
      }
    });
  }

  const btnRunAbort = $('#btnRunAbort');
  if (btnRunAbort) {
    btnRunAbort.addEventListener('click', async () => {
      state.rec.abortRun = true;
      await api.arm.call('stop', {});
      recLog('warn', zh() ? '正在中止…' : 'aborting…');
    });
  }

  // ---- 播放倍速 / 新建脚本（7059-7084） -------------------------------------------
  $$('#speedSeg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.runSpeed = Number(btn.dataset.speed) || 1;
      $$('#speedSeg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  const btnMgrNew = $('#btnMgrNew');
  if (btnMgrNew) {
    btnMgrNew.addEventListener('click', () => {
      $('#btnRecNew').click();
      $('#recName').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // ---- 脚本编辑器（7085-7320） --------------------------------------------------
  let seEditingId = null;
  let seCreatedAt = null;
  let seEditingSteps = null;

  function seTypeLabel(type) {
    if (type === 'dbl') {
      return zh() ? '双击' : 'Double';
    } else if (type === 'swipe') {
      return zh() ? '滑动' : 'Swipe';
    }
    return zh() ? '点击' : 'Tap';
  }

  function seRowHtml(step, idx) {
    const type = step.swipe ? 'swipe' : step.dbl ? 'dbl' : 'tap';
    const dis = type !== 'swipe' ? 'disabled' : '';
    return (
      '<tr>\n    <td class="se-idx">' +
      (idx + 1) +
      '</td>\n    <td><select data-f="type">\n      <option value="tap" ' +
      (type === 'tap' ? 'selected' : '') +
      '>' +
      seTypeLabel('tap') +
      '</option>\n      <option value="dbl" ' +
      (type === 'dbl' ? 'selected' : '') +
      '>' +
      seTypeLabel('dbl') +
      '</option>\n      <option value="swipe" ' +
      (type === 'swipe' ? 'selected' : '') +
      '>' +
      seTypeLabel('swipe') +
      '</option>\n    </select></td>\n    <td><input type="number" data-f="x" value="' +
      step.x +
      '" /></td>\n    <td><input type="number" data-f="y" value="' +
      step.y +
      '" /></td>\n    <td><input type="number" data-f="x2" value="' +
      (step.x2 ?? '') +
      '" ' +
      dis +
      ' /></td>\n    <td><input type="number" data-f="y2" value="' +
      (step.y2 ?? '') +
      '" ' +
      dis +
      ' /></td>\n    <td><input type="number" min="0" data-f="delay" value="' +
      step.delay +
      '" /></td>\n    <td><button type="button" class="se-del" title="' +
      (zh() ? '删除' : 'delete') +
      '">✕</button></td>\n  </tr>'
    );
  }

  function seBindRow(row) {
    row.querySelector('[data-f="type"]').addEventListener('change', (e) => {
      const isSwipe = e.target.value === 'swipe';
      row.querySelector('[data-f="x2"]').disabled = !isSwipe;
      row.querySelector('[data-f="y2"]').disabled = !isSwipe;
    });
    row.querySelector('.se-del').addEventListener('click', () => {
      row.remove();
      $$('#seTbody .se-idx').forEach((td, i) => {
        td.textContent = i + 1;
      });
    });
  }

  function renderSeRows(steps) {
    const body = $('#seTbody');
    if (!body) return;
    body.innerHTML = steps.map((s, i) => seRowHtml(s, i)).join('');
    $$('#seTbody tr').forEach(seBindRow);
  }

  async function openScriptEditor(id) {
    const arm = recArm();
    let steps = [];
    if (id) {
      const data = await api.scripts.read(arm.uniqueId, id);
      if (!data) return;
      seEditingId = id;
      seCreatedAt = data.createdAt || null;
      seEditingSteps = data.steps;
      $('#seName').value = data.name;
      steps = data.steps;
    } else {
      seEditingId = null;
      seCreatedAt = null;
      seEditingSteps = null;
      $('#seName').value = '';
    }
    $('#seErr').textContent = '';
    renderSeRows(steps.length ? steps : [{ x: 0, y: 0, delay: 0 }]);
    $('#scriptEditModal').classList.add('show');
  }

  const seAddRow = $('#seAddRow');
  if (seAddRow) {
    seAddRow.addEventListener('click', () => {
      const rows = $$('#seTbody tr');
      const lastDelay = rows.length
        ? +rows[rows.length - 1].querySelector('[data-f="delay"]').value || 0
        : 0;
      $('#seTbody').insertAdjacentHTML(
        'beforeend',
        seRowHtml({ x: 0, y: 0, delay: lastDelay }, rows.length)
      );
      seBindRow($('#seTbody tr:last-child'));
    });
  }

  const seCancel = $('#seCancel');
  if (seCancel) seCancel.addEventListener('click', () => $('#scriptEditModal').classList.remove('show'));

  const scriptEditModal = $('#scriptEditModal');
  if (scriptEditModal) {
    scriptEditModal.addEventListener('click', (e) => {
      if (e.target.id === 'scriptEditModal') $('#scriptEditModal').classList.remove('show');
    });
  }

  const seSave = $('#seSave');
  if (seSave) {
    seSave.addEventListener('click', async () => {
      const arm = recArm();
      const name = $('#seName').value.trim();
      if (!name) {
        $('#seErr').textContent = zh() ? '请输入脚本名称' : 'name required';
        return;
      }
      const steps = $$('#seTbody tr').map((tr, i) => {
        const type = tr.querySelector('[data-f="type"]').value;
        const base = {
          x: parseInt(tr.querySelector('[data-f="x"]').value, 10) || 0,
          y: parseInt(tr.querySelector('[data-f="y"]').value, 10) || 0,
          delay: Math.max(0, parseInt(tr.querySelector('[data-f="delay"]').value, 10) || 0),
        };
        if (type === 'swipe') {
          const old = Array.isArray(seEditingSteps) && seEditingSteps[i] ? seEditingSteps[i] : {};
          return {
            ...base,
            swipe: true,
            x2: parseInt(tr.querySelector('[data-f="x2"]').value, 10) || 0,
            y2: parseInt(tr.querySelector('[data-f="y2"]').value, 10) || 0,
            dur: old.dur || 500,
          };
        }
        if (type === 'dbl') {
          return { ...base, dbl: true };
        }
        return base;
      });
      if (!steps.length) {
        $('#seErr').textContent = zh() ? '至少需要一个步骤' : 'at least one step';
        return;
      }
      const data = {
        name,
        steps,
        recordSlot: state.slot ? parseInt(state.slot) : null,
        resW: state.resW,
        resH: state.resH,
      };
      if (seEditingId) {
        data.id = seEditingId;
        data.createdAt = seCreatedAt || undefined;
      }
      const saved = await api.scripts.write(arm.uniqueId, data);
      $('#scriptEditModal').classList.remove('show');
      recLog('ok', zh() ? '脚本已保存：' + saved.name : 'script saved: ' + saved.name);
      toast(zh() ? '保存成功' : 'Saved', 'ok', 2000);
      await renderScriptList();
    });
  }

  // ---- 页面注册 -------------------------------------------------------------------
  App.pages.register('record', {
    openScriptEditor,
    onShow() {
      refreshRecordPage();
    },
    onConnected() {
      refreshRecordPage();
    },
    onLang() {
      renderScriptList();
      renderRunSlots();
      updateRecUi();
    },
  });
})();
