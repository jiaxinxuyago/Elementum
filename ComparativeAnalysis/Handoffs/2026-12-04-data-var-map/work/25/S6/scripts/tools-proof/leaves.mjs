// node leaves.mjs <dir A> <dir B>: every leaf of the 9 S6 station files in A against B. Prints each leaf that was
// added, removed or changed, and a count. Exit 0 always (the caller reads the lines).
import fs from 'node:fs';
import path from 'node:path';
const FILES = ['00_NAMED/CODEX_ENTRY/codex.json', '00_NAMED/STAR/stars.json', '00_NAMED/LIFE_STAGE/life_stages.json', '00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json', '00_NAMED/THREAD_STAND/thread_stands.json', '00_NAMED/LIFT/lifts.json', '00_NAMED/TIE/ties.json', '00_NAMED/LEVEL/levels.json'];
const leaves = (v, p = '', out = new Map()) => { if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) leaves(x, `${p}/${k}`, out); if (!Object.keys(v).length) out.set(p, JSON.stringify(v)); } else out.set(p, JSON.stringify(v)); return out; };
const [A, B] = process.argv.slice(2);
let n = 0; let total = 0;
for (const f of FILES) {
  const a = leaves(JSON.parse(fs.readFileSync(path.join(A, f), 'utf8'))); const b = leaves(JSON.parse(fs.readFileSync(path.join(B, f), 'utf8')));
  total += a.size;
  for (const [k, v] of a) if (!b.has(k)) { n++; console.log(`  removed ${f} ${k} ${v.slice(0, 80)}`); } else if (b.get(k) !== v) { n++; console.log(`  changed ${f} ${k}: ${v.slice(0, 60)} -> ${b.get(k).slice(0, 60)}`); }
  for (const [k, v] of b) if (!a.has(k)) { n++; console.log(`  added ${f} ${k} ${v.slice(0, 80)}`); }
}
console.log(`  leaves compared: ${total}, differences: ${n}`);
