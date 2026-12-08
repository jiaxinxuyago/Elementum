// B26 S8: write the words of the 10 variables into their station files beside the cards (owner Q34), read from the
// code by spec.mjs, never typed. All nine files are new: the script stops on a file that exists.
//   node write-station.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F, AXIS_JSON } from './spec.mjs';

const root = process.argv[2];
if (!root) throw new Error('usage: node write-station.mjs <worktree root>');
const DATE = '2026-12-08';
const RULING = 'owner Q31, Q33 and Q34 (7 December 2026): every reading word has its station JSON as the one source, and a class with no station folder keeps its station JSON beside its card in its 00_ folder. Owner Q35: where a word is also a key of the engine, the station holds the word and the engine keeps the key. B26 batch S8 (work/21/PLAN.md). Read from the code by work/26/S8/scripts/write-station.mjs (spec.mjs), never retyped.';
const NOTE_APP = 'The words as the app code held them on 2026-12-08, moved by B26 S8. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.';
const SOURCES = ['Reading/Database/datamap/variables.json', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35)', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S8)'];
const BESIDE = 'The station file of the class, beside its card (owner Q34, 7 December 2026).';
const HEAD = {
  [F.event]: { name: 'event_kinds', axis: 'EVENT_KIND', construct: `The six landings: the verb of a landing on a gate (land_verb), and the classical name of a landing, printed small beside its heading (sign_zh). ${BESIDE} The engine keeps the bond names as its keys (Q35).` },
  [F.lead]: { name: 'lead_kinds', axis: 'LEAD_KIND', construct: `What leads a period: how often each lead comes round, for a day, a month and a year, and for the exact return of a pillar (rarity). ${BESIDE} The engine keeps the choice of the phrase.` },
  [F.pair]: { name: 'pair_relations', axis: 'PAIR_RELATION', construct: `The five ways one Day Master stands to the other: the sentence said under the mark of the pair, and its sign (tie). ${BESIDE}` },
  [F.animal]: { name: 'animals', axis: 'ANIMAL', construct: `The twelve animals: the name of the animal of a year (name). The animal is the sign of the year, never of the reader. ${BESIDE} The engine keeps the branch of the year as its key (Q35).` },
  [F.state]: { name: 'domain_states', axis: 'DOMAIN_STATE', construct: `The four ways a period touches a part of life: the word printed beside the part (cue). ${BESIDE}` },
  [F.reaction]: { name: 'year_reactions', axis: 'YEAR_REACTION', construct: `The reactions of a year: the classical name of each, printed small beside its heading (name_zh). ${BESIDE} The engine keeps the names as its keys (Q35).` },
  [F.hexagram]: { name: 'hexagrams', axis: 'HEXAGRAM', construct: `The sixty-four hexagrams: the Chinese name of each, by its King Wen number (name_zh). ${BESIDE} The engine keeps the grid and the numbers (Q35).` },
  [F.polarity]: { name: 'polarities', axis: 'POLARITY', construct: `Yang and yin: the value of the field Energy current on the profile (energy_current). ${BESIDE}` },
  [F.branch]: { name: 'branches', axis: 'BRANCH', construct: `The twelve branches: the twelve hours of the hour finder, each with its character, its animal and its clock window (hour). ${BESIDE}` },
};
const s = spec(root);
const written = [];
for (const [rel, cand] of Object.entries(s.files)) {
  const fp = path.join(root, AXIS_JSON, rel);
  if (fs.existsSync(fp)) throw new Error(`${rel} exists already: this script only makes new files`);
  const h = HEAD[rel];
  if (!h) throw new Error(`no header for ${rel}`);
  if (!fs.existsSync(path.dirname(fp)) || !fs.existsSync(path.join(path.dirname(fp), 'README.md'))) throw new Error(`${path.dirname(rel)} is not a card folder`);
  if (path.basename(path.dirname(fp)) !== h.axis) throw new Error(`${rel} is not in the folder of ${h.axis}`);
  const prov = s.prov.filter((p) => p.file === rel).map((p) => ({
    field: p.field, variable: p.variable,
    adopted_from: `app code, the words as the app holds them on ${DATE}: ${p.places.join(' · ')}`,
    date: DATE, ruling: RULING, batch: 'B26 S8',
    ...(Object.keys(p.fills).length ? { fills: p.fills } : {}),
    ...(p.note ? { note: p.note } : {}),
  }));
  const doc = { $archetype: h.name, axis: h.axis, key: h.name, canonical_name: null, construct: h.construct, candidate_note: NOTE_APP, sources: SOURCES, status_note: 'LIVE · moved from code (B26 S8), still shown from code until its screen batch', candidates: cand, $provenance: prov };
  fs.writeFileSync(fp, JSON.stringify(doc, null, 2) + '\n');
  written.push(rel);
}
console.log(`wrote ${written.length} station files:\n  ${written.join('\n  ')}`);
