// ===================================================================
// ELEMENTUM · the measures' levels, fixed by a test
// ===================================================================
// Owner, MMR-1 A (2026-12-03): the rule that computes a measure stays in
// code, since code computes it at reading time. The database holds only
// the line for each outcome. So the rule needs a lock that is not the
// database: this test. A line is written for a named level, and a weight
// or a threshold that moves without notice would leave the line
// describing the wrong level.
//
// Two checks, over the four families of measures (the function measures,
// the day measures, the pair measures with the ring's number, the domain
// measures):
//   REACH   over seeded charts, days and pairs, every measure reaches
//           every level its rule allows. A level no chart can reach is a
//           level whose line no reader will ever meet.
//   GOLDEN  a fixed set of charts, days and pairs keeps its levels
//           (tools/qa-golden/measures.json). A changed weight, step or
//           threshold fails here.
//
// The clock is frozen, so the result does not move with the calendar.
//
// Usage:  node tools/qa-measures-spread.mjs            check (exit 1 on a miss)
//         node tools/qa-measures-spread.mjs --update   re-bless the golden set.
//         Only after a change to a rule that the owner approved (and, for
//         the day and pair rules, after the BaZi reader's check, MMR-2).
//         node tools/qa-measures-spread.mjs --print    also print each spread
//
// The domain measures are computed inside components/journey/JourneyStage.jsx
// (METHODS.md, defect D6), which a script cannot load. The rule is repeated
// here, and the test reads that file's text to make sure the two copies still
// say the same thing.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.TZ = 'UTC';   // one clock on every machine: a chart's day can turn with the device's time zone (ENG3)
const FIXED = Date.UTC(2026, 11, 3, 4, 0, 0);
const RealDate = Date;
class FrozenDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(FIXED); } static now() { return FIXED; } }
globalThis.Date = FrozenDate;

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, '..', 'src');
const GOLDEN = path.join(HERE, 'qa-golden', 'measures.json');
const TODAY = '2026-12-03';

const { calculateBaziChart } = await import('../src/engine/calculator.js');
const { buildEnergyChart } = await import('../src/engine/buildEnergyChart.js');
const jd = await import('../src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import('../src/content/index.js');
const { functionMetrics } = await import('../src/engine/functionMetrics.js');
const { dayMetrics } = await import('../src/engine/dayMetrics.js');
const { compatMetrics, ringNumber, RING_BASE, RING_STEP } = await import('../src/engine/compatMetrics.js');
const { resolvePositions } = await import('../src/components/reading/positionsResolve.js');
const { resolveDomains } = await import('../src/components/reading/domainsResolve.js');
const { resolveDomainView } = await import('../src/components/reading/depthResolve.js');
const DOMAINS_CONTENT = null; // B26 G6: the two domain resolvers read the content file, not this argument (domains.js is gone)

const N = 600;          // seeded charts for REACH
const GOLD_CHARTS = 40; // the first of them are the golden charts
const GOLD_PAIRS = 80;
let fails = 0;
const fail = (msg) => { fails++; console.log(`  ✗ ${msg}`); };

// ── the domain rule, as JourneyStage.jsx `domMeasure` writes it ─────────────
const DOM_WEIGHT_SRC = 'weight: Math.min(5, n + 1)';
const DOM_EFFORT_SRC = 'share >= 0.8 ? 1 : share >= 0.6 ? 2 : share >= 0.4 ? 3 : share >= 0.2 ? 4 : 5';
const domWeight = (n) => Math.min(5, n + 1);
const domEffort = (share) => (share >= 0.8 ? 1 : share >= 0.6 ? 2 : share >= 0.4 ? 3 : share >= 0.2 ? 4 : 5);
{
  const stage = fs.readFileSync(path.join(SRC, 'components', 'journey', 'JourneyStage.jsx'), 'utf8');
  if (!stage.includes(DOM_WEIGHT_SRC) || !stage.includes(DOM_EFFORT_SRC)) fail('the domain measure in JourneyStage.jsx no longer reads as this test repeats it: bring the two copies back in line (METHODS.md, D6)');
}

// ── seeded charts ───────────────────────────────────────────────────────────
let seed = 20261203; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10);
const charts = []; const start = RealDate.UTC(1940, 0, 1); const span = RealDate.UTC(2010, 11, 31) - start;
while (charts.length < N) {
  const d = new RealDate(start + Math.floor(rnd() * span));
  const birth = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' };
  let chart; try { chart = calculateBaziChart(birth); } catch { continue; }
  charts.push({ chart, bd: iso(d) });
}

