// after a sync: where each typed word is, the rows, the three counts, the records, the content file
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
const [,, WT, doneFile, baseContent] = process.argv; const root = path.join(WT, 'Reading/Database/templates/by_axis/json');
const done = JSON.parse(fs.readFileSync(doneFile)); const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'))).variables;
let atKey = 0, rowLeft = 0, prov = 0; const bad = []; const provSample = new Set();
for (const d of done) { const doc = JSON.parse(fs.readFileSync(path.join(root, d.file), 'utf8')); let o = doc.candidates; for (const t of d._path) o = o?.[t]; if (o === d.word) atKey++; else bad.push(`not at its key: ${d.file} ${d.key} holds ${JSON.stringify(o)}`);
  if (!(doc.__to_write?.slots || []).some((s) => s.key === d.key && s.variable === d.variable)) rowLeft++; else bad.push(`row still there: ${d.file} ${d.key}`);
  const p = (doc.$provenance || []).filter((r) => r.field === d.key && /md twin/.test(r.written_by || '') && r.to_write && r.to_write.variable === d.variable && r.to_write.slot === d.slot); if (p.length) { prov++; provSample.add(JSON.stringify(p.at(-1)).slice(0, 420)); } else bad.push(`no provenance row names ${d.key} in ${d.file}`); }
console.log(`typed ${done.length} | word at its key ${atKey} | row gone ${rowLeft} | provenance row from the md ${prov}`); console.log('provenance, a sample: ' + [...provSample][0]);
// the three counts
let rows = 0; const T = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.template.json')) T.push(JSON.parse(fs.readFileSync(f, 'utf8'))); else if (e.name.endsWith('.json')) { try { rows += (JSON.parse(fs.readFileSync(f, 'utf8')).__to_write?.slots || []).length; } catch {} } } }; walk(root);
const text = T.filter((t) => /^text/.test(t.variable.type)); const empty = text.reduce((n, t) => n + (t.slots || []).filter((s) => s.state === 'empty').length, 0); const mapTW = text.reduce((n, t) => n + (t.numbers_of_the_map.to_write || 0), 0);
console.log(`station rows ${rows} | empty slots of the text templates ${empty} | to_write in the templates' numbers of the map ${mapTW}`);
const ids = [...new Set(done.map((d) => d.variable))]; console.log(ids.map((id) => { const v = vars.find((x) => x.id === id); return `${id}: ${v.status}, written ${v.written} of ${v.units}`; }).join(' | '));
const st = {}; for (const v of vars) st[v.status] = (st[v.status] || 0) + 1; console.log('statuses ' + JSON.stringify(st));
const c = fs.readFileSync(path.join(WT, 'Elementum_App/src/content/reading-content.json')); console.log('content file ' + (c.equals(fs.readFileSync(baseContent)) ? 'byte for byte the base' : 'DIFFERS from the base') + ' | holds a checker line: ' + c.includes('Checker line'));
console.log('problems ' + bad.length); bad.slice(0, 8).forEach((x) => console.log('  ' + x));
