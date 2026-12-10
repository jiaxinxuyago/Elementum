// G6 step 5: every string of the seven generated modules must stand elsewhere in the repo
// (the station JSON, or the content files) before the modules are deleted.
// usage: node words-kept.mjs <worktree>
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const WT = path.resolve(process.argv[2]); const APP = path.join(WT, 'Elementum_App');
const leaves = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) leaves(v, out); return out; };
const station = new Set(); let files = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.json')) { files++; try { for (const s of leaves(JSON.parse(fs.readFileSync(p, 'utf8')))) station.add(s); } catch {} } } };
walk(path.join(WT, 'Reading/Database/templates'));
const content = new Set(); for (const f of ['reading-content.json', 'reading-content.dev.json']) for (const s of leaves(JSON.parse(fs.readFileSync(path.join(APP, 'src/content', f), 'utf8')).variables)) content.add(s);
console.log(`station json files ${files}, distinct strings ${station.size}; content strings ${content.size}`);
const MODS = { 'almanac.js': 'ALMANAC_UNITS', 'depth.js': 'DEPTH_UNITS', 'depthChaptersEnergy.js': 'ENERGY_CHAPTER_UNITS', 'depthStars.js': 'STAR_UNITS', 'year.js': 'YEAR_UNITS', 'domains.js': 'DOMAINS_CONTENT', 'dmPools.js': 'DM_POOLS' };
let bad = 0;
for (const [f, name] of Object.entries(MODS)) {
  const m = (await import(pathToFileURL(path.join(APP, 'src/content', f)).href))[name];
  const all = leaves(m); const notSt = all.filter((s) => !station.has(s)); const notCt = all.filter((s) => !content.has(s));
  console.log(`${f}: ${all.length} strings, not in the station ${notSt.length}, not in the content files ${notCt.length}`);
  for (const s of notSt.slice(0, 5)) console.log('   NOT IN STATION:', JSON.stringify(s).slice(0, 160));
  bad += notSt.length;
}
console.log(bad ? `FAIL: ${bad} strings stand only in a generated module` : 'every string of the seven modules stands in the station');
process.exit(bad ? 1 : 0);
