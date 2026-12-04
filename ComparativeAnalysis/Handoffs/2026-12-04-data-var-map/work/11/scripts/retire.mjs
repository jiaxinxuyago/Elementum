// follows F10 brief sections 2 to 4 for class A, on a scratch root
import fs from 'node:fs'; import { LIST, sha12, parsePath, getAt } from './lib.mjs';
const ROOT = process.argv[2]; const ONLY = process.argv[3] || null; // optional group prefix filter
if (!ROOT || !ROOT.includes('scratchpad')) throw new Error('scratch root only');
const DATE = '2026-12-04'; const SET = `retired_${DATE}_never_shown`;
const LISTPATH = 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/F10_dead_units.json';
const NOTE = `owner Q7 (2026-12-04): written units that can never show are retired to __ore (backlog F10). Each unit with its reason and proof: ${LISTPATH}`;
const rows = LIST.units.filter((r) => r.action === 'retire' && (!ONLY || r.group.startsWith(ONLY)));
const byFile = {}; for (const r of rows) (byFile[r.file] ||= []).push(r);
const log = [];
for (const [file, rs] of Object.entries(byFile)) {
  const f = ROOT + '/' + file; const raw = fs.readFileSync(f, 'utf8'); const doc = JSON.parse(raw);
  const base = file.split('/').pop(); const dir = file.split('/').slice(-2)[0];
  const unitKey = (r) => { const p = parsePath(r.key); if (p[0] !== 'candidates' || p[1] !== 'units' || p.length !== 3) throw new Error('shape ' + r.key); return p[2]; };
  for (const r of rs) { const v = getAt(doc, parsePath(r.key)); if (typeof v !== 'string' || sha12(v) !== r.sha1) throw new Error('step 0 miss ' + file + ' ' + r.key); }
  if (base === 'tpl_almanac.json' || base === 'tpl_year.json') {
    doc.__ore ||= {}; if (doc.__ore[SET]) throw new Error('set exists'); const set = (doc.__ore[SET] = {});
    for (const r of rs) { const k = unitKey(r); set[k] = doc.candidates.units[k]; delete doc.candidates.units[k]; if (!(k in doc.provenance)) log.push(`no provenance entry: ${base} ${k}`); delete doc.provenance[k]; }
  } else if (base === 'tpl_depth.json') {
    const ore = doc.candidates.__ore; if (ore[SET]) throw new Error('set exists'); const set = (ore[SET] = {});
    for (const r of rs) { const k = unitKey(r); set['units.' + k] = doc.candidates.units[k]; delete doc.candidates.units[k]; }
    doc.$provenance.push({ field: `units (${rs.length} keys)`, adopted_from: LISTPATH, date: DATE, ruling: NOTE });
  } else if (base === 'tpl_chapters.json' || base === 'tpl_stars.json') {
    for (const r of rs) { const k = unitKey(r); doc.candidates.__ore.retired.push({ key: k, text: doc.candidates.units[k], replaced_by: '', why: NOTE, date: DATE }); delete doc.candidates.units[k]; }
    doc.$provenance.push({ adopted_from: LISTPATH, count: Object.keys(doc.candidates.units).length, replaced_or_retired: rs.length, date: DATE, ruling: NOTE });
  } else if (dir === 'ELEMENT_PAIR') {
    doc.__ore ||= {}; if (doc.__ore[SET]) throw new Error('set exists'); const set = (doc.__ore[SET] = {});
    for (const r of rs) { const p = parsePath(r.key); /* candidates, carry|carry_yin, pole, part */ if (p.length !== 4 || !['carry', 'carry_yin'].includes(p[1]) || !['catalyst', 'friction'].includes(p[2])) throw new Error('shape ' + r.key);
      set[`${p[1]}.${p[2]}.${p[3]}`] = doc.candidates[p[1]][p[2]][p[3]]; delete doc.candidates[p[1]][p[2]][p[3]]; }
    for (const fld of ['carry', 'carry_yin']) { const c = doc.candidates[fld]; if (!c) continue; for (const pole of ['catalyst', 'friction']) if (c[pole]) { if (Object.keys(c[pole]).length) log.push(`pole not empty after the list: ${base} ${fld}.${pole} keeps ${Object.keys(c[pole])}`); else delete c[pole]; }
      if (!Object.keys(c).length) { if (fld === 'carry_yin') { delete doc.candidates[fld]; log.push(`carry_yin emptied and removed: ${base}`); } else log.push(`carry emptied: ${base}`); } }
    doc.$provenance.push({ field: 'carry, carry_yin', date: DATE, ruling: NOTE, replaced: `${rs.length} line(s), see __ore.${SET}` });
  } else throw new Error('no shape for ' + file);
  fs.writeFileSync(f, JSON.stringify(doc, null, 2) + '\n');
}
console.log('files', Object.keys(byFile).length, 'rows', rows.length); for (const l of log) console.log(' ', l);
