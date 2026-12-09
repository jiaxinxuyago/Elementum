// resolvers.mjs <worktree> <out.json>
// The outputs of the resolvers that read G1's modules, for the 27 cases of tools/qa-words-same.mjs (22 invented charts,
// the hour unknown, the balanced chart, the chart born in a 丙午 year, and one chart on a day of the 乙巳 year and a
// day of the 丁未 year), with the clock frozen at 10:00 Asia/Shanghai of the case's day. Invented births only.
// Run on main's tree and on the batch's tree, then compare the two files byte for byte.
//   node resolvers.mjs <wt> <out.json>                               the live build's design (DP2 off)
//   node --import ./register-dev.mjs resolvers.mjs <wt> <out.json>   the dev link's design (DP2 on)
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [WT, OUT] = process.argv.slice(2);
const A = pathToFileURL(path.join(WT, 'Elementum_App/src')).href + '/';
const DAY = '2026-12-07';
const CASES = [
  ['c01', { year: 1958, month: 1, day: 1, hour: 0, gender: 'female' }], ['c02', { year: 1965, month: 6, day: 14, hour: 7, gender: 'male' }],
  ['c03', { year: 1972, month: 11, day: 27, hour: 14, gender: 'female' }], ['c04', { year: 1979, month: 4, day: 12, hour: 21, gender: 'male' }],
  ['c05', { year: 1986, month: 9, day: 25, hour: 4, gender: 'female' }], ['c06', { year: 2007, month: 12, day: 8, hour: 1, gender: 'male' }],
  ['c07', { year: 1964, month: 5, day: 21, hour: 8, gender: 'female' }], ['c08', { year: 1971, month: 10, day: 6, hour: 15, gender: 'male' }],
  ['c09', { year: 1978, month: 3, day: 19, hour: 22, gender: 'female' }], ['c10', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }],
  ['c11', { year: 1999, month: 6, day: 2, hour: 19, gender: 'male' }], ['c12', { year: 2006, month: 11, day: 15, hour: 2, gender: 'female' }],
  ['c13', { year: 1963, month: 4, day: 28, hour: 9, gender: 'male' }], ['c14', { year: 1970, month: 9, day: 13, hour: 16, gender: 'female' }],
  ['c15', { year: 1977, month: 2, day: 26, hour: 23, gender: 'male' }], ['c16', { year: 1969, month: 8, day: 20, hour: 17, gender: 'male' }],
  ['c17', { year: 1983, month: 6, day: 18, hour: 7, gender: 'male' }], ['c18', { year: 2004, month: 9, day: 1, hour: 4, gender: 'female' }],
  ['c19', { year: 1989, month: 10, day: 10, hour: 15, gender: 'male' }], ['c20', { year: 1967, month: 6, day: 6, hour: 19, gender: 'male' }],
  ['c21', { year: 1981, month: 4, day: 4, hour: 9, gender: 'male' }], ['c22', { year: 1988, month: 9, day: 17, hour: 16, gender: 'female' }],
  ['nohour', { year: 1968, month: 12, day: 25, hour: null, hourUnknown: true, gender: 'female' }],
  ['balanced', { year: 1995, month: 5, day: 13, hour: 16, gender: 'male' }],
  ['meet', { year: 1966, month: 6, day: 15, hour: 10, gender: 'female' }],
  ['y乙巳', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }, '2025-06-16'],
  ['y丁未', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }, '2027-06-16'],
].map(([id, birth, day = DAY]) => ({ id, birth: { location: 'Beijing', longitude: 116.4, ...birth }, day }));

// the clock: 10:00 in Asia/Shanghai (02:00 UTC) of a day, moved by setClock
const RealDate = Date; let NOW = 0;
class FrozenDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } }
globalThis.Date = FrozenDate;
const setClock = (iso, plusDays = 0) => { NOW = RealDate.parse(`${iso}T02:00:00Z`) + plusDays * 86400000; };
setClock(DAY);

const imp = (rel) => import(A + rel);
const engine = await imp('engine/index.js');
const content = await imp('content/index.js');
const { buildIdentity } = await imp('components/reading/identity.js');
const jd = await imp('components/journey/journeyData.js');
const { buildConsultantPayload } = await imp('components/dashboard/consultantPayload.js');
const rr = await imp('components/reading/readingResolve.js');
const pr = await imp('components/reading/positionsResolve.js');
const dr = await imp('components/reading/depthResolve.js');
const cr = await imp('components/reading/chaptersResolve.js');
const dmr = await imp('components/reading/domainsResolve.js');
const { DOMAINS_CONTENT } = await imp('content/domains.js').catch(() => ({ DOMAINS_CONTENT: null })); // G6: the module is gone on the head, and the resolvers do not read this argument
const dmx = await imp('engine/dayMetrics.js');
const { computeCompatibility } = await imp('engine/compatibility.js');
const { DP2 } = await imp('designPass.js');

