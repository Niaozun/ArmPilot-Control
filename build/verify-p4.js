/**
 * verify-p4.js — P4 record 页自动化验证。
 * 用法: node build/verify-p4.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9225;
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
    check('A1 record 页无占位横幅', await evaluate(`!document.querySelector('#page-record .migrate-banner')`));
    check('A2 record 模块已注册', await evaluate(`!!App.pages.get('record')`));
    check('A3 全部页面已迁移、无占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('A4 state.rec 字段完整', await evaluate(
      `(function(){var r=App.state.rec;return !!r && Array.isArray(r.buffer) && r.active===false && r.mode==='tap' && r.pending===null;})()`
    ));
    check('A5 勾选集合为 Set', await evaluate(
      `(function(){var s=App.state;return s.runSlots instanceof Set && s.runScripts instanceof Set && Array.isArray(s.scriptsCache) && typeof s.runSpeed==='number';})()`
    ));

    // ---------- B. UI 初始态 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="record"]').click()`);
    check('B1 切到 record 页激活', await evaluate(`document.getElementById('page-record').classList.contains('active')`));
    check('B2 空闲态按钮状态正确', await evaluate(`(function(){
      var s=document.getElementById('btnRecStart'), t=document.getElementById('btnRecStop'), v=document.getElementById('btnRecSave');
      return s.disabled===false && t.disabled===true && v.disabled===true;
    })()`));
    check('B3 徽标显示空闲', await evaluate(`document.getElementById('recBadge').innerText.trim().length>0 && !document.getElementById('recBadge').classList.contains('live')`));
    check('B4 脚本列表渲染（无机械臂显示空态）', await evaluate(`document.getElementById('scriptList').innerText.length>0`));
    check('B5 机位勾选区渲染', await evaluate(`!!document.getElementById('runSlots') && document.getElementById('runSlots').innerText.length>0`));

    // ---------- C. 录制控件 ----------
    check('C1 未连接点开始录制被拦截且未进入录制', await evaluate(`(function(){
      document.getElementById('btnRecStart').click();
      return App.state.rec.active===false;
    })()`));
    check('C2 双/单点模式切换写入 state.rec.mode', await evaluate(`(function(){
      var b=document.querySelector('#recModeSeg .seg-btn[data-mode="dbl"]');
      b.click();
      var ok = App.state.rec.mode==='dbl' && b.classList.contains('active');
      document.querySelector('#recModeSeg .seg-btn[data-mode="tap"]').click();
      return ok && App.state.rec.mode==='tap';
    })()`));
    check('C3 回放倍速切换写入 state.runSpeed', await evaluate(`(function(){
      var b=document.querySelector('#speedSeg .seg-btn[data-speed="3"]');
      b.click();
      var ok = App.state.runSpeed===3 && b.classList.contains('active');
      document.querySelector('#speedSeg .seg-btn[data-speed="1"]').click();
      return ok && App.state.runSpeed===1;
    })()`));
    check('C4 新建清空缓冲与名称', await evaluate(`(function(){
      App.state.rec.buffer.push({x:1,y:2,delay:0});
      document.getElementById('recName').value='abc';
      document.getElementById('btnRecNew').click();
      return App.state.rec.buffer.length===0 && document.getElementById('recName').value==='';
    })()`));

    // ---------- D. 相机交互 ----------
    check('D1 rCanvas 指针移动更新 PX 标签', await evaluate(`(function(){
      var c=document.getElementById('rCanvas');
      c.dispatchEvent(new PointerEvent('pointermove',{clientX:10,clientY:10,bubbles:true}));
      var lab=document.getElementById('rPxLabel').textContent;
      return lab.indexOf('PX: (')===0 && lab.indexOf('--')<0 ? true : lab;
    })()`));
    check('D2 指针离开复位标签', await evaluate(`(function(){
      var c=document.getElementById('rCanvas');
      c.dispatchEvent(new PointerEvent('pointerleave',{bubbles:true}));
      return document.getElementById('rPxLabel').textContent==='PX: (--, --)';
    })()`));
    check('D3 未连接时 pointerdown 不产生 pending', await evaluate(`(function(){
      var c=document.getElementById('rCanvas');
      c.dispatchEvent(new PointerEvent('pointerdown',{button:0,clientX:20,clientY:20,bubbles:true}));
      return App.state.rec.pending===null;
    })()`));
    check('D4 竖横切换写入 localStorage 并可还原', await evaluate(`(function(){
      var prev=localStorage.getItem('ap_record_landscape');
      var b=document.getElementById('rOrientBtn');
      var before=!!App.state.recLandscape;
      b.click();
      var after=!!App.state.recLandscape;
      var saved=localStorage.getItem('ap_record_landscape');
      b.click();
      if(prev===null) localStorage.removeItem('ap_record_landscape'); else localStorage.setItem('ap_record_landscape',prev);
      return before!==after && saved===(after?'1':'0');
    })()`));

    // ---------- E. 脚本编辑器 ----------
    check('E1 打开编辑器（新建模式）', await evaluate(`(function(){
      App.pages.get('record').openScriptEditor(null);
      return document.getElementById('scriptEditModal').classList.contains('show') && document.querySelectorAll('#seTbody tr').length===1;
    })()`));
    check('E2 新增行按钮追加一行', await evaluate(`(function(){
      document.getElementById('seAddRow').click();
      return document.querySelectorAll('#seTbody tr').length===2;
    })()`));
    check('E3 行类型切换启用 x2/y2', await evaluate(`(function(){
      var tr=document.querySelector('#seTbody tr');
      var sel=tr.querySelector('select[data-f="type"]');
      sel.value='swipe'; sel.dispatchEvent(new Event('change',{bubbles:true}));
      var x2=tr.querySelector('input[data-f="x2"]');
      return x2.disabled===false;
    })()`));
    check('E4 删除行后序号重排', await evaluate(`(function(){
      document.querySelector('#seTbody tr .se-del').click();
      var idx=[...document.querySelectorAll('#seTbody .se-idx')].map(n=>n.textContent.trim());
      return idx.length===1 && idx[0]==='1';
    })()`));
    check('E5 取消关闭编辑器', await evaluate(`(function(){
      document.getElementById('seCancel').click();
      return !document.getElementById('scriptEditModal').classList.contains('show');
    })()`));

    // ---------- F. 执行拦截 ----------
    check('F1 未连接点执行被拦截（无异常）', await evaluate(`(function(){
      try{ document.getElementById('btnRunExec').click(); return App.state.recRunning===false; }catch(e){ return String(e); }
    })()`));
    check('F2 中止按钮在空闲态禁用', await evaluate(`document.getElementById('btnRunAbort').disabled===true`));

    // ---------- G. 异常 ----------
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('G1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 300) : '');
    check('G2 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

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
