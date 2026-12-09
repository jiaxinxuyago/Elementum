// For each word locked on main and unlocked on the head: search the head's src for a typed copy (a quoted string or JSX text equal to the word or to a fixed run of it).
import fs from 'node:fs'; import path from 'node:path';
const S = process.argv[2]; const src = S + '/wtM2chk/Elementum_App/src';
const m = JSON.parse(fs.readFileSync('locks_main.json')), h = JSON.parse(fs.readFileSync('locks_head.json'));
const H = new Set(h.words.map((w) => w.variable));
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jsx?|mjs)$/.test(e.name)) files.push(p); } }; walk(src);
const text = files.map((f) => [f.replace(src + '/', ''), fs.readFileSync(f, 'utf8').split('\n')]);
const out = [];
for (const w of m.words) {
  if (H.has(w.variable) || typeof w.word !== 'string') continue;
  const pieces = w.word.split(/\{[^{}]+\}/).map((s) => s.trim()).filter((s) => s.length >= 3 || /^[一-鿿]+$/.test(s));
  for (const p of pieces) {
    for (const [f, lines] of text) lines.forEach((l, i) => {
      const t = l.trim(); if (t.startsWith('//') || t.startsWith('*') || t.startsWith('/*')) return;
      const q = [`'${p}'`, `"${p}"`, '`' + p + '`', `>${p}<`, `'${p} `, ` ${p}'`, `>${p} `, ` ${p}<`];
      if (q.some((x) => l.includes(x)) || (p.length > 12 && l.includes(p))) out.push(`${w.variable} | ${JSON.stringify(p)} | ${f}:${i + 1} | ${t.slice(0, 160)}`);
    });
  }
}
console.log([...new Set(out)].join('\n')); console.error('hits', new Set(out).size);
