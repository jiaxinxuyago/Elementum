import fs from 'fs';
const W = process.argv[2] + '/Elementum_App';
const C = JSON.parse(fs.readFileSync(W + '/src/content/reading-content.json', 'utf8'));
const pool = new Map(); // words -> count
let total = 0;
for (const [id, mem] of Object.entries(C.variables)) for (const [m, fs_] of Object.entries(mem)) for (const [f, al] of Object.entries(fs_)) for (const [a, w] of Object.entries(al)) { pool.set(w, (pool.get(w) || 0) + 1); total++; }
console.log('content units', total, 'distinct words', pool.size);
const mods = { domains: 'DOMAINS_CONTENT', dmPools: 'DM_POOLS', almanac: 'ALMANAC_UNITS', depthChaptersEnergy: 'ENERGY_CHAPTER_UNITS', depth: 'DEPTH_UNITS', depthStars: 'STAR_UNITS', year: 'YEAR_UNITS' };
const out = {};
for (const [f, name] of Object.entries(mods)) {
  const M = (await import(W + '/src/content/' + f + '.js'))[name];
  const leaves = [];
  const walk = (o, p) => { if (typeof o === 'string') leaves.push([p, o]); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, p + '/' + k); };
  walk(M, '');
  const miss = leaves.filter(([p, w]) => !pool.has(w));
  out[f] = miss;
  console.log(f, 'string leaves', leaves.length, 'not in content file', miss.length);
  for (const [p, w] of miss.slice(0, 8)) console.log('   ', p, JSON.stringify(w.slice(0, 80)));
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
