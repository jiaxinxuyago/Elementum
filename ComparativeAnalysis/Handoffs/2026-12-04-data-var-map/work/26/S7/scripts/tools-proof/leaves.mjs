// node leaves.mjs <dir A> <dir B>: every leaf of the 7 S7 station files in A against B. Prints each leaf that was
// added, removed or changed, and a count. Exit 0 always (the caller reads the lines).
import fs from 'node:fs';
import path from 'node:path';
const FILES = ['00_NAMED/STRUCTURE/structures.json', '00_NAMED/GATE/gates.json', '00_NAMED/POLE/poles.json', '00_NAMED/DOMAIN/domains.json', '00_NAMED/STRUCTURE_STATUS/structure_status.json', '00_NAMED/SHOWN/shown.json', '00_NAMED/BOND/bonds.json'];
const leaves = (v, p = '', out = new Map()) => { if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) leaves(x, `${p}/${k}`, out); if (!Object.keys(v).length) out.set(p, JSON.stringify(v)); } else out.set(p, JSON.stringify(v)); return out; };
const [A, B] = process.argv.slice(2);
let n = 0; let total = 0;
for (const f of FILES) {
  const a = leaves(JSON.parse(fs.readFileSync(path.join(A, f), 'utf8'))); const b = leaves(JSON.parse(fs.readFileSync(path.join(B, f), 'utf8')));
  total += a.size;
  for (const [k, v] of a) if (!b.has(k)) { n++; console.log(`  removed ${f} ${k} ${v.slice(0, 80)}`); } else if (b.get(k) !== v) { n++; console.log(`  changed ${f} ${k}: ${v.slice(0, 60)} -> ${b.get(k).slice(0, 60)}`); }
  for (const [k, v] of b) if (!a.has(k)) { n++; console.log(`  added ${f} ${k} ${v.slice(0, 90)}`); }
}
console.log(`  leaves compared: ${total}, differences: ${n}`);
