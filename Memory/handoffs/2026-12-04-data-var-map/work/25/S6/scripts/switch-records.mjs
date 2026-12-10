// B26 S6: switch the 14 records of variables.json from code to the station. Only these records change.
// Each code place that still holds the words goes under source.also (file:line, the name on that line where there is
// one, then a note), from the places spec.mjs read the words at. NOT_IN_STATION comes off (one flag rule, round 2).
//   node switch-records.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F } from './spec.mjs';

const root = process.argv[2];
const VARS = path.join(root, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(VARS, 'utf8');
const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back');
const s = spec(root);
const placeOf = (id) => s.prov.find((p) => p.variable === id).places;
const line = (file, n) => fs.readFileSync(path.join(root, 'Elementum_App/src', file), 'utf8').split('\n')[n - 1] || '';
const READS = 'The app reads this code copy until its B26 batch switches the screen.';
// an entry: `<file>:<line> <NAME> (<note>)`. The name is checked on its line.
const entry = (place, name, note) => {
  const [file, n] = place.split(':');
  if (name && !new RegExp(`\\b${name}\\b`).test(line(file, Number(n)))) throw new Error(`${place} does not hold ${name}`);
  return `${place}${name ? ` ${name}` : ''}${note ? ` (${note})` : ''}`;
};
const P = (id) => placeOf(id);
const ref = P('code.CodexScreen.ref');
const refNames = Object.entries(s.files[F.codex].ref).map(([m, v]) => (typeof v === 'string' ? m : `${m}: ${Object.keys(v).join(' and ')}`));
const df = P('code.dayMetrics.facts'); const pf = P('code.compatMetrics.facts');
const SW = {
  'code.CodexScreen.ENTRIES': { path: F.codex, key: 'candidates.entries', also: [entry(P('code.CodexScreen.ENTRIES')[0], 'ENTRIES', `title, hanzi, def and body of each entry. ${READS}`)] },
  'code.CodexScreen.ref': { path: F.codex, key: 'candidates.ref', forms: 2, units: 10, units_reason: '10 lines of 16 cells: seven entries have a line, three of them a second form (Day Master band and no_band, The Five Elements dominant and no_dominant, Clashes & Combinations many and one). The Void entry has no line.',
    also: [entry('components/dashboard/CodexScreen.jsx:29', 'ENTRIES', `ref, one function an entry builds its line. ${READS}`), ...ref.map((p, i) => entry(p, '', refNames[i]))] },
  'code.AlmanacViews.CODEX_NOTE': { path: F.codex, key: 'candidates.almanac_note', also: [entry(P('code.AlmanacViews.CODEX_NOTE')[0], 'CODEX_NOTE', READS), entry('components/dashboard/almanac/AlmanacViews.jsx:572', '', 'Decades and years, typed in the Codex door of a reading'), entry('components/dashboard/almanac/AlmanacYearB2.jsx:146', '', 'Decades and years, typed in the Codex door of the year'), entry('components/dashboard/tabs/CompatB1.jsx:342', '', 'Clashes and combinations, typed in the Codex door of the pair page')] },
  'code.depthResolve.STAR_GLOSS': { path: F.stars, key: 'candidates.gloss', also: [entry(P('code.depthResolve.STAR_GLOSS')[0], 'STAR_GLOSS', `the draft lines of a star unit. ${READS}`)] },
  'code.stars.STARS': { path: F.stars, key: 'candidates.name', also: [entry(P('code.stars.STARS')[0], 'STARS', `en and zh of 17 stars. ${READS}`), entry(P('code.stars.STARS')[1], 'DAY_PILLAR_STARS', 'kuigang'), entry(P('code.stars.STARS')[2], 'STAR_NAME', 'kongwang, the Void')] },
  'code.dayMetrics.STAGE_EN': { path: F.stages, key: 'candidates.name_en', also: [entry(P('code.dayMetrics.STAGE_EN')[0], 'STAGE_EN', READS)] },
  'code.dayMetrics.facts': { path: F.day, key: 'candidates.facts', forms: 8, units: 34, units_reason: '34 frames of 40 cells: the station holds the sentence frames with their fill-ins, not the 142 sentences the audit of 2026-12-03 counted over 2,000 days. Drive 6, Mood 6, Stamina 8, Intimacy 6, Instinct vs Intellect 8.', dropFlag: 'COUNT_UNPROVEN',
    also: [entry('engine/dayMetrics.js:64', 'SEAT', `Day and Month in tie_day and tie_month. ${READS}`), entry(df[2], 'tieFact', 'tie_day, tie_month'), entry(df[0], 'liftFact', 'lift_grows, lift_weighs, lift_even'), entry(df[1], 'godFact', 'god, and the head of god_rests, god_draws, god_leaves, god_measured, god_quick'), entry(df[3], 'driveFacts', 'drive'), entry(df[4], 'moodFacts', 'mood'), entry(df[5], 'staminaFacts', 'stamina'), entry(df[6], 'closeFacts', 'closeness'), entry(df[7], 'mindFacts', 'mind')] },
  'code.dayMetrics.labels': { path: F.day, key: 'candidates.labels', also: [entry(P('code.dayMetrics.labels')[0], 'bars', `the label of each measure, and the ends of mind at line 157. ${READS}`)] },
  'code.compatMetrics.facts': { path: F.pair, key: 'candidates.facts', forms: 8, units: 35, units_reason: '35 frames of 56 cells: the station holds the sentence frames with their fill-ins, not the 53 sentences the audit of 2026-12-03 counted over 1,797 pairs. Chemistry 5, Comfort 5, Trust 4, Growth 5, Lasting 8, Who gives 3, Who leads 5.', dropFlag: 'COUNT_UNPROVEN',
    also: [entry('engine/compatMetrics.js:65', 'SEAT', `Year, Month and Day in tie_year, tie_month and tie_day. ${READS}`), entry(pf[0], 'tieFact', 'tie_year, tie_month, tie_day'), entry(pf[1], 'easeFacts', 'comfort'), entry(pf[2], 'teamFacts', 'growth'), entry(pf[3], 'sparkFacts', 'chemistry'), entry(pf[4], 'closeFacts', 'trust'), entry(pf[5], 'stayFacts', 'lasting'), entry(pf[6], 'facts', 'gives'), entry(pf[7], 'leadFacts', 'leads')] },
  'code.compatMetrics.labels': { path: F.pair, key: 'candidates.labels', units: 11, units_reason: '11 of 14: seven names, and the two ends of each of the two threads (Who gives and Who leads each hold You and Them, as the engine gives each bar its own ends).', also: [entry(P('code.compatMetrics.labels')[0], 'bars', `the label of each measure, and the ends of gives and leads at lines 162 and 163. ${READS}`)] },
  'code.CompatB1.WHERE': { path: F.thread, key: 'candidates.where', also: [entry(P('code.CompatB1.WHERE')[0], 'WHERE', READS), entry('components/dashboard/tabs/CompatB1.jsx:72', 'stand', 'WHERE[b.level], and Even for a level it does not hold')] },
  'code.almanacResolve.LIFT_WORD': { path: F.lift, key: 'candidates.word', also: [entry(P('code.almanacResolve.LIFT_WORD')[0], 'LIFT_WORD', READS), entry(P('code.almanacResolve.LIFT_WORD')[1], 'LIFT_WORD', 'the same five words, read by Life Chapters')] },
  'code.compatMetrics.TIE_WORD': { path: F.tie, key: 'candidates.tie', forms: 2, units: 14, name: 'The word of a tie between two branches (word), and its verb (verb)',
    also: [entry(P('code.compatMetrics.TIE_WORD')[0], 'TIE_WORD', `word, read by the pair facts. ${READS}`), entry(P('code.compatMetrics.TIE_WORD')[1], 'TIE_WORD', 'verb, read by the day facts')] },
  'code.MetricBars.stand_words': { path: F.level, key: 'candidates.stand', forms: 2, units: 10,
    also: [entry(P('code.MetricBars.stand_words')[0], '', `trait and style. ${READS}`), entry('components/dashboard/almanac/AlmanacDayB1.jsx:194', 'stand', 'trait and style'), entry('components/dashboard/tabs/CompatB1.jsx:72', 'stand', 'trait. A thread is said with WHERE')] },
};
let n = 0;
for (const v of doc.variables) {
  const w = SW[v.id];
  if (!w) continue;
  n++;
  const old = v.source;
  v.source = { kind: 'station', path: w.path, key: w.key, also: w.also };
  if (w.forms) { v.forms = w.forms; v.form_axis = 'PART'; }
  if (w.units) { v.units = w.units; v.written = w.units; }
  const prod = v.count * v.forms * v.alternates;
  if (v.units === prod) delete v.units_reason; else v.units_reason = w.units_reason || v.units_reason;
  if (!v.units_reason && v.units !== prod) throw new Error(`${v.id}: units ${v.units} and no reason`);
  if (w.name) v.name = w.name;
  for (const f of ['NOT_IN_STATION', ...(w.dropFlag ? [w.dropFlag] : [])]) { v.flags = v.flags.filter((x) => x !== f); if (v.flag_note) delete v.flag_note[f]; }
  const was = `${old.kind}: ${old.path}, ${old.key}`;
  const forms = w.forms ? ` Forms ${w.forms} (PART), units ${v.units}${v.units_reason ? ', see units_reason' : ''}.` : '';
  v.notes = `${(v.notes || '').trim()}${v.notes ? ' ' : ''}B26 S6 (8 December 2026): the words moved into the station file beside the card of ${v.axis} (owner Q34), read from the code by script, never retyped.${forms} Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: ${was}.`;
}
if (n !== 14) throw new Error(`switched ${n} records, not 14`);
fs.writeFileSync(VARS, JSON.stringify(doc, null, 2) + '\n');
console.log(`switched ${n} records`);
