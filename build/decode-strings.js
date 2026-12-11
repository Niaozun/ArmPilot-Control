/**
 * decode-strings.js — 解出 app.js 中被 javascript-obfuscator 编码的全部字符串。
 *
 * 原理：文件头部的 _0x237c()（字符串数组）+ _0xf086(idx)（解码器）+ 旋转 IIFE
 * 是纯计算、无 DOM 依赖，可以在 Node 里直接执行。执行后得到 idx→string 映射。
 * 然后全文扫描所有别名（const _0xaaaaaa = _0xbbbbbb; 链式指回解码器），
 * 把所有 `_alias(数字)` 调用替换为解码出的字符串字面量。
 *
 * 用法：node build/decode-strings.js
 * 产物：build/_deob/app.decoded.js（不改动 src/renderer/app.js）
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(__dirname, '..', 'src', 'renderer', 'app.legacy.js');
const OUT = path.join(__dirname, '_deob', 'app.decoded.js');
const MAP_OUT = path.join(__dirname, '_deob', 'strings-map.json');

const code = fs.readFileSync(SRC, 'utf8');

/** 括号匹配：从 start（指向 '{'）找到配对 '}' 的下一个位置 */
function matchBrace(s, start) {
  let depth = 0;
  let i = start;
  let inStr = null;
  while (i < s.length) {
    const ch = s[i];
    if (inStr) {
      if (ch === '\\') i += 2;
      else if (ch === inStr) { inStr = null; i++; }
      else i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; i++; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) return i + 1; }
    i++;
  }
  throw new Error('brace not balanced');
}

/** 提取函数声明全文 */
function extractFunction(s, name) {
  const re = new RegExp('function\\s+' + name + '\\s*\\(');
  const m = re.exec(s);
  if (!m) throw new Error('function not found: ' + name);
  const brace = s.indexOf('{', m.index);
  return s.slice(m.index, matchBrace(s, brace));
}

// 1) 提取解码三件套：_0x237c 数组函数、_0xf086 解码器、旋转 IIFE
const fnArr = extractFunction(code, '_0x237c');
const fnDec = extractFunction(code, '_0xf086');

// 旋转 IIFE：(function(_0x23aa3f, _0x49dc64) { ... })(_0x237c, 668467);
const iifeRe = /\(function\s*\(_0x[0-9a-f]+\s*,\s*_0x[0-9a-f]+\s*\)\s*\{[\s\S]*?\}\)\s*\(\s*_0x237c\s*,\s*\d+\s*\)\s*;/;
const iife = iifeRe.exec(code);
if (!iife) throw new Error('rotation IIFE not found');

// 2) 在干净沙箱执行，取出解码器
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fnArr + '\n' + fnDec + '\n' + iife[0] + '\nthis.dec = _0xf086;', sandbox);
const dec = sandbox.dec;

// 3) 生成映射表（索引上限：数组长度。通过探测直到抛错）
const map = {};
for (let i = 0; i < 8000; i++) {
  try {
    const v = dec(i);
    if (typeof v === 'string') map[i] = v;
  } catch (_) { /* 越界 */ }
}
const idxCount = Object.keys(map).length;
console.log(`解码字符串 ${idxCount} 条`);

// 4) 找全部别名：const _0xaaaaaa = _0xbbbbbb;（链式解析到 _0xf086）
const aliasRe = /(?:const|let|var)\s+(_0x[0-9a-f]{4,})\s*=\s*(_0x[0-9a-f]{4,})\s*;/g;
const aliasOf = {};
let m;
while ((m = aliasRe.exec(code))) aliasOf[m[1]] = m[2];
const isDecoder = (name) => {
  const seen = new Set();
  let cur = name;
  while (cur && cur !== '_0xf086' && !seen.has(cur)) { seen.add(cur); cur = aliasOf[cur]; }
  return cur === '_0xf086';
};
const decoders = new Set(['_0xf086']);
for (const k of Object.keys(aliasOf)) if (isDecoder(k)) decoders.add(k);
console.log(`解码器别名 ${decoders.size} 个`);

// 5) 全文替换：_alias(数字) → "明文字符串"
const callRe = new RegExp(
  '\\b(' + [...decoders].join('|') + ')\\(\\s*(\\d+)\\s*\\)', 'g'
);
let replaced = 0, missed = 0;
const decoded = code.replace(callRe, (whole, _fn, num) => {
  const v = map[num];
  if (typeof v !== 'string') { missed++; return whole; }
  replacedSafe: { // eslint 占位
  }
  replaced++;
  return JSON.stringify(v);
});
console.log(`替换 ${replaced} 处，未命中 ${missed} 处`);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, decoded, 'utf8');
fs.writeFileSync(MAP_OUT, JSON.stringify(map, null, 1), 'utf8');
console.log('输出: ' + OUT);
console.log('映射: ' + MAP_OUT);
