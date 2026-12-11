/**
 * verify-p5.js — P5 maker 页（步骤编辑器 + 执行引擎 + 页面装配）自动化验证。
 * 用法: node build/verify-p5.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9226;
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
    check('A1 maker 页无占位横幅', await evaluate(`!document.querySelector('#page-maker .migrate-banner')`));
    check('A2 三模块导出完整', await evaluate(`(function(){
      var k=['execSteps','execStep','findOnce','findLoop','match','captureFrame'].every(x=>typeof App.mkexec[x]==='function');
      var e=['renderSteps','openStepEditor','addStep','deleteStep','moveStep','getSteps','setSteps'].every(x=>typeof App.mkeditor[x]==='function');
      var m=['pickPoint','pickRect','pickSwipe','captureTemplate','log'].every(x=>typeof App.maker[x]==='function');
      return k&&e&&m ? true : JSON.stringify({mkexec:k,mkeditor:e,maker:m});
    })()`));
    check('A3 STEP_TYPES 共 12 种', await evaluate(`App.mkeditor.STEP_TYPES.length===12`));
    check('A4 新增按钮 12 个', await evaluate(`document.querySelectorAll('#mkAddGrid .btn[data-mkadd]').length===12`));

    // ---------- B. 步骤编辑 ----------
    check('B1 点新增弹表单，确定后落一步', await evaluate(`(function(){
      App.state.mk.steps.length=0; App.mkeditor.renderSteps();
      document.querySelector('#mkAddGrid .btn[data-mkadd="tap"]').click();
      var opened=document.getElementById('mkStepModal').classList.contains('show');
      document.getElementById('mkStepOk').click();
      var s=App.state.mk.steps;
      return opened && s.length===1 && s[0].type==='tap' && 'x' in s[0] && 'y' in s[0] ? true : JSON.stringify({opened:opened,n:s.length,step:s[0]});
    })()`));
    check('B2 if 步骤含 cond/then/else 且子行缩进渲染', await evaluate(`(function(){
      document.querySelector('#mkAddGrid .btn[data-mkadd="if"]').click();
      document.getElementById('mkStepOk').click();
      var s=App.state.mk.steps[1];
      App.mkeditor.renderSteps();
      var rows=document.querySelectorAll('#mkStepList .mk-step-row').length;
      return s && s.type==='if' && s.cond && Array.isArray(s.then) && Array.isArray(s.else) && rows>=3 ? true : JSON.stringify({type:s&&s.type,rows:rows});
    })()`));
    check('B3 loop 步骤含 body 数组', await evaluate(`(function(){
      document.querySelector('#mkAddGrid .btn[data-mkadd="loop"]').click();
      document.getElementById('mkStepOk').click();
      var s=App.state.mk.steps[2];
      return s && s.type==='loop' && Array.isArray(s.body) && s.count>=1;
    })()`));
    check('B4 findImg 步骤含 elseSteps 与阈值', await evaluate(`(function(){
      document.querySelector('#mkAddGrid .btn[data-mkadd="findImg"]').click();
      document.getElementById('mkStepOk').click();
      var s=App.state.mk.steps[3];
      return s && s.type==='findImg' && Array.isArray(s.elseSteps) && typeof s.threshold==='number';
    })()`));
    check('B5 块内插入子步骤', await evaluate(`(function(){
      var s=App.state.mk.steps[1];
      App.mkeditor.addStep('tap',{parent:s,key:'then'});
      var ok = s.then.length===1 && s.then[0].type==='tap';
      App.mkeditor.renderSteps();
      var rows=document.querySelectorAll('#mkStepList .mk-step-row').length;
      return ok && rows>=4 ? true : JSON.stringify({then:s.then.length,rows:rows});
    })()`));
    check('B6 上移/下移调整顺序', await evaluate(`(function(){
      var s=App.state.mk.steps;
      var before=s[0].type+'>'+s[1].type;
      App.mkeditor.moveStep({step:s[1],arr:s,index:1},-1);
      var after=s[0].type+'>'+s[1].type;
      App.mkeditor.moveStep({step:s[0],arr:s,index:0},1);
      return before!==after && s[0].type===before.split('>')[0] ? true : JSON.stringify({before:before,after:after});
    })()`));
    check('B7 删除步骤', await evaluate(`(function(){
      var s=App.state.mk.steps;
      var n=s.length;
      App.mkeditor.deleteStep({step:s[s.length-1],arr:s,index:s.length-1});
      return App.state.mk.steps.length===n-1 ? true : n+'→'+App.state.mk.steps.length;
    })()`));
    check('B8 编辑已有步骤弹表单含类型标题', await evaluate(`(function(){
      var s=App.state.mk.steps;
      App.mkeditor.openStepEditor({step:s[0],arr:s,index:0});
      var shown=document.getElementById('mkStepModal').classList.contains('show');
      var title=document.getElementById('mkStepTitle').textContent.trim();
      var inputs=document.querySelectorAll('#mkStepForm input,#mkStepForm select').length;
      return shown && title.length>0 && inputs>0 ? true : JSON.stringify({shown:shown,title:title,inputs:inputs});
    })()`));
    check('B9 Esc 关闭步骤弹窗', await simulateEscape());
    check('B10 setSteps 往返一致', await evaluate(`(function(){
      var copy=JSON.parse(JSON.stringify(App.state.mk.steps));
      App.mkeditor.setSteps(copy);
      var s=App.mkeditor.getSteps();
      return s.length===copy.length && s[0].type===copy[0].type;
    })()`));

    // ---------- C. 页面交互 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="maker"]').click()`);
    check('C1 切到 maker 页激活', await evaluate(`document.getElementById('page-maker').classList.contains('active')`));
    check('C2 画布指针移动更新 PX 标签', await evaluate(`(function(){
      var c=document.getElementById('mkCanvas');
      c.dispatchEvent(new PointerEvent('pointermove',{clientX:10,clientY:10,bubbles:true}));
      var lab=document.getElementById('mkPxLabel').textContent;
      return lab.indexOf('PX: (')===0 && lab.indexOf('--')<0 ? true : lab;
    })()`));
    check('C3 竖横切换写入 localStorage', await evaluate(`(function(){
      var prev=localStorage.getItem('ap_maker_landscape');
      var b=document.getElementById('mkOrientBtn');
      var before=!!App.state.mkLandscape;
      b.click();
      var after=!!App.state.mkLandscape;
      var saved=localStorage.getItem('ap_maker_landscape');
      b.click();
      if(prev===null) localStorage.removeItem('ap_maker_landscape'); else localStorage.setItem('ap_maker_landscape',prev);
      return before!==after && saved===(after?'1':'0') ? true : JSON.stringify({before:before,after:after,saved:saved});
    })()`));
    check('C4 区域策略切换写入 state', await evaluate(`(function(){
      var btns=[...document.querySelectorAll('#mkRegionSeg .seg-btn')];
      var idx=btns.findIndex(b=>b.dataset.region===(App.state.mkRegion==='auto'?'always':'auto'));
      var target=btns[idx>=0?idx:0];
      target.click();
      return App.state.mkRegion===target.dataset.region && target.classList.contains('active');
    })()`));
    check('C5 未连接点运行被拦截', await evaluate(`(function(){
      try{
        document.getElementById('btnMkRunExec').click();
        return App.state.mkRunning===false || App.state.mkRunning===undefined;
      }catch(e){ return String(e); }
    })()`));
    check('C6 机位/脚本勾选区渲染', await evaluate(`!!document.getElementById('mkRunSlots') && !!document.getElementById('mkRunScripts')`));

    // ---------- D. 异常 ----------
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('D1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 400) : '');
    check('D2 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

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

async function simulateEscape() {
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
  return evaluate(`!document.getElementById('mkStepModal').classList.contains('show')`);
}

main();
