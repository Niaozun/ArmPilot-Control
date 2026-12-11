/** verify-slot-anchor.js — 验证 AI 精扫机位坐标按本机位收敛位置锚定（2026-11-07 事故修复）。 */
'use strict';
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'renderer', 'src', 'core', 'ai.js'), 'utf8');

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) { pass++; console.log('  PASS ' + n); } else { fail++; console.log('  FAIL ' + n + (extra !== undefined ? ' — ' + String(extra).slice(0, 160) : '')); } };

// ---- 静态断言：源码里的锚定公式 ----
ok('图像中心 = [r1(cx), r1(cy)]（收敛位置）', src.includes('const imgCenterMm = [r1(cx), r1(cy)];'));
ok('触控笔中心 = 图像中心 − homeOff', src.includes('const penCenterMm = [r1(cx - homeOff[0]), r1(cy - homeOff[1])];'));
ok('可控区 L/T/R/B 锚在 penCenterMm', src.includes('const L = r1(penCenterMm[0] + (sx1 - imgPx[0]) * mmx);') && src.includes('const B = r1(penCenterMm[1] + (sy2 - imgPx[1]) * mmy);'));
ok('cfg 触控笔中心写 penCenterMm', /触控笔中心:\s*penCenterMm/.test(src));
ok('不再把全局 penMm 写入机位 cfg', !/触控笔中心:\s*penMm/.test(src));
ok('r1 在使用前定义（1065 行附近）', src.indexOf('const r1 = (v)') < src.indexOf('const imgCenterMm'));

// ---- 数学复算：用事故当天的真实数字 ----
// 全局标定：penMm=[295,289.5] homeOff=[50,-48]（来自 1.json/config.json）
// 收敛位置来自 aitask.log：slot#1 起点(356.4,259.4) 移(-6.9,-7.8) → (349.5,251.6)
//                        slot#2 起点(197.4,266.0) 移(-8.9,-8.3)+(-3.9,-7.9) → (184.6,249.8)
const r1 = (v) => Math.round(v * 10) / 10;
const homeOff = [50, -48];
function slotAnchor(cx, cy) {
  return { img: [r1(cx), r1(cy)], pen: [r1(cx - homeOff[0]), r1(cy - homeOff[1])] };
}
const s1 = slotAnchor(349.5, 251.6);
const s2 = slotAnchor(184.6, 249.8);
ok('机位#1 图像中心=[349.5,251.6]', s1.img[0] === 349.5 && s1.img[1] === 251.6, s1);
ok('机位#1 触控笔中心=[299.5,299.6]', s1.pen[0] === 299.5 && s1.pen[1] === 299.6, s1);
ok('机位#2 图像中心=[184.6,249.8]', s2.img[0] === 184.6 && s2.img[1] === 249.8, s2);
ok('机位#2 触控笔中心=[134.6,297.8]', s2.pen[0] === 134.6 && s2.pen[1] === 297.8, s2);
ok('两机位图像中心不再相同（x 差 164.9mm）', s1.img[0] - s2.img[0] === 164.9, [s1.img, s2.img]);
// 全局手机回归：收敛位置恰为全局图像中心时，触控笔中心应等于全局 penMm
const g = slotAnchor(345, 241.5);
ok('全局位置回归：触控笔中心=[295,289.5]（与旧行为一致）', g.pen[0] === 295 && g.pen[1] === 289.5, g);

console.log(`\n== ${pass} passed, ${fail} failed ==`);
process.exitCode = fail ? 1 : 0;
