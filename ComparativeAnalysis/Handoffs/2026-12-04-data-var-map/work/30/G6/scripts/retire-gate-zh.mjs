// G6 cleanup (G5's item): content/positions.js GATE_ZH is read by no file and printed nowhere. Its four words stand
// nowhere else in the repo, so they are retired to the station's __ore by script (read from the module, never
// retyped), then the export goes. usage: node retire-gate-zh.mjs <worktree>
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const WT = path.resolve(process.argv[2]);
const { GATE_ZH } = await import(pathToFileURL(path.join(WT, 'Elementum_App/src/content/positions.js')).href);
if (!GATE_ZH || Object.keys(GATE_ZH).length !== 4) throw new Error('GATE_ZH is not the table of four');
const SET = 'retired_2026-12-09_gate_zh';
const p = path.join(WT, 'Reading/Database/templates/by_axis/json/00_NAMED/GATE/gates.json');
const text = fs.readFileSync(p, 'utf8'); const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('gates.json is not in the layout written back');
if (doc.__ore && doc.__ore[SET]) throw new Error('the set is there already');
const out = {};
for (const k of Object.keys(doc)) { if (k === '$provenance') out.__ore = { ...(doc.__ore || {}), [SET]: { ...GATE_ZH } }; if (k !== '__ore') out[k] = doc[k]; }
out.$provenance = [...doc.$provenance, { field: `__ore.${SET}`, variable: 'code.positions.GATES', forms: Object.keys(GATE_ZH), retired_from: 'app code, the words as the app held them at commit 02042042 (9 December 2026): content/positions.js:13 GATE_ZH', date: '2026-12-09', ruling: 'No word leaves the repo except by retirement to __ore (B26, the owner). GATE_ZH was exported and read by no file, and printed nowhere (B26 G5, work/CLEANUP.md). Read from the module by work/30/G6 scripts/retire-gate-zh.mjs, never retyped.', batch: 'B26 G6', note: 'The four pillar names in Chinese, one for each gate. Kept here, never deleted.' }];
fs.writeFileSync(p, JSON.stringify(out, null, 2) + '\n');
console.log(`retired ${Object.keys(GATE_ZH).length} words to 00_NAMED/GATE/gates.json __ore.${SET}:`, JSON.stringify(GATE_ZH));
