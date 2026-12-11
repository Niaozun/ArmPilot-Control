/** extract-i18n.js — 从 app.decoded.js 括号匹配提取 I18N 对象，输出 i18n.json */
'use strict';
const fs = require('fs');
const vm = require('vm');

const c = fs.readFileSync('build/_deob/app.decoded.js', 'utf8');
const s = c.indexOf('const I18N');
const b = c.indexOf('{', s);
let d = 0, i = b, q = null;
for (; i < c.length; i++) {
  const ch = c[i];
  if (q) {
    if (ch === '\\') i++;
    else if (ch === q) q = null;
    continue;
  }
  if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
  if (ch === '{') d++;
  else if (ch === '}') { d--; if (!d) { i++; break; } }
}
const literal = c.slice(b, i);
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext('this.I18N = ' + literal, sandbox);
fs.writeFileSync('build/_deob/i18n.json', JSON.stringify(sandbox.I18N, null, 2), 'utf8');
const langs = Object.keys(sandbox.I18N);
console.log('语言:', langs.join(', '));
console.log('en 键数:', Object.keys(sandbox.I18N.en).length);
console.log('zh 键数:', Object.keys(sandbox.I18N.zh).length);
