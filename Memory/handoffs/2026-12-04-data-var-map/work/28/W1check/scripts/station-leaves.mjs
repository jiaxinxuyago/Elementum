// station-leaves.mjs <base worktree> <stack worktree> : every JSON file under Reading/Database/templates/by_axis/json,
// leaf by leaf. Prints, by the shape of the path, the leaves that changed, were added or were removed.
import fs from 'node:fs'; import path from 'node:path';
const DIR = 'Reading/Database/templates/by_axis/json';
const walk = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else if (e.name.endsWith('.json')) out.push(p); } return out; };
const leaves = (o, p, m) => { if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) leaves(v, p ? `${p} > ${k}` : k, m); } else m.set(p, o); return m; };
const [A, B] = process.argv.slice(2).map((r) => path.join(r, DIR));
const fa = new Set(walk(A).map((f) => path.relative(A, f))); const fb = new Set(walk(B).map((f) => path.relative(B, f)));
const shape = (f, p) => { const top = p.split(' > ')[0]; const isTpl = /\.template\.json$/.test(f); return `${isTpl ? 'placeholder template' : 'station file'} · ${top}`; };
const tally = {}; const show = []; let files = 0, same = 0;
for (const f of new Set([...fa, ...fb])) {
  if (!fa.has(f)) { tally[`file only in the stack: ${f}`] = 1; continue; } if (!fb.has(f)) { tally[`file only in the base: ${f}`] = 1; continue; }
  files++; const ta = fs.readFileSync(path.join(A, f), 'utf8'), tb = fs.readFileSync(path.join(B, f), 'utf8'); if (ta === tb) { same++; continue; }
  const a = leaves(JSON.parse(ta), '', new Map()), b = leaves(JSON.parse(tb), '', new Map());
  for (const [p, v] of b) { if (!a.has(p)) { const k = `added · ${shape(f, p)}`; tally[k] = (tally[k] || 0) + 1; if (!/\.template\.json$/.test(f)) show.push(`+ ${f} :: ${p} = ${JSON.stringify(v).slice(0, 110)}`); } else if (a.get(p) !== v) { const k = `changed · ${shape(f, p)}`; tally[k] = (tally[k] || 0) + 1; show.push(`~ ${f} :: ${p}: ${JSON.stringify(a.get(p)).slice(0, 90)} -> ${JSON.stringify(v).slice(0, 90)}`); } }
  for (const [p, v] of a) if (!b.has(p)) { const k = `removed · ${shape(f, p)}`; tally[k] = (tally[k] || 0) + 1; if (!/\.template\.json$/.test(f)) show.push(`- ${f} :: ${p} = ${JSON.stringify(v).slice(0, 110)}`); }
}
console.log(`${files} files in both, ${same} byte for byte the same`); for (const [k, n] of Object.entries(tally).sort()) console.log(`  ${String(n).padStart(5)}  ${k}`);
console.log('\nstation files (not placeholder templates), every leaf that moved:'); for (const l of show) console.log('  ' + l);
