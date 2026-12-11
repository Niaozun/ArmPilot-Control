/**
 * core/slots.js — 机位（slot）管理：机位按钮行、手动页快捷机位、新建/删除机位弹窗。
 * 行为等价复刻 app.decoded.js：
 *   refreshSlots (1726) / #slotBtns 点击委托 (1772) / syncSlotChips (1784) / applySlot (1826)
 *   renderManualSlots (1908) / updateSaveBtnLabel (1949) / 新建机位弹窗 (1966-2081)
 *   删除机位弹窗 (2082-2177) / updateManualStatus (2471)
 * 注：底稿中删除确认数据挂在 #btnDelOk.dataset 上（2111/2143），非 #delModal。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$, toast } = App.dom;
  const { logLine } = App.log;
  const state = App.state;
  const dash = () => (App.pages && App.pages.get('dashboard')) || {};
  const zh = () => App.i18n.lang === 'zh';

  // ---- 机位按钮行（连接卡 #slotBtns） ----------------------------------------
  async function refreshSlots() {
    const box = $('#slotBtns');
    box.innerHTML = '';
    // 未连接设备时机位应为空：不读取/展示磁盘上的历史机位数据
    if (!state.connected) {
      state.slots = [];
      renderManualSlots();
      return;
    }
    const arm = state.arms[+$('#armSelect').value] || state.arms[0];
    let list = arm ? await App.api.phones.list(arm.uniqueId) : [];
    list.sort((a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || a.localeCompare(b));
    state.slots = list;
    list.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (String(s) === String(state.slot) ? ' active' : '');
      btn.dataset.v = s;
      btn.textContent = String(s);
      box.appendChild(btn);
    });
    if (!list.length) {
      const span = document.createElement('span');
      span.className = 'slot-empty-hint';
      span.textContent = zh() ? '暂无机位，点击「+ 新建」创建' : 'No slots — click "+ New" to create';
      box.appendChild(span);
    }
    renderManualSlots();
  }

  $('#slotBtns').addEventListener('click', (e) => {
    const btn = e.target.closest('.slot-btn');
    if (!btn) return;
    applySlot(btn.dataset.v);
  });

  function syncSlotChips() {
    $$('#slotBtns .slot-btn').forEach((btn) =>
      btn.classList.toggle('active', String(btn.dataset.v) === String(state.slot))
    );
  }

  // ---- 切换机位 --------------------------------------------------------------
  async function applySlot(v) {
    const arm = state.arms[+$('#armSelect').value];
    v = String(v || '1');
    if (!arm) return;
    state.slot = v;
    try {
      state.cfg = await App.api.phones.reload(arm.uniqueId, v);
    } catch {
      const res = await App.api.phones.read(arm.uniqueId, v);
      state.cfg = res.data;
    }
    if (!state.cfg['划动起点'] || typeof state.cfg['划动起点'] !== 'object') {
      state.cfg['划动起点'] = { 竖屏: {}, 横屏: {} };
    } else if (!state.cfg['划动起点'].竖屏) {
      state.cfg['划动起点'].竖屏 = {};
    }
    dash().fillFormsFromCfg?.();
    dash().renderCfg?.();
    updateSaveBtnLabel();
    renderManualSlots();
    updateManualStatus();
    dash().updateManualStatus?.();
    syncSlotChips();
    if (state.connected) {
      $('#armState').textContent = arm.name + ' · #' + v;
      $('#slotState').textContent = '#' + v;
      const ic = state.cfg['图像中心'];
      if (Array.isArray(ic) && (ic[0] !== 0 || ic[1] !== 0)) {
        const r = await App.run('move', { x: ic[0], y: ic[1] });
        if (r !== false && r !== null) {
          state.lastPos = { x: ic[0], y: ic[1] };
          $('#posX').textContent = (+ic[0]).toFixed(1);
          $('#posY').textContent = (+ic[1]).toFixed(1);
        }
        logLine('ok', 'moved to slot #' + v + ' image centre (' + ic[0] + ', ' + ic[1] + ')');
      } else {
        state.lastPos = { x: 0, y: 0 };
        $('#posX').textContent = '0.0';
        $('#posY').textContent = '0.0';
        logLine('info', 'slot #' + v + ' image centre not calibrated — jog baseline reset to 0,0');
      }
    }
    logLine('info', 'switched to slot #' + v);
    // 广播机位切换：键盘设置页等需要按新机位 cfg 刷新自身内容
    document.dispatchEvent(new CustomEvent('app:slot-changed', { detail: { slot: v } }));
  }

  // ---- 手动页快捷机位（#manualSlots） + 键盘设置页（#kbSlots） -----------------
  async function renderManualSlots() {
    const boxes = [$('#manualSlots'), $('#kbSlots')].filter(Boolean);
    if (!boxes.length) return;
    // 未连接设备时机位为空
    if (!state.connected) {
      boxes.forEach((b) => (b.innerHTML = ''));
      return;
    }
    const arm = state.arms[+$('#armSelect').value] || state.arms[0];
    let list = arm ? await App.api.phones.list(arm.uniqueId) : [];
    list = [...new Set([...list, state.slot].filter(Boolean))].sort(
      (a, b) => (parseInt(a) || 0) - (parseInt(b) || 0) || String(a).localeCompare(String(b))
    );
    for (const box of boxes) {
      box.innerHTML = '';
      list.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn' + (String(s) === String(state.slot) ? ' active' : '');
        btn.textContent = s;
        btn.addEventListener('click', async () => {
          await applySlot(String(s));
        });
        box.appendChild(btn);
      });
    }
  }

  function updateSaveBtnLabel() {
    const btn = $('#btnSaveCfg');
    if (!btn) return;
    const v = state.slot || '1';
    btn.textContent = zh() ? '保存机位 #' + v : 'Save slot #' + v;
  }

  // ---- 新建机位弹窗（#newModal） ---------------------------------------------
  function closeNewModal() {
    $('#newModal').classList.remove('show');
    $('#newSlotErr').textContent = '';
    $('#newSlotInput').classList.remove('input-err');
  }

  $('#btnNewSlot').addEventListener('click', async () => {
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) return toast('No arm selected', 'warn');
    const list = await App.api.phones.list(arm.uniqueId);
    const nums = list.map((s) => parseInt(s) || 0).filter((n) => n > 0);
    $('#newSlotInput').value = String((nums.length ? Math.max(...nums) : 0) + 1);
    closeNewModal();
    $('#newModal').classList.add('show');
    setTimeout(() => $('#newSlotInput').select(), 60);
  });

  $('#btnNewCancel').addEventListener('click', closeNewModal);

  $('#newModal').addEventListener('click', (e) => {
    if (e.target.id === 'newModal') closeNewModal();
  });

  $('#newSlotInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('#btnNewOk').click();
  });

  $('#btnNewOk').addEventListener('click', async () => {
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) {
      closeNewModal();
      return toast('No arm selected', 'warn');
    }
    const v = $('#newSlotInput').value.trim();
    const n = parseInt(v, 10);
    const err = (msg) => {
      $('#newSlotErr').textContent = msg;
      $('#newSlotInput').classList.add('input-err');
    };
    if (!/^\d+$/.test(v) || n < 1 || n > 10) {
      return err(
        zh() ? '请输入 1-10 的整数编号（最多 10 个机位）' : 'Enter an integer between 1 and 10 (max 10 slots)'
      );
    }
    const list = await App.api.phones.list(arm.uniqueId);
    if (list.some((s) => String(s) === String(n))) {
      return err(zh() ? '编号 ' + n + ' 已存在，请更换编号' : 'Slot ' + n + ' already exists — pick another number');
    }
    closeNewModal();
    const s = String(n);
    const res = await App.api.phones.read(arm.uniqueId, s);
    const data = res.data || {};
    data['触控笔可控区最右侧位置___'] = 0;
    data['触控笔可控区最底部位置___'] = 0;
    if (state.hco > 0) data['资源号'] = state.hco;
    if (state.gcalLast && Array.isArray(state.gcalLast.ruler) && state.gcalLast.ruler[0] > 0) {
      data['标尺卡宽高像素'] = [state.gcalLast.ruler[0], state.gcalLast.ruler[1]];
    }
    await App.api.phones.write(arm.uniqueId, s, data);
    await dash().stampEnv?.(arm, [s]);
    await refreshSlots();
    await applySlot(s);
    toast('Slot #' + s + ' created', 'ok', 1800);
  });

  // ---- 删除机位弹窗（#delModal，确认数据挂 #btnDelOk.dataset） ----------------
  $('#btnDelSlot').addEventListener('click', () => {
    const arm = state.arms[+$('#armSelect').value];
    if (!arm) return toast('No arm selected', 'warn');
    const slots = state.slots || [];
    if (!slots.length) return toast(zh() ? '没有可删除的机位' : 'No slot to delete', 'warn');
    const v = String(state.slot || slots[0]);
    $('#delMsg').textContent = zh()
      ? '将删除机位 #' + v + ' 的全部标定信息（图像中心、触控笔中心、键盘区域等），此操作不可恢复。确定删除？'
      : 'Slot #' + v + ' and ALL its calibration data will be deleted. This cannot be undone. Continue?';
    $('#btnDelOk').dataset.slot = v;
    $('#btnDelOk').dataset.uid = arm.uniqueId;
    $('#delModal').classList.add('show');
  });

  function closeDelModal() {
    $('#delModal').classList.remove('show');
  }

  $('#btnDelCancel').addEventListener('click', closeDelModal);

  $('#delModal').addEventListener('click', (e) => {
    if (e.target.id === 'delModal') closeDelModal();
  });

  $('#btnDelOk').addEventListener('click', async () => {
    const { uid, slot } = $('#btnDelOk').dataset;
    closeDelModal();
    try {
      await App.api.phones.delete(uid, slot);
    } catch (e) {
      return toast('Delete failed: ' + (e.message || e), 'err');
    }
    toast(zh() ? '机位 #' + slot + ' 已删除' : 'Slot #' + slot + ' deleted', 'ok');
    logLine('ok', 'slot #' + slot + ' deleted');
    const remain = (state.slots || []).filter((s) => String(s) !== String(slot));
    state.slots = remain;
    if (String(state.slot) === String(slot)) {
      state.slot = null;
      if (remain.length) {
        await applySlot(String(remain[0]));
      } else {
        state.cfg = {};
        dash().fillFormsFromCfg?.();
        dash().renderCfg?.();
        updateSaveBtnLabel();
        renderManualSlots();
        updateManualStatus();
        dash().updateManualStatus?.();
        syncSlotChips();
        if (state.connected) {
          $('#armState').textContent = (state.arms[+$('#armSelect').value]?.name || '--') + ' · --';
          $('#slotState').textContent = '--';
        }
        logLine('info', 'all slots deleted — waiting for user to create a new slot');
      }
    }
    await refreshSlots();
  });

  // ---- 手动页/键盘设置页机位标记（#manualSlot / #kbSlotBadge） -----------------
  function updateManualStatus() {
    const txt = state.slot ? '#' + state.slot : '#--';
    const el = $('#manualSlot');
    if (el) el.textContent = txt;
    const kb = $('#kbSlotBadge');
    if (kb) kb.textContent = txt;
  }

  // 断开连接后立即清空机位显示
  App.events.on('disconnected', () => {
    refreshSlots();
  });

  // 连接成功后按当前臂重新拉取机位列表（启动阶段处于未连接态，机位行是空的）
  App.events.on('connected', () => {
    refreshSlots();
  });

  App.slots = {
    refreshSlots,
    applySlot,
    syncSlotChips,
    updateSaveBtnLabel,
    renderManualSlots,
    updateManualStatus,
  };
})();
