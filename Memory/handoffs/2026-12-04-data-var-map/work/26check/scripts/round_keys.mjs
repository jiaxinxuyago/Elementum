// every candidates key (but units and __ore) of every station file in a 00_ folder, against HEAD's
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
const WT = process.argv[2]; const root = 'Reading/Database/templates/by_axis/json'; const files = [];
const walk = (d) => { for (const e of fs.readdirSync(path.join(WT, root, d), { withFileTypes: true })) { const f = `${d}/${e.name}`; if (e.isDirectory()) walk(f); else if (e.name.endsWith('.json') && !e.name.endsWith('.template.json')) files.push(f); } };
for (const d of fs.readdirSync(path.join(WT, root)).filter((x) => x.startsWith('00_') && fs.statSync(path.join(WT, root, x)).isDirectory())) walk(d);
let bad = 0, n = 0;
for (const f of files) { const now = JSON.parse(fs.readFileSync(path.join(WT, root, f), 'utf8')).candidates || {}; const was = JSON.parse(execSync(`git -C ${WT} show HEAD:"${root}/${f}"`, { encoding: 'utf8', maxBuffer: 1e9 })).candidates || {};
  for (const k of Object.keys(was)) { if (k === 'units' || k === '__ore') continue; n++; if (JSON.stringify(was[k]) !== JSON.stringify(now[k])) { bad++; console.log(`   KEY CHANGED ${f} candidates.${k}`); } } }
console.log(`   station files in 00_ folders: ${files.length}, candidates keys ${n}, changed ${bad}`);
