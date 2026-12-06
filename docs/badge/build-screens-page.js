// Builds docs/badge/badge-screens.html: a design review page for the 5 badge screens.
// It compiles the real renderer (components/badge/screens.ts) so the page and the simulator
// draw exactly the same pixels. QR matrices are computed here with the qrcode library.
// Run: node docs/badge/build-screens-page.js
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const QR = require('qrcode');
const ROOT = path.join(__dirname, '..', '..');

const strip = (src) => ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } }).outputText
  .replace(/^import .*$/gm, '')
  .replace(/^export \{\};?$/gm, '')
  .replace(/^export /gm, '');
const code = ['lib/tokens.ts', 'components/badge/personas.ts', 'components/badge/screens.ts']
  .map((f) => `// ---- ${f} ----\n` + strip(fs.readFileSync(path.join(ROOT, f), 'utf8'))).join('\n');

// QR matrices for every persona (true = dark module)
const { PERSONAS } = { PERSONAS: eval(strip(fs.readFileSync(path.join(ROOT, 'components/badge/personas.ts'), 'utf8')) + ';PERSONAS') };
const qr = {};
const qrInfo = {};
for (const p of PERSONAS) {
  const url = `HTTPS://TSR.EXAMPLE/B/${p.profile}`;
  const q = QR.create(url, { errorCorrectionLevel: 'M' });
  const n = q.modules.size;
  qr[p.id] = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => !!q.modules.get(r, c)));
  qrInfo[p.id] = { url, version: q.version, size: n, mode: q.segments.map((s) => s.mode.id).join('+') };
}

const tpl = fs.readFileSync(path.join(__dirname, 'screens-page.template.html'), 'utf8');
const out = tpl
  .replace('/*%CODE%*/', code)
  .replace('/*%QR%*/', `const QR_MATRICES = ${JSON.stringify(qr)};\nconst QR_INFO = ${JSON.stringify(qrInfo)};`);
fs.writeFileSync(path.join(__dirname, 'badge-screens.html'), out);
console.log('wrote docs/badge/badge-screens.html', Object.values(qrInfo).map((i) => `v${i.version}/${i.size}/${i.mode}`).join(' '));
