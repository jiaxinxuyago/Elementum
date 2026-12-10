// totals.mjs <repo copy>: the map's to-write total (toWriteOf summed), the templates' empty slots, the station's rows
// marked to write, and the recount's variables that differ. Printed as one JSON line.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2]);
const T = path.join(root, 'Elementum_App/tools/datamap');
const { loadMap, toWriteOf } = await import(path.join(T, 'load.mjs'));
const { buildTemplates } = await import(path.join(T, 'templates.mjs'));
const map = loadMap({ dir: path.join(root, 'Reading/Database/datamap') });
const { files } = buildTemplates(map, { root });
const mapToWrite = map.variables.reduce((n, v) => n + toWriteOf(v), 0);
const tplEmpty = files.reduce((n, f) => n + (JSON.parse(f.content).slots || []).filter((s) => s.state === 'empty').length, 0);
let marked = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.json') && !p.endsWith('.template.json') && !p.endsWith('_ORDER.json')) { const j = JSON.parse(fs.readFileSync(p, 'utf8')); marked += j.__to_write ? j.__to_write.slots.length : 0; } } };
walk(path.join(root, 'Reading/Database/templates/by_axis/json'));
const rec = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/_recount.json'), 'utf8'));
console.log(JSON.stringify({ map_to_write: mapToWrite, template_empty_slots: tplEmpty, station_rows_marked: marked, recount_differ: rec.totals.differ }));
