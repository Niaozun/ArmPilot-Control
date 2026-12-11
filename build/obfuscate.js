// 打包前混淆关键 JS，简单防反编译。
// 策略：覆盖原文件（先 .bak 备份，完成后还原），electron-builder 直接从 src/ 混淆后版本打包进 asar。
// 运行方式：node build/obfuscate.js --do  (覆盖源文件)
//          node build/obfuscate.js --restore  (从 .bak 还原)
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

let JavaScriptObfuscator;
try { JavaScriptObfuscator = require(path.join(root, 'node_modules', 'javascript-obfuscator', 'dist', 'index.js')); }
catch (e) { try { JavaScriptObfuscator = require('javascript-obfuscator'); } catch (e2) { console.error('javascript-obfuscator not installed — run: npm i -D javascript-obfuscator'); process.exit(1); } }

const files = ['src/renderer/app.legacy.js'];
const opts = {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  selfDefending: true,
  simplify: true,
  stringArray: true,
  stringArrayCallsTransform: true,
  stringArrayEncoding: ['base64'],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersParametersMaxCount: 4,
  stringArrayThreshold: 0.75,
  numbersToExpressions: true,
  renameGlobals: false,
};

const doObf = process.argv.includes('--do');
const doRestore = process.argv.includes('--restore');

if (doRestore) {
  for (const rel of files) {
    const bak = path.join(root, rel + '.bak');
    const dst = path.join(root, rel);
    if (fs.existsSync(bak)) { fs.copyFileSync(bak, dst); fs.unlinkSync(bak); console.log(`restored ${rel}`); }
    else console.log(`no backup for ${rel}`);
  }
  process.exit(0);
}

if (!doObf) { console.error('usage: node build/obfuscate.js --do  (or --restore)'); process.exit(1); }

for (const rel of files) {
  const src = path.join(root, rel);
  const bak = src + '.bak';
  if (!fs.existsSync(bak)) fs.copyFileSync(src, bak);
  console.log(`obfuscating ${rel}…`);
  const code = fs.readFileSync(src, 'utf8');
  const result = JavaScriptObfuscator.obfuscate(code, opts);
  fs.writeFileSync(src, result.getObfuscatedCode());
  const origKB = (Buffer.byteLength(code) / 1024).toFixed(1);
  const outKB = (Buffer.byteLength(result.getObfuscatedCode()) / 1024).toFixed(1);
  console.log(`  ${origKB} KB → ${outKB} KB  (backup at ${path.basename(bak)})`);
}
console.log('obfuscation done — to restore: node build/obfuscate.js --restore');
