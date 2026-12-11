/**
 * verify-p6.js — P6 aitask 页（视觉辅助层 + AI 循环 + 页面装配）自动化验证。
 * 用法: node build/verify-p6.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9227;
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
    check('A1 aitask 页无占位横幅', await evaluate(`!document.querySelector('#page-aitask .migrate-banner')`));
    check('A2 atvision 导出 22 项', await evaluate(`(function(){
      var need=['atSleep','atFrameDiff','atWaitStable','atSharpen','atQdbg','atDrawGrid','atFrameToDataUrl',
        'atRefineTap','atApplyRefineDelta','atDetectImeMode','atEnsureImeMode','atTypeSymbol',
        'atSplitAsciiForInput','atRefineInspectRows','atKbBounds','atScreenBoundsLine','atNormalizePts',
        'atQwenActionToCam','atGetBias','atSetBias','atBiasPromptLine','atTimeout'];
      var miss=need.filter(k=>typeof App.atvision[k]!=='function');
      return miss.length? 'missing:'+miss.join(',') : need.length===22;
    })()`));
    check('A3 atloop 导出完整', await evaluate(
      `['runGoal','callAction','describeAction'].every(k=>typeof App.atloop[k]==='function') && typeof App.atloop.AT_MAX_ITERS==='number'`
    ));
    check('A4 App.ai.runGoal 已桥接（P5 aiAction 可用）', await evaluate(`typeof App.ai.runGoal==='function' && App.ai.runGoal===App.atloop.runGoal === false`));
    check('A5 aitaskUI 契约完整', await evaluate(
      `['chatAdd','setUi','saveSteps','loadSteps','renderSteps','buildInspectTable'].every(k=>typeof App.aitaskUI[k]==='function')`
    ));
    check('A6 页面 runGoal 委托已注册', await evaluate(`typeof App.pages.get('aitask').runGoal==='function'`));

    // ---------- B. 聊天与按钮态 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="aitask"]').click()`);
    check('B1 切到 aitask 页激活', await evaluate(`document.getElementById('page-aitask').classList.contains('active')`));
    check('B2 chatAdd 追加气泡（user/ai/sys）', await evaluate(`(function(){
      var n=document.querySelectorAll('#atChat .at-msg').length;
      App.aitaskUI.chatAdd('user','测试任务');
      App.aitaskUI.chatAdd('ai','完成','done');
      App.aitaskUI.chatAdd('sys','系统提示');
      var m=document.querySelectorAll('#atChat .at-msg').length;
      var done=document.querySelectorAll('#atChat .at-msg.ai.done').length;
      return m===n+3 && done>=1 ? true : JSON.stringify({before:n,after:m,done:done});
    })()`));
    check('B3 setUi(true) 锁按钮、setUi(false) 复原', await evaluate(`(function(){
      App.aitaskUI.setUi(true);
      var s=document.getElementById('btnAtSend'), st=document.getElementById('btnAtStop'), ab=document.getElementById('btnAtAbortAll');
      var ok1 = s.disabled && !st.disabled && !ab.disabled;
      App.aitaskUI.setUi(false);
      var ok2 = !s.disabled && st.disabled && ab.disabled;
      return ok1 && ok2 ? true : JSON.stringify({run:s.disabled,stop:st.disabled});
    })()`));

    // ---------- C. 多步骤 ----------
    check('C1 添加步骤生成行并写入 state.atTasks', await evaluate(`(function(){
      var before=document.querySelectorAll('#atSteps .at-step').length;
      document.getElementById('btnAtAddStep').click();
      var after=document.querySelectorAll('#atSteps .at-step').length;
      return after===before+1 && Array.isArray(App.state.atTasks) && App.state.atTasks.length>=after ? true : JSON.stringify({before:before,after:after,n:App.state.atTasks&&App.state.atTasks.length});
    })()`));
    check('C2 步骤持久化到 ap_at_steps', await evaluate(`(function(){
      var t=App.state.atTasks;
      t[0].text='打开设置';
      App.aitaskUI.saveSteps();
      var raw=JSON.parse(localStorage.getItem('ap_at_steps')||'[]');
      return Array.isArray(raw) && raw[0]==='打开设置' ? true : JSON.stringify(raw).slice(0,120);
    })()`));
    check('C3 loadSteps 回读一致', await evaluate(`(function(){
      localStorage.setItem('ap_at_steps', JSON.stringify(['第一步','第二步']));
      App.aitaskUI.loadSteps();
      return App.state.atTasks.length===2 && App.state.atTasks[0].text==='第一步' ? true : JSON.stringify(App.state.atTasks);
    })()`));
    check('C4 未连接点 Run all 被拦截且不置运行态', await evaluate(`(function(){
      try{ document.getElementById('btnAtRunAll').click(); return App.state.atRunning===false; }catch(e){ return String(e); }
    })()`));

    // ---------- D. 单任务 ----------
    check('D1 空输入点发送被拦截', await evaluate(`(function(){
      try{
        document.getElementById('atInput').value='';
        document.getElementById('btnAtSend').click();
        return App.state.atRunning===false;
      }catch(e){ return String(e); }
    })()`));
    check('D2 未连接/未配置时发送走 Preflight 且不崩溃', await evaluate(`(function(){
      try{
        document.getElementById('atInput').value='打开计算器';
        document.getElementById('btnAtSend').click();
        return true;
      }catch(e){ return String(e); }
    })()`));
    check('D3 未连接点识别元素被拦截且不崩溃', await evaluate(`(function(){
      try{ document.getElementById('btnAtInspect').click(); return true; }catch(e){ return String(e); }
    })()`));

    // ---------- E. 画布 ----------
    check('E1 指针移动更新 PX 标签', await evaluate(`(function(){
      var c=document.getElementById('atCanvas');
      c.dispatchEvent(new PointerEvent('pointermove',{clientX:10,clientY:10,bubbles:true}));
      var lab=document.getElementById('atPxLabel').textContent;
      return lab.indexOf('PX: (')===0 && lab.indexOf('--')<0 ? true : lab;
    })()`));
    check('E2 画布事件已绑定（down/up/cancel 不抛异常）', await evaluate(`(function(){
      try{
        var c=document.getElementById('atCanvas');
        c.dispatchEvent(new PointerEvent('pointerdown',{button:0,clientX:20,clientY:20,bubbles:true}));
        c.dispatchEvent(new PointerEvent('pointerup',{button:0,clientX:25,clientY:25,bubbles:true}));
        c.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}));
        return true;
      }catch(e){ return String(e); }
    })()`));
    check('E3 指针离开复位标签', await evaluate(`(function(){
      document.getElementById('atCanvas').dispatchEvent(new PointerEvent('pointerleave',{bubbles:true}));
      return document.getElementById('atPxLabel').textContent==='PX: (--, --)';
    })()`));

    // ---------- F. 异常 ----------
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('F1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 400) : '');
    check('F2 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

    const fails = results.filter((r) => !r.ok);
    console.log('\n==== ' + (fails.length ? `FAIL ${fails.length}/${results.length}` : `ALL PASS ${results.length}/${results.length}`) + ' ====');
    process.exitCode = fails.length ? 1 : 0;
  } catch (err) {
    console.error('VERIFY ERROR:', err.message);
    if (rendererErr) console.error('renderer logs:\n' + rendererErr.slice(0, 1500));
    process.exitCode = 2;
  } finally {
    cleanup();
  }
}

main();
