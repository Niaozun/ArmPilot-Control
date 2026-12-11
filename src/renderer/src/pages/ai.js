/**
 * pages/ai.js — AI 配置页（P7 实装）。
 * 行为等价复刻 app.decoded.js：
 *   aiFillProviderUI (11408-11458) / aiCollectProviderUI (11459-11473)
 *   #aiSave (11935-11949) / #aiProvider [data-provider] 切换 (11950-11963)
 *   #aiTest 测试连接 + 失败诊断 ai.models (11964-12023)
 * 底层配置读写与调用由 core/ai.js 提供（App.ai.*）。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, $$ } = App.dom;
  const ai = App.ai;
  const zh = () => App.i18n.lang === 'zh';
  const t = (k) => App.i18n.t(k);

  const prov = () => ai.AI_PROVIDERS[ai.config.provider] || ai.AI_PROVIDERS.google;

  function fillProviderUI() {
    const p = prov();
    const cur = ai.cur();
    $$('#aiProvider [data-provider]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.provider === ai.config.provider);
    });
    const key = $('#aiApiKey');
    if (key) key.value = cur.apiKey || '';
    const base = $('#aiBaseURL');
    if (base) base.value = cur.baseURL || p.baseURL;
    const model = $('#aiModel');
    if (model) {
      model.value = cur.model || '';
      model.placeholder = p.placeholder || '';
    }
    const list = $('#aiModelList');
    if (list) {
      list.innerHTML = (p.models || []).map((m) => '<option value="' + m + '"></option>').join('');
    }
    const temp = $('#aiTemp');
    if (temp) temp.value = ai.config.temperature ?? 0.2;
    const keyLink = $('#aiKeyLink');
    if (keyLink) {
      keyLink.href = p.keyUrl;
      keyLink.textContent = p.keyUrl;
    }
    const note = $('#aiProviderNote');
    if (note) note.textContent = (zh() ? p.noteZh : p.noteEn) || '';
    const help = $('#aiHelpBlock');
    if (help) {
      help.innerHTML = t('ai.helpBlock');
      const inner = help.querySelector('#aiKeyLink');
      if (inner) {
        inner.href = p.keyUrl;
        inner.textContent = p.keyUrl;
      }
    }
  }

  function collectProviderUI() {
    const cur = ai.cur();
    const key = $('#aiApiKey');
    if (key) cur.apiKey = key.value.trim();
    const model = $('#aiModel');
    if (model) cur.model = model.value.trim() || prov().models[0] || '';
    const base = $('#aiBaseURL');
    if (base) cur.baseURL = base.value.trim() || prov().baseURL;
    const temp = $('#aiTemp');
    if (temp) ai.config.temperature = Number(temp.value) || 0.2;
  }

  /** 与旧版 aiSaveConfig 等价：先收集表单，再落盘。 */
  function saveConfig() {
    collectProviderUI();
    ai.saveConfig();
  }

  $('#aiSave').addEventListener('click', () => {
    saveConfig();
    const st = $('#aiStatus');
    if (!st) return;
    st.textContent = zh() ? '✓ 已保存' : '✓ saved';
    st.style.color = 'var(--good)';
    setTimeout(() => {
      st.textContent = '';
    }, 2500);
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#aiProvider [data-provider]');
    if (!btn) return;
    collectProviderUI();
    ai.config.provider = btn.dataset.provider;
    fillProviderUI();
  });

  $('#aiTest').addEventListener('click', async () => {
    saveConfig();
    const st = $('#aiStatus');
    if (!st) return;
    st.style.color = 'var(--muted)';
    st.textContent = zh() ? '测试中…' : 'testing…';
    try {
      const reply = await ai.callVision('Reply with exactly: OK');
      if (String(reply).trim().includes('OK')) {
        st.textContent = zh() ? '✓ 连接成功' : '✓ connected';
        st.style.color = 'var(--good)';
      } else {
        st.textContent = (zh() ? '⚠ 连接异常: ' : '⚠ unexpected: ') + String(reply).slice(0, 60);
        st.style.color = 'var(--warn)';
      }
    } catch (err) {
      let msg = (zh() ? '✗ 失败: ' : '✗ ') + err.message;
      st.style.color = 'var(--bad)';
      try {
        const p = prov();
        const cur = ai.cur();
        const res = await window.api.ai.models({ kind: p.kind, baseURL: cur.baseURL || p.baseURL, apiKey: cur.apiKey });
        if (res && res.ok) {
          if (res.count > 0) {
            msg += zh()
              ? '\n\n【诊断】Key 有效。该账号当前可访问 ' + res.count + ' 个模型，前 20 个：\n' + res.ids.slice(0, 20).join(', ') +
                '\n→ 你填的模型名不在可用范围或未就绪，请从上方列表中选用一个视觉/vision 模型。'
              : '\n\n[diag] Key valid. ' + res.count + ' models accessible. First 20:\n' + res.ids.slice(0, 20).join(', ') +
                '\n→ Your model name is not in the available list; pick a vision model from the list above.';
          } else {
            msg += zh()
              ? '\n\n【诊断】Key 通过鉴权，但账号下没有任何已开通/可用模型。请先到供应商控制台「模型广场/在线推理」开通一个视觉模型。'
              : '\n\n[diag] Key authenticated, but no models are enabled. Enable a vision model in the provider console first.';
          }
        } else {
          msg += zh()
            ? '\n\n【诊断】连“模型清单”接口也被拒绝（' + ((res && res.error) || (res && res.status)) + '），通常是 Key 无效、欠费或未实名。'
            : '\n\n[diag] The model-list request was also rejected (' + ((res && res.error) || (res && res.status)) + '); usually an invalid/unpaid/unverified key.';
        }
      } catch (_) {}
      st.textContent = msg;
    }
  });

  App.pages.register('ai', {
    fillProviderUI,
    collectProviderUI,
    saveConfig,
    onShow() {
      fillProviderUI();
    },
    onConnected() {},
    onLang() {
      fillProviderUI();
    },
  });

  // 页面模块晚于 core/ai.js 加载，故在此补一次表单回填
  fillProviderUI();
})();
