// B26 G2 proof, item 1 (values): every export of each changed module, and what the resolvers give for the charts of
// the proof tool (22 invented charts, the one with no birth hour, the balanced one, the year switch) and 90 more
// invented births of every age, with the dev-site rules on and off. Written to one JSON file a build.
//   node dump-values.mjs <Elementum_App of a worktree> <out.json>
// Two dumps (main and the batch) are then compared by compare-values.mjs. Invented births only.
import fs from 'node:fs';
import path from 'node:path';
const APP = path.resolve(process.argv[2]); const OUT = process.argv[3];
const imp = (p) => import(path.join(APP, 'src', p));

// a fixed clock: every `new Date()` of the app reads the case's day at 10:00 in Shanghai
const RealDate = Date; let NOW = RealDate.UTC(2026, 11, 7, 2, 0, 0);
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };
const setDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); NOW = RealDate.UTC(y, m - 1, d, 2, 0, 0); };

const { calculateBaziChart } = await imp('engine/calculator.js');
const { buildEnergyChart } = await imp('engine/buildEnergyChart.js');
const J = await imp('components/journey/journeyData.js');
const { STEM_CARD_DATA } = await imp('content/index.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const CH = await imp('components/reading/chaptersResolve.js');
const DP = await imp('components/reading/depthResolve.js');
const DM = await imp('components/reading/domainsResolve.js');
const POS = await imp('content/positions.js');
const SCHEMA = await imp('contract/archetypeSchema.js');
const { DOMAINS_CONTENT } = await imp('content/domains.js').catch(() => ({ DOMAINS_CONTENT: null })); // G6: the module is gone on the head, and the resolvers do not read this argument
const { TG_PERSONA } = await imp('content/index.js');

// the cases of tools/qa-words-same.mjs, read from its source so the list is not copied
const toolSrc = fs.readFileSync(path.join(APP, 'tools', 'qa-words-same.mjs'), 'utf8');
const block = toolSrc.slice(toolSrc.indexOf('const CASES = ['), toolSrc.indexOf('].map(([id, birth, day = DAY])'));
const CASES = [];
for (const m of block.matchAll(/\['([^']+)', (\{[^}]*\})(?:, '(\d{4}-\d{2}-\d{2})')?\]/g)) CASES.push({ id: m[1], birth: Function(`return (${m[2]})`)(), day: m[3] || '2026-12-07' });
if (CASES.length !== 27) throw new Error(`read ${CASES.length} cases of the proof tool, not 27`);
// 90 more invented births by a fixed walk: every age from a child to past ninety, every seventh with no birth hour
let seed = 20261209; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
for (let i = 0; i < 90; i++) CASES.push({ id: `x${String(i + 1).padStart(2, '0')}`, birth: { year: 1932 + ((i * 7 + rnd(5)) % 90), month: 1 + rnd(12), day: 1 + rnd(28), hour: rnd(24), gender: i % 2 ? 'male' : 'female', ...(i % 7 === 6 ? { hourUnknown: true } : {}) }, day: ['2026-12-07', '2026-02-01', '2027-03-15'][i % 3] });

const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'function' ? `[function ${v.name}]` : v instanceof Set ? { set: [...v] } : v)));
const exportsOf = (mod) => Object.fromEntries(Object.keys(mod).sort().map((k) => [k, typeof mod[k] === 'function' ? '[function]' : plain(mod[k])]));

const out = { exports: {}, tables: {}, cases: {} };
out.exports['content/positions.js'] = exportsOf(POS);
out.exports['contract/archetypeSchema.js'] = exportsOf(SCHEMA);
out.exports['components/journey/journeyData.js'] = exportsOf(J);
out.exports['components/reading/depthResolve.js'] = exportsOf(DP);
out.exports['components/reading/chaptersResolve.js'] = exportsOf(CH);
out.exports['components/reading/domainsResolve.js'] = exportsOf(DM);
// the exported functions of positions.js over every god and seat, named as their callers name them
out.tables.positionTerm = Object.fromEntries(Object.entries(TG_PERSONA).flatMap(([zh, persona]) => POS.SLOTS.map((s) => [`${zh}_${s.id}`, [POS.positionTerm(persona, s), POS.positionZh(zh, s)]])));
out.tables.gateTense = Object.fromEntries(['year', 'month', 'day', 'hour'].flatMap((g) => [0, 15, 16, 34, 35, 47, 48, 90].map((a) => [`${g}@${a}`, DP.gateTense(g, a)])));
out.tables.characterLine = Object.fromEntries(['Overfueled', 'Underfueled', 'Balanced'].flatMap((c) => [{ isCore: true }, { role: 'friction' }, { role: 'catalyst' }, { role: 'catalyst', coreExcess: true }].map((r, i) => [`${c}/${i}`, J.characterLine(r, c)])));
out.tables.glossary = Object.fromEntries(['Overfueled', 'Underfueled', 'Balanced'].map((c) => [c, J.buildGlossary({ condition: c })]));

for (const c of CASES) {
  setDay(c.day);
  const hu = !!c.birth.hourUnknown;
  const chart = calculateBaziChart({ location: 'Beijing', ...c.birth, hour: c.birth.hour ?? 12, hourUnknown: hu });
  const ec = buildEnergyChart(chart);
  const stem = chart.pillars.day.stem; const card = STEM_CARD_DATA[stem];
  const identity = { archetype: card?.identity?.archetypeName, pinyin: '', manifesto: '', manifestoEdge: '', inscription: '', cast: '' };
  const m = J.buildJourneyModel({ chart, ec, identity, card });
  const rec = { stem, condition: m.condition };
  rec.model = plain(m);
  rec.screens = Object.fromEntries(m.els.map((r) => [r.el, plain(J.buildElementScreen(m, r.el))]));
  rec.diagnosis = plain(J.buildDiagnosisModel(m));
  rec.merged = plain(J.buildMergedModel(m, chart));
  rec.glossary = plain(J.buildGlossary(m));
  rec.fn = Object.fromEntries(m.els.map((r) => [r.el, [J.fnKeyFor(m, r), J.fnLabelFor(m, r), plain(J.edgeOf(r))]]));
  const pos = resolvePositions(chart, hu);
  rec.positions = plain(pos);
  rec.depth = {};
  // the page as the app draws it (the build's own rules), then the dev-site rules on and off, as the two builds read them
  for (const [name, extra] of [['app', {}], ['rules on', { bpRules: true, dom7: true }], ['rules off', { bpRules: false, dom7: false }]]) {
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), ...extra };
    const dm = DM.resolveDomains(chart, pos, DOMAINS_CONTENT, opts);
    rec.depth[name] = plain({
      domains: dm,
      views: dm.pages.map((p) => DP.resolveDomainView(p, chart, DOMAINS_CONTENT, opts)),
      chapters: DP.resolveChapters(chart, pos, opts),
      energyChapters: CH.resolveEnergyChapters(chart, pos, opts),
      stars: DP.resolveStars(chart, opts),
      blueprint: DP.resolveBlueprint(chart, pos, opts),
      age: DM.readerAge(chart),
    });
  }
  out.cases[c.id] = rec;
}
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`${Object.keys(out.cases).length} cases, ${Object.keys(out.exports).length} modules -> ${OUT} (${fs.statSync(OUT).size} bytes)`);
