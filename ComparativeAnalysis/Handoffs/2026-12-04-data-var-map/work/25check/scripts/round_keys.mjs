// the 36 records' station words of the round on a tree: read through the content tool's own reading? No: straight from the station files, against HEAD's.
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
const WT = process.argv[2]; const root = 'Reading/Database/templates/by_axis/json';
const files = ['TEMPLATED/tpl_almanac.json', 'TEMPLATED/tpl_compat.json', 'TEMPLATED/tpl_journey.json', 'TEMPLATED/tpl_hour_finder.json', 'TEMPLATED/tpl_hour_chip.json', 'TEMPLATED/tpl_relation_row.json', '00_NAMED/CODEX_ENTRY/codex.json', '00_NAMED/STAR/stars.json', '00_NAMED/LIFE_STAGE/life_stages.json', '00_NAMED/THREAD_STAND/thread_stands.json', '00_NAMED/LIFT/lifts.json', '00_NAMED/TIE/ties.json', '00_NAMED/LEVEL/levels.json', '00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json',
  ...fs.readdirSync(path.join(WT, root, 'POSITION')).filter((f) => f.endsWith('.json') && !f.endsWith('.template.json')).map((f) => `POSITION/${f}`)];
let bad = 0, n = 0;
for (const f of files) { const now = JSON.parse(fs.readFileSync(path.join(WT, root, f), 'utf8')).candidates; const was = JSON.parse(execSync(`git -C ${WT} show HEAD:"${root}/${f}"`, { encoding: 'utf8', maxBuffer: 1e9 })).candidates;
  for (const k of Object.keys(was)) { if (k === 'units' || k === '__ore') continue; n++; if (JSON.stringify(was[k]) !== JSON.stringify(now?.[k])) { bad++; console.log(`   ROUND KEY CHANGED ${f} candidates.${k}`); } } }
console.log(`   the round's station keys (every candidates key but units and __ore in ${files.length} files): ${n} keys, ${bad} changed`);
