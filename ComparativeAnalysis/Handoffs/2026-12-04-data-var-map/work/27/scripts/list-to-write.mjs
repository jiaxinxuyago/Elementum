// lists the rows marked to write, from the stations, and the map's numbers
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2] || '.', '..');
const { loadMap, toWriteOf, TEXT_TYPES, notDueOf } = await import(path.join(root, 'Elementum_App/tools/datamap/load.mjs'));
const { buildTemplates } = await import(path.join(root, 'Elementum_App/tools/datamap/templates.mjs'));
const { twinTargets, toWritePlace } = await import(path.join(root, 'Elementum_App/tools/datamap/stationMd.mjs'));
const map = loadMap();
const T = buildTemplates(map, { root });
const byVar = {};
const g = (id) => (byVar[id] ||= { map: 0, tpl: 0, notdue: 0, rows: 0, writable: 0, files: new Set(), status: null });
for (const v of map.variables) { if (!TEXT_TYPES.includes(v.type)) continue; const n = toWriteOf(v); if (n) { g(v.id).map = n; } if (byVar[v.id]) byVar[v.id].status = v.status; }
for (const f of T.files) { if (!TEXT_TYPES.includes(f.type)) continue; const slots = JSON.parse(f.content).slots || []; const e = slots.filter((s) => s.state === 'empty').length; const nd = slots.filter((s) => s.state === 'not_due').length; if (e || nd) { g(f.variable).tpl = e; g(f.variable).notdue = nd; } }
let files = 0;
for (const t of twinTargets()) { const j = JSON.parse(fs.readFileSync(t.json, 'utf8')); const sl = j.__to_write?.slots; if (!sl) continue; files++; for (const x of sl) { const r = g(x.variable); r.rows++; r.files.add(path.relative(path.join(root, 'Reading/Database/templates/by_axis/json'), t.json)); if (x.state !== 'empty') r.other = (r.other || 0) + 1; if (toWritePlace(j, x).key) r.writable++; } }
const rec = new Map(map.variables.map((v) => [v.id, v]));
let tm = 0, tt = 0, tr = 0, tw = 0, tn = 0;
for (const [id, r] of Object.entries(byVar).sort()) { const v = rec.get(id); tm += r.map; tt += r.tpl; tr += r.rows; tw += r.writable; tn += r.notdue; console.log([id, v?.status, v?.type, `map ${r.map}`, `tpl ${r.tpl}`, `rows ${r.rows}`, `writable ${r.writable}`, `notdue ${r.notdue}`, `files ${r.files.size}`, [...r.files].slice(0, 2).join(',')].join(' | ')); }
console.log('TOTAL map', tm, 'tpl', tt, 'rows', tr, 'writable', tw, 'not writable', tr - tw, 'not due', tn, 'files', files);
