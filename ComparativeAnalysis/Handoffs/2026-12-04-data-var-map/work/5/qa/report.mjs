// Phase 5 buddy check: the page by page table of the walk, from analysis.json and selectors.json. usage: node report.mjs <dir> > walked.txt
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const dir = process.argv[2]; const src = loadSource(); const A = JSON.parse(fs.readFileSync(path.join(dir, 'analysis.json'), 'utf8')); const S = JSON.parse(fs.readFileSync('selectors.json', 'utf8'));
const T = { free: 'f', seeker: 's', advisor: 'a' }; let reached = 0; let right = 0; let wrongPages = 0; const lines = [];
for (const p of src.pages) {
  const v = A.perPage[p.id]; const s = S.by_page[p.id];
  if (!v) { lines.push(`${p.id.padEnd(34)} not reached${p.from_code ? ' (from code)' : ''}${p.overlay ? ' (a bar, never a page)' : ''}`); continue; }
  reached++; if (v.wrong) wrongPages++; else right++;
  const charts = [...new Set(v.runs.map((r) => r.split(':')[0]))].join(''); const hs = [...new Set(v.runs.map((r) => r.split(':')[2]))].sort().join('/');
  lines.push(`${p.id.padEnd(34)} ${v.wrong ? 'WRONG' : 'right'} ${String(v.stops).padStart(4)}${(v.second ? ` (${v.second})` : '').padEnd(6)} ${String(v.wrong || '').padStart(3)}  ${charts.padEnd(5)} ${v.tiers.map((t) => T[t]).sort().join('').padEnd(3)} ${hs.padEnd(8)} ${s ? `${s.found} of ${p.fields.length}` : ''}`);
}
console.log('page · state · stops (as a second block) · stops judged wrong · charts · tiers · frame heights · fields whose element was found at best');
console.log(lines.join('\n'));
console.log(`\npages of the map ${src.pages.length}. reached ${reached}. right at every stop ${right}. wrong at one stop or more ${wrongPages}. not reached ${src.pages.length - reached}.`);
console.log(`stops ${A.stat.stops}. right ${A.stat.right}. wrong ${A.stat.wrong}. rows that differ from the source ${A.stat.rowdiff}. tab and hook differ ${A.stat.hookdiff}. no page of the map expected and none shown ${A.stat.none}.`);
console.log(`second blocks: ${Object.values(A.perPage).reduce((n, v) => n + v.second, 0)} stops. coverage ${JSON.stringify(A.coverage)}`);
console.log('runs: ' + Object.entries(A.runs).map(([k, v]) => `${k} ${v.stops}`).join(', '));