const errors = {};
const run = (name, f) => { try { const v = f(); const s = JSON.stringify(v); return s === undefined ? '__undefined' : JSON.parse(s); } catch (e) { errors[name] = (errors[name] || 0) + 1; return { __throws: String(e && e.message).slice(0, 200) }; } };
const SELF_REPORT = { chapter: 'building', domains: ['Career', 'Family'], context: 'An invented note for the proof.', at: '2026-12-01' };
const ELS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const out = { dp2: DP2, cases: {} };
const charts = {};
for (const c of CASES) {
  setClock(c.day);
  const o = {};
  const chart = engine.calculateBaziChart(c.birth); charts[c.id] = chart;
  const stem = chart.dayMaster.stem; const card = content.STEM_CARD_DATA[stem]; const hourUnknown = !!c.birth.hourUnknown;
  o.dayMaster = `${stem} ${chart.dayMaster.element} ${chart.dayMaster.strength}`;
  o.dailyGuidance = run('getDailyGuidance', () => content.getDailyGuidance(chart));
  // the day's relation over the next eleven days, so every relation and every day element is met
  o.dailyGuidanceDays = Array.from({ length: 11 }, (_, i) => { setClock(c.day, i + 1); return run('getDailyGuidance+days', () => content.getDailyGuidance(engine.calculateBaziChart(c.birth))); });
  setClock(c.day);
  o.mentor = run('buildConsultantPayload', () => JSON.parse(buildConsultantPayload(chart, null)));
  o.mentorWithSelfReport = run('buildConsultantPayload+selfReport', () => JSON.parse(buildConsultantPayload(chart, SELF_REPORT)));
  const identity = run('buildIdentity', () => buildIdentity(chart, card, c.birth)); o.identity = identity;
  const ec = engine.buildEnergyChart(chart);
  let model = null;
  o.journeyModel = run('buildJourneyModel', () => { model = jd.buildJourneyModel({ chart, ec, identity: buildIdentity(chart, card, c.birth), card }); return model; });
  if (model) {
    o.merged = run('buildMergedModel', () => jd.buildMergedModel(model, chart));
    o.diagnosis = run('buildDiagnosisModel', () => jd.buildDiagnosisModel(model));
    o.glossary = run('buildGlossary', () => jd.buildGlossary(model));
    o.elementScreens = Object.fromEntries(ELS.flatMap((el) => [el, el.toLowerCase()]).map((el) => [el, run('buildElementScreen', () => jd.buildElementScreen(model, el))]));
  }
  o.archetype = Object.fromEntries([null, 'concentrated', 'balanced', 'open'].map((band) => [String(band), run('resolveArchetype', () => content.resolveArchetype(stem, card, chart, band))]));
  o.dayMasterReading = Object.fromEntries([null, 'concentrated', 'balanced', 'open'].map((band) => [String(band), run('resolveDayMasterReading', () => rr.resolveDayMasterReading(stem, chart, band))]));
  let positions = null;
  o.positions = run('resolvePositions', () => { positions = pr.resolvePositions(chart, hourUnknown); return positions; });
  o.blueprint = run('resolveBlueprint', () => dr.resolveBlueprint(chart, positions, { hourUnknown }));
  o.chapters = run('resolveChapters', () => dr.resolveChapters(chart, positions, { hourUnknown }));
  o.stars = run('resolveStars', () => dr.resolveStars(chart, { hourUnknown }));
  o.energyChapters = run('resolveEnergyChapters', () => cr.resolveEnergyChapters(chart, positions, { hourUnknown }));
  o.domains = run('resolveDomains', () => dmr.resolveDomains(chart, positions, DOMAINS_CONTENT, { hourUnknown }));
  // functionMetrics is called inside buildElementScreen (journeyData.js), so its bars are in elementScreens above
  o.dayMetrics = run('dayMetrics', () => dmx.dayMetrics(chart, { date: new Date(), hourUnknown }));
  out.cases[c.id] = o;
}
// compatibility: the Day Master of every case against the next case's, and every stem against every stem (100 pairs:
// the fifteen pair texts and the five teasers, both ways)
const dmOf = (chart) => ({ stem: chart.dayMaster.stem, element: chart.dayMaster.element, polarity: chart.dayMaster.polarity });
out.compat = Object.fromEntries(CASES.map((c, i) => { const d = CASES[(i + 1) % CASES.length]; return [`${c.id}×${d.id}`, run('computeCompatibility', () => computeCompatibility(dmOf(charts[c.id]), dmOf(charts[d.id])))]; }));
const byStem = {}; for (const c of CASES) byStem[charts[c.id].dayMaster.stem] ||= dmOf(charts[c.id]);
out.compatStems = Object.fromEntries(Object.keys(byStem).sort().flatMap((a) => Object.keys(byStem).sort().map((b) => [`${a}×${b}`, run('computeCompatibility+stems', () => computeCompatibility(byStem[a], byStem[b]))])));
out.errors = errors;
fs.writeFileSync(OUT, JSON.stringify(out));
const bytes = fs.statSync(OUT).size;
console.log(`resolver outputs of ${CASES.length} cases (DP2 ${DP2}) -> ${OUT} (${bytes} bytes). Calls that threw: ${Object.keys(errors).length ? JSON.stringify(errors) : 'none'}`);
