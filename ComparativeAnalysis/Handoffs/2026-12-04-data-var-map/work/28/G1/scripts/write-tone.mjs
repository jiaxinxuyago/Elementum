// write-tone.mjs <worktree> <dailyGuidance.js as it stood at 29903c08>
// B26 G1 (R4): the tone tag of the day's relation ("words found only in code that the map never counted", listed for
// the J batches in work/24/R2/SUMMARY.md) goes into the station, read from the code by this script, never retyped:
// FAMILY/<file>.json candidates.day_relation.tone, after `label`, as the code table lists it.
// Idempotent: a key that already holds the same word is left as it is, a key that holds another word stops the run.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const WT = path.resolve(process.argv[2]); const CODE = path.resolve(process.argv[3]);
const ST = path.join(WT, 'Reading/Database/templates/by_axis/json/FAMILY');
const DAY = '2026-12-09';
const { RELATIONS } = await import(pathToFileURL(CODE).href);
// the relation of the day stem to the Day Master -> the FAMILY station file (S1's mapping: body core, mind root, expression voice, action drive, order duty)
const FILE = { self: 'core', output: 'voice', wealth: 'drive', officer: 'duty', resource: 'root' };
function readDoc(file) {
  const text = fs.readFileSync(file, 'utf8'); const doc = JSON.parse(text);
  for (const ind of [1, 2, 4]) for (const nl of ['\n', '']) if (JSON.stringify(doc, null, ind) + nl === text) return { doc, ind, nl };
  throw new Error(`${file}: its layout is not one JSON.stringify gives, so it is left alone`);
}
let added = 0, same = 0;
for (const [relation, name] of Object.entries(FILE)) {
  const tone = RELATIONS[relation].tone;
  if (typeof tone !== 'string' || !tone) throw new Error(`${relation}: the code holds no tone`);
  const file = path.join(ST, `${name}.json`); const { doc, ind, nl } = readDoc(file);
  const rel = doc.candidates.day_relation;
  if (!rel || rel.label !== RELATIONS[relation].label) throw new Error(`${name}.json: day_relation is not the relation ${relation} (its label differs from the code's)`);
  if ('tone' in rel) { if (rel.tone !== tone) throw new Error(`${name}.json: day_relation.tone holds another word. Stopped.`); same++; continue; }
  const next = {}; for (const [k, v] of Object.entries(rel)) { next[k] = v; if (k === 'label') next.tone = tone; }
  if (!('tone' in next)) next.tone = tone;
  doc.candidates.day_relation = next;
  if (!Array.isArray(doc.$provenance)) throw new Error(`${name}.json: $provenance is not a list`);
  doc.$provenance.push({ field: 'candidates.day_relation.tone', date: DAY, ruling: 'Owner Q31 and Q33 (7 December 2026) and Q42 (9 December 2026), B26 batch G1 (R4): the station holds the tone tag of code.dailyGuidance.RELATIONS, copied by script from Elementum_App/src/content/dailyGuidance.js RELATIONS[].tone as it stood at commit 29903c08. The Mentor is sent it (components/dashboard/consultantPayload.js). From this batch the app reads the whole relation from the content file, the tone with it.' });
  fs.writeFileSync(file, JSON.stringify(doc, null, ind) + nl); added++;
}
console.log(`tone written: ${added}, already there: ${same}`);
