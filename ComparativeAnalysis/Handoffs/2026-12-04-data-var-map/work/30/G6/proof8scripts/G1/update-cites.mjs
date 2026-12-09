// update-cites.mjs <worktree> : the line cites of the map that point into files G1 rewrote, and one page note that
// still called the upgrade welcome's names a copy. Two records of variables.json (G1's own) and four page fields of
// pages.json that bind G1's variables. Idempotent. UpgradeModal.jsx keeps its line numbers, so its other cites hold.
import fs from 'node:fs'; import path from 'node:path';
const WT = path.resolve(process.argv[2]); const D = path.join(WT, 'Reading/Database/datamap');
const load = (f) => { const text = fs.readFileSync(path.join(D, f), 'utf8'); const doc = JSON.parse(text); if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error(`${f} is not laid out as JSON.stringify(doc, null, 2)`); return { text, doc }; };
const save = (f, { text, doc }) => { const out = JSON.stringify(doc, null, 2) + '\n'; if (out !== text) { fs.writeFileSync(path.join(D, f), out); console.log(`${f} written`); } else console.log(`${f}: nothing to change`); };
const swap = (s, from, to, where) => { if (s.includes(to)) return s; if (!s.includes(from)) throw new Error(`${where}: "${from}" not found`); return s.replace(from, to); };
const V = load('variables.json');
const rec = (id) => { const v = V.doc.variables.find((x) => x.id === id); if (!v) throw new Error(`no record ${id}`); return v; };
{ const v = rec('code.dailyGuidance.ELEMENT_HOURS'); v.proof = swap(v.proof, 'content/dailyGuidance.js:141 ELEMENT_HOURS holds three windows for each of five elements, a time and a line each. getDailyGuidance returns them as bestHours (line 174) and', 'content/dailyGuidance.js:75 ELEMENT_HOURS reads three windows for each of five elements from the content file, a time and a line each. getDailyGuidance returns them as bestHours and', v.id); }
{ const v = rec('code.k2.K2_FUNCTIONS'); v.proof = swap(v.proof, 'content/k2.js:33 K2_FUNCTIONS holds the five keys with their labels.', 'content/k2.js:69 K2_FUNCTIONS holds the five keys and reads their labels from the content file.', v.id); }
save('variables.json', V);
const P = load('pages.json');
const field = (page, name) => { const p = P.doc.pages.find((x) => x.id === page); const f = p && p.fields.find((x) => x.field === name); if (!f) throw new Error(`no field ${page} · ${name}`); return f; };
{ const f = field('revelation.story.rx', 'Start here: the step'); f.note = swap(f.note, 'content/ladder.js:323', 'content/ladder.js:90', f.field); }
{ const f = field('reading.daymaster.five', 'Energy row: try line'); f.note = swap(f.note, 'content/ladder.js:323', 'content/ladder.js:90', f.field); }
{ const f = field('compat.door', 'Person tile: the name of the bond'); f.note = swap(f.note, 'content/compatContent.js:3)', 'content/compatContent.js:17)', f.field); }
{ const f = field('upgrade.welcome', 'Welcome line: Day Master name'); f.note = swap(f.note, 'The name is read from a copy of the ten names inside UpgradeModal.jsx:31 (ARCHETYPE_NAMES), kept there so the provider does not load the content file.', 'The name is read from the early slice of the content file (UpgradeModal.jsx:31 ARCHETYPE_NAMES, through src/content/readingContentEager.js), so the provider does not load the whole content file.', f.field); }
save('pages.json', P);
