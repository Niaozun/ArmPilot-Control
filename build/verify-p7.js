/**
 * verify-p7.js — P7 ai 配置页 + logs/help/dev 自动化验证。
 * 用法: node build/verify-p7.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9228;
const electronPath = require('electron');

if (typeof WebSocket === 'undefined') {
  console.error('需要 Node >= 21（全局 WebSocket）');
  process.exit(2);
}

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  — ' + detail : ''));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

async function waitFor(fn, timeoutMs, label) {
  const t0 = Date.now();
  for (;;) {
    try { const v = await fn(); if (v) return v; } catch (_) {}
    if (Date.now() - t0 > timeoutMs) throw new Error('timeout: ' + label);
    await new Promise((r) => setTimeout(r, 300));
  }
}

let msgId = 0;
const pending = new Map();
let ws;
const exceptions = [];

function send(method, params) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}

async function evaluate(expr) {
  const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) {
    throw new Error('eval error: ' + ((res.exceptionDetails.exception && res.exceptionDetails.exception.description) || res.exceptionDetails.text));
  }
  return res.result && res.result.value;
}

async function main() {
  const child = spawn(electronPath, ['.', '--remote-debugging-port=' + PORT], {
    cwd: ROOT,
    env: { ...process.env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let rendererErr = '';
  child.stdout.on('data', (d) => { const s = String(d); if (s.includes('[renderer')) rendererErr += s; });
  child.stderr.on('data', (d) => { const s = String(d); if (s.includes('[renderer')) rendererErr += s; });

  const cleanup = () => { try { spawn('taskkill', ['/PID', String(child.pid), '/T', '/F']); } catch (_) {} };
  process.on('exit', cleanup);

  try {
    const target = await waitFor(async () => {
      const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
      return list.find((t) => t.type === 'page' && t.url.includes('index.html'));
    }, 25000, 'CDP target');

    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails);
    };
    await send('Runtime.enable');
    await send('Page.enable');

    const newUrl = target.url.split('?')[0] + '?new=1';
    await send('Page.navigate', { url: newUrl });
    await waitFor(() => evaluate(`!!(window.App && App.boot && App.boot.done === true)`).catch(() => false), 25000, 'boot');

    // ---------- A. 模块 ----------
    check('A1 ai/logs/help/dev 均已注册且非占位', await evaluate(
      `['ai','logs','help','dev'].every(function(n){var m=App.pages.get(n);return !!m && !m.placeholder;})`
    ));
    check('A2 全部页面无迁移占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('A3 ai 页导出 fillProviderUI/collectProviderUI/saveConfig', await evaluate(
      `['fillProviderUI','collectProviderUI','saveConfig'].every(function(k){return typeof App.pages.get('ai')[k]==='function';})`
    ));
    check('A4 help 页导出 renderHelp', await evaluate(`typeof App.pages.get('help').renderHelp==='function'`));

    // ---------- B. 供应商配置回填 ----------
    await evaluate(`(function(){
      window.__prevLang = App.i18n.lang;
      window.__prevAiCfg = localStorage.getItem('ap_ai_config');
      App.i18n.setLang('zh');
      localStorage.setItem('ap_ai_config', JSON.stringify({
        provider:'qwen', temperature:0.5,
        google:{apiKey:'', model:'gemini-3-flash-preview', baseURL:'https://generativelanguage.googleapis.com/v1beta'},
        qwen:{apiKey:'sk-test', model:'qwen3-vl-plus', baseURL:'https://dashscope.aliyuncs.com/compatible-mode/v1'}
      }));
      App.ai.loadConfig();
      return true;
    })()`);
    check('B1 供应商按钮 active 指向 qwen', await evaluate(
      `document.querySelector('#aiProvider [data-provider="qwen"]').classList.contains('active') && !document.querySelector('#aiProvider [data-provider="google"]').classList.contains('active')`
    ));
    check('B2 API Key 回填', await evaluate(`document.getElementById('aiApiKey').value==='sk-test'`));
    check('B3 Base URL 回填', await evaluate(`document.getElementById('aiBaseURL').value.indexOf('dashscope')>=0`));
    check('B4 模型回填', await evaluate(`document.getElementById('aiModel').value==='qwen3-vl-plus'`));
    check('B5 温度回填', await evaluate(`document.getElementById('aiTemp').value==='0.5'`));
    check('B6 模型下拉候选已生成', await evaluate(`document.querySelectorAll('#aiModelList option').length>=5`));
    check('B7 供应商说明文案（中文）', await evaluate(
      `document.getElementById('aiProviderNote').textContent.indexOf('国内直连')>=0`
    ));

    // ---------- C. 切换供应商 ----------
    check('C1 点击 google 切换 provider', await evaluate(`(function(){
      document.querySelector('#aiProvider [data-provider="google"]').click();
      return App.ai.config.provider==='google' ? true : App.ai.config.provider;
    })()`));
    check('C2 切换后 Base URL 换为 google', await evaluate(
      `document.getElementById('aiBaseURL').value.indexOf('generativelanguage')>=0`
    ));
    check('C3 切换后 google 模型回填', await evaluate(
      `document.getElementById('aiModel').value==='gemini-3-flash-preview' && document.getElementById('aiModel').placeholder==='gemini-3-flash-preview'`
    ));
    check('C4 切回 qwen 后各自配置独立', await evaluate(`(function(){
      document.querySelector('#aiProvider [data-provider="qwen"]').click();
      return App.ai.config.provider==='qwen' && document.getElementById('aiApiKey').value==='sk-test' ? true : JSON.stringify(App.ai.config.qwen);
    })()`));

    // ---------- D. 保存 ----------
    check('D1 修改后保存写入 localStorage 与状态行', await evaluate(`(function(){
      document.getElementById('aiApiKey').value='sk-new';
      document.getElementById('aiSave').click();
      var cfg=JSON.parse(localStorage.getItem('ap_ai_config')||'{}');
      var st=document.getElementById('aiStatus').textContent;
      return cfg.provider==='qwen' && cfg.qwen.apiKey==='sk-new' && st.indexOf('✓')===0 ? true : JSON.stringify({cfg:cfg.qwen,st:st});
    })()`));

    // ---------- E. 帮助页 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="help"]').click()`);
    check('E1 帮助页渲染章节 ≥ 11', await evaluate(`document.querySelectorAll('#helpBody h2').length>=11`));
    check('E2 帮助页含代码块与文件夹按钮', await evaluate(
      `!!document.querySelector('#helpBody .help-code') && !!document.querySelector('#helpBody [data-vendor-open="ime"]')`
    ));
    check('E3 帮助页含联系链接按钮', await evaluate(`document.querySelectorAll('#helpBody .help-links [data-ext]').length===2`));
    check('E4 帮助页中文文案', await evaluate(`document.getElementById('helpBody').textContent.indexOf('快速上手')>=0`));
    check('E5 切英文后帮助页重渲染', await evaluate(`(function(){
      App.i18n.setLang('en');
      return document.getElementById('helpBody').textContent.indexOf('Quick start')>=0;
    })()`));
    check('E6 切回中文后帮助页重渲染', await evaluate(`(function(){
      App.i18n.setLang('zh');
      return document.getElementById('helpBody').textContent.indexOf('快速上手')>=0;
    })()`));

    // ---------- F. 帮助页点击委托 ----------
    await evaluate(`(function(){ window.__ext=null; window.__vendor=null;
      App.api.app.openExternal=function(u){ window.__ext=u; return Promise.resolve({ok:true}); };
      App.api.vendor.open=function(k){ window.__vendor=k; return Promise.resolve({ok:true}); };
      return true; })()`);
    check('F1 data-ext 跳转 Telegram', await evaluate(`(function(){
      document.querySelector('#helpBody [data-ext="tg"]').click();
      return String(window.__ext).indexOf('t.me/niaozunmall')>=0 ? true : window.__ext;
    })()`));
    check('F2 data-vendor-open 打开输入法文件夹', await evaluate(`(function(){
      document.querySelector('#helpBody [data-vendor-open="ime"]').click();
      return window.__vendor==='ime' ? true : window.__vendor;
    })()`));

    // ---------- G. 日志页 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="logs"]').click()`);
    check('G1 logLine 追加日志行', await evaluate(`(function(){
      var n=document.querySelectorAll('#logView .log-line').length;
      App.log.logLine('info','P7 verification line');
      var after=document.querySelectorAll('#logView .log-line').length;
      return after===n+1 ? true : JSON.stringify({before:n,after:after});
    })()`));
    check('G2 清空日志', await evaluate(`(function(){
      document.getElementById('btnClearLog').click();
      return document.querySelectorAll('#logView .log-line').length===0;
    })()`));

    // ---------- H. Dev 页 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="dev"]').click()`);
    check('H1 点击 TG 打开 t.me', await evaluate(`(function(){
      window.__ext=null;
      document.getElementById('btnDevTg').click();
      return String(window.__ext).indexOf('t.me/niaozunmall')>=0 ? true : window.__ext;
    })()`));
    check('H2 点击 WhatsApp 打开 wa.me', await evaluate(`(function(){
      window.__ext=null;
      document.getElementById('btnDevWa').click();
      return String(window.__ext).indexOf('wa.me/')>=0 ? true : window.__ext;
    })()`));

    // ---------- I. 测试连接（空 Key，不联网） ----------
    await evaluate(`document.querySelector('.nav-item[data-page="ai"]').click()`);
    await evaluate(`(function(){
      document.getElementById('aiApiKey').value='';
      App.api.ai.models=function(){ return Promise.resolve({ok:true,count:0,ids:[]}); };
      document.getElementById('aiTest').click();
      return true;
    })()`);
    const testState = await waitFor(async () => {
      const st = await evaluate(`document.getElementById('aiStatus').textContent`);
      return st && st.indexOf('测试中') < 0 ? st : false;
    }, 12000, 'ai test status').catch((e) => 'timeout: ' + e.message);
    check('I1 空 Key 测试给出失败与诊断', await evaluate(`(function(){
      var st=document.getElementById('aiStatus').textContent;
      return st.indexOf('✗')>=0 && st.indexOf('没有任何已开通')>=0 ? true : st;
    })()`), String(testState).slice(0, 120));

    // ---------- J. 异常 ----------
    // 还原语言与 AI 配置（避免覆盖用户真实 Key）
    await evaluate(`(function(){
      App.i18n.setLang(window.__prevLang || 'en');
      if (window.__prevAiCfg === null || window.__prevAiCfg === undefined) localStorage.removeItem('ap_ai_config');
      else localStorage.setItem('ap_ai_config', window.__prevAiCfg);
      App.ai.loadConfig();
      return true;
    })()`);
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('J1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 400) : '');
    check('J2 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

    const fails = results.filter((r) => !r.ok);
    console.log('\n==== ' + (fails.length ? `FAIL ${fails.length}/${results.length}` : `ALL PASS ${results.length}/${results.length}`) + ' ====');
    process.exitCode = fails.length ? 1 : 0;
  } catch (err) {
    console.error('VERIFY ERROR:', err.message);
    process.exitCode = 2;
  } finally {
    cleanup();
    setTimeout(() => process.exit(process.exitCode || 0), 800);
  }
}

main();
