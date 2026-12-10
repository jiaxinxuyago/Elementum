// B26 S3: write the code-held words of the S3 variables into tpl_domains.json and tpl_stars.json.
// node write-station.mjs <repo root>   (the worktree). Reads every word from the app code through spec.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { UNITS, FILLS, wordsOf, linesOf } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const ST = (n) => path.join(ROOT, `Reading/Database/templates/by_axis/json/TEMPLATED/${n}.json`);
const NOTES = {
  claim: 'DomainsViews.jsx:72 holds these words. DepthViews.jsx:117, V5Views.jsx:164 and JourneyStage.jsx:598 (v5Next.domains) show the single and pair forms with no full stop, and DepthViews.jsx draws the names in bold.',
  domain_intro: 'The intro is a rules line, then a sits line. When the seats sit in more than one chapter, the code joins the split clauses with ", ", the last with " and ", and ends with ".".',
  seat_head: 'DepthViews.jsx:236 (the paper page) and :307 (the live page) hold the same words.',
  seat_meta: 'The code joins the parts with " · ": the chapter name, the ages of the gate (GATE_SPAN) or a from line, plain_view for a stem seat, then the tense word. The tense word is the tense key the code shows as it is (t === \'now\' ? \'now\' : t).',
  gap_label: 'Drawn in bold before the gap line (DepthViews.jsx:249, :255, :311).',
  period_label: 'decade_now is decLabel with " · now" (depthResolve.js:399).',
  notes: 'domainsResolve.js reads tpl_domains domain_note first and falls back to these sentences.',
  frames: 'door: the live page (DepthViews.jsx:322) adds " ›" after it. back: JourneyStage.jsx:1619 and :1674. eyebrow_caps and seat_lock are on the live page (DepthViews.jsx:293, :315), found by B26 S3.',
  star_where: 'gate: one gate. With several gates the code joins the gate names with " · " (depthResolve.js:125). decades: one card for a guest of two decades, the persona names joined by " and ".',
  years_lock: 'Shown to Free and Seeker when a year of the next five brings a guest (DepthViews.jsx:403).',
};
const files = new Map();
const text = new Map();
const where = {};
for (const u of UNITS) {
  if (!text.has(u.file)) text.set(u.file, fs.readFileSync(path.join(ROOT, u.file), 'utf8'));
  const lines = linesOf(text.get(u.file), u.src);
  if (!lines.length) throw new Error(`${u.variable} ${u.form}: its source piece is not in ${u.file}`);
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
    if (s !== st || doc.$provenance.some((r) => r.field === key && r.batch === 'B26 S3')) continue;
    doc.$provenance.push({
      field: key,
      variable: w.variable,
      adopted_from: `app code, the words as the app holds them on 2026-12-08: ${[...w.sites].join(' · ')}`,
      date: '2026-12-08',
      ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch S3 (work/21/PLAN.md). Read from the code by work/24/S3/scripts/write-station.mjs, never retyped.',
      batch: 'B26 S3',
      fills: FILLS[key],
      note: NOTES[key],
    });
  }
  fs.writeFileSync(ST(st), JSON.stringify(doc, null, 2) + '\n');
  console.log(`${st}.json: ${Object.keys(where).filter((k) => k.startsWith(st + '|')).map((k) => k.split('|')[1]).join(', ')}`);
}
console.log(`${UNITS.length} units written`);