const D = {}; const hit = (m, k) => { ((D[m] ||= {})[k] = (D[m][k] || 0) + 1); };
const gold = { charts: [], pairs: [] };
const ELS = ['metal', 'earth', 'water', 'wood', 'fire'];

charts.forEach(({ chart, bd }, ci) => {
  const g = ci < GOLD_CHARTS ? { bd, fn: {}, day: [], dom: {} } : null;
  const ec = buildEnergyChart(chart);
  const m = jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  // the function measures, read as the fixed lookup reads them: by the condition's name (D1)
  for (const el of ELS) {
    const row = m.byEl[el]; const fm = functionMetrics(row, m.condition);
    if (!fm) { fail(`chart ${bd} · ${el}: no function measures`); continue; }
    for (const b of fm.bars) {
      hit(b.kind === 'trait' ? 'FUNCTION · trait bars' : row.isCore ? 'FUNCTION · the core\'s style bar' : 'FUNCTION · style bars of the other four', String(b.level));
      hit(`FUNCTION · ${fm.functionLabel} · ${b.label}`, String(b.level));
    }
    if (g) g.fn[el] = fm.bars.map((b) => b.level).join('');
  }
  // the domain measures
  const opts = { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY };
  const pos = resolvePositions(chart, false); const dm = resolveDomains(chart, pos, DOMAINS_CONTENT, opts);
  for (const p of dm.pages) {
    const v = resolveDomainView(p, chart, DOMAINS_CONTENT, opts);
    const seats = v.blocks.filter((b) => b.kind === 'seat'); const n = seats.reduce((a, b) => a + (b.count || 1), 0);
    const roles = seats.map((b) => m.byEl[b.seat?.el]?.role).filter((r) => r === 'catalyst' || r === 'friction');
    const share = roles.length ? roles.filter((r) => r === 'catalyst').length / roles.length : 0.5;
    const weight = domWeight(n); const effort = roles.length ? domEffort(share) : null;
    hit('DOMAIN · Weight', String(weight)); if (effort) hit('DOMAIN · How it comes', String(effort));
    if (g) g.dom[v.domain] = `${weight}${effort ?? '-'}`;
  }
  // the day measures: six days a chart
  for (let k = 0; k < 6; k++) {
    const date = new RealDate(RealDate.UTC(2025, 0, 1) + Math.floor(rnd() * 3 * 365) * 86400000);
    const dmx = dayMetrics(chart, { date, birthDate: bd });
    for (const b of dmx.bars) hit(`DAY · ${b.label}`, String(b.level));
    if (g && k < 3) g.day.push(`${iso(date)}:${dmx.bars.map((b) => b.level).join('')}`);
  }
  if (g) gold.charts.push(g);
});

// the pair measures and the ring's number
for (let i = 0; i < N * 3; i++) {
  const a = charts[Math.floor(rnd() * N)].chart; const b = charts[Math.floor(rnd() * N)].chart; if (a === b) continue;
  const cm = compatMetrics(a, b);
  for (const x of cm.bars) hit(`PAIR · ${x.label}`, String(x.level));
  const want = RING_BASE + RING_STEP * cm.bars.filter((x) => x.kind === 'trait').reduce((s, x) => s + (x.level - 1), 0);
  if (cm.number !== want || ringNumber(cm.bars) !== want) fail(`a pair's ring number is ${cm.number}, and its five levels give ${want}`);
  if (!(cm.number >= RING_BASE && cm.number <= RING_BASE + RING_STEP * 20)) fail(`a pair's ring number ${cm.number} is outside ${RING_BASE} to ${RING_BASE + RING_STEP * 20}`);
  hit('PAIR · the ring\'s number', String(cm.number));
  if (gold.pairs.length < GOLD_PAIRS) gold.pairs.push(`${cm.bars.map((x) => x.level).join('')}:${cm.number}`);
}

