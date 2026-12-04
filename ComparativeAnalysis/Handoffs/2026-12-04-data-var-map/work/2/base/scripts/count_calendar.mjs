// Phase 2A · the calendar classes: what a year sign, a month and a day can bring to a chart, counted by running the engine.
// usage: node count_calendar.mjs [yearFrom] [yearTo] [out.json]
// Every birth moment of the main run (one gender each, alternating, one in 24 cast with no hour), over: the sixty years 2024 to 2083 (every 六十甲子 sign once),
// the twelve years 2024 to 2035 in full (yearSign), 36 months (February 2025 to January 2028), and the 365 days from 2026-02-04.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/';
const Y0 = Number(process.argv[2] || 1940); const Y1 = Number(process.argv[3] || 2010);
const OUT = process.argv[4] || '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/calendar_counts.json';
const { calculateBaziChart, getTenGod } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { almanacContext, periodOf, readPeriod, leadsFor, RULING, KIND } = await import(A + 'src/engine/almanac/index.js');
const { arrivingStars } = await import(A + 'src/engine/depth/index.js');
const { yearSign } = await import(A + 'src/engine/almanac/yearSign.js');
const { turningPoints } = await import(A + 'src/engine/almanac/yearReactions.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js');
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js');
const { resolveDomainView } = await import(A + 'src/components/reading/depthResolve.js');
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js');
const { DEPTH_UNITS } = await import(A + 'src/content/depth.js');
const T = {}; const inc = (name, key, n = 1) => { const m = (T[name] ||= new Map()); m.set(key, (m.get(key) || 0) + n); };
const errs = new Map(); const safe = (name, f) => { try { return f(); } catch (e) { const k = `${name}: ${String(e.message).slice(0, 90)}`; errs.set(k, (errs.get(k) || 0) + 1); return null; } };
const lc = (s) => String(s || '').toLowerCase(); const SIGN = (s) => (s > 0 ? 'grow' : s < 0 ? 'release' : 'even');
const HEAVY = DEPTH_UNITS['TEMPLATED tpl_depth · seat.heavy_decade'];
let n = 0; let i = 0; const t0 = Date.now();
for (let y = Y0; y <= Y1; y++) for (let mo = 1; mo <= 12; mo++) for (let h = 0; h < 24; h++) {
  i++;
  const day = 1 + ((y * 7 + mo * 11 + h * 5) % 28); const hu = i % 24 === 0;
  const chart = safe('chart', () => calculateBaziChart({ year: y, month: mo, day, hour: hu ? 12 : h, hourUnknown: hu, location: 'Beijing', gender: i % 2 ? 'male' : 'female' })); if (!chart) continue; n++;
  const ctx = almanacContext(chart, { hourUnknown: hu, birthDate: chart.meta.birthDate });
  for (let yy = 2024; yy <= 2083; yy++) {
    const p = periodOf('year', `${yy}-07-01`); const r = safe('year', () => readPeriod(ctx, p, { asOf: `${yy}-07-01` })); if (!r) continue; const P = p.stem + p.branch; const e = r.energy; const fn = lc(e.fn);
    inc('YEAR.lead', `${P}|${r.lead?.gate ? `${r.lead.kind}.${r.lead.gate}` : 'none'}`); inc('YEAR.lead_any_sign', r.lead?.gate ? `${r.lead.kind}.${r.lead.gate}` : 'none');
    inc('YEAR.energy', `${P}|${fn}.${e.state}`); inc('YEAR.seasons', `${P}|${fn}.${SIGN(e.sign)}`); inc('YEAR.closing', `${P}|${SIGN(e.sign)}`); inc('YEAR.fn_state_any_sign', `${fn}.${e.state}`); inc('YEAR.fn_sign_any_sign', `${fn}.${SIGN(e.sign)}`);
    const seenGate = new Set(); for (const b of [...r.bonds].sort((a, c) => KIND[c.kind][0] - KIND[a.kind][0])) { if (seenGate.has(b.gate)) continue; seenGate.add(b.gate); inc('YEAR.land', `${b.kind}.${b.gate}`); }
    for (const s of arrivingStars(chart, { stem: p.stem, branch: p.branch }, { hourUnknown: hu })) if (!s.natal) { inc('YEAR.star', s.id); inc('YEAR.star_by_sign', `${P}|${s.id}`); }
    const god = getTenGod(ctx.dm, p.stem)?.zh; for (const d of RULING[god] || []) inc('YEAR.god_domain', `${god}|${d}`);
    if (yy <= 2035) { const ys = safe('yearSign', () => yearSign(chart, yy)); if (ys) { for (const x of ys.reactions) { inc('YEAR_REACTION·FAMILY·STRENGTH', `${x.id}.${x.strong ? 'strong' : 'weak'}`); inc('YEAR_REACTION·FAMILY', x.id); } for (const k of ys.meetings) inc('MEET_KIND', k); inc('ANIMAL', ys.animal); if (ys.hexagram) inc('HEXAGRAM·LINE', `${ys.hexagram.number}.${ys.hexagram.line}`); else inc('HEXAGRAM·LINE', 'none'); inc('LUNAR_SIDE', ys.lunarNewYear ? (ys.lunarNewYear < ys.start ? 'before' : 'after') : 'no date'); }
      for (const t of safe('turns', () => turningPoints(ctx, p.start)) || []) inc('TURN_KIND·POLE', `${t.kind}.${SIGN(t.sign)}`); }
  }
  for (let k = 0; k < 36; k++) { const d = `${2025 + Math.floor((k + 1) / 12)}-${String(((k + 1) % 12) + 1).padStart(2, '0')}-15`; const p = periodOf('month', d); const r = safe('month', () => readPeriod(ctx, p, { asOf: d })); if (!r) continue; const e = r.energy;
    inc('MONTH.lead', r.lead?.gate ? `${r.lead.kind}.${r.lead.gate}` : r.lead.kind); inc('MONTH.lead_kind', r.lead.kind); inc('MONTH.fn_state', `${lc(e.fn)}.${e.state}`); inc('MONTH.loud', String(r.loud)); inc('MONTH.lift', String(r.lift.step)); inc('MONTH.ground', e.ground); if (r.lead.type === '伏吟') inc('MONTH.exact_repeat', r.lead.gate); }
  for (const r of safe('days', () => leadsFor(ctx, '2026-02-04', 365)) || []) { const L = r.lead; const e = r.energy;
    inc('DAY.lead_kind', L.kind); inc('DAY.lead', L.gate ? `${L.kind}.${L.gate}` : L.kind === 'mark' ? `mark.${L.mark}` : L.kind === 'star' ? `star.${L.star}` : L.kind); if (L.echo) inc('DAY.echo', L.gate);
    inc('DAY.fn_state', `${lc(e.fn)}.${e.state}`); inc('DAY.fn_sign', `${lc(e.fn)}.${SIGN(e.sign)}`); inc('DAY.loud', String(r.loud)); inc('DAY.lift', String(r.lift.step)); inc('DAY.ground', e.ground); if (r.isVoid) inc('DAY.void', 'void'); }
  if (n % 4 === 0) { const ec = buildEnergyChart(chart); const m = safe('journey', () => jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] })); if (m) { const pos = resolvePositions(chart, hu);
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: '2026-12-04' };
    const dom = safe('domains', () => resolveDomains(chart, pos, DOMAINS_CONTENT, opts)); let bow = 0; if (dom) for (const pg of dom.pages) { const dv = safe('dview', () => resolveDomainView(pg, chart, DOMAINS_CONTENT, opts)); if (dv) for (const b of dv.blocks) if (b.kind === 'seat' && HEAVY && String(b.text || '').endsWith(HEAVY)) bow++; }
    inc('SEAT.heavy_decade', bow ? 'drawn' : 'not drawn'); } }
}
fs.writeFileSync(OUT, JSON.stringify({ run: { years: [Y0, Y1], charts: n, seconds: Math.round((Date.now() - t0) / 1000), errors: Object.fromEntries(errs) }, tallies: Object.fromEntries(Object.entries(T).map(([k, m]) => [k, Object.fromEntries([...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)))])) }));
console.log('charts', n, 'seconds', Math.round((Date.now() - t0) / 1000), 'errors', JSON.stringify(Object.fromEntries(errs)));
