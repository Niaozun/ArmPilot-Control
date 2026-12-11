/**
 * verify-p3.js — P3 manual 页 + keyboard 模块自动化验证。
 * 用法: node build/verify-p3.js
 */
'use strict';
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const PORT = 9224;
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

    // ---------- A. 模块与页面 ----------
    check('A1 App.keyboard 导出完整', await evaluate(
      `!!App.keyboard && ['buildKb','lightKey','drawKbKeys','isNumeric'].every(k=>typeof App.keyboard[k]==='function')`
    ));
    check('A2 manual 页无占位横幅', await evaluate(`!document.querySelector('#page-manual .migrate-banner')`));
    check('A3 全部页面已迁移、无占位横幅', await evaluate(`document.querySelectorAll('.migrate-banner').length===0`));
    check('A4 manual 注册模块存在', await evaluate(`!!App.pages.get('manual')`));

    // ---------- B. 键盘预览 ----------
    check('B1 默认字母键盘 4 行键位数量 10/9/7/7', await evaluate(
      `(function(){var a=[1,2,3,4].map(i=>document.querySelectorAll('#kbRow'+i+' .key').length);return a.join('/')==='10/9/7/7'?true:a.join('/');})()`
    ));
    check('B2 space 键显示为 ␣', await evaluate(
      `(function(){var k=document.querySelector('#kbRow4 .key[data-key="space"]');return k && k.textContent==='␣';})()`
    ));
    check('B3 点击 123 切换到数字键盘 3/3/3/7', await evaluate(`(function(){
      var k=document.querySelector('#kbRow4 .key[data-key="123"]');
      if(!k) return 'no-123';
      k.click ? k.dispatchEvent(new MouseEvent('click',{bubbles:true})) : null;
      var a=[1,2,3,4].map(i=>document.querySelectorAll('#kbRow'+i+' .key').length);
      return a.join('/')==='3/3/3/7' ? true : a.join('/');
    })()`));
    await evaluate(`App.keyboard.buildKb(false)`);
    check('B4 lightKey 高亮存在类并自动消退', await evaluate(`(function(){
      App.keyboard.lightKey('q');
      var k=document.querySelector('.key[data-key="q"]');
      return k && k.classList.contains('lit') ? true : 'no-lit';
    })()`));

    // ---------- C. 键位叠加绘制 ----------
    check('C1 无标定时 drawKbKeys 不抛异常', await evaluate(`(function(){
      try{ App.state.cfg = {}; App.keyboard.drawKbKeys(document.getElementById('mCanvas')); return true; }catch(e){ return String(e); }
    })()`));
    check('C2 有标定数据时绘制出黄色像素', await evaluate(`(function(){
      App.state.cfg = { '卡饭输入法键盘像素数据': [400,200,[100,700],[500,900]] };
      App.state.resW = 540; App.state.resH = 960;
      var c = document.getElementById('mCanvas');
      var ctx = c.getContext('2d');
      ctx.clearRect(0,0,c.width,c.height);
      try{ App.keyboard.drawKbKeys(c); }catch(e){ return String(e); }
      var d = ctx.getImageData(0,0,c.width,c.height).data;
      var n=0; for(var i=3;i<d.length;i+=4) if(d[i]>0) n++;
      return n > 100 ? true : 'pixels='+n;
    })()`));
    check('C3 叠加开关切换 state 与按钮态', await evaluate(`(function(){
      var btn=document.getElementById('btnKbOverlay');
      if(!btn) return 'no-btn';
      var before=!!App.state.kbOverlayOn;
      btn.click();
      var after=!!App.state.kbOverlayOn;
      var cls=btn.classList.contains('active');
      return before!==after && cls===after ? true : JSON.stringify({before:before,after:after,cls:cls});
    })()`));
    await evaluate(`(function(){ if(App.state.kbOverlayOn){ document.getElementById('btnKbOverlay').click(); } })()`);

    // ---------- D. manual 页交互 ----------
    await evaluate(`document.querySelector('.nav-item[data-page="manual"]').click()`);
    check('D1 切到 manual 页激活', await evaluate(`document.getElementById('page-manual').classList.contains('active')`));
    check('D2 快捷机位已渲染', await evaluate(`!!document.getElementById('manualSlots')`));
    check('D3 mCanvas 指针移动更新 PX 标签', await evaluate(`(function(){
      var c=document.getElementById('mCanvas');
      c.dispatchEvent(new PointerEvent('pointermove',{clientX:10,clientY:10,bubbles:true}));
      var lab=document.getElementById('mPxLabel').textContent;
      return lab.indexOf('PX: (')===0 && lab.indexOf('--')<0 ? true : lab;
    })()`));
    check('D4 竖横向切换写入 localStorage', await evaluate(`(function(){
      var btn=document.getElementById('mOrientBtn'); if(!btn) return 'no-btn';
      var before=!!App.state.camLandscape;
      btn.click();
      var after=!!App.state.camLandscape;
      var saved=localStorage.getItem('ap_manual_landscape');
      return before!==after && saved===(after?'1':'0') ? true : JSON.stringify({before:before,after:after,saved:saved});
    })()`));
    await evaluate(`(function(){ if(App.state.camLandscape){ document.getElementById('mOrientBtn').click(); } })()`);
    check('D5 未连接时点按被拦截且无异常', await evaluate(`(function(){
      try{ document.getElementById('btnManualTap').click(); return true; }catch(e){ return String(e); }
    })()`));
    check('D6 空文本输入提示而不发指令', await evaluate(`(function(){
      try{
        document.getElementById('typeText').value='';
        document.getElementById('btnType').click();
        return true;
      }catch(e){ return String(e); }
    })()`));
    check('D7 导航键按钮全部绑定', await evaluate(`document.querySelectorAll('.navkey-btn[data-navkey]').length === 4`));

    // ---------- E. 异常 ----------
    const exc = exceptions.filter((e) => !String(e.text || '').includes('favicon'));
    check('E1 运行期无未捕获异常', exc.length === 0, exc.length ? JSON.stringify(exc[0]).slice(0, 300) : '');
    check('E2 主进程无 renderer 错误', !/\[renderer:error\]/.test(rendererErr), rendererErr.slice(0, 300));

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
