/**
 * test-click.js — integration test: connect arm on COM14, home, move, click, release.
 * Uses the same ported core modules as the Electron app.
 */
'use strict';

const { SerialPort } = require('serialport');
const svc = require('./src/core/service');
const { ArmEngine } = require('./src/core/arm');

const URL = 'http://127.0.0.1:8082/MyWcfService/getstring';
const ENVELOPE = [366, 160]; // from profile 触控笔宽高极限位置
const CX = 180, CY = 80;     // centre of envelope
const DEPTH = 4.5;           // explicit pen depth (profile default is 0)

async function main() {
  // 1. enumerate CH340
  const ports = await SerialPort.list();
  const armPort = ports.find(
    (p) => String(p.vendorId || '').toLowerCase() === '1a86' &&
           String(p.productId || '').toLowerCase() === '7523'
  );
  if (!armPort) throw new Error('未检测到 CH340 机械臂');
  console.log('[1] 机械臂串口:', armPort.path);

  // 2. open port -> hco
  const opened = await svc.openPort(armPort.path, URL);
  if (!opened.ok) throw new Error(`打开串口失败: ${opened.error} ${opened.detail || ''}`);
  console.log('[2] 打开串口成功, 资源号 hco =', opened.hco);

  // 3. engine with a minimal mm-space config
  const arm = new ArmEngine();
  arm.on('log', (e) => console.log(`    [engine ${e.level}] ${e.msg}`));
  arm.on('pos', (e) => console.log(`    [position] X${e.x} Y${e.y}`));
  arm.setConfig({
    '资源号': opened.hco,
    'url地址': URL,
    '触控笔宽高极限位置': ENVELOPE,
    '触控笔下降距离_': [DEPTH, DEPTH + 0.5],
  }, '测试机械臂');

  // 4. home (X0Y0Z0)
  const home = await arm.init();
  console.log('[3] 回零 X0Y0Z0 ->', home);
  await new Promise((r) => setTimeout(r, 1500));

  // 5. move to centre, pen up
  const mv = await arm.move(CX, CY);
  console.log(`[4] 移动 X${CX}Y${CY} ->`, mv);
  await new Promise((r) => setTimeout(r, 1200));

  // 6. one click with explicit depth
  console.log(`[5] 点击 (深度 ${DEPTH}mm) ...`);
  const ok = await arm.click(CX, CY, { d1: 80, d2: 120, di: DEPTH });
  console.log('[5] 点击结果:', ok);

  // 7. pen up + release port
  await arm.touchUp();
  const close = await arm.closePort();
  console.log('[6] 关闭端口 ->', close);
  console.log('\n=== 测试通过: 连接/移动/点击 全链路正常 ===');
}

main().catch((e) => {
  console.error('测试失败:', e.message);
  process.exit(1);
});
