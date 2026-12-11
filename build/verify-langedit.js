/** verify-langedit.js — 语言编辑器 CDP 验证：打开/渲染/搜索/编辑/保存/生效/重置。 */
'use strict';
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const PORT = 9236;

let id = 0;
const pendingCalls = new Map();
let ws;

function send(method, params) {
  return new Promise((resolve, reject) => {
    const msgId = ++id;
    pendingCalls.set(msgId, { resolve, reject });
    ws.send(JSON.stringify({ id: msgId, method, params: params || {} }));
  });
}

async function evaluate(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}

async function connectCdp() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page' && t.url.includes('index.html'));
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error('CDP not reachable');
}

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)); }
}

async function main() {
  const child = spawn(path.join(ROOT, 'node_modules', 'electron', 'dist', 'electron.exe'), [
    '.',
    `--remote-debugging-port=${PORT}`,
  ], { cwd: ROOT, stdio: 'ignore' });

  try {
    const wsUrl = await connectCdp();
    ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (msg.method === 'Runtime.exceptionThrown') {
        console.log('PAGE-ERR', JSON.stringify(msg.params.exceptionDetails).slice(0, 500));
      }
      if (msg.id && pendingCalls.has(msg.id)) {
        const { resolve, reject } = pendingCalls.get(msg.id);
        pendingCalls.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    };
    await send('Runtime.enable');

    for (let i = 0; i < 40; i++) {
      const ready = await evaluate('!!(window.App && App.i18n && App.i18n.allKeys)').catch(() => false);
      if (ready) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    ok('B0 boot done, i18n API ready', await evaluate('!!(window.App && App.i18n && App.i18n.allKeys)'));
    ok('B1 345 个键', (await evaluate('App.i18n.allKeys().length')) >= 300);

    // 打开编辑器（轮询等 345 行渲染完成）
    await evaluate(`document.querySelector('#btnLangEdit').click()`);
    for (let i = 0; i < 30; i++) {
      const n = await evaluate(`document.querySelectorAll('#leRows tr').length`);
      if (n >= 300) break;
      await new Promise((r) => setTimeout(r, 300));
    }
    ok('B2 弹窗打开', await evaluate(`document.querySelector('#langEditModal').classList.contains('show')`));
    ok('B3 渲染全部行', await evaluate(`document.querySelectorAll('#leRows tr').length`) >= 300);
    ok('B4 语言下拉 11 项', await evaluate(`document.querySelectorAll('#leLang option').length`) === 11);

    // 搜索过滤
    await evaluate(`(() => { const s = document.querySelector('#leSearch'); s.value = 'nav.logs'; s.dispatchEvent(new Event('input')); })()`);
    await new Promise((r) => setTimeout(r, 300));
    ok('B5 搜索过滤生效', await evaluate(`document.querySelectorAll('#leRows tr').length`) <= 3);
    await evaluate(`(() => { const s = document.querySelector('#leSearch'); s.value = ''; s.dispatchEvent(new Event('input')); })()`);
    await new Promise((r) => setTimeout(r, 300));

    // 编辑 zh 的 nav.logs → 自定义词（先切编辑语言到 zh，轮询等重渲染）
    await evaluate(`(() => { const s = document.querySelector('#leLang'); s.value = 'zh'; s.dispatchEvent(new Event('change')); })()`);
    for (let i = 0; i < 30; i++) {
      const has = await evaluate(`!!document.querySelector('#leRows textarea[data-key="nav.logs"]')`);
      if (has) break;
      await new Promise((r) => setTimeout(r, 300));
    }
    await evaluate(`(() => {
      const ta = document.querySelector('#leRows textarea[data-key="nav.logs"]');
      ta.value = '自定义日志页';
      ta.dispatchEvent(new Event('input'));
    })()`);
    ok('B6 编辑行高亮', await evaluate(`!!document.querySelector('#leRows tr.le-changed textarea[data-key="nav.logs"]')`));
    await evaluate(`document.querySelector('#btnLeSave').click()`);
    await new Promise((r) => setTimeout(r, 400));
    await evaluate(`App.i18n.setLang('zh')`);
    ok('B7 t() 返回覆盖值', (await evaluate(`App.i18n.t('nav.logs')`)) === '自定义日志页');
    ok('B8 覆盖层持久化 localStorage', JSON.parse(await evaluate(`localStorage.getItem('ap_lang_overrides')`)).zh['nav.logs'] === '自定义日志页');

    // 切到 en：nav.logs 应是英文原词；切回 zh：自定义词
    await evaluate(`App.i18n.setLang('en')`);
    ok('B9 en 不受影响', (await evaluate(`App.i18n.t('nav.logs')`)) === 'Logs');
    await evaluate(`App.i18n.setLang('zh')`);
    ok('B10 zh 显示自定义词', (await evaluate(`App.i18n.t('nav.logs')`)) === '自定义日志页');

    // 恢复默认
    await evaluate(`(() => { window.confirm = () => true; document.querySelector('#btnLeReset').click(); })()`);
    await new Promise((r) => setTimeout(r, 300));
    ok('B11 重置后回默认', (await evaluate(`App.i18n.t('nav.logs')`)) === '运行日志');
    ok('B12 localStorage 覆盖清空', !JSON.parse((await evaluate(`localStorage.getItem('ap_lang_overrides')`)) || '{}').zh);

    // 导出：拦截 api（避免弹原生保存对话框），验证 payload 与文件名
    ok('B13 导出按钮存在且有文案', await evaluate(`!!document.querySelector('#btnLeExport') && document.querySelector('#btnLeExport').textContent.length > 0`));
    ok('B14 App.api.lang.export 已接线', await evaluate(`typeof App.api.lang.export === 'function'`));
    await evaluate(`(() => {
      window.__exp = null;
      App.api.lang.export = (p) => { window.__exp = p; return Promise.resolve({ ok: true, path: 'X.json' }); };
    })()`);
    // 暂存两条修改（不保存），导出应包含它们
    await evaluate(`(() => {
      for (const k of ['nav.logs', 'nav.help']) {
        const ta = document.querySelector('#leRows textarea[data-key="' + k + '"]');
        ta.value = '导出测试-' + k;
        ta.dispatchEvent(new Event('input'));
      }
    })()`);
    await evaluate(`document.querySelector('#btnLeExport').click()`);
    await new Promise((r) => setTimeout(r, 500));
    const exp = await evaluate(`window.__exp`);
    ok('B15 导出 payload 含两条修改', exp && exp.data && exp.data.overrides['nav.logs'] === '导出测试-nav.logs' && exp.data.overrides['nav.help'] === '导出测试-nav.help', exp && exp.data && exp.data.overrides);
    ok('B16 导出文件名 armpilot-lang-zh.json', exp && exp.fileName === 'armpilot-lang-zh.json');
    ok('B17 导出元数据完整', exp && exp.data.lang === 'zh' && exp.data.app === 'ArmPilot Control' && !!exp.data.exportedAt);

    // 清理测试写入的 ap_lang（恢复启动前语言由用户系统自行保持，这里只清覆盖层）
    console.log(`\n== ${pass} passed, ${fail} failed ==`);
    process.exitCode = fail ? 1 : 0;
  } finally {
    try { await send('Page.close'); } catch {}
    await new Promise((r) => setTimeout(r, 800));
    try { child.kill(); } catch {}
  }
}

main().catch((e) => { console.error('FATAL', e); process.exit(2); });
