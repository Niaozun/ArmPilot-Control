/**
 * core/ai.js — AI 视觉子系统（行为等价复刻 app.decoded.js 11327-14330）。
 * 供应商配置（AI_PROVIDERS/ap_ai_config）→ aiCallGemini(JSON) → 宽松 JSON 修复 →
 * CV 亮屏分割/边缘细化 → 粗扫 aiScanCoarse → 布局图 aiRenderLayoutMap →
 * 精配 aiFineCalibPhone → 执行流 aiRunCalibFlow。
 * 网络请求一律走 App.api.ai.chat 主进程代理；API Key 只存 localStorage，绝不硬编码。
 */
'use strict';
(function () {
  window.App = window.App || {};
  const { $, toast } = App.dom;
  const { logLine } = App.log;
  const state = App.state;
  const api = App.api;
  const zh = () => App.i18n.lang === 'zh';

  // ===== 供应商与配置（11327-11479）===========================================
  const AI_PROVIDERS = {
    google: {
      label: 'Google Gemini',
      kind: 'gemini',
      baseURL: 'https://generativelanguage.googleapis.com/v1beta',
      keyUrl: 'https://aistudio.google.com/apikey',
      placeholder: 'gemini-3-flash-preview',
      models: ['gemini-3-flash-preview', 'gemini-3-flash-lite-preview', 'gemini-3-pro-preview', 'gemini-2.0-flash-exp', 'gemini-1.5-pro', 'gemini-1.5-flash'],
      noteZh: '海外多模态模型，图像理解与 JSON 输出稳定；需要科学上网环境。在 Google AI Studio 创建 API Key。',
      noteEn: 'Overseas multimodal model with strong vision grounding and JSON output; requires a proxy in mainland China. Create an API key in Google AI Studio.',
    },
    qwen: {
      label: '阿里云 · 通义千问 (Qwen-VL)',
      kind: 'openai',
      baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      keyUrl: 'https://bailian.console.aliyun.com/?apiKey=1#/api-key',
      placeholder: 'qwen3-vl-flash',
      models: ['qwen3-vl-flash', 'qwen3-vl-plus', 'qwen-vl-plus', 'qwen-vl-max', 'qwen-vl-ocr'],
      noteZh: '国内直连、速度快、价格低，qwen3-vl-flash 支持视觉定位与结构化 JSON 输出，机位扫描/元素识别/AI 任务全部适用。在阿里云百炼控制台创建 API-KEY，模型首次调用会自动开通（也可在「模型广场」手动开通）。',
      noteEn: 'Direct China access, fast and cheap; qwen3-vl-flash supports visual grounding and structured JSON and covers slot scanning, element recognition and AI tasks. Create an API-KEY in Alibaba Model Studio; the model activates on first call (or enable it in Model Plaza).',
    },
  };
  function defaultProviderCfg(p) {
    return {
      apiKey: '',
      model: AI_PROVIDERS[p].models[0] || '',
      baseURL: AI_PROVIDERS[p].baseURL,
    };
  }
  const aiConfig = {
    provider: 'google',
    temperature: 0.2,
    google: defaultProviderCfg('google'),
    qwen: defaultProviderCfg('qwen'),
  };
  function aiCur() {
    return aiConfig[aiConfig.provider] || aiConfig.google;
  }
  function aiLoadConfig() {
    try {
      const raw = localStorage.getItem('ap_ai_config');
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && !obj.provider && (obj.apiKey || obj.model)) {
          // 旧版单对象配置 → 迁入 google
          aiConfig.google.apiKey = obj.apiKey || '';
          aiConfig.google.model = obj.model || aiConfig.google.model;
          aiConfig.temperature = Number(obj.temperature) || 0.2;
        } else if (obj) {
          Object.assign(aiConfig, obj);
          ['google', 'qwen'].forEach((p) => {
            aiConfig[p] = Object.assign(defaultProviderCfg(p), obj[p] || {});
          });
          if (!AI_PROVIDERS[aiConfig.provider]) aiConfig.provider = 'google';
        }
      }
    } catch (_) {}
    if (!(Number(aiConfig.temperature) >= 0)) aiConfig.temperature = 0.2;
    // 表单渲染属 pages/ai.js（P7），此处软挂钩：页已实装则刷新，未实装则安全跳过
    App.pages?.get?.('ai')?.fillProviderUI?.();
  }
  function aiSaveConfig() {
    localStorage.setItem('ap_ai_config', JSON.stringify(aiConfig));
  }
  function aiImageSize(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) return resolve(null);
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth || img.width, h: img.naturalHeight || img.height });
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  // ===== 调模型（走主进程代理 window.api.ai.chat）=============================
  async function aiCallGemini(prompt, imageDataUrl) {
    const cur = aiCur();
    const prov = AI_PROVIDERS[aiConfig.provider] || AI_PROVIDERS.google;
    if (!cur.apiKey) {
      throw new Error(zh() ? '请先在 AI 配置页填写 ' + prov.label + ' 的 API Key' : 'Set the ' + prov.label + ' API key in AI Config');
    }
    if (!cur.model) {
      throw new Error(zh() ? '请填写模型名称' : 'Please fill in the model name');
    }
    const temp = Number(aiConfig.temperature) || 0.2;
    const res = await api.ai.chat({
      kind: prov.kind,
      baseURL: cur.baseURL || prov.baseURL,
      apiKey: cur.apiKey,
      model: cur.model,
      temperature: temp,
      jsonMode: aiNormCoords(),
      prompt,
      imageDataUrl: imageDataUrl || null,
    });
    if (!res || !res.ok) {
      const err = res && res.error ? res.error : 'AI request failed';
      throw new Error(aiFriendlyError(err));
    }
    return res.text;
  }
  function aiFriendlyError(msg) {
    const m = String(msg);
    const isZh = zh();
    if (/does not exist or you do not have access|ModelNotOpen|not activated|no available models currently|无权访问|未开通|No endpoints|InvalidEndpoint/i.test(m)) {
      if (isZh) {
        return m + '\n→ 该模型未开通或 ID 已失效。请到供应商控制台确认模型名拼写正确且已开通，或改用推荐模型。';
      }
      return m + '\n→ Model not activated or retired. Check the model name and that it is enabled in the provider console, or use a recommended model.';
    }
    if (/invalid_api_key|Incorrect API key|401|AuthenticationError/i.test(m)) {
      if (isZh) {
        return m + '\n→ API Key 不正确或已失效，请检查后重新粘贴。';
      }
      return m + '\n→ The API key is wrong or revoked; please re-check it.';
    }
    return m;
  }

  // ===== UI-TARS 文本动作兜底解析（11563-11640）================================
  async function parseUiTarsAction(text, imageDataUrl) {
    const size = await aiImageSize(imageDataUrl);
    const W = size?.w || Math.round((typeof AT_UPSCALE === 'number' ? AT_UPSCALE : 1.5) * 540);
    const H = size?.h || Math.round((typeof AT_UPSCALE === 'number' ? AT_UPSCALE : 1.5) * 960);
    const toPx = (a, b) => [Math.round(Number(a) / 1000 * W), Math.round(Number(b) / 1000 * H)];
    const thought = (text.match(/Thought\s*:\s*([\s\S]*?)(?:\n\s*Action\s*:|$)/i) || [, ''])[1].trim().slice(0, 300);
    const base = { thought, targetLabel: '', candidates: [], __camPx: true };
    let m;
    if ((m = text.match(/finished\s*\(\s*content\s*=\s*['"]([\s\S]*?)['"]\s*\)/i))) {
      return { ...base, action: 'done', message: m[1] };
    }
    if (/wait\s*\(/.test(text)) {
      return { ...base, action: 'wait', ms: 1500 };
    }
    if ((m = text.match(/press_home\s*\(/i))) {
      return { ...base, action: 'navKey', key: 'home' };
    }
    if ((m = text.match(/press_back\s*\(/i))) {
      return { ...base, action: 'navKey', key: 'back' };
    }
    if ((m = text.match(/type\s*\(\s*content\s*=\s*['"]([\s\S]*?)['"]\s*\)/i))) {
      return { ...base, action: 'input', text: m[1] };
    }
    if ((m = text.match(/drag\s*\(\s*start_point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'\s*,\s*end_point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i))) {
      const p1 = toPx(m[1], m[2]);
      const p2 = toPx(m[3], m[4]);
      return { ...base, action: 'swipe', x: p1[0], y: p1[1], x2: p2[0], y2: p2[1] };
    }
    if ((m = text.match(/long_press\s*\(\s*point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i))) {
      const p = toPx(m[1], m[2]);
      return { ...base, action: 'longPress', x: p[0], y: p[1], ms: 900 };
    }
    if ((m = text.match(/(?:click|left_double)\s*\(\s*point\s*=\s*'<point>(\d+)\s+(\d+)<\/point>'/i))) {
      const p = toPx(m[1], m[2]);
      return { ...base, action: 'tap', x: p[0], y: p[1] };
    }
    return null;
  }

  // ===== 宽松 JSON 修复（11641-11866）=========================================
  function aiRepairCoarseScreenNums(src) {
    return src.replace(/"screen"\s*:\s*\{([^{}]*)\}/g, (whole, body) => {
      const got = {};
      let m;
      const reKv = /"(x|y|w|h)"\s*:\s*(-?\d+(?:\.\d+)?)/g;
      while ((m = reKv.exec(body))) got[m[1]] = Number(m[2]);
      if (Object.keys(got).length < 1) return whole;
      const rest = body.replace(/"(?:x|y|w|h)"\s*:\s*-?\d+(?:\.\d+)?/g, '');
      const nums = [];
      const reNum = /-?\d+(?:\.\d+)?/g;
      while ((m = reNum.exec(rest))) nums.push(Number(m[0]));
      const used = Object.values(got);
      const spare = nums.filter((n) => !used.includes(n));
      const keys = ['x', 'y', 'w', 'h'];
      let si = 0;
      let ni = 0;
      for (const k of keys) {
        if (k in got) continue;
        if (si < spare.length) got[k] = spare[si++];
        else if (ni < nums.length) got[k] = nums[ni++];
      }
      if (!keys.every((k) => typeof got[k] === 'number')) return whole;
      return '"screen": {' + keys.map((k) => '"' + k + '": ' + got[k]).join(', ') + '}';
    });
  }
  function aiParseLooseJson(text) {
    let s = String(text || '');
    const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) s = fence[1];
    const start = s.indexOf('{');
    if (start < 0) throw new SyntaxError('no JSON object found');
    let body = s.slice(start);
    const end = body.lastIndexOf('}');
    if (end >= 0) body = body.slice(0, end + 1);
    const sanitize = (o) => {
      if (Array.isArray(o)) return o.map(sanitize);
      if (o && typeof o === 'object') {
        const out = {};
        for (const [k, v] of Object.entries(o)) {
          const nk = /^[xy]2?=?$/.test(k) ? k.replace(/=+$/, '') : k;
          out[nk] = sanitize(v);
        }
        return out;
      }
      return o;
    };
    try {
      return sanitize(JSON.parse(body));
    } catch (_) {}
    let fixed = body
      .replace(/[“”„]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/，/g, ',')
      .replace(/：/g, ':');
    fixed = fixed.replace(/,\s*([}\]])/g, '$1');
    try {
      return JSON.parse(fixed);
    } catch (_) {}
    const repaired = aiRepairCoarseScreenNums(fixed);
    if (repaired !== fixed) {
      try {
        return JSON.parse(repaired);
      } catch (_) {}
    }
    const reComma = fixed
      .replace(/("(?:[^"\\]|\\.)*")\s+(?=")/g, '$1, ')
      .replace(/(\d(?:\.\d+)?|true|false|null)\s+(?=")/g, '$1, ')
      .replace(/\}\s+\{/g, '},{')
      .replace(/\]\s+\{/g, '],{');
    try {
      return JSON.parse(reComma);
    } catch (_) {}
    let inStr = false;
    let esc = false;
    const stack = [];
    for (let i = 0; i < fixed.length; i++) {
      const ch = fixed[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') inStr = true;
      else if (ch === '{' || ch === '[') stack.push(ch);
      else if (ch === '}' || ch === ']') stack.pop();
    }
    let closed = fixed;
    if (inStr) closed += '"';
    closed = closed.replace(/,\s*$/, '').replace(/,\s*"$/, '');
    for (let i = stack.length - 1; i >= 0; i--) {
      closed += stack[i] === '{' ? '}' : ']';
    }
    try {
      return JSON.parse(closed);
    } catch (_) {}
    const found = body.match(/"found"\s*:\s*(true|false)/i);
    const mx = body.match(/"x=?"\s*:\s*(-?\d+(?:\.\d+)?)/);
    const my = body.match(/"y=?"\s*:\s*(-?\d+(?:\.\d+)?)/);
    if (found && mx && my) {
      return { found: found[1] === 'true', x: +mx[1], y: +my[1] };
    }
    throw new SyntaxError('all JSON repair attempts failed');
  }
  function aiExtractElementsLoose(text) {
    const s = String(text || '');
    const out = [];
    const re = /\{[^{}]*?"label"\s*:\s*"((?:[^"\\]|\\.)*)"[^{}]*?\}/g;
    let m;
    while ((m = re.exec(s)) !== null) {
      const chunk = m[0];
      const label = m[1];
      const num = (k) => {
        const mm = chunk.match(new RegExp('"' + k + '=?"\\s*:\\s*(-?[\\d.]+)'));
        return mm ? +mm[1] : 0;
      };
      const str = (k) => {
        const mm = chunk.match(new RegExp('"' + k + '=?"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"'));
        return mm ? mm[1] : '';
      };
      const x = num('x');
      const y = num('y');
      if (!x && !y) continue;
      out.push({ label, type: str('type') || 'app', x, y, conf: num('conf') || 1 });
    }
    return out;
  }

  // ===== JSON 调用 + 结构修正（11867-12069）====================================
  async function aiCallGeminiJson(prompt, imageDataUrl) {
    const text = await aiCallGemini(prompt, imageDataUrl);
    try {
      const j = aiParseLooseJson(text);
      if (j && j.elements && !Array.isArray(j.elements) && typeof j.elements === 'object') {
        j.elements = Object.keys(j.elements)
          .sort((a, b) => (+a || 0) - (+b || 0))
          .map((k) => j.elements[k])
          .filter(Boolean);
        logLine('warn', '[AI] elements 是对象化数组，已转换为数组 (' + j.elements.length + ' 个)');
      }
      if (j && j.screen && typeof j.screen === 'object') {
        const isBbox = (o) =>
          o &&
          typeof o === 'object' &&
          !Array.isArray(o) &&
          ((Array.isArray(o.bbox) && o.bbox.length === 4) ||
            ['x', 'y', 'w', 'h'].every((k) => typeof o[k] === 'number') ||
            (typeof o.x_ratio === 'number' && typeof o.y_ratio === 'number'));
        const arr = Array.isArray(j.screen)
          ? j.screen
          : Object.keys(j.screen)
              .sort((a, b) => (+a || 0) - (+b || 0))
              .map((k) => j.screen[k]);
        const list = arr.filter(
          (e) => e && typeof e === 'object' && !Array.isArray(e) && (e.label != null || e.text != null || e.x != null || e.x_ratio != null)
        );
        const hasElements =
          Array.isArray(j.elements) && j.elements.some((e) => e && typeof e === 'object' && (e.label != null || e.text != null || e.x != null));
        if (list.length >= 2 && !hasElements) {
          j.elements = list;
          j.screen = '';
          logLine('warn', '[AI] 元素列表被放进了 screen 字段，已迁移到 elements (' + list.length + ' 个)');
        } else if (!Array.isArray(j.screen) && !isBbox(j.screen)) {
          j.screen = '';
        }
      }
      logLine(
        'info',
        '[AI] JSON keys: ' +
          Object.keys(j).join('/') +
          (j.screen && j.screen.bbox
            ? ' screen.bbox=[' + j.screen.bbox.join(',') + ']'
            : j.screen
              ? ' screen keys=' + Object.keys(j.screen).join(',')
              : '') +
          (j.screenBbox && j.screenBbox.bbox
            ? ' screenBbox.bbox=[' + j.screenBbox.bbox.join(',') + '] center=' + JSON.stringify(j.screenBbox.center || {})
            : '') +
          (j.navKeys ? ' navKeys keys=' + Object.keys(j.navKeys).join(',') : '') +
          (j.keyboard ? ' keyboard keys=' + Object.keys(j.keyboard).join(',') : '')
      );
      return j;
    } catch (e) {
      const els = aiExtractElementsLoose(text);
      if (els && els.length >= 2) {
        logLine('warn', '[AI] JSON 损坏 [' + e.message + ']，但字段级兜底成功提取 ' + els.length + ' 个元素');
        const ms = String(text).match(/"screen"\s*:\s*"([^"]*)"/);
        return { screen: ms ? ms[1] : '', elements: els };
      }
      if (/Action\s*:|<point>\d+\s+\d+</.test(text)) {
        const act = await parseUiTarsAction(text, imageDataUrl);
        if (act) {
          logLine('info', '[AI] action → ' + act.action + ' (' + (act.x ?? '') + ',' + (act.y ?? '') + ')');
          return act;
        }
      }
      throw new Error('AI 返回非 JSON [' + e.message + ']: ' + text.slice(0, 600));
    }
  }

  // ===== 进度 / 取帧（12060 起、7478-7512）=====================================
  let aiRunning = false;
  let aiCancel = false;
  function aiProgress(msg) {
    const n = $('#aiProgress');
    if (n) n.textContent = msg;
    logLine('info', '[AI] ' + msg);
  }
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
  function aiGetFrameDataUrl(enhance = false) {
    const id = mkGetFrameData();
    if (!id) return null;
    const c0 = document.createElement('canvas');
    c0.width = id.width;
    c0.height = id.height;
    c0.getContext('2d').putImageData(id, 0, 0);
    const c1 = document.createElement('canvas');
    c1.width = id.width;
    c1.height = id.height;
    const ctx = c1.getContext('2d');
    if (enhance) ctx.filter = 'brightness(1.65) contrast(1.18) saturate(1.1)';
    ctx.drawImage(c0, 0, 0);
    ctx.filter = 'none';
    return c1.toDataURL('image/jpeg', 0.85);
  }

  // ===== CV：亮屏矩形分割（12070-12241）========================================
  async function aiLitScreenRect(frameUrl) {
    try {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
        img.src = frameUrl;
      });
      const W = img.naturalWidth || state.resW || 540;
      const H = img.naturalHeight || state.resH || 960;
      const cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const px = ctx.getImageData(0, 0, W, H).data;
      const gray = (i) => px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
      const rowAvg = new Float64Array(H);
      const colAvg = new Float64Array(W);
      for (let y = 0; y < H; y++) {
        let sum = 0;
        let n = 0;
        for (let x = 0; x < W; x += 3) {
          sum += gray((y * W + x) * 4);
          n++;
        }
        rowAvg[y] = sum / n;
      }
      for (let x = 0; x < W; x++) {
        let sum = 0;
        let n = 0;
        for (let y = 0; y < H; y += 3) {
          sum += gray((y * W + x) * 4);
          n++;
        }
        colAvg[x] = sum / n;
      }
      const median = (arr) => {
        const s = arr.slice().sort((a, b) => a - b);
        return s[s.length >> 1];
      };
      const tail = (arr, ratio) => arr.slice(arr.length - Math.max(2, (arr.length * ratio) | 0));
      const desk = Math.min(
        median(Array.from(rowAvg.slice(0, Math.max(3, (H * 0.05) | 0)))),
        median(Array.from(tail(rowAvg, 0.05))),
        median(Array.from(colAvg.slice(0, Math.max(3, (W * 0.04) | 0)))),
        median(Array.from(tail(colAvg, 0.04)))
      );
      const sortedRows = Array.from(rowAvg).sort((a, b) => a - b);
      const peak = median(sortedRows.slice(-Math.max(10, (H * 0.1) | 0)));
      if (desk > 80) return null;
      if (peak - desk < 8) return null;
      const thr = desk + Math.max(4, (peak - desk) * 0.18);
      const bestRun = (arr, gap) => {
        let best = null;
        let cur = null;
        for (let i = 0; i < arr.length; i++) {
          if (arr[i] > thr) {
            if (!cur) {
              cur = { a: i, b: i };
            } else if (i - cur.b <= gap) {
              cur.b = i;
            } else {
              if (!best || cur.b - cur.a > best.b - best.a) best = cur;
              cur = { a: i, b: i };
            }
          }
        }
        if (cur && (!best || cur.b - cur.a > best.b - best.a)) best = cur;
        return best;
      };
      const rRun = bestRun(rowAvg, 45);
      const cRun = bestRun(colAvg, 30);
      if (!rRun || !cRun) return null;
      const thr2 = desk + Math.max(2.5, (peak - desk) * 0.06);
      const walk = (arr, from, dir) => {
        let dim = 0;
        let i = from + dir;
        while (i >= 0 && i < arr.length && dim <= 8) {
          if (arr[i] > thr2) dim = 0;
          else dim++;
          i += dir;
        }
        return i - dir * (dim + 1);
      };
      const top = Math.min(rRun.a, walk(rowAvg, rRun.a, -1));
      const bot = Math.max(rRun.b, walk(rowAvg, rRun.b, 1));
      const left = Math.min(cRun.a, walk(colAvg, cRun.a, -1));
      const right = Math.max(cRun.b, walk(colAvg, cRun.b, 1));
      const x = Math.max(0, left);
      const y = Math.max(0, top);
      const w = Math.min(W - 1, right) - x + 1;
      const h = Math.min(H - 1, bot) - y + 1;
      if (w < W * 0.25 || h < H * 0.35) return null;
      const ratio = w / h;
      if (ratio > 0.85 && ratio < 1.3) return null;
      let lit = 0;
      let tot = 0;
      for (let yy = y; yy < y + h; yy += 4) {
        for (let xx = x; xx < x + w; xx += 4) {
          if (gray((yy * W + xx) * 4) > thr) lit++;
          tot++;
        }
      }
      if (tot && lit / tot < 0.35) return null;
      return { x, y, w, h, desk: +desk.toFixed(1), peak: +peak.toFixed(1), fill: +(lit / tot).toFixed(2) };
    } catch (_) {
      return null;
    }
  }

  // ===== CV：屏幕四边缘细化（12242-12391）======================================
  async function aiRefineScreenEdges(frameUrl, box) {
    try {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
        img.src = frameUrl;
      });
      const W = img.naturalWidth || state.resW || 540;
      const H = img.naturalHeight || state.resH || 960;
      const cv = document.createElement('canvas');
      cv.width = W;
      cv.height = H;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const px = ctx.getImageData(0, 0, W, H).data;
      const gray = (i) => px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
      const rowAvg = new Float64Array(H);
      const colAvg = new Float64Array(W);
      for (let y = 0; y < H; y++) {
        let sum = 0;
        let n = 0;
        for (let x = 0; x < W; x += 2) {
          sum += gray((y * W + x) * 4);
          n++;
        }
        rowAvg[y] = sum / n;
      }
      for (let x = 0; x < W; x++) {
        let sum = 0;
        let n = 0;
        for (let y = 0; y < H; y += 2) {
          sum += gray((y * W + x) * 4);
          n++;
        }
        colAvg[x] = sum / n;
      }
      const DARK = 5;
      const MINRUN = 9;
      const darkRuns = (arr, lo, hi, minLen) => {
        const runs = [];
        let st = -1;
        const end = Math.min(arr.length - 1, hi);
        for (let i = Math.max(0, lo); i <= end; i++) {
          if (arr[i] < DARK) {
            if (st < 0) st = i;
          } else {
            if (st >= 0 && i - st >= minLen) runs.push({ start: st, end: i - 1 });
            st = -1;
          }
        }
        if (st >= 0 && end - st + 1 >= minLen) runs.push({ start: st, end });
        return runs;
      };
      const nearest = (runs, target, useEnd) => {
        if (!runs.length) return null;
        let best = runs[0];
        let bd = Infinity;
        for (const r of runs) {
          const p = useEnd ? r.end + 1 : r.start;
          const d = Math.abs(p - target);
          if (d < bd) {
            bd = d;
            best = r;
          }
        }
        return { p: useEnd ? best.end + 1 : best.start, dist: bd };
      };
      const yTop = Math.round(box.y);
      const xLeft = Math.round(box.x);
      const yBot = Math.round(box.y + box.h - 1);
      const xRight = Math.round(box.x + box.w - 1);
      const RANGE = 100;
      const MAXD = 80;
      const tTop = nearest(darkRuns(rowAvg, yTop - RANGE, yTop + RANGE, 8), yTop, true);
      const tBot = nearest(darkRuns(rowAvg, yBot - RANGE, yBot + RANGE, 12), yBot, false);
      const tLeft = nearest(darkRuns(colAvg, xLeft - RANGE, xLeft + RANGE, 8), xLeft, true);
      const tRight = nearest(darkRuns(colAvg, xRight - RANGE, xRight + RANGE, 12), xRight, false);
      const ok = (r) => (r && r.dist <= 80 ? r : null);
      const cTop = ok(tTop);
      const cBot = ok(tBot);
      const cLeft = ok(tLeft);
      const cRight = ok(tRight);
      const top = cTop ? cTop.p : yTop;
      const bot = cBot ? cBot.p : yBot;
      const left = cLeft ? cLeft.p : xLeft;
      const right = cRight ? cRight.p : xRight;
      const w = right - left + 1;
      const h = bot - top + 1;
      if (w < W * 0.3 || h < H * 0.3) return null;
      const ratio = w / h;
      if (ratio > 0.8 && ratio < 1.25) return null;
      return {
        x: left,
        y: top,
        w,
        h,
        confirmed: [cTop, cBot, cLeft, cRight].filter(Boolean).length,
        moved: {
          top: cTop ? top - yTop : null,
          bottom: cBot ? bot - yBot : null,
          left: cLeft ? left - xLeft : null,
          right: cRight ? right - xRight : null,
        },
      };
    } catch (_) {
      return null;
    }
  }

  // ===== 提示词（12392-12436）=================================================
  const AI_COARSE_PROMPT = "You are helping calibrate a robotic arm phone-tapper.\nAnalyze the camera image carefully. It may contain 0, 1, or a FEW smartphones lying flat (screen facing up).\nCRITICAL RULES:\n1. Only detect phones whose screen is TURNED ON (bright/lit display with visible content). Phones with black/off/dark screens must be IGNORED.\n2. Be CONSERVATIVE — only report a phone if you are HIGHLY confident it is a real smartphone screen. If unsure, do NOT include it.\n3. Do NOT hallucinate phones that are not there. Count the actual phones you can clearly see.\n4. Each phone's \"screen\" must be the exact display area, not the phone body/bezel.\n5. DO NOT mistake these for phones: LED dot-matrix boards, pegboards/perforated mesh with regular rows of colored dots, indicator light arrays, reflections, screens of monitors/laptops. A real phone shows a CONTINUOUS rectangular glass surface with app UI (text/keyboard/icons), not a grid of separated colored dots.\nReturn STRICT JSON only (no markdown, no extra text):\n{\n  \"phones\": [\n    {\n      \"screen\": {\"x\": 0, \"y\": 0, \"w\": 0, \"h\": 0},\n      \"screenOn\": true,\n      \"confidence\": 0.0\n    }\n  ]\n}\n- \"screen\": bounding box of the phone's display area in IMAGE PIXELS (x,y = top-left, w,h = width,height).\n- COORDINATE SCALE: the photo is __FRAMEW__x__FRAMEH__ PIXELS (portrait). Every value MUST be a PIXEL INTEGER in these ranges: 0<=x<=__FRAMEW__, 0<=y<=__FRAMEH__, w<=__FRAMEW__, h<=__FRAMEH__. Do NOT output 0-1000 normalized numbers, do NOT let x+w or y+h exceed the image size.\n- \"screenOn\": true only when screen is visibly lit/bright.\n- \"confidence\": 0.0 to 1.0, how sure you are this is a real lit phone screen. Only include phones with confidence >= 0.5.\n- If no clearly-visible lit-screen phone exists, return {\"phones\": []}.";
  function aiNormCoords() {
    return String((aiConfig && aiConfig.provider) || '').toLowerCase() === 'qwen';
  }
  function aiCoarsePrompt() {
    const p = AI_COARSE_PROMPT.replaceAll('__FRAMEW__', String(state.resW || 540)).replaceAll('__FRAMEH__', String(state.resH || 960));
    if (aiNormCoords()) {
      return p.replace(
        /- COORDINATE SCALE:[\s\S]*?Do NOT output 0-1000 normalized numbers, do NOT let x\+w or y\+h exceed the image size\./,
        '- COORDINATE SCALE: use NORMALIZED 0..1000 INTEGER coordinates: x and w are relative to the image WIDTH (0=left edge, 1000=right edge), y and h relative to the image HEIGHT (0=top, 1000=bottom). Ranges: 0<=x<=1000, 0<=y<=1000, 0<=w<=1000, 0<=h<=1000; x+w<=1000, y+h<=1000.'
      );
    }
    return p;
  }
  const AI_FINE_PROMPT = "Analyze this photo. Return STRICT JSON only.\n\nMANDATORY: every field in the JSON schema below MUST be present with real values — \"screen\": null or an empty \"screen\" object is a FAILURE. If the phone display is hard to see, still give your best-estimate bbox in NORMALIZED COORDINATES [y_min, x_min, y_max, x_max].\n\nFIRST: determine whether the photo actually shows a SMARTPHONE (a single slab with a continuous glass display showing UI: app icons, text, buttons, status bar).\nLED dot-matrix boards, pegboards with colored dots, mesh/perforated plates, lights, reflections on metal/plastic, and partial dark shapes are NOT smartphones.\nIf there is NO real smartphone occupying a large portion of the frame, return exactly:\n{\"notPhone\": true, \"reason\": \"short reason\"}\n\nIf a real smartphone is present, output bounding boxes in NORMALIZED COORDINATES: [y_min, x_min, y_max, x_max], where y=0 is image top, y=1000 is image bottom, x=0 is left, x=1000 is right. All values are integers 0-1000.\nORDER EXAMPLE (memorize the slot positions): a display glass spanning x=40..860 and y=10..990 MUST be written \"bbox\":[10,40,990,860] — slots are [y_min, x_min, y_max, x_max], i.e. y values in slots 1 and 3, x values in slots 2 and 4. Writing [40,10,860,990] (x first) is a FATAL error. Make sure \"center\" matches: {\"x\":450,\"y\":500}.\n\n{\n  \"notPhone\": false,\n  \"screenBbox\": {\"bbox\": [0,0,0,0], \"center\": {\"x\":0,\"y\":0}},\n  \"statusBar\": {\"system\": \"android\"|\"ios\"|\"harmonyos\", \"height_ratio\": 0},\n  \"navKeys\": {\n    \"back\": {\"x_ratio\":0, \"y_ratio\":0},\n    \"home\": {\"x_ratio\":0, \"y_ratio\":0},\n    \"menu\": {\"x_ratio\":0, \"y_ratio\":0}\n  },\n  \"keyboard\": {\"bbox\": [0,0,0,0], \"visible\": true}\n}\n\nRules for \"screenBbox\" (an OBJECT with a bbox array — NEVER a string, NEVER null):\n- \"screenBbox\" means the bounding box of the phone's glass display panel. It is an object {\"bbox\":[y_min,x_min,y_max,x_max], \"center\":{\"x\":..,\"y\":..}}, not a text description.\n- If other objects are visible near the phone (another device, tables, boxes, fixtures), include ONLY the phone's glass panel — never let the box spill onto neighbouring objects or the desk surface.\n- Sanity check before answering: a phone screen is a tall rectangle (width/height ≈ 0.4-0.7 in portrait). If your box is close to a SQUARE, it is WRONG — you included non-screen areas; shrink to the actual glowing/UL display glass.\n- The screen is the ENTIRE glass display panel of the phone, from edge to edge of the active display area.\n- The boundary is where the display glass meets the phone's physical plastic/metal frame — NOT where bright content ends.\n- IMPORTANT: The screen INCLUDES dark/black areas that are still part of the display: the black virtual navigation bar at the bottom (with back/home/menu icons), the notch/punch-hole area, and any dark UI. A black navigation bar showing faint system icons is STILL SCREEN, not bezel.\n- CRITICAL — dark wallpaper is SCREEN, not bezel: on a home screen with a dark/black wallpaper, the large dim area between the status bar (clock/battery row at top) and the first bright widgets/icons is STILL LIT DISPLAY and must be INSIDE the bbox. The top edge sits right at the status bar row (often y_min≈0-40), never at the first bright search bar or icon row. Boxing only the bright content band makes the box far too short — a fatal error.\n- Do NOT include the physical bezel/frame/body outside the glass, the table, or reflections on surrounding objects.\n- Trace all four edges precisely: leftmost glass column, rightmost glass column, topmost glass row (just above the status bar clock/icons row), bottommost glass row (below the system navigation icons).\n- The top edge is where the status bar row begins — a wide solid-black area ABOVE the clock/icons row containing speaker slots, screws, or plastic is phone body (bezel), not screen, and must be excluded.\n\nRules for \"image center\":\n- Center of the display bounding box in normalized coordinates (0-1000).\n\nRules for \"statusBar.system\":\n- \"ios\" = iPhone/iPad: iOS status bar (time on LEFT side of the notch/Dynamic Island, signal/wifi/battery on the right), no Android-style three-button nav bar, round corners with distinctive iOS look.\n- \"harmonyos\" = Huawei HarmonyOS: status bar icons and system UI in Huawei style; if it could be either Android or HarmonyOS and Chinese IME/Huawei elements are visible, prefer \"harmonyos\".\n- \"android\" = everything else (standard Android status bar: time on the right, back/home/recents nav buttons at bottom).\n\nRules for \"navKeys\":\n- Center of each SYSTEM navigation button (the OS-level back/home/recents buttons in the system navigation bar at the very bottom of the screen, usually a black/dark bar).\n- \"back\" = LEFTMOST (triangle/arrow), \"home\" = MIDDLE (circle/horizontal line), \"menu\" = RIGHTMOST (square/three lines).\n- These are in the bottom 6% of the SCREEN — they may appear as faint icons on a black bar. Do NOT confuse them with keyboard keys or in-app buttons.\n- If only a gesture pill is visible (no icons), estimate x_ratio=500 for home and leave back/menu at the bar's bottom corners.\n\nRules for \"keyboard\":\n- If an on-screen keyboard is visible, give its precise bounding box.\n- The keyboard INCLUDES its bottom function row (the row with 123/symbol switch, comma, space/mic, period, Enter/Return and any language toggle keys). The keyboard's bottom edge sits directly ABOVE the system navigation bar — there is no gap between them.\n- CRITICAL: The keyboard's top edge is the TOP OF THE FIRST LETTER/NUMBER KEY ROW (the row with Q..P on a QWERTY layout). Do NOT include anything ABOVE the letters — the candidate/suggestion word bar (predicted-words strip), the emoji/voice/settings toolbar, and the app's own input bar are all OUTSIDE the keyboard box. Including that function area stretches the key layout and every tap lands off target.\n- If no keyboard visible, set visible=false and bbox to [0,0,0,0].";
  const AI_SCREEN_ONLY_PROMPT = "Locate the smartphone's glass display panel in this photo. Return STRICT JSON only, no markdown, no extra text:\n{\"bbox\":[y_min,x_min,y_max,x_max]}\n- Integers 0-1000 normalized coordinates (y=0 image top, x=0 image left). Slot order is y,x,y,x — example glass spanning x=40..860,y=10..990 → [10,40,990,860].\n- Include the ENTIRE glass display (black nav bar at the bottom and notch/punch-hole included), exclude the physical frame/bezel.";

  // ===== 本地依赖（mkArm/saveArm/refreshArms 等价复刻 dashboard/boot）=========
  function mkArm() {
    return state.arms[state.armIdx] || state.arms[+$('#armSelect').value] || state.arms[0] || null;
  }
  function saveArm() {
    return state.arms[+$('#armSelect').value] || state.arms[state.armIdx] || state.arms[0] || state.connectedArm || null;
  }
  // boot.js 的 refreshArms 是启动闭包内函数、未挂 App；此处等价复刻
  async function refreshArms(preserve = true) {
    const sel = $('#armSelect');
    // 与 boot.js 同步：按 uniqueId 恢复选中，避免枚举顺序变化切到另一台臂
    const prevArm = state.arms[+sel.value] || state.arms[state.armIdx];
    const prevUid = preserve && prevArm ? prevArm.uniqueId : null;
    state.arms = await api.arms.list();
    sel.innerHTML = '';
    state.arms.forEach((arm, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = arm.name + ' · ' + arm.com;
      sel.appendChild(opt);
    });
    if (!state.arms.length) {
      const opt = document.createElement('option');
      opt.textContent = '— CH340 not detected —';
      sel.appendChild(opt);
    }
    const hint = $('#noArmHint');
    if (hint) hint.style.display = state.arms.length ? 'none' : '';
    if (preserve && state.arms.length) {
      let idx = prevUid ? state.arms.findIndex((a) => a.uniqueId === prevUid) : -1;
      if (idx < 0 && state.armIdx >= 0 && state.armIdx < state.arms.length) idx = state.armIdx;
      if (idx >= 0) {
        sel.value = idx;
        state.armIdx = idx;
      }
    }
    await App.slots.refreshSlots();
    App.camera.refreshCamBindState();
    App.events.emit('arms-changed');
  }

  // ===== 粗扫（12622-13082）==================================================
  async function aiScanCoarse() {
    const gcal = state.gcalLast;
    const env = gcal.env || [499, 499];
    const ruler = gcal.ruler || [50, 59];
    const imgPx = Array.isArray(gcal.imgPx) ? gcal.imgPx : [state.resW / 2, state.resH / 2];
    const mmx = 50 / ruler[0];
    const mmy = 50 / (ruler[1] - 9);
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const viewWmm = state.resW * mmx;
    const viewHmm = state.resH * mmy;
    const stepX = Math.max(60, Math.round(viewWmm / 2.5));
    const stepY = Math.max(80, Math.round(viewHmm / 2.5));
    logLine('info', '[AI] view=' + viewWmm.toFixed(0) + '×' + viewHmm.toFixed(0) + 'mm, step=' + stepX + '×' + stepY + 'mm');
    const shots = [];
    let idx = 0;
    for (let my = 0; my <= env[1]; my += stepY) {
      for (let mx = 0; mx <= env[0]; mx += stepX) {
        if (aiCancel) return [];
        aiProgress(
          zh()
            ? '拍照中… ' + ++idx + ' 张 (' + mx.toFixed(0) + ', ' + my.toFixed(0) + ') mm'
            : 'capturing… ' + ++idx + ' shots (' + mx.toFixed(0) + ', ' + my.toFixed(0) + ') mm'
        );
        const mv = await api.arm.call('move', { x: mx, y: my });
        if (!mv.ok) {
          logLine('warn', '[AI] move(' + mx.toFixed(0) + ',' + my.toFixed(0) + ') failed: ' + mv.error);
          continue;
        }
        if (mv.data === false) {
          logLine('info', '[AI] move(' + mx.toFixed(0) + ',' + my.toFixed(0) + ') over limit — skipped');
          continue;
        }
        await new Promise((r) => setTimeout(r, 1000));
        const frame = aiGetFrameDataUrl();
        if (frame) {
          shots.push({ frame, mx, my });
          try {
            const arm = mkArm();
            if (arm) {
              await api.shot.save(arm.uniqueId, frame, 'ai_debug/shot_' + idx + '_' + mx.toFixed(0) + '_' + my.toFixed(0) + '.jpg', true);
            }
          } catch (_) {}
        }
      }
    }
    logLine('info', '[AI] capture done — ' + shots.length + ' shots, now recognizing in parallel…');
    const CONC = 3;
    const cands = [];
    let cur = 0;
    let done = 0;
    async function worker() {
      while (cur < shots.length) {
        if (aiCancel) return;
        const i = cur++;
        const { frame, mx, my } = shots[i];
        aiProgress(zh() ? '识别中… ' + done + '/' + shots.length : 'recognizing… ' + done + '/' + shots.length);
        try {
          const litP = aiLitScreenRect(frame);
          const j = await aiCallGeminiJson(aiCoarsePrompt(), frame);
          const lit = await litP;
          if (lit) {
            const r = { x: lit.x, y: lit.y, w: lit.w, h: lit.h };
            const touchEdge = r.x <= 6 || r.y <= 6 || r.x + r.w >= state.resW - 6 || r.y + r.h >= state.resH - 6;
            if (touchEdge) {
              logLine('info', '[AI]   shot#' + i + ' CV drop: 框贴帧边(局部视野中心不可信) px=(' + r.x + ',' + r.y + ',' + r.w + '×' + r.h + ')');
            } else {
              const pw = r.w * mmx;
              const ph = r.h * mmy;
              if (pw >= 40 && pw <= 120 && ph >= 80 && ph <= 220) {
                const scx = r.x + r.w / 2;
                const scy = r.y + r.h / 2;
                if (scx >= 0 && scx <= state.resW && scy >= 0 && scy <= state.resH) {
                  const pcx = mx + (scx - imgPx[0]) * mmx;
                  const pcy = my + (scy - imgPx[1]) * mmy;
                  logLine(
                    'info',
                    '[AI]   CV亮屏 px=(' + r.x + ',' + r.y + ',' + r.w + '×' + r.h + ') ratio=' + (r.w / r.h).toFixed(2) +
                      ' → physCenter=(' + pcx.toFixed(1) + ',' + pcy.toFixed(1) + ')mm physSize=' + pw.toFixed(0) + '×' + ph.toFixed(0) + 'mm'
                  );
                  cands.push({
                    screen: r,
                    armPos: [mx, my],
                    physCenter: [pcx, pcy],
                    physX: pcx - pw / 2,
                    physY: pcy - ph / 2,
                    physW: pw,
                    physH: ph,
                    confidence: 0.9,
                    edge: false,
                  });
                }
              } else {
                logLine('info', '[AI]   shot#' + i + ' CV drop: 物理尺寸 ' + (r.w * mmx).toFixed(0) + '×' + (r.h * mmy).toFixed(0) + 'mm 超范围');
              }
            }
          }
          const phones = Array.isArray(j.phones) ? j.phones : [];
          logLine('info', '[AI] shot#' + i + ' @(' + mx.toFixed(0) + ',' + my.toFixed(0) + ')mm → Gemini reports ' + phones.length + ' phone(s)');
          for (const ph2 of phones) {
            if (!ph2.screen) {
              logLine('info', '[AI]   shot#' + i + ' drop: 无 screen 字段');
              continue;
            }
            if (ph2.screenOn === false) continue;
            const conf = ph2.confidence ?? 0.5;
            if (conf < 0.4) {
              logLine('info', '[AI]   skip low-confidence phone: conf=' + conf.toFixed(2));
              continue;
            }
            let scr = ph2.screen;
            if (['x', 'y', 'w', 'h'].some((k) => typeof scr[k] !== 'number' || !isFinite(scr[k]))) {
              logLine('info', '[AI]   shot#' + i + ' drop: screen 字段非数字 ' + JSON.stringify(scr).slice(0, 120));
              continue;
            }
            const maxV = Math.max(scr.x + scr.w, scr.y + scr.h, scr.w, scr.h);
            const frameMax = Math.max(state.resW, state.resH);
            let norm = aiNormCoords();
            if (!norm && maxV > frameMax * 1.05 && maxV <= 1001) {
              norm = true;
            } else if (!norm && maxV <= 1.5) {
              norm = true;
            }
            let b;
            if (norm) {
              const base = !aiNormCoords() && maxV <= 1.5 ? 1 : 1000;
              b = {
                x: (scr.x / base) * state.resW,
                y: (scr.y / base) * state.resH,
                w: (scr.w / base) * state.resW,
                h: (scr.h / base) * state.resH,
              };
              logLine(
                'info',
                '[AI]   shot#' + i + ' 检测到归一化坐标(' + base + '制) ' + JSON.stringify(scr) +
                  ' → 像素(' + b.x.toFixed(0) + ',' + b.y.toFixed(0) + ',' + b.w.toFixed(0) + '×' + b.h.toFixed(0) + ')'
              );
            } else {
              b = { x: scr.x, y: scr.y, w: scr.w, h: scr.h };
            }
            const x1 = clamp(Math.round(b.x), 0, state.resW - 10);
            const y1 = clamp(Math.round(b.y), 0, state.resH - 10);
            const x2 = clamp(Math.round(b.x + b.w), x1 + 10, state.resW);
            const y2 = clamp(Math.round(b.y + b.h), y1 + 10, state.resH);
            b = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
            const scx = b.x + b.w / 2;
            const scy = b.y + b.h / 2;
            if (scx < 0 || scx > state.resW || scy < 0 || scy > state.resH) {
              logLine('info', '[AI]   shot#' + i + ' drop: 屏幕中心(' + scx.toFixed(0) + ',' + scy.toFixed(0) + ')出画，丢弃局部框');
              continue;
            }
            const pw = b.w * mmx;
            const ph = b.h * mmy;
            if (pw < 40 || pw > 120 || ph < 80 || ph > 220) {
              logLine('info', '[AI]   shot#' + i + ' drop: 物理尺寸 ' + pw.toFixed(0) + '×' + ph.toFixed(0) + 'mm 超出 40-120×80-220 范围');
              continue;
            }
            const ratio = b.w / b.h;
            if (ratio > 0.8 && ratio < 1.25) {
              logLine('info', '[AI]   shot#' + i + ' drop: 模型框近方形 ratio=' + ratio.toFixed(2) + ' px=(' + b.x + ',' + b.y + ',' + b.w + '×' + b.h + ')，局部视野不可信');
              continue;
            }
            const pcx = mx + (scx - imgPx[0]) * mmx;
            const pcy = my + (scy - imgPx[1]) * mmy;
            const physX = pcx - pw / 2;
            const physY = pcy - ph / 2;
            const edge = b.x <= 8 || b.y <= 8 || b.x + b.w >= state.resW - 8 || b.y + b.h >= state.resH - 8;
            logLine(
              'info',
              '[AI]   phone conf=' + conf.toFixed(2) + ' px=(' + b.x + ',' + b.y + ',' + b.w + '×' + b.h + ')' + (edge ? ' [edge]' : '') +
                ' → physCenter=(' + pcx.toFixed(1) + ',' + pcy.toFixed(1) + ')mm physSize=' + pw.toFixed(0) + '×' + ph.toFixed(0) + 'mm'
            );
            cands.push({ screen: b, armPos: [mx, my], physCenter: [pcx, pcy], physX, physY, physW: pw, physH: ph, confidence: conf, edge });
          }
        } catch (e) {
          logLine('warn', '[AI] recognize shot ' + i + ' (' + mx + ',' + my + ') failed: ' + e.message);
        } finally {
          done++;
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(CONC, shots.length) }, () => worker()));
    if (aiCancel) return [];
    function iou(a, b) {
      const x1 = Math.max(a.physX, b.physX);
      const y1 = Math.max(a.physY, b.physY);
      const x2 = Math.min(a.physX + a.physW, b.physX + b.physW);
      const y2 = Math.min(a.physY + a.physH, b.physY + b.physH);
      const iw = Math.max(0, x2 - x1);
      const ih = Math.max(0, y2 - y1);
      const inter = iw * ih;
      if (inter <= 0) return 0;
      const union = a.physW * a.physH + b.physW * b.physH - inter;
      return union > 0 ? inter / union : 0;
    }
    function contain(a, b) {
      const x1 = Math.max(a.physX, b.physX);
      const y1 = Math.max(a.physY, b.physY);
      const x2 = Math.min(a.physX + a.physW, b.physX + b.physW);
      const y2 = Math.min(a.physY + a.physH, b.physY + b.physH);
      const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
      const minArea = Math.min(a.physW * a.physH, b.physW * b.physH);
      return minArea > 0 ? inter / minArea : 0;
    }
    function dist(a, b) {
      const dx = a.physCenter[0] - b.physCenter[0];
      const dy = a.physCenter[1] - b.physCenter[1];
      return Math.sqrt(dx * dx + dy * dy);
    }
    function matchReason(a, b) {
      const vIou = iou(a, b);
      const vContain = contain(a, b);
      const vDist = dist(a, b);
      if (vIou >= 0.1) return 'IoU=' + vIou.toFixed(2);
      if (vContain >= 0.4) return 'contain=' + vContain.toFixed(2);
      if (vDist < 40) return 'dist=' + vDist.toFixed(1) + 'mm<40';
      return null;
    }
    cands.sort((a, b) => b.confidence * b.physW * b.physH - a.confidence * a.physW * a.physH);
    const clusters = [];
    for (const c of cands) {
      let hit = null;
      let reason = '';
      for (const cl of clusters) {
        let r = null;
        for (const m of cl.members) {
          r = matchReason(c, m);
          if (r) break;
        }
        if (r) {
          hit = cl;
          reason = r;
          break;
        }
      }
      if (hit) {
        hit.members.push(c);
        logLine(
          'info',
          '[AI] dedup: merge center=(' + c.physCenter[0].toFixed(1) + ',' + c.physCenter[1].toFixed(1) + ') conf=' + c.confidence.toFixed(2) +
            (c.edge ? ' [edge]' : '') + ' [' + reason + ']'
        );
      } else {
        clusters.push({ members: [c] });
      }
    }
    const median = (arr) => {
      const s = [...arr].sort((a, b) => a - b);
      if (s.length % 2) return s[(s.length - 1) / 2];
      return (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
    };
    const dedup = clusters.map((cl) => {
      let wsum = 0;
      let xsum = 0;
      let ysum = 0;
      cl.members.forEach((m) => {
        const w = m.confidence * m.physW * m.physH * (m.edge ? 0.25 : 1);
        wsum += w;
        xsum += m.physCenter[0] * w;
        ysum += m.physCenter[1] * w;
      });
      const cx = xsum / wsum;
      const cy = ysum / wsum;
      const mw = median(cl.members.map((m) => m.physW));
      const mh = median(cl.members.map((m) => m.physH));
      const best = cl.members.reduce((a, b) => (b.confidence > a.confidence ? b : a));
      logLine(
        'info',
        '[AI] dedup: KEEP cluster n=' + cl.members.length + ' center=(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') size=' + mw.toFixed(0) +
          '×' + mh.toFixed(0) + 'mm conf=' + best.confidence.toFixed(2)
      );
      return {
        screen: best.screen,
        armPos: best.armPos,
        physCenter: [cx, cy],
        physX: cx - mw / 2,
        physY: cy - mh / 2,
        physW: mw,
        physH: mh,
        confidence: best.confidence,
      };
    });
    logLine('info', '[AI] raw=' + cands.length + ', clusters=' + clusters.length + ', after dedup=' + dedup.length);
    const limit = state.cfg?.触控笔宽高极限位置 || [499, 499];
    const okList = dedup.filter((c) => {
      const ok =
        c.physCenter[0] >= -2 && c.physCenter[0] <= limit[0] && c.physCenter[1] >= -2 && c.physCenter[1] <= limit[1];
      if (!ok) {
        logLine('warn', '[AI] 丢弃超限候选 center=(' + c.physCenter[0].toFixed(1) + ',' + c.physCenter[1].toFixed(1) + ')mm 超出极限 [' + limit[0] + ',' + limit[1] + ']');
      }
      return ok;
    });
    if (okList.length !== dedup.length) {
      logLine('info', '[AI] 极限过滤: ' + dedup.length + ' → ' + okList.length);
    }
    return okList;
  }

  // ===== 布局图（13083-13161）=================================================
  function aiRenderLayoutMap(dets) {
    const gcal = state.gcalLast;
    const env = gcal.env || [499, 499];
    const k = 600 / Math.max(env[0], env[1]);
    const W = Math.round(env[0] * k);
    const H = Math.round(env[1] * k);
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#0d1322';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(108,140,255,0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += k * 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += k * 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#6c8cff';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);
    ctx.fillStyle = 'rgba(108,140,255,0.9)';
    ctx.font = '11px sans-serif';
    ctx.fillText('运动范围 ' + env[0] + '×' + env[1] + ' mm', 8, 16);
    dets.forEach((d, i) => {
      const [cx, cy] = d.physCenter;
      const w = d.physW * k;
      const h = d.physH * k;
      const x = cx * k;
      const y = cy * k;
      ctx.fillStyle = 'rgba(52,211,153,0.18)';
      ctx.fillRect(x - w / 2, y - h / 2, w, h);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - w / 2, y - h / 2, w, h);
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('#' + (i + 1), x - 6, y - h / 2 - 6);
    });
    return cv.toDataURL('image/png');
  }

  // ===== 精配单机位（13161-13770）=============================================
  async function aiFineCalibPhone(cand, slotNo) {
    const gcal = state.gcalLast;
    if (!gcal || !Array.isArray(gcal.ruler)) {
      logLine('warn', '[AI] 全局标定数据缺失，跳过精扫（请先完成全局标定）');
      return null;
    }
    const env = gcal.env || [499, 499];
    if (gcal.ruler[0] < 40 || gcal.ruler[1] - 9 < 40) {
      logLine('warn', '[AI] 全局标尺卡数据可疑: [' + gcal.ruler.join(',') + ']px（50mm 标尺通常应为 60-150px）——mm 换算可能整体失准，建议重新做全局标定/标尺卡捕捉');
    }
    const homeOff = Array.isArray(gcal.homeOffset) ? gcal.homeOffset : [0, 0];
    const imgPx = Array.isArray(gcal.imgPx) ? gcal.imgPx : [state.resW / 2, state.resH / 2];
    const mmx = 50 / gcal.ruler[0];
    const mmy = 50 / (gcal.ruler[1] - 9);
    const r1 = (v) => Math.round(v * 10) / 10;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const normBox = (b) => {
      if (!b) return null;
      if (Array.isArray(b) && b.length === 4) {
        const [a1, a2, a3, a4] = b;
        const y1 = clamp(Math.round((a1 / 1000) * state.resH), 0, state.resH);
        const y2 = clamp(Math.round((a3 / 1000) * state.resH), 0, state.resH);
        const x1 = clamp(Math.round((a2 / 1000) * state.resW), 0, state.resW);
        const x2 = clamp(Math.round((a4 / 1000) * state.resW), 0, state.resW);
        if (y2 - y1 < 10 || x2 - x1 < 10) return null;
        return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      }
      if (typeof b.x === 'number' && typeof b.y === 'number' && b.w > 0 && b.h > 0) {
        const x = clamp(Math.round(b.x), 0, state.resW);
        const y = clamp(Math.round(b.y), 0, state.resH);
        const w = clamp(Math.round(b.w), 10, state.resW - x);
        const h = clamp(Math.round(b.h), 10, state.resH - y);
        return { x, y, w, h };
      }
      return null;
    };
    const fixBboxOrder = (arr, center, orient = 'portrait', tag = '') => {
      if (!Array.isArray(arr) || arr.length !== 4 || arr.some((v) => typeof v !== 'number' || !isFinite(v))) return null;
      const [a, b, c, d] = arr.map(Number);
      const score = (y1, x1, y2, x2, order) => {
        if (!(y2 > y1) || !(x2 > x1)) return null;
        const w = ((x2 - x1) / 1000) * state.resW;
        const h = ((y2 - y1) / 1000) * state.resH;
        if (w < 10 || h < 10) return null;
        const ratio = w / h;
        const nearSq = ratio > 0.82 && ratio < 1.25;
        let shapeOk;
        if (orient === 'landscape') shapeOk = ratio >= 1.25;
        else shapeOk = !nearSq;
        let centerErr = null;
        if (center && typeof center.x === 'number' && typeof center.y === 'number') {
          centerErr = Math.hypot((x1 + x2) / 2 - center.x, (y1 + y2) / 2 - center.y);
        }
        return { arr: [y1, x1, y2, x2], ratio, shapeOk, centerErr, order };
      };
      const cands = [score(a, b, c, d, 'yfirst'), score(b, a, d, c, 'xfirst')].filter(Boolean);
      if (!cands.length) return null;
      const cost = (s) => (s.shapeOk ? 0 : 10) + (s.centerErr == null ? 0 : s.centerErr / 50);
      cands.sort((p, q) => cost(p) - cost(q));
      const best = cands[0];
      if (best.order === 'xfirst') {
        logLine(
          'warn',
          '[AI] bbox 坐标序纠正' + (tag ? '(' + tag + ')' : '') + ': 模型按 [x1,y1,x2,y2] 返回 [' + arr.join(',') + ']' +
            (' → 已转 [y1,x1,y2,x2]=[' + best.arr.join(',') + '] (w/h=' + best.ratio.toFixed(2) + ')')
        );
      }
      return best.arr;
    };
    const normPt = (p) => {
      if (!p) return null;
      if (typeof p.x_ratio === 'number' && typeof p.y_ratio === 'number') {
        return [Math.round((p.x_ratio / 1000) * state.resW), Math.round((p.y_ratio / 1000) * state.resH)];
      }
      if (typeof p.x === 'number' && typeof p.y === 'number') {
        return [Math.round(clamp(p.x, 0, state.resW)), Math.round(clamp(p.y, 0, state.resH))];
      }
      return null;
    };
    const moveAndDetect = async (mx, my, tag) => {
      const mv = await api.arm.call('move', { x: mx, y: my });
      if (!mv || !mv.ok || mv.data === false) {
        logLine('warn', '[AI] fine move to (' + mx.toFixed(0) + ',' + my.toFixed(0) + ') failed/over-limit');
      }
      await new Promise((r) => setTimeout(r, 1000));
      const frame = aiGetFrameDataUrl(false);
      const arm = mkArm();
      if (arm && frame) {
        await api.shot.save(arm.uniqueId, frame, 'ai_debug/fine_' + slotNo + '_' + tag + '.jpg', true);
      }
      let det = null;
      if (frame) {
        for (let attempt = 1; attempt <= 2 && !det; attempt++) {
          try {
            const j = await aiCallGeminiJson(AI_FINE_PROMPT, frame);
            if (j && j.notPhone) {
              det = j;
              break;
            }
            const s0 = j && (j.screenBbox || j.screen);
            const bb0 = s0 ? s0.bbox || s0 : null;
            const ok0 = bb0 && (Array.isArray(bb0) ? bb0.length === 4 : typeof bb0 === 'object' && typeof bb0.x === 'number');
            if (!ok0) {
              try {
                const j2 = await aiCallGeminiJson(AI_SCREEN_ONLY_PROMPT, frame);
                const bb2 = j2 && (j2.bbox || (j2.screen && j2.screen.bbox) || (j2.screenBbox && j2.screenBbox.bbox));
                if (Array.isArray(bb2) && bb2.length === 4) {
                  j.screenBbox = { bbox: bb2 };
                  logLine('info', '[AI] fine attempt ' + attempt + ': screen-only 兜底成功 bbox=[' + bb2.join(',') + ']');
                }
              } catch (_) {}
              const s1 = j && (j.screenBbox || j.screen);
              const bb1 = s1 ? s1.bbox || s1 : null;
              const ok1 = bb1 && (Array.isArray(bb1) ? bb1.length === 4 : typeof bb1 === 'object' && typeof bb1.x === 'number');
              if (!ok1) {
                logLine('warn', '[AI] fine attempt ' + attempt + '/2: screen 缺失或格式异常 (' + String(JSON.stringify(j ? j.screenBbox || j.screen : null)).slice(0, 160) + ') → 重试');
                continue;
              }
            }
            {
              const sObj = j.screenBbox || j.screen;
              let bbRaw = sObj ? sObj.bbox || sObj : null;
              if (Array.isArray(bbRaw)) {
                const fixed = fixBboxOrder(bbRaw, sObj.center || null, 'portrait', 'screen');
                if (fixed) {
                  bbRaw = fixed;
                  if (Array.isArray(sObj.bbox)) sObj.bbox = fixed;
                  else if (j.screenBbox) j.screenBbox = { bbox: fixed };
                  else if (j.screen) j.screen = fixed;
                }
              }
              const mBox = bbRaw ? normBox(bbRaw) : null;
              const frameArea = state.resW * state.resH;
              const applyCv = (r, label) => {
                const mv2 = r.moved || {};
                const fmt = (v) => (v == null ? '保持' : v > 0 ? '+' + v : String(v));
                const anchor = label === '全局分割' ? litGlobal : mBox;
                logLine(
                  'info',
                  '[AI] CV边缘细化(' + label + ') 确认' + r.confirmed + '/4边 px=(' + r.x + ',' + r.y + ',' + r.w + '×' + r.h + ') 上' +
                    fmt(mv2.top) + ' 下' + fmt(mv2.bottom) + ' 左' + fmt(mv2.left) + ' 右' + fmt(mv2.right) +
                    ' (锚框 ' + Math.round(anchor.x) + ',' + Math.round(anchor.y) + ',' + Math.round(anchor.w) + '×' + Math.round(anchor.h) + ')'
                );
                j.screenBbox = { x: r.x, y: r.y, w: r.w, h: r.h };
                delete j.screen;
                bbRaw = j.screenBbox;
              };
              const litGlobal = await aiLitScreenRect(frame);
              let applied = false;
              if (litGlobal && litGlobal.w * litGlobal.h <= frameArea * 0.78) {
                const r = await aiRefineScreenEdges(frame, litGlobal);
                if (r && r.confirmed >= 3) {
                  applyCv(r, '全局分割');
                  applied = true;
                }
              }
              if (!applied && mBox) {
                const r = await aiRefineScreenEdges(frame, mBox);
                if (r && r.confirmed >= 2) {
                  applyCv(r, '模型框');
                  applied = true;
                }
              }
              if (!applied) {
                logLine(
                  'info',
                  '[AI] CV边界证据不足' +
                    (litGlobal
                      ? '（全局框 ' + Math.round(litGlobal.x) + ',' + Math.round(litGlobal.y) + ',' + Math.round(litGlobal.w) + '×' +
                        Math.round(litGlobal.h) + ' 面积' + ((litGlobal.w * litGlobal.h) / frameArea * 100).toFixed(0) + '%）'
                      : '') +
                    ' → 保留模型框'
                );
              }
              const fin = bbRaw ? normBox(bbRaw) : null;
              if (fin) {
                const ratio = fin.w / fin.h;
                if (ratio > 0.75 && ratio < 1.35) {
                  logLine('warn', '[AI] fine attempt ' + attempt + '/2: screen bbox 比例异常 w/h=' + ratio.toFixed(2) + '（接近方形，非手机屏幕）bbox=' + JSON.stringify(bbRaw) + ' → 重试');
                  continue;
                }
              }
            }
            det = j;
          } catch (e) {
            logLine('warn', '[AI] fine detect attempt ' + attempt + '/2 failed: ' + e.message);
          }
        }
      }
      return det;
    };
    const notes = [];
    let cx = cand.physCenter[0];
    let cy = cand.physCenter[1];
    let det = await moveAndDetect(cx, cy, 1);
    if (det && det.notPhone) {
      logLine('warn', '[AI] 候选#' + slotNo + ' 精扫确认非手机: ' + (det.reason || 'not a phone') + ' → 跳过');
      return null;
    }
    let screenPx = null;
    if (det) {
      const sObj = det.screenBbox || det.screen;
      if (sObj) screenPx = normBox(sObj.bbox || sObj);
    }
    for (let round = 0; round < 4 && screenPx; round++) {
      const margin = 15;
      const outL = margin - screenPx.x;
      const outT = margin - screenPx.y;
      const outR = screenPx.x + screenPx.w - (state.resW - margin);
      const outB = screenPx.y + screenPx.h - (state.resH - margin);
      const outOfFrame = outL > 0 || outT > 0 || outR > 0 || outB > 0;
      const scx = screenPx.x + screenPx.w / 2;
      const scy = screenPx.y + screenPx.h / 2;
      const dx = scx - imgPx[0];
      const dy = scy - imgPx[1];
      const dist = Math.hypot(dx, dy);
      if (!outOfFrame && dist < 25) break;
      const nx = clamp(cx + dx * mmx, 2, env[0] - 2);
      const ny = clamp(cy + dy * mmy, 2, env[1] - 2);
      if (Math.abs(nx - cx) < 0.3 && Math.abs(ny - cy) < 0.3) {
        notes.push('收敛停滞：移动量被包络钳制');
        break;
      }
      notes.push(
        '收敛轮' + (round + 1) + ': 屏幕中心偏(' + dx.toFixed(0) + ',' + dy.toFixed(0) + ')px' + (outOfFrame ? '[出画]' : '') +
          ' → 移(' + (nx - cx).toFixed(1) + ',' + (ny - cy).toFixed(1) + ')mm'
      );
      cx = nx;
      cy = ny;
      det = await moveAndDetect(cx, cy, 'c' + (round + 2));
      if (!det) break;
      if (det.notPhone) {
        logLine('warn', '[AI] 候选#' + slotNo + ' 收敛轮' + (round + 1) + ' 后确认非手机: ' + (det.reason || 'not a phone') + ' → 跳过');
        return null;
      }
      const sObj = det.screenBbox || det.screen;
      screenPx = sObj ? normBox(sObj.bbox || sObj) : null;
    }
    if (!screenPx) {
      logLine('warn', '[AI] 候选#' + slotNo + ' 精扫 2 次均未拿到可用屏幕框（bbox 缺失/方形/解析失败）→ 不创建机位，需手动配置');
      toast(zh() ? '机位 #' + slotNo + '：AI 未检测到屏幕，手动配置' : 'Slot #' + slotNo + ': no screen detected, configure manually', 'warn');
      return null;
    }
    const screenCenter = { x: screenPx.x + screenPx.w / 2, y: screenPx.y + screenPx.h / 2 };
    // 图像中心 = 收敛后的臂位置 (cx,cy)：此时相机正对手机屏幕中心。
    // 触控笔中心 = 图像中心 − homeOff（相机与笔尖的固定机械偏移）。
    // 旧实现直接写全局 penMm/homeOff，多手机工作区下所有机位都指向同一台手机
    // （2026-11-07 事故：机位#2 偏差 ~160mm，点击落在手机#1 上）。
    const imgCenterMm = [r1(cx), r1(cy)];
    const penCenterMm = [r1(cx - homeOff[0]), r1(cy - homeOff[1])];
    let kbRect = [0, 0, [0, 0], [0, 0]];
    const kbObj = det && det.keyboard;
    const kbRectRaw = det && det.keyboardRect;
    const kbVisible = (kbObj && kbObj.visible) || (det && det.hasKeyboard);
    let kbRaw = (kbObj && kbObj.bbox) || kbRectRaw;
    if (Array.isArray(kbRaw)) {
      kbRaw = fixBboxOrder(kbRaw, null, 'landscape', 'keyboard') || kbRaw;
    }
    const screenBottom = screenPx.y + screenPx.h;
    const navTop = screenPx.y + screenPx.h * 0.94;
    let kbBottom = 0;
    if (kbVisible && kbRaw) {
      const kb = normBox(kbRaw);
      if (kb && kb.x < screenPx.x + screenPx.w && kb.x + kb.w > screenPx.x && kb.y < screenPx.y + screenPx.h && kb.y + kb.h > screenPx.y) {
        const x1 = clamp(kb.x, screenPx.x, screenPx.x + screenPx.w);
        const x2 = clamp(kb.x + kb.w, screenPx.x, screenPx.x + screenPx.w);
        let y1 = clamp(kb.y, screenPx.y, screenPx.y + screenPx.h);
        let y2 = clamp(kb.y + kb.h, screenPx.y, screenPx.y + screenPx.h);
        const tallEnough = y2 - y1 > screenPx.h * 0.2;
        if (tallEnough && y2 < navTop - 10) {
          notes.push('keyboard底边' + Math.round(y2) + '与导航栏(顶=' + Math.round(navTop) + ')间有空隙 → 延伸(补回底部功能行)');
          y2 = Math.round(navTop);
        }
        kbRect = [0, 0, [Math.round(x1), Math.round(y1)], [Math.round(x2), Math.round(y2)]];
        kbBottom = y2;
      } else if (kb) {
        notes.push('keyboard与screen无交集 → 置零');
      }
    }
    const nav = {};
    const navRaw = (det && det.navKeys) || {};
    const fallbackX = { back: 0.17, home: 0.5, menu: 0.83 };
    for (const k of ['back', 'home', 'menu']) {
      let pt = normPt(navRaw[k]);
      let xOK = false;
      let yOK = false;
      if (pt) {
        const xr = pt[0] / screenPx.w;
        xOK = xr >= 0.05 && xr <= 0.95;
        yOK = pt[1] >= navTop && pt[1] <= screenBottom + 5;
        if (yOK && kbBottom > 0 && pt[1] < kbBottom - 3) {
          yOK = false;
          notes.push('navKey.' + k + '.y=' + pt[1] + '落在键盘内部(键盘底=' + Math.round(kbBottom) + ') → 兜底');
        }
      }
      if (pt && xOK && yOK) {
        nav[k] = pt;
      } else {
        const fx = Math.round(screenPx.x + screenPx.w * fallbackX[k]);
        const fy = Math.round(screenBottom - screenPx.h * 0.02);
        nav[k] = [fx, fy];
        if (pt) {
          notes.push('navKey.' + k + '偏差过大(xOK=' + xOK + ',yOK=' + yOK + ') → 按屏幕底部兜底');
        } else {
          notes.push('navKey.' + k + '缺失 → 兜底');
        }
      }
    }
    if (nav.back[0] > nav.menu[0]) {
      const t = nav.back;
      nav.back = nav.menu;
      nav.menu = t;
      notes.push('back/menu左右颠倒 → 交换');
    }
    if (!aiCancel) {
      const edges = {
        left: [screenPx.x, screenPx.y + screenPx.h / 2],
        top: [screenPx.x + screenPx.w / 2, screenPx.y],
        right: [screenPx.x + screenPx.w, screenPx.y + screenPx.h / 2],
        bottom: [screenPx.x + screenPx.w / 2, screenPx.y + screenPx.h],
      };
      state.aiVis = { screen: { x: screenPx.x, y: screenPx.y, w: screenPx.w, h: screenPx.h }, kb: null, edges: null, center: null };
      await new Promise((r) => setTimeout(r, 1400));
      if (!aiCancel && (kbRect[2][0] || kbRect[2][1])) {
        state.aiVis = { ...state.aiVis, kb: { x1: kbRect[2][0], y1: kbRect[2][1], x2: kbRect[3][0], y2: kbRect[3][1] } };
        await new Promise((r) => setTimeout(r, 1400));
      }
      if (!aiCancel) {
        state.aiVis = { ...state.aiVis, edges };
        await new Promise((r) => setTimeout(r, 1400));
      }
      if (!aiCancel) {
        state.aiVis = { ...state.aiVis, center: [screenCenter.x, screenCenter.y] };
        await new Promise((r) => setTimeout(r, 1200));
      }
      state.aiVis = null;
    }
    const offX = imgPx[0] - screenCenter.x;
    const offY = imgPx[1] - screenCenter.y;
    const sx1 = clamp(Math.round(screenPx.x + offX), 0, state.resW);
    const sy1 = clamp(Math.round(screenPx.y + offY), 0, state.resH);
    const sx2 = clamp(Math.round(screenPx.x + screenPx.w + offX), 0, state.resW);
    const sy2 = clamp(Math.round(screenPx.y + screenPx.h + offY), 0, state.resH);
    const navShifted = {};
    for (const k of ['back', 'home', 'menu']) {
      navShifted[k] = nav[k]
        ? [clamp(Math.round(nav[k][0] + offX), 0, state.resW), clamp(Math.round(nav[k][1] + offY), 0, state.resH)]
        : null;
    }
    const kx1 = clamp(Math.round(kbRect[2][0] + offX), 0, state.resW);
    const ky1 = clamp(Math.round(kbRect[2][1] + offY), 0, state.resH);
    const kx2 = clamp(Math.round(kbRect[3][0] + offX), 0, state.resW);
    const ky2 = clamp(Math.round(kbRect[3][1] + offY), 0, state.resH);
    const kw = Math.max(0, kx2 - kx1);
    const kh = Math.max(0, ky2 - ky1);
    const kbFinal = kw >= 120 && kh >= 50 ? [kw, kh, [kx1, ky1], [kx2, ky2]] : [0, 0, [0, 0], [0, 0]];
    if (!(kw >= 120) || !(kh >= 50)) {
      notes.push('卡饭键盘区域未检出（写入未标定值，输入前请到「机位设置→区域工具」手动拖框标定键盘区域）');
    }
    // 可控区四角按本机位触控笔中心锚定（旧实现锚在全局 penMm，多手机时整区偏移）
    const L = r1(penCenterMm[0] + (sx1 - imgPx[0]) * mmx);
    const R = r1(penCenterMm[0] + (sx2 - imgPx[0]) * mmx);
    const T = r1(penCenterMm[1] + (sy1 - imgPx[1]) * mmy);
    const B = r1(penCenterMm[1] + (sy2 - imgPx[1]) * mmy);
    const cfg = {
      机位_: slotNo,
      图像中心: imgCenterMm,
      图像中心像素: [Math.round(imgPx[0]), Math.round(imgPx[1])],
      触控笔中心: penCenterMm,
      触控笔可控区最左侧位置___: L,
      触控笔可控区最顶部位置___: T,
      触控笔可控区最右侧位置___: R,
      触控笔可控区最底部位置___: B,
      标尺卡宽高像素: [gcal.ruler[0], gcal.ruler[1]],
      图像分辨率宽度像素_: state.resW,
      图像分辨率高度像素_: state.resH,
      触控笔下降距离_: [4.5, 5],
      卡饭输入法键盘像素数据: kbFinal,
      资源号: state.hco || (state.cfg && state.cfg['资源号']) || 0,
      url地址: (state.cfg && state.cfg['url地址']) || 'http://127.0.0.1:8082/MyWcfService/getstring',
      机械臂截图路径: '',
      触控笔宽高极限位置: [env[0], env[1]],
      back键坐标___: navShifted.back,
      home键坐标___: navShifted.home,
      menu键坐标___: navShifted.menu,
      系统类型: (det && det.statusBar && det.statusBar.system) || 'android',
      手机平台:
        ({ android: '安卓', ios: '苹果', harmonyos: '鸿蒙' })[(det && det.statusBar && det.statusBar.system) || 'android'] || '安卓',
      手机屏幕像素区域: [sx1, sy1, sx2, sy2],
      游戏像素区域: [sx1, sy1, sx2, sy2],
    };
    if (notes.length) {
      logLine('warn', '[AI] slot#' + slotNo + ': ' + notes.join('; '));
    }
    logLine(
      'info',
      '[AI] slot#' + slotNo + ' 图像中心=' + imgCenterMm.join(',') + 'mm 触控笔中心=' + penCenterMm.join(',') + 'mm 屏幕=[' + sx1 + ',' + sy1 +
        ',' + sx2 + ',' + sy2 + ']px 可控区mm=[L' + L + ',T' + T + ',R' + R + ',B' + B + '] nav(back=' + navShifted.back + ',home=' +
        navShifted.home + ',menu=' + navShifted.menu + ') kb=[' + kbFinal[2] + ',' + kbFinal[3] + ']'
    );
    const arm = mkArm();
    await api.phones.write(arm.uniqueId, String(slotNo), cfg);
    aiProgress(zh() ? '✓ 机位 #' + slotNo + ' 已创建' : '✓ slot #' + slotNo + ' created');
    return cfg;
  }

  // ===== 执行流（12437-12613）=================================================
  async function aiRunCalibFlow() {
    aiRunning = true;
    aiCancel = false;
    $('#btnAiAutoCalib').disabled = true;
    $('#btnAiStop').style.display = '';
    try {
      const arm0 = mkArm();
      if (arm0 && state.slot) {
        state.cfg = await api.phones.reload(arm0.uniqueId, state.slot);
      }
      const hco = state.hco || (state.cfg && state.cfg['资源号']) || 0;
      const limit = state.cfg && state.cfg['触控笔宽高极限位置'];
      const gcal = state.gcalLast;
      logLine(
        'info',
        '[AI] start scan — hco=' + hco + ', slot=' + (state.slot || '(none)') + ', limit=' + JSON.stringify(limit) +
          ', env=' + JSON.stringify(gcal && gcal.env) + ', ruler=' + JSON.stringify(gcal && gcal.ruler)
      );
      if (!hco || hco <= 0) {
        throw new Error(zh() ? '未获取到资源号(hco)，请先连接机械臂。' : 'hco not available — connect the arm first.');
      }
      await api.arm.call('resume', {});
      const cands = await aiScanCoarse();
      if (aiCancel) {
        aiProgress('已取消');
        return;
      }
      if (!cands.length) {
        aiProgress(zh() ? '未识别到任何手机，请检查手机摆放和摄像头' : 'No phones detected');
        toast(zh() ? '未识别到手机' : 'No phones detected', 'warn');
        return;
      }
      const map = aiRenderLayoutMap(cands);
      $('#aiLayoutImg').src = map;
      $('#aiLayoutSub').textContent = zh()
        ? '识别到 ' + cands.length + ' 部手机。绿色框为手机屏幕位置，蓝色边框为机械臂运动范围。确认无误后点击继续精扫。'
        : 'Detected ' + cands.length + ' phone(s). Green boxes = phone screens, blue border = arm range. Confirm to continue fine-scan.';
      aiProgress(zh() ? '识别到 ' + cands.length + ' 部手机，请审查布局' : 'Detected ' + cands.length + ' phones — review layout');
      const ok = await new Promise((resolve) => {
        const cleanup = () => {
          $('#btnAiLayoutOk').onclick = null;
          $('#btnAiLayoutCancel').onclick = null;
          $('#aiLayoutModal').onclick = null;
          $('#aiLayoutModal').classList.remove('show');
        };
        $('#btnAiLayoutOk').onclick = () => {
          cleanup();
          resolve(true);
        };
        $('#btnAiLayoutCancel').onclick = () => {
          cleanup();
          resolve(false);
        };
        $('#aiLayoutModal').classList.add('show');
      });
      if (!ok) {
        aiProgress(zh() ? '用户取消' : 'cancelled by user');
        return;
      }
      aiProgress(zh() ? '开始精扫配置 ' + cands.length + ' 个候选…' : 'Fine-scanning ' + cands.length + ' candidates…');
      const limit2 = (state.cfg && state.cfg['触控笔宽高极限位置']) || [499, 499];
      let n = 0;
      let created = 0;
      for (let i = 0; i < cands.length; i++) {
        if (aiCancel) break;
        const pc = cands[i].physCenter || [];
        if (pc.length === 2 && (pc[0] < -2 || pc[0] > limit2[0] || pc[1] < -2 || pc[1] > limit2[1])) {
          logLine('warn', '[AI] 候选#' + (i + 1) + ' 中心(' + pc[0].toFixed(0) + ',' + pc[1].toFixed(0) + ')超机械臂极限 [' + limit2[0] + ',' + limit2[1] + ']，跳过');
          continue;
        }
        n += 1;
        const r = await aiFineCalibPhone(cands[i], n);
        if (r) created += 1;
      }
      aiProgress(zh() ? '✓ 完成，共创建 ' + created + ' 个机位' : '✓ done, ' + created + ' slots created');
      await refreshArms();
      if (created > 0) {
        const uid = saveArm() && saveArm().uniqueId;
        if (uid) {
          const slotStr = state.slot != null ? String(state.slot) : '1';
          try {
            state.cfg = await api.phones.reload(uid, slotStr);
            state.slot = slotStr;
            const dash = App.pages.get('dashboard') || {};
            if (typeof dash.fillFormsFromCfg === 'function') dash.fillFormsFromCfg();
            if (typeof dash.renderCfg === 'function') dash.renderCfg();
            if (App.slots && typeof App.slots.updateSaveBtnLabel === 'function') App.slots.updateSaveBtnLabel();
            if (App.slots && typeof App.slots.renderManualSlots === 'function') App.slots.renderManualSlots();
            if (App.slots && typeof App.slots.syncSlotChips === 'function') App.slots.syncSlotChips();
            logLine('ok', '[AI] reloaded slot #' + slotStr + ' into form after auto-calib');
          } catch (_) {}
        }
      }
    } catch (e) {
      aiProgress(zh() ? '失败: ' + e.message : 'failed: ' + e.message);
      toast(e.message, 'error');
    } finally {
      aiRunning = false;
      state.aiVis = null;
      $('#btnAiAutoCalib').disabled = false;
      $('#btnAiStop').style.display = 'none';
    }
  }

  // ===== 导出 ==================================================================
  App.ai = {
    AI_PROVIDERS,
    defaultProviderCfg,
    config: aiConfig,
    cur: aiCur,
    loadConfig: aiLoadConfig,
    saveConfig: aiSaveConfig,
    callGeminiJson: aiCallGeminiJson,
    callVision: aiCallGemini,
    getFrameDataUrl: aiGetFrameDataUrl,
    scanCoarse: aiScanCoarse,
    renderLayoutMap: aiRenderLayoutMap,
    fineCalibPhone: aiFineCalibPhone,
    normCoords: aiNormCoords,
    litScreenRect: aiLitScreenRect,
    coarsePrompt: aiCoarsePrompt,
    runCalibFlow: aiRunCalibFlow,
    cancel() {
      aiCancel = true;
      aiProgress(zh() ? '正在停止…' : 'stopping…');
    },
    isRunning() {
      return aiRunning;
    },
  };
  aiLoadConfig();
})();
