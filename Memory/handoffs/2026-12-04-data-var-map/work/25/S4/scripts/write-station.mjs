// B26 S4: write the code-held words of the S4 variables into tpl_almanac.json and tpl_compat.json, in keys of their
// own beside `units` (build-almanac-content copies candidates.units whole into almanac.js and the push worker).
// node write-station.mjs <repo root>   (the worktree). Reads every word from the app code through spec.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { UNITS, FILLS, wordsOf, linesOf, fromsOf } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const ST = (n) => path.join(ROOT, `Reading/Database/templates/by_axis/json/TEMPLATED/${n}.json`);
const NOTES = {
  condition_head: 'The headline of the day condition tile and page (AlmanacDayB1.jsx:311 the page, :371 the tile). even is shown when the four day measures stand at one level. CompatB1.jsx holds the same two frames for the pair measures (tpl_compat measures_head).',
  landing_clause: 'Drawn by the Advisor layer (Workings, AlmanacViews.jsx:389) for a landing on a gate. The verb is one of six (VERB, almanacResolve.js:32).',
  also_touched: 'The day and the month put also, a space, then quiet (AlmanacViews.jsx:351, AlmanacMonthB1.jsx:141). The year puts quiet, a space, then also (AlmanacYearB2.jsx:315). all_quiet is the day page when no part of life is lit (AlmanacViews.jsx:342).',
  land_head: 'pair: the two names joined by listJoin (AlmanacMonthB1.jsx:44, "A and B"). Shown as the lead of the month page (:131), the tile head (:165), and inside the tile aria-label (:163).',
  season_month: 'The line beside the season slots in the month Workings card (Advisor). The state is met (brings), trace or none (seasonSlots, almanacResolve.js).',
  void_line: 'Shown with the void sign on a Void day (m.isVoid): AlmanacDayB1.jsx:251, AlmanacViews.jsx:294 and :403 hold the same words.',
  ahead: 'Up to three rows in the decade box of the year page, sorted by date (almanacResolve.js:189 to :192). year: A or An by the element name.',
  lock_whole_year: 'B26 S3 sent this line here: the year voice gate (build-year-content.mjs --gate) refused it in tpl_year (unknown family "lock", slot {year} not allowed), so by the fallback of work/21/PLAN.md S3 it lives in tpl_almanac. Shown to a Seeker on a year page, with the button "Open with Advisor" (AlmanacYearB2.jsx:136).',
  measures_head: 'measuresHead (CompatB1.jsx:78): two threads that lean are two of you_give, they_give, you_lead, they_lead, joined by a space. One thread that leans is one of them, a space, then highest. With no lean: top_low, or even when every level is the same. even_between when there are no level measures and no lean. The You and They words were a choice in code (say, :75) with FORM (:74): each is a form of its own here.',
};
const files = new Map();
const text = new Map();
const where = {};
for (const u of UNITS) {
  if (!text.has(u.file)) text.set(u.file, fs.readFileSync(path.join(ROOT, u.file), 'utf8'));
  const lines = linesOf(text.get(u.file), u.src);
  if (!lines.length) throw new Error(`${u.variable} ${u.form}: its source piece is not in ${u.file}`);
  for (const f of fromsOf(u)) if (!linesOf(text.get(u.file), f).length) throw new Error(`${u.variable} ${u.form}: its from piece is not in ${u.file}`);
  const words = wordsOf(u);
  if (!files.has(u.station)) files.set(u.station, JSON.parse(fs.readFileSync(ST(u.station), 'utf8')));
  const c = files.get(u.station).candidates;
  if (u.form == null) { if (c[u.key] != null && c[u.key] !== words) throw new Error(`${u.key} holds other words`); c[u.key] = words; }
  else { c[u.key] ||= {}; if (c[u.key][u.form] != null && c[u.key][u.form] !== words) throw new Error(`${u.key}.${u.form} holds other words`); c[u.key][u.form] = words; }
  const w = (where[`${u.station}|${u.key}`] ||= { variable: u.variable, sites: new Set() });
  w.sites.add(`${u.file.replace(/^Elementum_App\/src\//, '')}:${lines.join(', ')}`);
}
for (const [st, doc] of files) {
  doc.$provenance ||= [];
  for (const [k, w] of Object.entries(where)) {
    const [s, key] = k.split('|');
    if (s !== st || doc.$provenance.some((r) => r.field === key && r.batch === 'B26 S4')) continue;
    doc.$provenance.push({
      field: key,
      variable: w.variable,
      adopted_from: `app code, the words as the app holds them on 2026-12-08: ${[...w.sites].join(' · ')}`,
      date: '2026-12-08',
      ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch S4 (work/21/PLAN.md). Read from the code by work/25/S4/scripts/write-station.mjs, never retyped.',
      batch: 'B26 S4',
      fills: FILLS[key],
      note: NOTES[key],
    });
  }
  fs.writeFileSync(ST(st), JSON.stringify(doc, null, 2) + '\n');
  console.log(`${st}.json: ${Object.keys(where).filter((k) => k.startsWith(st + '|')).map((k) => k.split('|')[1]).join(', ')}`);
}
console.log(`${UNITS.length} units written`);
