// B26 S7: write the words of the 10 variables into their station files beside the cards (owner Q34), read from the
// code by spec.mjs, never typed. Each of the 7 files is new: the script stops if one is there already.
//   node write-station.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F, AXIS_JSON } from './spec.mjs';

const root = process.argv[2];
if (!root) throw new Error('usage: node write-station.mjs <worktree root>');
const DATE = '2026-12-08';
const RULING = 'owner Q31, Q33 and Q34 (7 December 2026): every reading word has its station JSON as the one source, and a class with no station folder keeps its station JSON beside its card in its 00_ folder. Q35: the engine keeps its keys, the station holds the printed words. B26 batch S7 (work/21/PLAN.md). Read from the code by work/26/S7/scripts/write-station.mjs (spec.mjs), never retyped.';
const NOTE_APP = 'The words as the app code held them on 2026-12-08, moved by B26 S7. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.';
const SOURCES = ['Reading/Database/datamap/variables.json', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35)', 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S7)'];
const BESIDE = 'The station file of the class, beside its card (owner Q34, 7 December 2026).';
const HEAD = {
  [F.structure]: { name: 'structures', axis: 'STRUCTURE', construct: `The eleven structures: the name of each in Chinese and in English. ${BESIDE} The engine keeps the eleven keys (Q35).` },
  [F.gate]: { name: 'gates', axis: 'GATE', construct: `The four gates: the name of a gate, the name of its chapter, the part of life it stands for and its ages, each in every spelling the app prints. ${BESIDE} The engine keeps the four keys (Q35).` },
  [F.pole]: { name: 'poles', axis: 'POLE', construct: `Grow, release, keep: the role word of an energy (pill), and the energy row of a period in the Almanac (energy_row). ${BESIDE}` },
  [F.domain]: { name: 'domains', axis: 'DOMAIN', construct: `The eight parts of life: the name of each (name), and the part of life in the reader's words (own). ${BESIDE} The eight names stay the keys of the engine and of every station file keyed by domain (Q35).` },
  [F.status]: { name: 'structure_status', axis: 'STRUCTURE_STATUS', construct: `Formed, strained, broken: the status word of a structure. ${BESIDE}` },
  [F.shown]: { name: 'shown', axis: 'SHOWN', construct: `Shown, rooted, hidden: the label of a season need, with its rank words, its state words and the lines of a stem the chart does not hold. ${BESIDE}` },
  [F.bond]: { name: 'bonds', axis: 'BOND', construct: `The six bonds between branches: the label of a bond between gates (label), and the classical sign of a tie on the gates figure (sign_zh). ${BESIDE} The engine and the resolver keep the keys of the six kinds (Q35).` },
};
const s = spec(root);
const written = [];
for (const [rel, cand] of Object.entries(s.files)) {
  const fp = path.join(root, AXIS_JSON, rel);
  if (fs.existsSync(fp)) throw new Error(`${rel} is there already`);
  if (!fs.existsSync(path.join(path.dirname(fp), 'README.md'))) throw new Error(`${path.dirname(rel)} is not a card folder`);
  const h = HEAD[rel];
  if (!h) throw new Error(`no header for ${rel}`);
  const prov = s.prov.filter((p) => p.file === rel).map((p) => ({
    field: p.field, variable: p.variable,
    adopted_from: `app code, the words as the app holds them on ${DATE}: ${p.places.join(' · ')}`,
    date: DATE, ruling: RULING, batch: 'B26 S7',
    ...(Object.keys(p.fills).length ? { fills: p.fills } : {}),
    ...(p.note ? { note: p.note } : {}),
  }));
  const doc = { $archetype: h.name, axis: h.axis, key: h.name, canonical_name: null, construct: h.construct, candidate_note: NOTE_APP, sources: SOURCES, status_note: 'LIVE · moved from code (B26 S7), still shown from code until its screen batch', candidates: cand, $provenance: prov };
  fs.writeFileSync(fp, JSON.stringify(doc, null, 2) + '\n');
  written.push(rel);
}
console.log(`wrote ${written.length} station files:\n  ${written.join('\n  ')}`);
