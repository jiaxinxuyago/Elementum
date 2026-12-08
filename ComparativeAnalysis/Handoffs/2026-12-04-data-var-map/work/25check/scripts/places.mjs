// every src line that holds the fixed words of a unit, against the lines the record lists under source.also
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const SRC = path.join(WT, 'Elementum_App/src');
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'))).variables;
const units = JSON.parse(fs.readFileSync(process.argv[3]));
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(jsx?|mjs)$/.test(e.name) && !/generated/.test(e.name)) files.push(f); } }; walk(SRC);
const text = files.map((f) => [path.relative(SRC, f), fs.readFileSync(f, 'utf8').split('\n')]);
const TABLE = 130; // a table's rows sit under the line the record names
for (const [v, signs] of Object.entries(units)) { const r = vars.find((x) => x.id === v); const also = (r.source.also || []).map((a) => /^([\w./-]+):(\d+)/.exec(a)).filter(Boolean).map((m) => [m[1], +m[2]]);
  const frags = new Map();
  for (const ms of Object.values(signs)) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const w of Object.values(alts)) { const parts = w.split(/\{[^{}]+\}/).map((s) => s.trim()).filter((s) => s.length >= 7); if (!parts.length) continue; const longest = parts.sort((a, b) => b.length - a.length)[0]; if (!frags.has(longest)) frags.set(longest, `${m}|${f}`); }
  const un = [];
  for (const [frag, addr] of frags) for (const [file, lines] of text) lines.forEach((l, i) => { if (!l.includes(frag)) return; const near = also.some(([af, al]) => af === file && i + 1 >= al && i + 1 <= al + TABLE) || also.some(([af, al]) => af === file && al === i + 1); if (!near) un.push(`${file}:${i + 1} [${addr}] ${l.trim().slice(0, 110)}`); });
  const uniq = [...new Set(un)]; if (uniq.length) { console.log(`## ${v} (${frags.size} fragments searched): ${uniq.length} lines outside source.also`); uniq.slice(0, 12).forEach((x) => console.log('   ' + x)); if (uniq.length > 12) console.log(`   ... and ${uniq.length - 12} more`); }
}
