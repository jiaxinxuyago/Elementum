// CB · METHODS: the measured spread of every computed measure. Read-only on the repo. Seeded.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { functionMetrics, periodKeywords } = await import(A + 'src/engine/functionMetrics.js');
const { dayMetrics } = await import(A + 'src/engine/dayMetrics.js');
const { compatMetrics } = await import(A + 'src/engine/compatMetrics.js');
const { computeCompatibility } = await import(A + 'src/engine/compatibility.js');
const AL = await import(A + 'src/engine/almanac/index.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js');
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js');
const { resolveDomainView, resolveBlueprint, resolveChapters, resolveStars } = await import(A + 'src/components/reading/depthResolve.js');
const { resolveAlmanac } = await import(A + 'src/components/dashboard/almanac/almanacResolve.js');
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js');

let seed = 20261203; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const N = Number(process.argv[2] || 600);
const D = {}; const hit = (m, k) => { ((D[m] ||= {})[k] = (D[m][k] || 0) + 1); };
const iso = (d) => d.toISOString().slice(0, 10);
const charts = []; const start = Date.UTC(1940, 0, 1); const span = Date.UTC(2010, 11, 31) - start;
while (charts.length < N) {
  const d = new Date(start + Math.floor(rnd() * span));
  const birth = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' };
  let chart; try { chart = calculateBaziChart(birth); } catch { continue; }
  charts.push({ chart, birth, bd: iso(d) });
}
let errs = 0; const errLog = {};
const tryDo = (name, f) => { try { f(); } catch (e) { errs++; errLog[name] = (errLog[name] || 0) + 1; if (errLog[name] === 1) errLog[name + ' msg'] = String(e.message).slice(0, 160); } };
const TODAY = '2026-12-03';
for (const { chart, bd } of charts) {
  const ec = buildEnergyChart(chart);
  const t = chart.dayMaster.strengthTests || {};
  hit('DM score (0 to 7)', String(t.score)); hit('DM strength', chart.dayMaster.strength); hit('DM band (resolved)', ec.band);
  hit('DM test season', String(!!t.season?.ok)); hit('DM test root', String(!!t.root?.ok)); hit('DM test allies', String(!!t.allies?.ok));
  for (const e of ec.energies) { hit('Energy amount band (volume)', e.volume); hit('Energy role', (e.roles || []).join('+') || 'none'); if (e.excess) hit('Energy excess flip', 'yes'); hit('Energy faces count', String((e.faces || []).length)); }
  let m; tryDo('journey', () => { m = jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] }); });
  if (m) {
    hit('Condition', m.condition);
    for (const el of ['metal', 'earth', 'water', 'wood', 'fire']) tryDo('fnMetrics', () => {
      const sc = jd.buildElementScreen(m, el); const fm = sc?.fnReading?.metrics; if (!fm) { hit('functionMetrics missing', sc?.fnReading ? 'no metrics' : 'no fnReading'); return; }
      const row = m.byEl[el];
      for (const b of fm.bars) { hit(`FN ${fm.functionLabel} · ${b.label}`, String(b.level)); hit(b.kind === 'style' ? (row?.isCore ? 'FN style bar, the core row' : 'FN style bar, other rows') : 'FN all trait bars', String(b.level)); }
      if (row?.isCore) hit('FN core row · band handed to the style bar', String(m.band) + (row.coreExcess ? ' (coreExcess)' : ''));
    });
    const opts = { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY };
    tryDo('domains', () => {
      const pos = resolvePositions(chart, false); const dm = resolveDomains(chart, pos, DOMAINS_CONTENT, opts);
      const yr = resolveAlmanac(chart, { kind: 'year', date: TODAY, hourUnknown: false, birthDate: bd });
      for (const p of dm.pages) {
        const v = resolveDomainView(p, chart, DOMAINS_CONTENT, opts);
        const seats = v.blocks.filter((b) => b.kind === 'seat'); const n = seats.reduce((a, b) => a + (b.count || 1), 0);
        const roles = seats.map((b) => m.byEl[b.seat?.el]?.role).filter((r) => r === 'catalyst' || r === 'friction');
        const share = roles.length ? roles.filter((r) => r === 'catalyst').length / roles.length : 0.5;
        hit('Domain · Weight', String(Math.min(5, n + 1)));
        hit('Domain · How it comes', roles.length ? String(share >= 0.8 ? 1 : share >= 0.6 ? 2 : share >= 0.4 ? 3 : share >= 0.2 ? 4 : 5) : 'not shown');
        const y = (yr?.domains || []).find((r) => r.domain === v.domain); hit('Domain · This year', y ? `${y.dir} ${y.lvl}` : 'not shown');
      }
      const B = resolveBlueprint(chart, pos, opts); hit('Blueprint · top elements named', String(B.fig.top.length)); hit('Blueprint · season asks', String(B.fig.asks.length)); hit('Blueprint · characters shown', String(B.fig.shown)); hit('Blueprint · pairs (ties)', String((B.pairs?.rows || B.pairs?.list || B.pairs || []).length ?? 'n/a'));
      const St = resolveStars(chart, opts); hit('Stars · count', String(St.count)); hit('Stars · arriving this year', String((St.yearStars || []).length));
      const L = resolveChapters(chart, pos, opts); hit('Chapters · decades on the strip', String((L.strip || []).length));
    });
  }
  // the Almanac: six dates a chart
  const ctx = AL.almanacContext(chart, { birthDate: bd });
  for (let k = 0; k < 6; k++) {
    const date = new Date(Date.UTC(2025, 0, 1) + Math.floor(rnd() * 3 * 365) * 86400000);
    for (const kind of ['day', 'month', 'year']) tryDo('readPeriod', () => {
      if (kind !== 'day' && k > 1) return;
      const r = AL.readPeriod(ctx, AL.periodOf(kind, date), { asOf: iso(date) });
      hit(`Almanac ${kind} · lift step`, String(r.lift.step)); hit(`Almanac ${kind} · loudness`, String(r.loud)); hit(`Almanac ${kind} · lead kind`, r.lead.kind);
      for (const d of AL.DOMAINS) { hit(`Almanac ${kind} · part of life level`, String(r.domains[d].lvl)); hit(`Almanac ${kind} · part of life direction`, r.domains[d].dir); }
      hit(`Almanac ${kind} · keywords returned`, String(periodKeywords(ctx.dm, r.stem, r.branch).length));
    });
    tryDo('dayMetrics', () => { const dmx = dayMetrics(chart, { date, birthDate: bd }); for (const b of dmx.bars) hit(`DAY ${b.label}`, String(b.level)); });
  }
}
// pairs
const NP = N * 3;
for (let i = 0; i < NP; i++) {
  const a = charts[Math.floor(rnd() * charts.length)].chart; const b = charts[Math.floor(rnd() * charts.length)].chart; if (a === b) continue;
  tryDo('compatMetrics', () => { const cm = compatMetrics(a, b); for (const x of cm.bars) hit(`PAIR ${x.label}`, String(x.level)); });
  tryDo('compat score', () => { const c = computeCompatibility(a.dayMaster, b.dayMaster); hit('PAIR number in the ring', String(c.score)); hit('PAIR relation', c.relation); });
}
const out = { charts: charts.length, pairs: NP, errs, errLog, dist: D };
fs.writeFileSync('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb/spread.json', JSON.stringify(out, null, 1));
const order = (k) => (isNaN(Number(k)) ? k : Number(k));
console.log('charts', charts.length, 'pairs', NP, 'errors', errs, JSON.stringify(errLog));
for (const [m, d] of Object.entries(D)) {
  const tot = Object.values(d).reduce((a, b) => a + b, 0);
  const keys = Object.keys(d).sort((x, y) => (order(x) > order(y) ? 1 : -1));
  if (keys.length > 16) { console.log(`${m} | n ${tot} | ${keys.length} distinct values`); continue; }
  console.log(`${m} | n ${tot} | ` + keys.map((k) => `${k}: ${(d[k] * 100 / tot).toFixed(1)}%`).join('  '));
}
