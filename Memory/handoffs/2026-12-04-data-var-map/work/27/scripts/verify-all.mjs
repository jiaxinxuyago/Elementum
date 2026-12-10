// Scratch proof: every line typed by fill-all.mjs is read by the map at its key, on the member and the cell of its row.
//   node verify-all.mjs <repo root> <the json fill-all wrote>
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2]);
const want = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const T = path.join(root, 'Elementum_App/tools/datamap');
const { loadMap } = await import(path.join(T, 'load.mjs'));
const { buildTemplates } = await import(path.join(T, 'templates.mjs'));
const map = loadMap();
const at = new Map();
for (const f of buildTemplates(map, { root }).files) for (const s of JSON.parse(f.content).slots || []) if (s.state === 'pointer' && s.at && s.at.kind === 'station') at.set(`${s.at.file}|${s.at.key}`, { ...s, variable: f.variable });
const content = JSON.parse(fs.readFileSync(path.join(root, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
let ok = 0; const bad = []; let inContent = 0;
for (const w of want) {
  const s = at.get(`${w.file}|${w.key}`);
  // the cell of the row: `member · a` is the alternate a, `member · part 2` the form 2, `member` no form
  const tail = w.slot === w.member ? '' : w.slot.slice(w.member.length + 3).replace(/^part /, '');
  const j = JSON.parse(fs.readFileSync(path.join(root, w.file), 'utf8'));
  const stillRow = ((j.__to_write && j.__to_write.slots) || []).some((x) => x.key === w.key);
  if (!s) bad.push(`${w.variable} ${w.key}: no pointer of the map`);
  else if (s.variable !== w.variable || s.member !== w.member || (s.form || '') !== tail || s.out_of_reach) bad.push(`${w.variable} ${w.key}: read as ${s.variable} > ${s.member} > ${s.form || ''}${s.out_of_reach ? ' (out of reach)' : ''}, the row was ${w.member} > ${tail}`);
  else if (stillRow) bad.push(`${w.variable} ${w.key}: its row is still under __to_write`);
  else ok++;
  const v = content.variables[w.variable];
  if (v && JSON.stringify(v).includes(JSON.stringify(w.word))) inContent++;
}
const by = {};
for (const w of want) by[w.variable] = (by[w.variable] || 0) + 1;
for (const [id, n] of Object.entries(by).sort()) { const v = map.variables.find((x) => x.id === id); console.log(`  ${id}: status ${v.status}, written ${v.written} of ${v.units} (${n} typed in this run)`); }
console.log(`${ok} of ${want.length} lines are read by the map at their key, on the member and cell of their row, and their row left __to_write. ${inContent} of them are in the content file.`);
for (const b of bad.slice(0, 20)) console.log(`  ✗ ${b}`);
process.exit(bad.length ? 1 : 0);
