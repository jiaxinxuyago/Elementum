// The state of the rows marked to write of a repo: the three totals, by name too, and what one key holds.
//   node state.mjs <repo root> [<station json rel> <key under candidates, md spelling> <variable>]
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2]);
const T = path.join(root, 'Elementum_App/tools/datamap');
const { loadMap, toWriteOf, TEXT_TYPES } = await import(path.join(T, 'load.mjs'));
const { buildTemplates } = await import(path.join(T, 'templates.mjs'));
const { twinTargets, toWritePlace, stepsOfKey } = await import(path.join(T, 'stationMd.mjs'));
const map = loadMap();
const tpl = buildTemplates(map, { root });
const text = map.variables.filter((v) => TEXT_TYPES.includes(v.type));
const mapN = text.reduce((n, v) => n + toWriteOf(v), 0);
const empty = new Map(); const pointers = new Map();
for (const f of tpl.files) { if (!TEXT_TYPES.includes(f.type)) continue; const sl = JSON.parse(f.content).slots || []; empty.set(f.variable, sl.filter((s) => s.state === 'empty').map((s) => s.slot)); pointers.set(f.variable, sl.filter((s) => s.state === 'pointer' && s.at && s.at.kind === 'station')); }
const rows = new Map(); let writable = 0; let total = 0;
for (const t of twinTargets()) { const j = JSON.parse(fs.readFileSync(t.json, 'utf8')); for (const x of (j.__to_write && j.__to_write.slots) || []) { total++; (rows.get(x.variable) || rows.set(x.variable, []).get(x.variable)).push(x.slot); if (toWritePlace(j, x).key) writable++; } }
const tplN = [...empty.values()].reduce((n, l) => n + l.length, 0);
let namesDiffer = 0;
for (const id of new Set([...rows.keys(), ...[...empty].filter(([, l]) => l.length).map(([k]) => k)])) { const a = [...(empty.get(id) || [])].sort().join('\n'); const b = [...(rows.get(id) || [])].sort().join('\n'); if (a !== b) { namesDiffer++; console.log(`  names differ: ${id}`); } }
const content = JSON.parse(fs.readFileSync(path.join(root, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
console.log(`to write: map ${mapN}, templates ${tplN}, station rows ${total} (writable from the md ${writable}). Variables whose row names and empty slot names differ: ${namesDiffer}. Content file: ${content.counts.units} units of ${content.counts.variables} variables.`);
const [rel, key, id] = process.argv.slice(3);
if (rel) {
  const j = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/templates/by_axis/json', rel), 'utf8'));
  const at = stepsOfKey(key).reduce((o, k) => (o == null ? o : o[k]), j.candidates);
  const v = map.variables.find((x) => x.id === id);
  const row = ((j.__to_write && j.__to_write.slots) || []).filter((x) => x.key === `candidates${key.startsWith('[') ? '' : '.'}${key}`);
  const prov = (j.$provenance || []).filter((p) => p.field === `candidates${key.startsWith('[') ? '' : '.'}${key}`);
  const ptr = (pointers.get(id) || []).filter((s) => s.at.key === `candidates${key.startsWith('[') ? '' : '.'}${key}`);
  const inContent = Object.hasOwn(content.variables, id);
  console.log(`  ${rel} ${key}: holds ${JSON.stringify(at)}. Rows of __to_write that name it: ${row.length}. $provenance: ${prov.map((p) => `written_by "${p.written_by}", slot "${p.to_write && p.to_write.slot}"`).join(' | ') || 'none'}.`);
  console.log(`  ${id}: status ${v.status}, written ${v.written} of ${v.units}, to write ${toWriteOf(v)}. Pointer of the map at the key: ${ptr.map((s) => `slot "${s.slot}", member "${s.member}"${s.form ? `, form "${s.form}"` : ''}`).join(' | ') || 'none'}. In the content file: ${inContent ? `yes, ${JSON.stringify(content.variables[id])}` : 'no'}.`);
}
