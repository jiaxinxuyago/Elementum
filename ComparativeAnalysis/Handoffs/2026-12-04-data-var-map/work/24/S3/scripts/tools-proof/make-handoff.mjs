// A synthetic stars handoff that re-adopts the station's own units (so no word changes): approved.json and a gate that passes.
import fs from 'node:fs'; import path from 'node:path';
const [root, dir] = process.argv.slice(2);
const st = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'), 'utf8'));
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'approved.json'), JSON.stringify({ units: Object.entries(st.candidates.units).map(([key, text]) => ({ key, text })) }));
fs.writeFileSync(path.join(dir, 'gate.mjs'), "console.log('gate: synthetic, pass'); process.exit(0);\n");
fs.writeFileSync(path.join(dir, 'BRIEF.md'), 'synthetic handoff for the B26 S3 tool proof\n');
console.log(`handoff with ${Object.keys(st.candidates.units).length} units in ${dir}`);
