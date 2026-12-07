// Round 2 proof: for every text variable, the map's to-write number (toWriteOf), the template's empty slots and the
// station's __to_write rows agree. And no __to_write row, in any station file, names a cell that holds words.
//   node agree.mjs <worktree>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]);
const imp = (p) => import(pathToFileURL(path.join(W, 'Elementum_App', p)).href);
const { loadMap, TEXT_TYPES, toWriteOf, notDueOf } = await imp('tools/datamap/load.mjs');
const { buildTemplates } = await imp('tools/datamap/templates.mjs');
const J = path.join(W, 'Reading/Database/templates/by_axis/json');
const map = loadMap(); const { byVariable } = buildTemplates(map, { root: W });
// every station JSON anywhere under by_axis/json, 00_ folders included
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.json') && !e.name.endsWith('.template.json') && !e.name.startsWith('_')) files.push(p); } }; walk(J);
const rows = []; for (const f of files) { const d = JSON.parse(fs.readFileSync(f, 'utf8')); for (const r of d.__to_write?.slots || []) rows.push({ f: path.relative(J, f), d, r }); }
const rowsOf = {}; for (const x of rows) (rowsOf[x.r.variable] ||= []).push(x);
const bad = []; let mapT = 0, tplT = 0, stT = 0, nd = 0, tplND = 0;
const show = ['tpl_year · tease', 'tpl_year · title.animal', 'tpl_year · world', 'tpl_year · worldname', 'tpl_year · lived.world', 'tpl_year · lived.worldname', 'tpl_year · lived.animal'];
console.log('variable | map to_write | template empty slots | station rows | map not due | template not_due');
for (const v of map.variables) {
  if (!TEXT_TYPES.includes(v.type)) continue;
  const t = JSON.parse(byVariable[v.id].content); const c = t.slot_count;
  const a = toWriteOf(v), b = c.to_write, s = (rowsOf[v.id] || []).length;
  mapT += a; tplT += b; stT += s; nd += notDueOf(v); tplND += c.not_due || 0;
  if (a !== b || b !== s || notDueOf(v) !== (c.not_due || 0)) bad.push(`${v.id}: map ${a}, template ${b}, station ${s}, not due ${notDueOf(v)} / ${c.not_due || 0}`);
  if (show.includes(v.id)) console.log(`${v.id} | ${a} | ${b} | ${s} | ${notDueOf(v)} | ${c.not_due || 0}`);
  // each row is an empty slot of its template
  const empty = new Set(t.slots.filter((x) => x.state === 'empty').map((x) => x.slot));
  for (const x of rowsOf[v.id] || []) if (!empty.has(x.r.slot)) bad.push(`${x.f}: row ${v.id} "${x.r.slot}" is not an empty slot of its template`);
}
console.log(`all text variables | ${mapT} | ${tplT} | ${stT} | ${nd} | ${tplND}`);
// no row names a cell that holds words: not a pointer of any template, not a key of candidates.units, state empty, value ""
const pointerSlots = new Set(); for (const e of Object.values(byVariable)) for (const x of JSON.parse(e.content).slots) if (x.state === 'pointer') pointerSlots.add(`${e.variable}|${x.slot}`);
let words = 0;
for (const x of rows) {
  if (x.r.state !== 'empty' || x.r.value !== '') { bad.push(`${x.f}: row "${x.r.slot}" state ${x.r.state}, value ${JSON.stringify(x.r.value)}`); words++; }
  if (pointerSlots.has(`${x.r.variable}|${x.r.slot}`)) { bad.push(`${x.f}: row "${x.r.slot}" is a written cell`); words++; }
  const u = x.d.candidates?.units; if (u && typeof u === 'object' && x.r.slot in u) { bad.push(`${x.f}: row "${x.r.slot}" is a key of candidates.units`); words++; }
}
console.log(`rows: ${rows.length} in ${new Set(rows.map((x) => x.f)).size} station files, ${files.length} station files scanned. Rows that name a cell holding words: ${words}`);
for (const b of bad.slice(0, 20)) console.log('  ✗ ' + b);
process.exit(bad.length ? 1 : 0);
