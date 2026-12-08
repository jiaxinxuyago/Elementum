// B26 S1: switch the map records of the twelve S1 variables from code to the station.
// node update-map.mjs <worktree>   (idempotent)
import fs from 'node:fs';
import path from 'node:path';

const WT = path.resolve(process.argv[2] || '.');
const FILE = path.join(WT, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(FILE, 'utf8');
const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes');

const until = 'The app reads this code copy until its B26 batch switches the screen.';
// id -> [station path, station key, the code copies the app reads (src-relative, with line and name)]
const SW = {
  'code.journeyData.REL_HEAD_FALLBACK': ['FAMILY/*.json', 'candidates.rel_head_fallback', [`components/journey/journeyData.js:949 REL_HEAD_FALLBACK (read at line 973. ${until})`]],
  'code.dailyGuidance.RELATIONS': ['FAMILY/*.json', 'candidates.day_relation', [`content/dailyGuidance.js:42 RELATIONS (the narrative is a function of the Day Master element and the day element, held in the station with the fill-ins {dm} and {today}. The tone tag stays in code. ${until})`]],
  'code.k2.K2_FUNCTIONS': ['FAMILY/*.json', 'candidates.function_label', [`content/k2.js:33 K2_FUNCTIONS (${until})`, 'engine/almanac/index.js:37 FN_OF_FAMILY (what the Almanac reads)']],
  'code.EnergyJourney.RelationMark': ['FAMILY/*.json', 'candidates.relation_mark', [`components/journey/EnergyJourney.jsx:193 said (the caption, and the core form at line 189. A mark between two energies that are not the core keeps its words in JSX. ${until})`]],
  'code.chaptersResolve.FN_WORD': ['FAMILY/*.json', 'candidates.fn_word', [`components/reading/chaptersResolve.js:29 FN_WORD (${until})`]],
  'code.depthResolve.FAMILY_NOUN': ['FAMILY/*.json', 'candidates.family_noun', [`components/reading/depthResolve.js:60 FAMILY_NOUN (${until})`]],
  'code.journeyData.EL_HZ': ['ELEMENT/*.json', 'candidates.han', [`components/journey/journeyData.js:30 EL_HZ (${until})`, 'components/journey/EnergyJourney.jsx:25 HAN', 'components/journey/RunSequence.jsx:73 HAN']],
  'code.archetypeSchema.ELEMENTS': ['ELEMENT/*.json', 'candidates.name', [`contract/archetypeSchema.js:52 ELEMENTS (the five names are keys of the contract and the engine, which keep them. Owner Q35: the station holds the words. ${until})`, 'components/journey/journeyData.js:29 EL_NAME (what the reading pages print)', 'engine/calculator.js:32 STEM_ELEM (what the Almanac reads)']],
  'code.dailyGuidance.ELEMENT_HOURS': ['ELEMENT/*.json', 'candidates.best_hours', [`content/dailyGuidance.js:141 ELEMENT_HOURS (${until})`]],
  'code.depthResolve.GLOSS': ['GOD/*.json', 'candidates.gloss', [`components/reading/depthResolve.js:43 GLOSS (${until})`]],
  'code.facesContent.PERSONA_READING': ['GOD/*.json', 'candidates.persona_reading', [`content/reading/facesContent.js:73 PERSONA_READING (${until})`]],
  'code.archetypeSource.STEM_CARD_DATA.elementIntro': ['STEM/*.json', 'candidates.element_intro', [`content/archetypeSource.js:37 STEM_CARD_DATA (each stem's identity.elementIntro, sent to the Mentor by components/dashboard/consultantPayload.js:148. The station's older copy in __ore.elementIntro stays. ${until})`]],
};
let n = 0;
for (const v of doc.variables) {
  const s = SW[v.id];
  if (!s) continue;
  const [p, key, also] = s;
  v.source = { kind: 'station', path: p, key, also };
  v.flag_note = { ...v.flag_note, NOT_IN_STATION: `The station holds the words (${p.split('/')[0]} · ${key.replace(/^candidates\./, '')}, B26 batch S1) and the content file carries them. No code reads them yet: the app reads its code copy, listed under source.also, until its B26 batch switches the screen.` };
  n++;
}
if (n !== Object.keys(SW).length) throw new Error(`switched ${n} of ${Object.keys(SW).length}`);
fs.writeFileSync(FILE, JSON.stringify(doc, null, 2) + '\n');
console.log(`records switched: ${n}`);
