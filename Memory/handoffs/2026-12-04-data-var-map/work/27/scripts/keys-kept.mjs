// node keys-kept.mjs <dir A> <dir B>: the B32 keys of every station file B32 touched, in A against B.
// For each file: every leaf under the B32 keys of candidates, every row of __to_write, and the B32 rows of
// $provenance. Prints each difference and a count. Exit 0 always (the caller reads the lines).
import fs from 'node:fs'; import path from 'node:path';
const KEYS = ['edge_latent', 'function_line', 'ask', 'line', 'month_line', 'day_portrait', 'month_portrait'];
const [A, B] = process.argv.slice(2);
const files = []; const walk = (d, r = '') => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) walk(path.join(d, e.name), `${r}${e.name}/`); else files.push(`${r}${e.name}`); } }; walk(A);
const leaves = (v, p = '', out = new Map()) => { if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) leaves(x, `${p}/${k}`, out); if (!Object.keys(v).length) out.set(p, JSON.stringify(v)); } else out.set(p, JSON.stringify(v)); return out; };
const part = (j) => ({ keys: Object.fromEntries(KEYS.filter((k) => j.candidates && k in j.candidates).map((k) => [k, j.candidates[k]])), to_write: j.__to_write ?? null, provenance: (Array.isArray(j.$provenance) ? j.$provenance : []).filter((p) => p && (p.batch === 'B32' || p.written_by)) });
let n = 0; let total = 0; let whole = 0;
for (const f of files.sort()) {
  const ta = fs.readFileSync(path.join(A, f), 'utf8'); const tb = fs.existsSync(path.join(B, f)) ? fs.readFileSync(path.join(B, f), 'utf8') : null;
  if (tb === null) { n++; console.log(`  gone: ${f}`); continue; }
  if (ta === tb) whole++;
  const a = leaves(part(JSON.parse(ta))); const b = leaves(part(JSON.parse(tb)));
  total += a.size;
  for (const [k, v] of a) if (!b.has(k)) { n++; console.log(`  removed ${f} ${k} ${v.slice(0, 80)}`); } else if (b.get(k) !== v) { n++; console.log(`  changed ${f} ${k}: ${v.slice(0, 60)} -> ${b.get(k).slice(0, 60)}`); }
  for (const [k, v] of b) if (!a.has(k)) { n++; console.log(`  added ${f} ${k} ${v.slice(0, 90)}`); }
}
console.log(`${files.length} files, ${whole} byte for byte the same, ${total} leaves of the B32 keys, rows and provenance compared, ${n} differences`);
