// G4, E2 value proof: the engine tables of metrics and depth, a tree against the base tree.
//   node e2values.mjs <tree> <out.json>        dump every export of the four files and their outputs over invented charts
//   node e2values.mjs --compare <a.json> <b.json>
// Invented births only (a seeded generator, the real birth of the rules is skipped). Each chart: starsOf,
// arrivingStars over its decades and 12 years, structureOf (v1 and v2 rules), branchBonds, dayMetrics on 24 days,
// compatMetrics against the next chart (both hours known, one unknown). Output: one JSON, keys in order.
import fs from 'node:fs';
import path from 'node:path';
const args = process.argv.slice(2);
if (args[0] === '--compare') {
  const a = JSON.parse(fs.readFileSync(args[1], 'utf8')); const b = JSON.parse(fs.readFileSync(args[2], 'utf8'));
  let n = 0, bad = 0; const named = [];
  const walk = (x, y, at) => {
    if (x && typeof x === 'object' && y && typeof y === 'object') { const ks = new Set([...Object.keys(x), ...Object.keys(y)]); for (const k of ks) walk(x[k], y[k], `${at}.${k}`); return; }
    n++; if (JSON.stringify(x) !== JSON.stringify(y)) { bad++; if (named.length < 30) named.push(`${at}: ${JSON.stringify(x)} | ${JSON.stringify(y)}`); }
  };
  walk(a, b, '');
  console.log(named.join('\n'));
  console.log(`${n} leaves compared, ${bad} differ. The two files ${fs.readFileSync(args[1], 'utf8') === fs.readFileSync(args[2], 'utf8') ? 'are byte for byte the same' : 'differ in bytes'}`);
  process.exit(bad ? 1 : 0);
}
const [TREE, OUT] = args; const SRC = path.resolve(TREE, 'Elementum_App/src');
const imp = (p) => import(path.join(SRC, p));
const { calculateBaziChart } = await imp('engine/calculator.js');
const stars = await imp('engine/depth/stars.js');
const depth = await imp('engine/depth/chartDepth.js');
const cm = await imp('engine/compatMetrics.js');
const dm = await imp('engine/dayMetrics.js');
const out = { exports: {}, charts: [] };
const exp = (name, mod) => { out.exports[name] = Object.fromEntries(Object.keys(mod).sort().map((k) => [k, typeof mod[k] === 'function' ? `function/${mod[k].length}` : mod[k]])); };
exp('stars', stars); exp('chartDepth', depth); exp('compatMetrics', cm); exp('dayMetrics', dm);
let seed = 20261209; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const N = Number(process.env.E2_CHARTS || 400); const births = [];
while (births.length < N) {
  const b = { year: 1930 + Math.floor(rnd() * 90), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), gender: rnd() < 0.5 ? 'female' : 'male' };
  b.hourUnknown = rnd() < 0.2;
  if (b.year === 1995 && b.month === 4 && b.day === 29) continue;   // never the real birth the rules name
  births.push(b);
}
const charts = births.map((b) => calculateBaziChart({ ...b, longitude: 116.4074, location: 'Beijing' }));
const safe = (f) => { try { return f(); } catch (e) { return `THREW ${e.message}`; } };
for (let i = 0; i < charts.length; i++) {
  const c = charts[i]; const b = births[i]; const hu = b.hourUnknown; const row = { birth: b };
  row.starsOf = safe(() => stars.starsOf(c, { hourUnknown: hu }));
  row.starsAlt = safe(() => stars.starsOf(c, { hourUnknown: hu, alt: true, yearStem: true }));
  row.arriving = safe(() => (c.luckPillars || []).map((l) => stars.arrivingStars(c, l)));
  row.arrivingYears = safe(() => Array.from({ length: 12 }, (_, k) => { const y = 2020 + k; const HS = '甲乙丙丁戊己庚辛壬癸', EB = '子丑寅卯辰巳午未申酉戌亥'; return stars.arrivingStars(c, { stem: HS[(y - 4) % 10], branch: EB[(y - 4) % 12] }); }));
  row.structure = safe(() => depth.structureOf(c, { hourUnknown: hu }));
  row.structureV2 = safe(() => depth.structureOf(c, { hourUnknown: hu, rules: 'v2', strength: c.dayMaster?.strength, dom7: true }));
  row.bonds = safe(() => depth.branchBonds(c, { hourUnknown: hu }));
  if (i % 4 === 0) row.day = safe(() => Array.from({ length: 24 }, (_, k) => dm.dayMetrics(c, { date: new Date(Date.UTC(2025, 0, 1 + k * 31 + i % 31, 12)), hourUnknown: hu, birthDate: null })));
  const o = charts[(i + 1) % charts.length]; const ob = births[(i + 1) % charts.length];
  row.pair = safe(() => cm.compatMetrics(c, o, { hourUnknownUser: hu, hourUnknownOther: ob.hourUnknown }));
  row.pairKnown = safe(() => cm.compatMetrics(c, o, {}));
  out.charts.push(row);
}
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`wrote ${OUT}: ${charts.length} charts, ${fs.statSync(OUT).size} bytes`);
