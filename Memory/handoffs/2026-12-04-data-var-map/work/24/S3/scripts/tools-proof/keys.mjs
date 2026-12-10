// The keys of a station file the given tool does not own, as text: node keys.mjs <file> <owned,...>
import fs from 'node:fs';
const [file, owned] = process.argv.slice(2); const own = new Set((owned || '').split(','));
const d = JSON.parse(fs.readFileSync(file, 'utf8'));
const out = {}; for (const [k, v] of Object.entries(d.candidates)) if (!own.has(k)) out[k] = v;
const top = {}; for (const [k, v] of Object.entries(d)) if (k !== 'candidates') top[k] = v;
console.log(JSON.stringify({ candidates_not_owned: out, candidate_order: Object.keys(d.candidates) }, null, 2));
