// B26 G2 proof: which units of the label and frame variables the 117 cases of the values dump printed. A unit is
// counted when some string of the batch dump holds its words (its fill-ins standing for any text).
//   node coverage.mjs <repo root of the batch> <batch dump .json> <id,id,...>
import fs from 'node:fs';
const [ROOT, DUMP, IDS] = process.argv.slice(2);
const c = JSON.parse(fs.readFileSync(ROOT + '/Elementum_App/src/content/reading-content.json', 'utf8'));
const strings = new Set();
const walk = (o) => { if (typeof o === 'string') strings.add(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) walk(v); };
walk(JSON.parse(fs.readFileSync(DUMP, 'utf8')).cases);
const all = [...strings];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let n = 0; let hit = 0; const miss = [];
for (const id of IDS.split(',')) {
  for (const [sign, ms] of Object.entries(c.variables[id] || {})) for (const [m, fsx] of Object.entries(ms)) for (const [f, as] of Object.entries(fsx)) for (const [a, w] of Object.entries(as)) {
    n++;
    const re = new RegExp(esc(w).replace(/\\\{[^{}]+\\\}/g, '.+?'), /^[A-Za-z]/.test(w) && w.length < 12 ? '' : 'i');
    const found = all.some((s) => re.test(s));
    if (found) hit++; else miss.push(`${id} > ${m} > ${f}${a === '-' ? '' : ' > ' + a}: ${JSON.stringify(w).slice(0, 80)}`);
  }
}
console.log(`${hit} of ${n} units printed by some case. Not printed by any case: ${miss.length}`);
for (const x of miss) console.log('  ' + x);
