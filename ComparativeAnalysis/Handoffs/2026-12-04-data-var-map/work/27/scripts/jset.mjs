// Scratch proof: sets or removes one key of candidates in a station JSON by hand, in the file's own layout.
//   node jset.mjs <repo root> <station json rel> <key under candidates, md spelling> <word | --delete>
import fs from 'node:fs'; import path from 'node:path';
const [root, rel, key, word] = process.argv.slice(2);
const { stepsOfKey } = await import(path.join(root, 'Elementum_App/tools/datamap/stationMd.mjs'));
const f = path.join(root, 'Reading/Database/templates/by_axis/json', rel);
const text = fs.readFileSync(f, 'utf8'); const d = JSON.parse(text);
const steps = stepsOfKey(key); const parent = steps.slice(0, -1).reduce((o, k) => o[k], d.candidates); const last = steps[steps.length - 1];
const was = parent[last];
if (word === '--delete') delete parent[last]; else parent[last] = word;
fs.writeFileSync(f, JSON.stringify(d, null, (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1]) + (text.endsWith('\n') ? '\n' : ''));
console.log(`  by hand in the JSON: ${rel} ${key}: ${JSON.stringify(was)} -> ${word === '--delete' ? '(key removed)' : JSON.stringify(word)}`);
