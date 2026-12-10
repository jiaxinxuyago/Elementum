// B26 G2 proof, item 1 (values), the wide run: what the resolvers and the reading models give for many invented births,
// kept as one hash a part (a whole dump of this many cases would not fit in memory). Two modes:
//   plain        the station as it is
//   --unwritten  every station unit read as unwritten, so every draft line and every fallback is drawn (on main the
//                keys are deleted from the old generated modules and an empty content is passed. On the batch
//                stationUnits.withUnwritten names every key unwritten). This reads the words that only a draft line
//                prints: the god glosses, the star glosses, the bond verbs, the draft parts of life.
//   node dump-hash.mjs <Elementum_App> <out.json> [--cases 600] [--unwritten]
// The strings the batch printed are kept beside the hashes (<out>.strings.json) for coverage.mjs. Invented births only.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const APP = path.resolve(process.argv[2]); const OUT = process.argv[3];
const N = Number((process.argv.find((a, i) => process.argv[i - 1] === '--cases')) || 600); const UNWRITTEN = process.argv.includes('--unwritten');
const imp = (p) => import(path.join(APP, 'src', p));
const RealDate = Date; let NOW = RealDate.UTC(2026, 11, 7, 2, 0, 0);
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };
const setDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); NOW = RealDate.UTC(y, m - 1, d, 2, 0, 0); };
const batch = fs.existsSync(path.join(APP, 'src/components/reading/stationUnits.js'));
// on main the keys go before the resolvers are loaded: depthResolve.js copies the two modules into one object when it loads
if (UNWRITTEN && !batch) for (const [file, name] of [['content/depth.js', 'DEPTH_UNITS'], ['content/depthStars.js', 'STAR_UNITS'], ['content/depthChaptersEnergy.js', 'ENERGY_CHAPTER_UNITS'], ['content/almanac.js', 'ALMANAC_UNITS']]) { const o = (await imp(file))[name]; for (const k of Object.keys(o)) delete o[k]; }
const { calculateBaziChart } = await imp('engine/calculator.js');
const { buildEnergyChart } = await imp('engine/buildEnergyChart.js');
const J = await imp('components/journey/journeyData.js');
const { STEM_CARD_DATA } = await imp('content/index.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const CH = await imp('components/reading/chaptersResolve.js');
const DP = await imp('components/reading/depthResolve.js');
const DM = await imp('components/reading/domainsResolve.js');
let { DOMAINS_CONTENT } = await imp('content/domains.js').catch(() => ({ DOMAINS_CONTENT: null })); // G6: the module is gone on the head, and the resolvers do not read this argument
let around = (fn) => fn();
if (UNWRITTEN) {
  if (batch) { const { withUnwritten } = await imp('components/reading/stationUnits.js'); around = (fn) => withUnwritten(() => true, fn); }
  else DOMAINS_CONTENT = {};
}
let seed = 9122026; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
const CASES = [];
for (let i = 0; i < N; i++) CASES.push({ id: `h${String(i + 1).padStart(4, '0')}`, birth: { year: 1930 + rnd(92), month: 1 + rnd(12), day: 1 + rnd(28), hour: rnd(24), gender: rnd(2) ? 'male' : 'female', ...(i % 6 === 5 ? { hourUnknown: true } : {}) }, day: ['2026-12-07', '2026-02-01', '2027-03-15', '2025-06-16'][i % 4] });
const sha = (o) => crypto.createHash('sha1').update(JSON.stringify(o, (k, v) => (typeof v === 'function' ? '[function]' : v)) ?? 'undefined').digest('hex');
const strings = new Set();
const walk = (o) => { if (typeof o === 'string') { if (o.length <= 200) strings.add(o); } else if (o && typeof o === 'object') for (const v of Object.values(o)) walk(v); };
const out = { mode: UNWRITTEN ? 'unwritten' : 'plain', cases: {} };
for (const c of CASES) {
  setDay(c.day);
  const hu = !!c.birth.hourUnknown;
  const chart = calculateBaziChart({ location: 'Beijing', ...c.birth, hourUnknown: hu });
  const ec = buildEnergyChart(chart);
  const stem = chart.pillars.day.stem; const card = STEM_CARD_DATA[stem];
  const m = J.buildJourneyModel({ chart, ec, identity: { archetype: card?.identity?.archetypeName, pinyin: '', manifesto: '', manifestoEdge: '', inscription: '', cast: '' }, card });
  const pos = resolvePositions(chart, hu);
  const parts = {
    model: m, screens: m.els.map((r) => J.buildElementScreen(m, r.el)), diagnosis: J.buildDiagnosisModel(m), merged: J.buildMergedModel(m, chart), glossary: J.buildGlossary(m), positions: pos,
  };
  for (const [name, extra] of [['on', { bpRules: true, dom7: true }], ['off', { bpRules: false, dom7: false }]]) {
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), ...extra };
    around(() => {
      const dm = DM.resolveDomains(chart, pos, DOMAINS_CONTENT, opts);
      parts[`domains ${name}`] = dm;
      parts[`views ${name}`] = dm.pages.map((p) => DP.resolveDomainView(p, chart, DOMAINS_CONTENT, opts));
      parts[`chapters ${name}`] = CH.resolveEnergyChapters(chart, pos, opts);
      parts[`stars ${name}`] = DP.resolveStars(chart, opts);
      parts[`blueprint ${name}`] = DP.resolveBlueprint(chart, pos, opts);
    });
  }
  if (batch) walk(parts);
  out.cases[c.id] = Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, sha(v)]));
}
fs.writeFileSync(OUT, JSON.stringify(out));
if (batch) fs.writeFileSync(OUT.replace(/\.json$/, '') + '.strings.json', JSON.stringify({ cases: [...strings] }));
console.log(`${CASES.length} cases (${out.mode}), ${Object.keys(Object.values(out.cases)[0]).length} parts each -> ${OUT}`);
