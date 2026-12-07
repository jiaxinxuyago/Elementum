// B27 (owner Q32, Q34, Q36): an empty marked slot in the station for every unit the data variable map counts
// and the station does not hold yet, in the shape of an empty slot of the map's placeholder template.
// It writes the area __to_write beside candidates, so no generator, no check that reads candidates and no
// content file reads it. Year lines carry the sign due next only (Q36). The 12 lived.animal cells of 乙巳 that no
// chart reaches are marked unreachable. Idempotent: a value a writer typed in a row is kept.
//   node mark-to-write.mjs <worktree> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]); const DRY = process.argv.includes('--dry');
const imp = (p) => import(pathToFileURL(path.join(W, 'Elementum_App', p)).href);
const { loadMap, TEXT_TYPES } = await imp('tools/datamap/load.mjs');
const { buildTemplates } = await imp('tools/datamap/templates.mjs');
const J = 'Reading/Database/templates/by_axis/json';
const map = loadMap(); const { files } = buildTemplates(map, { root: W });
const STEMS = '甲乙丙丁戊己庚辛壬癸'; const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
const signOfYear = (y) => { const i = (((y - 4) % 60) + 60) % 60; return STEMS[i % 10] + BRANCHES[i % 12]; };
const NEXT = { present: map.VAR['tpl_year · feel'].per_next_sign, lived: map.VAR['tpl_year · lived.feel'].per_next_sign };
// the six MEASURES variables with no station: a station file beside the card (Q34)
const NEW_FILE = { DAY_MEASURE: 'day_measures', DAY_MEASURE_BAND: 'day_measure_bands', PAIR_MEASURE: 'pair_measures', PAIR_MEASURE_BAND: 'pair_measure_bands', DOMAIN_MEASURE: 'domain_measures', DOMAIN_MEASURE_BAND: 'domain_measure_bands' };
const NOTE = 'Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map\'s placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36). A row marked unreachable is a cell no chart reaches: do not write it.';

const out = new Map(); // station file -> rows
const add = (file, row) => (out.get(file) || out.set(file, []).get(file)).push(row);
const tally = {};
for (const f of files) {
  if (!TEXT_TYPES.includes(f.type)) continue;
  const v = map.VAR[f.variable]; const t = JSON.parse(f.content);
  let empty = t.slots.filter((s) => s.state === 'empty');
  if (!empty.length) continue;
  // year lines: the sign due next only (Q36)
  if (v.id.startsWith('tpl_year · ')) {
    const next = v.per && v.per_next_sign ? v.per_next_sign : NEXT[v.id.includes('lived.') ? 'lived' : 'present'];
    empty = empty.filter((s) => (s.year_sign ? s.year_sign === next : /^\d{4}$/.test(s.member) ? signOfYear(Number(s.member)) === next : s.member === next));
  }
  const src = v.source || {};
  let fileOf;
  if (/^TEMPLATED\/[\w.]+\.json$/.test(src.path)) fileOf = () => `${J}/${src.path}`;
  else if (src.path === 'ELEMENT_GOD/*.json') fileOf = (s) => `${J}/ELEMENT_GOD/${s.member}.json`;
  else if (src.path === 'FUNCTION_METRICS/*.json') fileOf = (s) => `${J}/FUNCTION_METRICS/${s.member.split('.')[0]}.json`;
  else if (NEW_FILE[v.axis]) fileOf = () => `${J}/${f.folder}/${NEW_FILE[v.axis]}.json`;
  else throw new Error(`no station file for ${v.id} (${JSON.stringify(src)})`);
  for (const s of empty) {
    const row = { variable: v.id, slot: s.slot, member: s.member };
    if (s.year_sign) row.year_sign = s.year_sign;
    row.state = 'empty'; row.value = '';
    let why = s.why || '';
    if (v.id.startsWith('tpl_year · ') && !s.year_sign) why = `The year sign due next, ${v.id.includes('lived.') ? NEXT.lived : NEXT.present}${/^\d{4}$/.test(s.member) ? ` (${s.member})` : ''} (owner Q36).`;
    if (v.id === 'MEASURES.function_line') why = 'Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here.';
    if (why) row.why = why;
    add(fileOf(s), row); tally[v.id] = (tally[v.id] || 0) + 1;
  }
}
// the 12 lived.animal cells of 乙巳 no chart reaches (variables.json written_unreachable 12)
const la = map.VAR['tpl_year · lived.animal'];
for (const kind of ['bind', 'harm', 'repeat']) for (const gate of ['year', 'month', 'day', 'hour']) {
  add(`${J}/TEMPLATED/tpl_year.json`, { variable: la.id, slot: `lived.animal.乙巳.${kind}.${gate}`, member: `${kind}_${gate}`, year_sign: '乙巳', state: 'unreachable', value: '', why: 'No chart reaches this cell: in a Snake year a bind and a harm are always outranked by a punish, and a repeat never leads. Do not write it. Its words in candidates.units are kept as they are.' });
  tally[`${la.id} (unreachable)`] = (tally[`${la.id} (unreachable)`] || 0) + 1;
}
// write
let written = 0;
for (const [rel, rows] of [...out].sort()) {
  const p = path.join(W, rel);
  let doc;
  if (fs.existsSync(p)) {
    const text = fs.readFileSync(p, 'utf8'); doc = JSON.parse(text);
    const { __to_write: _old, ...rest } = doc;
    if (JSON.stringify(rest, null, 2) + '\n' !== text && !_old) throw new Error(`${rel} does not read back byte for byte: stopped, nothing written`);
    const kept = new Map(((_old && _old.slots) || []).map((x) => [`${x.variable}|${x.slot}`, x.value]));
    for (const r of rows) { const k = kept.get(`${r.variable}|${r.slot}`); if (typeof k === 'string' && k) r.value = k; }
    doc = { ...rest, __to_write: { note: NOTE, slots: rows } };
  } else {
    const axis = path.basename(path.dirname(rel)); const name = path.basename(rel, '.json'); const vars = [...new Set(rows.map((r) => r.variable))];
    doc = {
      $archetype: name, axis, key: name, canonical_name: null,
      construct: `${map.AX[axis].name}: ${vars.map((id) => `${map.VAR[id].name} (${id})`).join(', ')}. The station file of the class, beside its card (owner Q34, 7 December 2026).`,
      candidate_note: 'Nothing is written yet. Every unit waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.',
      sources: ['Reading/Database/datamap/variables.json', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34)'],
      status_note: 'PLANNED · no words yet, never shown',
      candidates: {},
      __to_write: { note: NOTE, slots: rows },
    };
  }
  const text = JSON.stringify(doc, null, 2) + '\n';
  if (!DRY) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); }
  written++;
  console.log(`${DRY ? 'would write' : 'wrote'} ${rel}: ${rows.length} rows`);
}
console.log(JSON.stringify(tally, null, 1));
console.log(`rows: ${Object.values(tally).reduce((a, b) => a + b, 0)} in ${written} station files`);
