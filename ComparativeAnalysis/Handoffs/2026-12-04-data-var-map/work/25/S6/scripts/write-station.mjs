// B26 S6: write the words of the 14 variables into their station files beside the cards (owner Q34), read from the
// code by spec.mjs, never typed. A new file gets a header of its own. The two measure files keep every key they hold
// (the __to_write rows of MEASURES.day_ask and pair_ask) and take the words into candidates.
//   node write-station.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F, AXIS_JSON } from './spec.mjs';

const root = process.argv[2];
if (!root) throw new Error('usage: node write-station.mjs <worktree root>');
const DATE = '2026-12-08';
const RULING = 'owner Q31, Q33 and Q34 (7 December 2026): every reading word has its station JSON as the one source, and a class with no station folder keeps its station JSON beside its card in its 00_ folder. B26 batch S6 (work/21/PLAN.md). Read from the code by work/25/S6/scripts/write-station.mjs (spec.mjs), never retyped.';
const NOTE_APP = 'The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.';
const SOURCES = ['Reading/Database/datamap/variables.json', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34)', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6)'];
const HEAD = {
  [F.codex]: { name: 'codex', axis: 'CODEX_ENTRY', construct: 'The eight entries of the Codex: the entry itself (title, sign, definition and two paragraphs), the line In your chart, and the topic line of the Codex door behind an Almanac reading. The station file of the class, beside its card (owner Q34, 7 December 2026).' },
  [F.stars]: { name: 'stars', axis: 'STAR', construct: 'The nineteen stars: the name of each in English and Chinese, and the short gloss the draft lines use. The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the ids and the rules (Q35).' },
  [F.stages]: { name: 'life_stages', axis: 'LIFE_STAGE', construct: 'The twelve life stages: the English word printed in the facts of a day measure. The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the twelve Chinese keys (Q35).' },
  [F.thread]: { name: 'thread_stands', axis: 'THREAD_STAND', construct: 'The five stands on a thread between two people: the word the pair measures print. The station file of the class, beside its card (owner Q34, 7 December 2026).' },
  [F.lift]: { name: 'lifts', axis: 'LIFT', construct: 'The five steps of the lift of a period: the word the Almanac and Life Chapters print. The station file of the class, beside its card (owner Q34, 7 December 2026).' },
  [F.tie]: { name: 'ties', axis: 'TIE', construct: 'The seven ties between two branches: the word the pair facts print (word) and the verb the day facts print (verb). The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the tie keys (Q35).' },
  [F.level]: { name: 'levels', axis: 'LEVEL', construct: 'The five levels of a measure: where a measure stands, in words, for a level measure (trait) and for a thread (style). The station file of the class, beside its card (owner Q34, 7 December 2026).' },
};
const s = spec(root);
const written = [];
for (const [rel, cand] of Object.entries(s.files)) {
  const fp = path.join(root, AXIS_JSON, rel);
  const prov = s.prov.filter((p) => p.file === rel).map((p) => ({
    field: p.field, variable: p.variable,
    adopted_from: `app code, the words as the app holds them on ${DATE}: ${p.places.join(' · ')}`,
    date: DATE, ruling: RULING, batch: 'B26 S6',
    ...(Object.keys(p.fills).length ? { fills: p.fills } : {}),
    ...(p.note ? { note: p.note } : {}),
  }));
  let doc;
  if (fs.existsSync(fp)) {
    doc = JSON.parse(fs.readFileSync(fp, 'utf8'));
    for (const k of Object.keys(cand)) if (k in (doc.candidates || {})) throw new Error(`${rel} holds ${k} already`);
    doc.candidates = { ...(doc.candidates || {}), ...cand };
    doc.candidate_note = `${NOTE_APP} The ask lines are not written yet: each waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.`;
    doc.status_note = 'LIVE · facts and labels moved from code (B26 S6), still shown from code until their screen batch. The ask lines: PLANNED, no words yet, never shown';
    doc.sources = [...new Set([...(doc.sources || []), ...SOURCES])];
    doc.$provenance = [...(doc.$provenance || []), ...prov];
  } else {
    const h = HEAD[rel];
    if (!h) throw new Error(`no header for ${rel}`);
    if (!fs.existsSync(path.dirname(fp))) throw new Error(`${path.dirname(rel)} is not a card folder`);
    doc = { $archetype: h.name, axis: h.axis, key: h.name, canonical_name: null, construct: h.construct, candidate_note: NOTE_APP, sources: SOURCES, status_note: 'LIVE · moved from code (B26 S6), still shown from code until its screen batch', candidates: cand, $provenance: prov };
  }
  fs.writeFileSync(fp, JSON.stringify(doc, null, 2) + '\n');
  written.push(rel);
}
console.log(`wrote ${written.length} station files:\n  ${written.join('\n  ')}`);
