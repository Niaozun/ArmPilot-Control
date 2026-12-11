/**
 * 生成 pages/help.js（P7）。
 * 从 build/_deob/app.decoded.js 提取 helpSections 函数体，把字符串表调用
 * （_0x36f7ac/_0x1eff83 + _0x2c1586 索引表）还原为明文文本，再拼接页面装配代码。
 * 仅作为迁移工具，不参与运行。
 */
const fs = require('fs');
const path = require('path');

const DEC = path.join(__dirname, '_deob', 'app.decoded.js');
const MAP = require(path.join(__dirname, '_deob', 'strings-map.json'));
const OUT = path.join(__dirname, '..', 'src', 'renderer', 'src', 'pages', 'help.js');

const src = fs.readFileSync(DEC, 'utf8');
const start = src.indexOf('function helpSections() {');
if (start < 0) throw new Error('helpSections not found');

// 花括号配对取函数体
let i = src.indexOf('{', start);
let depth = 0;
let end = -1;
for (let p = i; p < src.length; p++) {
  const ch = src[p];
  if (ch === '{') depth++;
  else if (ch === '}') {
    depth--;
    if (depth === 0) {
      end = p + 1;
      break;
    }
  }
}
if (end < 0) throw new Error('helpSections end not found');
let body = src.slice(i + 1, end - 1);

// 解析 _0x2c1586 索引表
const tblMatch = body.match(/const _0x2c1586 = \{([\s\S]*?)\};/);
if (!tblMatch) throw new Error('index table not found');
const table = {};
tblMatch[1].replace(/_0x(\w+)\s*:\s*(\d+)/g, (_, k, v) => {
  table['_0x' + k] = Number(v);
  return _;
});

// 字符串表调用 → 明文
body = body.replace(
  /\b(_0x36f7ac|_0x1eff83)\(\s*_0x2c1586\.(_0x\w+)\s*\)/g,
  (m, fn, key) => {
    const id = table[key];
    const val = MAP[id];
    if (typeof val !== 'string') throw new Error('missing string for ' + key + ' -> ' + id);
    return JSON.stringify(val);
  }
);

// 去掉过渡声明
body = body
  .replace(/const _0x2c1586 = \{[\s\S]*?\};\n?/, '')
  .replace(/const _0x36f7ac = _0x54cfa6;\n?/, '')
  .replace(/const _0x1eff83 = _0x54cfa6;\n?/, '');
if (/_0x54cfa6|_0x2c1586|_0x36f7ac|_0x1eff83/.test(body)) {
  throw new Error('unresolved obfuscated reference remains');
}

const out = [].concat([
    '/**',
    ' * pages/help.js — 使用帮助页（P7 实装）。',
    ' * 行为等价复刻 app.decoded.js：',
    ' *   helpSections (1273-1333，中/英两套文案) / renderHelp (1335-1383)',
    ' *   #helpBody 点击委托 data-ext、data-vendor-open (1438-1463)',
    ' */',
    "'use strict';",
    '(function () {',
    '  window.App = window.App || {};',
    '  const { $, toast } = App.dom;',
    '  const zh = () => App.i18n.lang === \'zh\';',
    "  const t = (k) => App.i18n.t(k);",
    '',
    '  function helpSections() {',
    '    const lang = App.i18n.lang;',
  ])
  .concat(body.trim().split('\n').map((l) => '  ' + l))
  .concat([
    '  }',
    '',
    '  const esc = (s) =>',
    "    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');",
    "  const nl2br = (s) => esc(s).replace(/\\n/g, '<br>');",
    '',
    '  function renderHelp() {',
    "    const box = document.getElementById('helpBody');",
    '    if (!box) return;',
    '    const html = [];',
    '    helpSections().forEach((section, idx) => {',
    "      const title = String(section[0]).replace(/^\\d+\\.\\s*/, '');",
    "      html.push('<h2>' + (idx + 1) + '. ' + esc(title) + '</h2>');",
    '      for (const item of section[1]) {',
    '        if (Array.isArray(item)) {',
    "          html.push('<h3>' + esc(item[0]) + '</h3><p>' + nl2br(item[1]) + '</p>');",
    '        } else if (String(item).startsWith(\'@@\')) {',
    "          html.push('<pre class=\"help-code\">' + esc(String(item).slice(2)) + '</pre>');",
    '        } else if (String(item).startsWith(\'##\')) {',
    "          html.push('<div class=\"help-actions\">' + String(item).slice(2) + '</div>');",
    '        } else {',
    "          html.push('<p>' + nl2br(item) + '</p>');",
    '        }',
    '      }',
    '    });',
    "    html.push('<div class=\"help-contact\"><h3 style=\"margin-top:0\">' + esc(t('help.contactTitle')) + '</h3>');",
    "    html.push('<p>' + esc(t('help.contactBody')) + '</p>');",
    "    html.push('<div class=\"help-links\">\\n    <button class=\"btn primary dev-link\" data-ext=\"tg\"><span>ArmPilot Control</span></button>\\n    <button class=\"btn primary dev-link wa\" data-ext=\"wa\"><span>ArmPilot Control</span></button>\\n  </div></div>');",
    "    box.innerHTML = html.join('');",
    '  }',
    '',
    "  $('#helpBody').addEventListener('click', (e) => {",
    "    const ext = e.target.closest('[data-ext]');",
    '    if (ext) return App.openExt(ext.dataset.ext);',
    "    const vendor = e.target.closest('[data-vendor-open]');",
    '    if (vendor) {',
    '      App.api.vendor.open(vendor.dataset.vendorOpen).then((res) => {',
    '        if (res && res.ok === false) {',
    "          toast((zh() ? '\u6253\u5f00\u5931\u8d25\uff1a' : 'Open failed: ') + res.error, 'warn', 3000);",
    '        }',
    '      });',
    '    }',
    '  });',
    '',
    "  App.pages.register('help', {",
    '    renderHelp,',
    '    onShow() {',
    '      renderHelp();',
    '    },',
    '    onConnected() {},',
    '    onLang() {',
    '      renderHelp();',
    '    },',
    '  });',
    '})();',
    '',
  ]);

fs.writeFileSync(OUT, out.join('\n'), 'utf8');
console.log('written ' + OUT);
