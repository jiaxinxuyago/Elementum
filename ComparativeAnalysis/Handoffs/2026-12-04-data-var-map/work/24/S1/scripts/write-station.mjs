// B26 S1: write the station keys of the twelve S1 variables from the app code.
// node write-station.mjs <worktree>   (idempotent: a key that already holds the same words is left as it is,
// a key that holds other words stops the run)
import fs from 'node:fs';
import path from 'node:path';
import { codeWords } from './codeWords.mjs';

const WT = path.resolve(process.argv[2] || '.');
const ST = path.join(WT, 'Reading/Database/templates/by_axis/json');
const DAY = '2026-12-08';

// variable -> station folder, key, the code table named in the provenance, and the shape of one member's words
const one = (w) => w['-'];
const byForm = (w) => w;
const VARS = [
  ['code.journeyData.REL_HEAD_FALLBACK', 'FAMILY', 'rel_head_fallback', 'src/components/journey/journeyData.js REL_HEAD_FALLBACK', one],
  ['code.dailyGuidance.RELATIONS', 'FAMILY', 'day_relation', 'src/content/dailyGuidance.js RELATIONS (narrative rendered with the fill-ins {dm} and {today}, as tools/voice-audit.mjs renders it. The tone tag stays in code)',
    (w) => ({ label: w.label, narrative: w.narrative, doThis: [1, 2, 3].map((i) => w[`doThis.${i}`]), avoid: [1, 2, 3].map((i) => w[`avoid.${i}`]) })],
  ['code.k2.K2_FUNCTIONS', 'FAMILY', 'function_label', 'src/content/k2.js K2_FUNCTIONS[].label', one],
  ['code.EnergyJourney.RelationMark', 'FAMILY', 'relation_mark', 'src/components/journey/EnergyJourney.jsx RelationMark (the caption said, with {El} for the element name, and the caption of the core form)', one],
  ['code.chaptersResolve.FN_WORD', 'FAMILY', 'fn_word', 'src/components/reading/chaptersResolve.js FN_WORD', one],
  ['code.depthResolve.FAMILY_NOUN', 'FAMILY', 'family_noun', 'src/components/reading/depthResolve.js FAMILY_NOUN', one],
  ['code.journeyData.EL_HZ', 'ELEMENT', 'han', 'src/components/journey/journeyData.js EL_HZ', one],
  ['code.archetypeSchema.ELEMENTS', 'ELEMENT', 'name', 'src/contract/archetypeSchema.js ELEMENTS', one],
  ['code.dailyGuidance.ELEMENT_HOURS', 'ELEMENT', 'best_hours', 'src/content/dailyGuidance.js ELEMENT_HOURS',
    (w) => [1, 2, 3].map((i) => ({ time: w[`${i}.time`], line: w[`${i}.line`] }))],
  ['code.depthResolve.GLOSS', 'GOD', 'gloss', 'src/components/reading/depthResolve.js GLOSS', one],
  ['code.facesContent.PERSONA_READING', 'GOD', 'persona_reading', 'src/content/reading/facesContent.js PERSONA_READING',
    (w) => ({ ledeTail: w.ledeTail, r: [w['r.1'], w['r.2']], pull: w.pull, x: w.x })],
  ['code.archetypeSource.STEM_CARD_DATA.elementIntro', 'STEM', 'element_intro', 'src/content/archetypeSource.js STEM_CARD_DATA[stem].identity.elementIntro (the same words as candidates.__ore.elementIntro, which stays)',
    (w) => ({ punch: w.punch, expand: w.expand })],
];
const FAMILY_FILE = { body: 'core', mind: 'root', expression: 'voice', action: 'drive', order: 'duty' };

// read a station file and how it is written, so an untouched part stays byte for byte
function readDoc(file) {
  const text = fs.readFileSync(file, 'utf8');
  const doc = JSON.parse(text);
  for (const ind of [1, 2, 4]) for (const nl of ['\n', '']) if (JSON.stringify(doc, null, ind) + nl === text) return { doc, ind, nl };
  throw new Error(`${file}: its layout is not one JSON.stringify gives, so it is left alone`);
}
function fileOf(folder, member) {
  if (folder === 'FAMILY') return path.join(ST, 'FAMILY', `${FAMILY_FILE[member]}.json`);
  if (folder === 'ELEMENT') return path.join(ST, 'ELEMENT', `${member}.json`);
  for (const f of fs.readdirSync(path.join(ST, folder)).filter((x) => x.endsWith('.json') && !x.endsWith('.template.json'))) {
    if (JSON.parse(fs.readFileSync(path.join(ST, folder, f), 'utf8')).key === member) return path.join(ST, folder, f);
  }
  throw new Error(`${folder}: no file for ${member}`);
}

const words = await codeWords(path.join(WT, 'Elementum_App'));
const docs = new Map();
let added = 0; let same = 0;
for (const [v, folder, key, from, shape] of VARS) {
  for (const [member, w] of Object.entries(words[v])) {
    const file = fileOf(folder, member);
    if (!docs.has(file)) docs.set(file, readDoc(file));
    const { doc } = docs.get(file);
    const value = shape(w);
    if (key in doc.candidates) {
      if (JSON.stringify(doc.candidates[key]) !== JSON.stringify(value)) throw new Error(`${path.relative(ST, file)}: candidates.${key} holds other words. Stopped.`);
      same++; continue;
    }
    // the new key goes after the live keys, before the retired area inside candidates
    const c = {};
    for (const [k, x] of Object.entries(doc.candidates)) { if (k === '__ore') c[key] = value; c[k] = x; }
    if (!(key in c)) c[key] = value;
    doc.candidates = c;
    if (doc.$provenance !== undefined && !Array.isArray(doc.$provenance)) throw new Error(`${file}: $provenance is not a list`);
    (doc.$provenance ||= []).push({ field: `candidates.${key}`, date: DAY, ruling: `Owner Q31, Q33 and Q35 (7 December 2026), B26 batch S1: the station holds the words of ${v}, copied from Elementum_App/${from}. The app reads that code copy until its B26 batch switches the screen.` });
    if (folder === 'STEM' && doc.field_status && typeof doc.field_status === 'object') doc.field_status[key] = `LIVE COPY ${DAY} (B26 S1): the words the Mentor is sent, from STEM_CARD_DATA. The older copy in __ore.elementIntro stays`;
    added++;
  }
}
for (const [file, { doc, ind, nl }] of docs) fs.writeFileSync(file, JSON.stringify(doc, null, ind) + nl);
console.log(`station keys written: ${added}, already there: ${same}, files: ${docs.size}`);