// ── REACH ───────────────────────────────────────────────────────────────────
const ALL = ['1', '2', '3', '4', '5'];
const CORE_STYLE = 'FUNCTION · the core\'s style bar';
// the core's style bar runs 2 to 5 by its rule (Underfueled 2, Balanced 3, Overfueled 4, in excess 5): it has no level 1
const ALLOWED = (m) => (m === CORE_STYLE ? ['2', '3', '4', '5'] : ALL);
// KNOWN DEAD LEVEL, found when D1 was fixed (2026-12-03) and not ruled on: the core's style bar never reads 4. The
// scale gives 4 to an Overfueled core that is not in excess, and the engine marks every Overfueled core as in excess
// (coreExcess is "the core is an energy to release", which an Overfueled chart's own element always is), so each one
// reads 5. Until the owner rules on the scale, level 4 is expected to be empty and is said so on every run.
const KNOWN_DEAD = { [CORE_STYLE]: ['4'] };
// a named function bar is one of fifteen: the family lines above carry the rule, the named lines are printed only
const FAMILY = (m) => !/^FUNCTION · .+ · /.test(m) && m !== 'PAIR · the ring\'s number';
for (const m of Object.keys(D).filter(FAMILY)) {
  const dead = KNOWN_DEAD[m] || [];
  const missing = ALLOWED(m).filter((l) => !D[m][l] && !dead.includes(l));
  if (missing.length) fail(`${m}: level ${missing.join(', ')} is never reached over ${N} seeded charts`);
  const back = dead.filter((l) => D[m][l]);
  if (back.length) fail(`${m}: level ${back.join(', ')} was a known dead level and is now reached. The rule changed: take it off KNOWN_DEAD and re-bless on the owner's word`);
  else if (dead.length) console.log(`  note · ${m}: level ${dead.join(', ')} is never reached, by the rule as it stands (known, not ruled on)`);
  const extra = Object.keys(D[m]).filter((l) => !ALLOWED(m).includes(l));
  if (extra.length) fail(`${m}: a level outside its rule appeared (${extra.join(', ')})`);
}
const families = Object.keys(D).filter(FAMILY).length;
if (process.argv.includes('--print')) {
  for (const [m, d] of Object.entries(D)) {
    const tot = Object.values(d).reduce((a, b) => a + b, 0); const keys = Object.keys(d).sort((x, y) => Number(x) - Number(y));
    console.log(keys.length > 8 ? `  ${m} | n ${tot} | ${keys.length} values, ${keys[0]} to ${keys[keys.length - 1]}` : `  ${m} | n ${tot} | ${keys.map((k) => `${k}: ${(d[k] * 100 / tot).toFixed(1)}%`).join('  ')}`);
  }
}

// ── GOLDEN ──────────────────────────────────────────────────────────────────
if (process.argv.includes('--update')) {
  fs.mkdirSync(path.dirname(GOLDEN), { recursive: true });
  fs.writeFileSync(GOLDEN, `${JSON.stringify({ blessedAt: new RealDate().toISOString(), clock: new RealDate(FIXED).toISOString(), ...gold }, null, 1)}\n`);
  console.log(`  golden set written: ${gold.charts.length} charts, ${gold.pairs.length} pairs`);
} else if (!fs.existsSync(GOLDEN)) {
  fail('no golden set: run with --update once, on a tree the owner has approved');
} else {
  const was = JSON.parse(fs.readFileSync(GOLDEN, 'utf8'));
  let moved = 0;
  was.charts.forEach((w, i) => {
    const now = gold.charts[i];
    if (!now || now.bd !== w.bd) { moved++; if (moved <= 5) fail(`golden chart ${i + 1} is no longer the same chart`); return; }
    for (const fam of ['fn', 'dom']) for (const k of Object.keys(w[fam])) if (w[fam][k] !== now[fam][k]) { moved++; if (moved <= 5) fail(`chart ${w.bd} · ${fam === 'fn' ? 'function measures' : 'domain measures'} · ${k}: was ${w[fam][k]}, now ${now[fam][k]}`); }
    w.day.forEach((d, k) => { if (d !== now.day[k]) { moved++; if (moved <= 5) fail(`chart ${w.bd} · day measures: was ${d}, now ${now.day[k]}`); } });
  });
  was.pairs.forEach((p, i) => { if (p !== gold.pairs[i]) { moved++; if (moved <= 5) fail(`golden pair ${i + 1}: was ${p}, now ${gold.pairs[i]}`); } });
  if (moved > 5) console.log(`  ✗ and ${moved - 5} more levels moved`);
}

console.log(fails
  ? `\n✗ the measures: ${fails} failure(s). A rule moved, or a level cannot be reached.`
  : `✓ the measures: ${families} measure families reach every level their rule allows over ${N} charts, ${N * 6} days and ${N * 3} pairs, and the golden set (${gold.charts.length} charts, ${gold.pairs.length} pairs) holds its levels`);
process.exit(fails ? 1 : 0);
