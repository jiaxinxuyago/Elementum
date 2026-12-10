import fs from 'fs';
const W = process.argv[2] + '/Elementum_App';
const C = JSON.parse(fs.readFileSync(W + '/src/content/reading-content.json', 'utf8'));
const pool = new Map(); const where = new Map();
for (const [id, mem] of Object.entries(C.variables)) for (const [m, fs_] of Object.entries(mem)) for (const [f, al] of Object.entries(fs_)) for (const [a, w] of Object.entries(al)) { pool.set(w, (pool.get(w) || 0) + 1); (where.get(w) || where.set(w, []).get(w)).push(`${id} > ${m} > ${f} > ${a}`); }
const mods = { domains: 'DOMAINS_CONTENT', dmPools: 'DM_POOLS', almanac: 'ALMANAC_UNITS', depthChaptersEnergy: 'ENERGY_CHAPTER_UNITS', depth: 'DEPTH_UNITS', depthStars: 'STAR_UNITS', year: 'YEAR_UNITS' };
const need = new Map(); const pathsOf = new Map();
for (const [f, name] of Object.entries(mods)) {
  const M = (await import(W + '/src/content/' + f + '.js'))[name];
  const walk = (o, p) => { if (typeof o === 'string') { if (!pool.has(o)) return; need.set(o, (need.get(o) || 0) + 1); (pathsOf.get(o) || pathsOf.set(o, []).get(o)).push(f + p); } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, p + '/' + k); };
  walk(M, '');
}
let short = 0;
for (const [w, n] of need) if (n > pool.get(w)) { short++; if (short < 15) console.log('module x' + n, 'content x' + pool.get(w), pathsOf.get(w), where.get(w), JSON.stringify(w.slice(0, 50))); }
console.log('strings used more often in modules than units in content:', short);
// year: by key -> content address
const Y = (await import(W + '/src/content/year.js')).YEAR_UNITS;
const yaddr = {}; for (const [k, w] of Object.entries(Y)) { const ad = where.get(w).filter(a => a.startsWith('tpl_year')); yaddr[k] = ad; }
const noTpl = Object.entries(yaddr).filter(([k, a]) => !a.length); console.log('year keys whose words are in no tpl_year variable:', noTpl.length, noTpl.slice(0,5));
console.log(Object.entries(yaddr).filter(([k])=>/丙午/.test(k)).slice(0,6));
