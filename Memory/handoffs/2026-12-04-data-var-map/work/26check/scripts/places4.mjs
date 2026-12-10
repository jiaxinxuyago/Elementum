// every src line that types a unit's words as a literal (or its fixed words, for a frame), against the lines the record lists
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const SRC = path.join(WT, 'Elementum_App/src'); const only = process.argv[4] ? process.argv[4].split(',') : null;
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'))).variables; const units = JSON.parse(fs.readFileSync(process.argv[3]));
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (!/\/src\/content$/.test(f) && !/\/dev$/.test(f)) walk(f); } else if (/\.(jsx?|mjs)$/.test(e.name) && !/generated/.test(e.name)) files.push(f); } }; walk(SRC); files.push(path.join(SRC, 'content/positions.js'));
const text = files.map((f) => [path.relative(SRC, f), fs.readFileSync(f, 'utf8').split('\n')]);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); const WIN = 14;
for (const [v, signs] of Object.entries(units)) { if (only && !only.some((o) => v.includes(o))) continue; const r = vars.find((x) => x.id === v);
  const listed = [...(r.source.also || []), ...(r.engine_keys || [])].map((a) => /^([\w./-]+):(\d+)/.exec(a)).filter(Boolean).map((m) => [m[1], +m[2]]);
  const pats = new Map();
  for (const ms of Object.values(signs)) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const w of Object.values(alts)) {
    if (/\{[^{}]+\}/.test(w)) { const parts = w.split(/\{[^{}]+\}/).map((s) => s.trim()).filter((s) => s.length >= 6); if (parts.length) pats.set(parts.sort((a, b) => b.length - a.length)[0], [`${m}|${f}`, new RegExp(esc(parts[0]))]); }
    else pats.set(w, [`${m}|${f}`, new RegExp(`(['"\`>]|: )${esc(w)}(['"\`<]|$)`)]); }
  const un = new Map();
  for (const [w, [addr, re]] of pats) for (const [file, lines] of text) lines.forEach((l, i) => { const t = l.trim(); if (t.startsWith('//') || t.startsWith('*') || t.startsWith('/*')) return; if (!re.test(l)) return;
    if (listed.some(([af, al]) => af === file && i + 1 >= al && i + 1 <= al + WIN)) return; const k = `${file}:${i + 1}`; if (!un.has(k)) un.set(k, { words: [], line: t }); un.get(k).words.push(w); });
  console.log(`## ${v}: ${pats.size} words or fragments searched, ${un.size} lines outside the listed places`);
  [...un].slice(0, +(process.argv[5] || 25)).forEach(([k, o]) => console.log(`   ${k} [${[...new Set(o.words)].join(' / ').slice(0, 60)}] ${o.line.slice(0, 150)}`)); if (un.size > +(process.argv[5] || 25)) console.log(`   ... and ${un.size - +(process.argv[5] || 25)} more`); }
