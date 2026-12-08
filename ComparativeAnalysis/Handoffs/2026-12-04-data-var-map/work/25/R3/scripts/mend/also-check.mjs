// R3 mend: every source.also entry of the round's records is a real file and line, and the name (when one is given) is on that line.
// usage: node also-check.mjs <worktree> <ids.json>
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const ids = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')); const SRC = path.join(WT, 'Elementum_App/src');
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
let n = 0; let named = 0; const bad = [];
for (const id of ids) { const r = vars.find((v) => v.id === id); for (const x of r.source.also || []) { n++;
  const m = /^([\w./-]+\.(?:jsx|mjs|js)):(\d+)(?:\s+([A-Za-z_$][\w$]*))?/.exec(x); if (!m) { bad.push(`${id}: not file:line: ${x}`); continue; }
  const p = path.join(SRC, m[1]); if (!fs.existsSync(p)) { bad.push(`${id}: no file ${m[1]}`); continue; }
  const l = fs.readFileSync(p, 'utf8').split('\n')[+m[2] - 1]; if (l === undefined) { bad.push(`${id}: no line ${m[1]}:${m[2]}`); continue; }
  if (m[3]) { named++; if (!new RegExp(`(^|[^\\w$])${m[3].replace(/\$/g, '\\$')}([^\\w$]|$)`).test(l)) bad.push(`${id}: the name ${m[3]} is not on ${m[1]}:${m[2]}`); }
} }
console.log(`${ids.length} records, ${n} entries, ${named} with a name, ${bad.length} problems`); for (const b of bad) console.log('  ' + b); process.exit(bad.length ? 1 : 0);
