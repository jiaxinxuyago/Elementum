import fs from 'fs'; import path from 'path';
const W = process.argv[2] + '/Elementum_App';
const C = JSON.parse(fs.readFileSync(W + '/src/content/reading-content.json', 'utf8'));
let src = '';
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|jsx|mjs)$/.test(e.name)) src += fs.readFileSync(p, 'utf8') + '\n'; } };
walk(W + '/src'); walk(W + '/workers');
// unescape JSON-ish: also add JSON.stringify forms
const out = {}; let n = 0;
for (const [id, mem] of Object.entries(C.variables)) for (const [m, fs_] of Object.entries(mem)) for (const [f, al] of Object.entries(fs_)) for (const [a, w] of Object.entries(al)) {
  const j = JSON.stringify(w).slice(1, -1);
  const sq = w.replace(/\\/g,'\\\\').replace(/'/g, "\\'");
  if (src.includes(w) || src.includes(j) || src.includes(sq)) continue;
  n++; (out[id] ||= []).push(`${m} > ${f} > ${a}: ${w.slice(0, 70)}`);
}
console.log('content units whose exact words appear nowhere in src/ or workers/ code:', n);
for (const [id, l] of Object.entries(out)) console.log(id, l.length, '|', l[0]);
