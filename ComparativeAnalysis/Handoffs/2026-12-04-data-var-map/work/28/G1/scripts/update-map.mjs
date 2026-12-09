// update-map.mjs <worktree> : the records of G1's variables in Reading/Database/datamap/variables.json.
// 1. Every code place in a file G1 switched leaves source.also. A record with no place left loses `also` and its lock
//    base (the map fails on a lock base with no lock). A record with a place left in another batch's file keeps both.
// 2. code.dailyGuidance.RELATIONS takes the tone as a ninth form (45 units).
// 3. Notes that named the code copies say what is true now.
// Only these records are touched. Idempotent.
import fs from 'node:fs'; import path from 'node:path';
const FILE = path.join(path.resolve(process.argv[2]), 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(FILE, 'utf8'); const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('variables.json is not laid out as JSON.stringify(doc, null, 2)');
const MINE = /^(content\/(pairs|metrics|tgNames|tgPatterns|stemVariants|compatContent|mergedReading|ladder|k2|dailyGuidance|archetypeSource)\.js|content\/reading\/(readingContent|facesContent)\.js|components\/onboarding\/WelcomeScreen\.jsx|components\/dashboard\/UpgradeModal\.jsx)[: ]/;
const EXPECT = { 'STEM.archetype_name': 2, 'STEM.dm_claims': 1, 'STEM.dm_mechanism': 1, 'code.dailyGuidance.RELATIONS': 1, 'code.facesContent.PERSONA_READING': 1, 'code.archetypeSource.STEM_CARD_DATA.elementIntro': 1, 'code.k2.K2_FUNCTIONS': 1, 'code.dailyGuidance.ELEMENT_HOURS': 1 };
const log = [];
for (const v of doc.variables) {
  const also = v.source?.also; if (!Array.isArray(also)) continue;
  const gone = also.filter((a) => MINE.test(a)); if (!gone.length) continue;
  if (EXPECT[v.id] !== gone.length) throw new Error(`${v.id}: ${gone.length} places in G1's files, expected ${EXPECT[v.id] ?? 0}`);
  const left = also.filter((a) => !MINE.test(a));
  if (left.length) { v.source.also = left; log.push(`${v.id}: ${gone.length} place(s) out, ${left.length} left in other files, lock kept`); }
  else { delete v.source.also; const had = v.lock_base ? Object.keys(v.lock_base).length : 0; delete v.lock_base; log.push(`${v.id}: ${gone.length} place(s) out, none left${had ? `, lock base of ${had} words out` : ''}`); }
  delete EXPECT[v.id];
}
const by = (id) => { const v = doc.variables.find((x) => x.id === id); if (!v) throw new Error(`no record ${id}`); return v; };
{ // the tone
  const v = by('code.dailyGuidance.RELATIONS');
  if (v.forms === 8) { v.forms = 9; v.units = 45; v.written = 45; log.push('code.dailyGuidance.RELATIONS: 9 forms, 45 units (the tone)'); }
  v.notes = 'Units: 45, nine for each of the five relations of the day stem to the Day Master (a label, a tone tag, a narrative, three lines to do, three to avoid). The tone tag joined the station on 9 December 2026 (B26 G1): until then it was typed in code and counted nowhere. Sent to the Mentor by consultantPayload.js:102 and never drawn (ruling 16). content/dailyGuidance.js reads all of it from the content file.';
}
by('STEM.archetype_name').notes = 'The welcome screen and the upgrade welcome read the ten names from the early slice of the content file (src/content/readingContentEager.js), every other page from the content file through content/archetypeSource.js. A name changed in the station reaches all of them (B26 G1, 9 December 2026).';
{ const v = by('code.k2.K2_FUNCTIONS'); v.notes = 'One id for the name of a function wherever a page prints it. content/k2.js K2_FUNCTIONS reads the five labels from the content file (B26 G1, 9 December 2026). The same five words also sit in journeyData.js FAMILY_FN, in engine/almanac/index.js FN_OF_FAMILY and as the keys of content/metrics.js FUNCTION_METRICS.'; }
const out = JSON.stringify(doc, null, 2) + '\n';
if (out !== text) fs.writeFileSync(FILE, out);
for (const l of log) console.log(l);
if (Object.keys(EXPECT).length && log.length) throw new Error(`not found: ${Object.keys(EXPECT).join(', ')}`);
console.log(out === text ? 'variables.json: nothing to change' : 'variables.json written');
