// Phase 2A · count the cells the engine can reach, by running it. Read-only: imports the app's own modules.
// usage: node count_engine.mjs [yearFrom] [yearTo] [out.json] [mode]
//   mode "full" runs every resolver over the even set (24 hours of one day a month, both genders).
//   mode "dense" runs the chart-only tallies (structure, season, roles, seats, stars) over every day of the range at the twelve double-hours.
import fs from 'node:fs';
import { registerHooks } from 'node:module';
const A = '/home/user/elementum/Elementum_App/';
const Y0 = Number(process.argv[2] || 1940); const Y1 = Number(process.argv[3] || 2010);
const OUT = process.argv[4] || '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/engine_counts.json';
const MODE = process.argv[5] || 'full'; const TODAY = '2026-12-04';
// the year reading reads its units straight from YEAR_UNITS and returns no key, so the module is wrapped at load time
// (in memory only: the file on disk is not touched) and every key it is asked for is recorded
const yearReads = new Map();
globalThis.__yr = (k, has) => { const e = yearReads.get(k); if (e) e[0]++; else yearReads.set(k, [1, has]); };
registerHooks({ load(url, ctx, next) { const r = next(url, ctx); if (url.endsWith('/src/content/year.js')) { const src = String(r.source).replace('export const YEAR_UNITS = {', 'const __RAW = {') + '\nexport const YEAR_UNITS = new Proxy(__RAW, { get(t, k) { if (typeof k === "string") globalThis.__yr(k, t[k] != null); return t[k]; } });\nexport const __RAW_YEAR = __RAW;\n'; return { ...r, source: src }; } return r; } });

const { calculateBaziChart, getTenGod, HIDDEN_STEMS } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js');
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js');
const { resolveDomainView, resolveBlueprint, resolveChapters, resolveStars } = await import(A + 'src/components/reading/depthResolve.js');
const { resolveAlmanac } = await import(A + 'src/components/dashboard/almanac/almanacResolve.js');
const { resolveYear } = await import(A + 'src/components/dashboard/almanac/yearResolve.js');
const { yearSign } = await import(A + 'src/engine/almanac/yearSign.js');
const { computeCompatibility } = await import(A + 'src/engine/compatibility.js');
const { compatMetrics, branchTie } = await import(A + 'src/engine/compatMetrics.js');
const { dayMetrics } = await import(A + 'src/engine/dayMetrics.js');
const { functionMetrics } = await import(A + 'src/engine/functionMetrics.js');
const { structureOf, seasonOf, starsOf } = await import(A + 'src/engine/depth/index.js');
const { ruleStrength } = await import(A + 'src/engine/depth/pairings.js');
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js');
const { DEPTH_UNITS } = await import(A + 'src/content/depth.js');
const { STAR_UNITS } = await import(A + 'src/content/depthStars.js');
const { ENERGY_CHAPTER_UNITS } = await import(A + 'src/content/depthChaptersEnergy.js');
const { ALMANAC_UNITS } = await import(A + 'src/content/almanac.js');
const { __RAW_YEAR } = await import(A + 'src/content/year.js');
const { LADDER_NOTICE_BAND, LADDER_TRY_POLE } = await import(A + 'src/content/ladder.js');
// compatArt lives in a .jsx file that imports a build-time module, so its four lines are read as text and run as they stand
const ink = fs.readFileSync(A + 'src/components/journey/inkArt.jsx', 'utf8');
const grab = (re) => { const m = ink.match(re); if (!m) throw new Error('inkArt.jsx changed: ' + re); return m[0].replace(/^export /, ''); };
const compatArt = new Function('DP2', `${grab(/export const sectionArt = .*\n/)}${grab(/const FEEDS = \{.*\n/)}${grab(/const CHECKS = \{.*\n/)}${grab(/export const compatArt = .*\n/)}return compatArt;`)(true);

const T = {}; const inc = (name, key, n = 1) => { const m = (T[name] ||= new Map()); m.set(key, (m.get(key) || 0) + n); };
const errs = new Map(); const safe = (name, f) => { try { return f(); } catch (e) { const k = `${name}: ${String(e.message).slice(0, 90)}`; errs.set(k, (errs.get(k) || 0) + 1); return null; } };
// every unit a page model carries: { key, text, draft }, the headline's keys, and the src strings of the Domains pages
function keysOf(model, name) {
  const seen = new Set();
  const walk = (v, d) => {
    if (v == null || d > 14 || typeof v !== 'object') return; if (seen.has(v)) return; seen.add(v);
    if (Array.isArray(v)) { for (const x of v) walk(x, d + 1); return; }
    if (typeof v.key === 'string' && 'text' in v && / · /.test(v.key)) inc(`keys.${name}`, `${v.draft ? 'D' : 'W'}|${v.key}`);
    if (Array.isArray(v.keys) && 'text' in v) for (const k of v.keys) if (typeof k === 'string') inc(`keys.${name}`, `${v.draft ? 'D' : 'W'}|${k}`);
    for (const f of ['src', 'howSrc', 'headlineSrc']) if (typeof v[f] === 'string' && / · /.test(v[f])) inc(`src.${name}`, v[f]);
    for (const k of Object.keys(v)) { if (k === 'chart' || k === 'pillars' || k === 'seat' || k === 'seats' || k === 'lead') continue; walk(v[k], d + 1); }
  };
  walk(model, 0);
}
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const FN_LABEL = { self: 'Body', resource: 'Mind', output: 'Expression', wealth: 'Action', officer: 'Order' };
const LOW = new Set(['absent', 'thin']); const HIGH = new Set(['abundant', 'dominant']);
let n = 0; let nHourless = 0; const pool = []; const t0 = Date.now();

function one(input, tag) {
  const chart = safe('chart', () => calculateBaziChart(input)); if (!chart) return;
  n++; const hu = !!input.hourUnknown; if (hu) nHourless++;
  const p = chart.pillars; const dm = p.day.stem; const dmEl = chart.dayMaster.element; const bd = chart.meta.birthDate;
  const ec = buildEnergyChart(chart); const m = safe('journey', () => jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[dm] })); if (!m) return;
  const mm = safe('merged', () => jd.buildMergedModel(m, chart));
  inc('STEM', dm); inc('STEM_BAND', `${dm}_${ec.band}`); inc('CONDITION', m.condition); inc('REMEDY', String(m.approach)); inc('STRENGTH_WORD', chart.dayMaster.strength);
  inc('DM_STRENGTH.score', String(chart.dayMaster.strengthTests?.score)); inc('BAND×STRENGTH', `${ec.band}|${chart.dayMaster.strength}`);
  inc('JIAZI.day', p.day.stem + p.day.branch); inc('JIAZI.year', p.year.stem + p.year.branch); inc('JIAZI.month', p.month.stem + p.month.branch); if (!hu) inc('JIAZI.hour', p.hour.stem + p.hour.branch);
  inc('STEM_MONTH', dm + p.month.branch);
  if (mm?.type) { inc('TYPE.mode', String(mm.type.mode?.fn)); inc('TYPE.need', mm.type.need ? 'need' : 'none'); }
  if (mm?.codex) for (const t of mm.codex.tests || []) inc('CODEX.test', `${t.key}|${t.ok}|${t.pts}`);
  for (const r of m.els) {
    const row = mm?.rows?.[r.el]; const fn = row?.fn || FN_LABEL[r.family]; const pole = row?.pole;
    inc('ROLE', r.role); inc('VOLUME', r.volume); inc('FAMILY_VOLUME', `${fn}.${r.volume}`); inc('FAMILY_LEVEL_BAND', `${fn}.${LADDER_NOTICE_BAND[r.volume]}`);
    inc('CORE_VOLUME', `${r.isCore ? 'core' : 'other'}.${r.volume}`);
    if (pole) { inc('POLE', LADDER_TRY_POLE[pole]); inc('FAMILY_POLE', `${fn}.${LADDER_TRY_POLE[pole]}`); const k = pole === 'friction' && LOW.has(r.volume) ? 'low_release' : pole === 'catalyst' && HIGH.has(r.volume) ? 'high_grow' : null; if (k) inc('FAMILY_BRIDGE', `${fn}.${k}`); }
    if (!r.isCore && row) inc('CONDITION_FAMILY', `${m.condition}.${row.fnKey}`); if (r.isCore) inc('CONDITION.core', m.condition);
    inc('ELEMENT_PAIR', `${m.core.hz}_${r.hz}`); inc('STEM_ELEMENT', `${dm}_${r.el}`);
    for (const f of r.facesRaw || []) inc('ELEMENT_GOD', `${dmEl}_${f.god}`); inc('ELEMENT_GOD.lead', `${dmEl}_${r.god}`);
    { const pl = m.balanced ? 'balanced' : (r.role === 'friction' || r.coreExcess) ? 'friction' : 'catalyst'; for (const f of r.facesRaw || []) inc('ELEMENT_GOD·POLE', `${dmEl}_${f.god}|${pl}`); inc('ELEMENT_GOD·POLE.lead', `${dmEl}_${r.god}|${pl}`); inc('STEM_BAND·ROLE', `${ec.band}|${r.family}|${r.role}${r.coreExcess ? '+excess' : ''}`); }
    inc('PERIOD_SIDE.role', `${r.role}|${m.condition}`);
    const fm = safe('functionMetrics', () => functionMetrics(r, m.condition));
    if (fm) for (const b of fm.bars) { const id = `${fm.functionLabel}.${b.key}`; inc('FUNCTION_MEASURE.level', `${id}|${b.level}`); inc('FUNCTION_MEASURE_BAND', b.kind === 'trait' ? `${id}|${b.band}|${fm.pole}` : `${id}|${b.band}`); inc('FUNCTION_MEASURE.kind', `${id}|${b.kind}`); }
    { const v = r.volume; const c = r.dx?.condition; const stt = r.isCore && v === 'absent' ? (m.condition === 'Balanced' ? null : 'unrooted') : c === 'Underfueled' ? (v === 'absent' ? 'missing' : (!r.isCore && (v === 'abundant' || v === 'dominant')) ? 'wide' : null) : c === 'Overfueled' ? (v === 'absent' ? 'spared' : v === 'thin' ? 'thin' : v === 'dominant' ? 'excess' : null) : null;
      const st2 = stt || (c === 'Overfueled' ? 'friction' : c === 'Underfueled' ? 'catalyst' : 'none'); inc('CARRY_STATE', st2); inc('ELEMENT_PAIR·CARRY_STATE', `${m.core.hz}_${r.hz}|${st2}`); inc('CARRY.dx', `${c}|${r.isCore ? 'core' : 'other'}`); }
    if (MODE === 'full') { const s = safe('elscreen', () => jd.buildElementScreen(m, r.el)); if (s?.mech?.turnLab != null) inc('ELEMENT_SCREEN.turnLab', String(s.mech.turnLab)); }
  }
  const pos = resolvePositions(chart, hu); for (const x of pos) inc('GOD_POSITION', x.id);
  inc('SEATS.count', String(pos.length));
  // the structure, by the rules the page runs (v2, BLUEPRINT_RULES_LIVE)
  const st = structureOf(chart, { strength: ruleStrength(chart), hourUnknown: hu, luck: chart.luckPillars, rules: 'v2' });
  inc('STRUCTURE', st.key); inc('STRUCTURE·STATUS', `${st.key}|${st.status}`); inc('STRUCTURE·STATUS·BREAKER', `${st.key}|${st.status}|${st.breakerId}`);
  inc('STRUCTURE·STATUS·BREAKER·PATH', `${st.key}|${st.status}|${st.breakerId}|${st.path ?? '-'}`); inc('STRUCTURE_RULE', st.why.how); inc('STRUCTURE.rescue', String(st.rescue));
  inc('STRUCTURE_STATUS', st.status); inc('BREAKER', String(st.breakerId)); if (st.path) inc('BREAKER_DETAIL', st.path);
  const se = seasonOf(chart, { hourUnknown: hu });
  if (se) { inc('SEASON.cell', `${se.dm}${se.month}`); inc('SEASON.asks', String(se.asks.length)); for (const a of se.asks) { inc('SEASON.ask_state', a.state); inc('GOD·SHOWN', `${a.god}|${a.state}`); } inc('SEASON.avoid', String(se.avoid.length)); } else inc('SEASON.cell', 'none');
  for (const s of safe('starsOf', () => starsOf(chart, { hourUnknown: hu })) || []) { inc('STAR.natal', s.id); for (const g of s.gates || []) inc('STAR·GATE.natal', `${s.id}|${g}`); }
  if (MODE !== 'full') return;
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY };
  const bp = safe('blueprint', () => resolveBlueprint(chart, pos, opts)); if (bp) { keysOf(bp, 'blueprint'); inc('BLUEPRINT.rescue', bp.structure.rescue ? bp.structure.rescue.key : 'none'); inc('BLUEPRINT.bridge', bp.runs.bridge ? bp.runs.bridge.key : 'none'); inc('BLUEPRINT.needs', String(bp.runs.needs.length)); inc('BLUEPRINT.status_key', `${bp.structure.status.draft ? 'D' : 'W'}|${bp.structure.status.key}`); inc('BLUEPRINT.pairs', String(bp.pairs.pairs.length)); inc('BLUEPRINT.bonds', String(bp.pairs.bonds.length)); }
  const stars = safe('stars', () => resolveStars(chart, opts)); if (stars) { keysOf(stars, 'stars'); inc('STAR_COUNT', String(stars.count)); }
  const ch = safe('chapters', () => resolveChapters(chart, pos, opts)); if (ch) keysOf(ch, 'chapters');
  const dom = safe('domains', () => resolveDomains(chart, pos, DOMAINS_CONTENT, opts));
  if (dom) { keysOf(dom, 'domains'); for (const pg of dom.pages) { const dv = safe('domainView', () => resolveDomainView(pg, chart, DOMAINS_CONTENT, opts)); if (!dv) continue; keysOf(dv, 'domainView');
    const seats = dv.blocks.filter((b) => b.kind === 'seat'); const cnt = seats.reduce((a, b) => a + (b.count || 1), 0); const roles = seats.map((b) => m.byEl[b.seat?.el]?.role).filter((r) => r === 'catalyst' || r === 'friction');
    const share = roles.length ? roles.filter((r) => r === 'catalyst').length / roles.length : 0.5; const effort = roles.length ? (share >= 0.8 ? 1 : share >= 0.6 ? 2 : share >= 0.4 ? 3 : share >= 0.2 ? 4 : 5) : null;
    inc('DOMAIN_MEASURE.weight', `${dv.domain}|${Math.min(5, cnt + 1)}`); inc('DOMAIN_MEASURE.effort', `${dv.domain}|${effort}`); inc('DOMAIN.empty', `${dv.domain}|${!!dv.empty}`);
    for (const x of dv.byDecade || []) inc('DECADE_LINE', x.src); } }
  // the Almanac: one day, its month and its year, on a date that moves through 2025 to 2028 with the chart
  const dayN = (n * 37) % 1461; const d0 = new Date(Date.UTC(2025, 0, 1) + dayN * 86400000); const date = d0.toISOString().slice(0, 10);
  for (const kind of ['day', 'month', 'year']) {
    const al = safe(`almanac.${kind}`, () => resolveAlmanac(chart, { kind, date, hourUnknown: hu, birthDate: bd })); if (!al) continue; keysOf(al, `almanac.${kind}`);
    const e = al.energy; inc(`ENERGY_STATE.${kind}`, e.state); inc(`FAMILY·ENERGY_STATE.${kind}`, `${e.fn}|${e.state}`); inc(`LEAD_KIND.${kind}`, al.lead.kind); inc(`LIFT.${kind}`, String(al.lift.step)); inc(`LOUD.${kind}`, String(al.loud)); inc(`GROUND.${kind}`, e.ground);
    if (al.lead.kind === 'mark') inc('MARK', al.lead.mark); if (al.lead.kind === 'star') inc('STAR_DAY', al.lead.star); if (al.lead.gate) inc(`EVENT_KIND·GATE.${kind}`, `${al.lead.kind}|${al.lead.gate}`);
    for (const r of al.domains) inc(`PARTS_OF_LIFE.${kind}`, `${r.lvl}|${r.dir}`);
    inc(`PERIOD_SIDE.${kind}`, al.domains.some((r) => r.fav && / favours\./.test(r.fav.key) && /helping/.test(r.fav.key)) ? 'helping' : al.domains.some((r) => r.fav && /heavy(\||$)/.test(r.fav.key)) ? 'heavy' : 'no god pair shown');
  }
  safe('almanac.hub', () => keysOf(resolveAlmanac(chart, { kind: 'hub', date: TODAY, hourUnknown: hu, birthDate: bd }), 'almanac.hub'));
  const dmx = safe('dayMetrics', () => dayMetrics(chart, { date, hourUnknown: hu, birthDate: bd })); if (dmx) { inc('LIFE_STAGE', dmx.stage); for (const b of dmx.bars) inc('DAY_MEASURE.level', `${b.key}|${b.level}`); }
  // the year reading as the page asks for it today: the year lived, the year in progress, the year after
  for (const [dt, lived] of [['2025-07-01', true], [TODAY, false], ['2027-07-01', false]]) { const yr = safe('year', () => resolveYear(chart, { date: dt, lived, hourUnknown: hu, birthDate: bd, tier: 'advisor' })); inc('YEAR.resolved', `${dt.slice(0, 4)}|${yr ? 'yes' : 'null'}`); if (yr) { inc('YEAR.missing', String(yr.missing.length)); for (const k of yr.missing) inc('YEAR.missing_key', k); } }
  // the year's own classes over the nine years the engine holds a world sign for
  for (let y = 2024; y <= 2032; y++) { const ys = safe('yearSign', () => yearSign(chart, y)); if (!ys) continue;
    for (const r of ys.reactions) { inc('YEAR_REACTION', r.id.split('.')[0]); inc('YEAR_REACTION·FAMILY', r.id); inc('YEAR_REACTION·FAMILY·STRENGTH', `${r.id}.${r.strong ? 'strong' : 'weak'}`); }
    inc('YEAR.reactions_n', String(ys.reactions.length)); for (const k of ys.meetings) inc('MEET_KIND', k); if (!ys.meetings.length) inc('MEET_KIND', 'none');
    if (ys.hexagram) { inc('HEXAGRAM', String(ys.hexagram.number)); inc('HEXAGRAM_LINE', String(ys.hexagram.line)); inc('HEXAGRAM·LINE', `${ys.hexagram.number}.${ys.hexagram.line}`); } else inc('HEXAGRAM', 'none');
    if (ys.world) inc('WORLD_YEAR', String(y)); inc('ANIMAL', ys.animal); inc('JIAZI.reading_year', ys.pillar); }
  // two charts at once: this chart with the one before it
  // the partner is a chart from another birth moment, taken from the 400 charts before this one
  const prev = pool.length > 50 ? pool[(n * 7919) % pool.length] : null;
  if (prev) { const cp = safe('compat', () => computeCompatibility(chart.dayMaster, prev.dayMaster)); if (cp) { inc('PAIR_RELATION', cp.relation); inc('ELEMENT_PAIR_UNORDERED', [chart.dayMaster.element, prev.dayMaster.element].sort().join('×')); inc('PAIR_SCORE_TABLE', String(cp.score)); }
    const art = compatArt(chart.dayMaster.element, prev.dayMaster.element); inc('COMPAT_ART', String(art));
    const cm = safe('compatMetrics', () => compatMetrics(chart, prev, { hourUnknownUser: hu, hourUnknownOther: !!prev.meta.hourUnknown })); if (cm) { inc('PAIR_RING', String(cm.number)); for (const b of cm.bars) inc('PAIR_MEASURE.level', `${b.key}|${b.kind}|${b.level}`); }
    for (const g of ['year', 'month', 'day', 'hour']) { const a = chart.pillars[g]?.branch; const b = prev.pillars[g]?.branch; if (a && b) for (const k of branchTie(a, b).kinds) inc('TIE', k); } }
  pool.push(chart); if (pool.length > 400) pool.shift();
}

if (MODE === 'dense') {
  let k = 0; for (let t = Date.UTC(Y0, 0, 1); t <= Date.UTC(Y1, 11, 31); t += 86400000) { const d = new Date(t); const y = d.getUTCFullYear(); const mo = d.getUTCMonth() + 1; const day = d.getUTCDate();
    for (let h = 0; h < 24; h += 2) one({ year: y, month: mo, day, hour: h, location: 'Beijing', gender: (k++) % 2 ? 'male' : 'female' }, 'hour');
    one({ year: y, month: mo, day, hour: 12, hourUnknown: true, location: 'Beijing', gender: (k++) % 2 ? 'male' : 'female' }, 'nohour'); }
} else for (let y = Y0; y <= Y1; y++) for (let mo = 1; mo <= 12; mo++) for (let h = 0; h < 24; h++) {
  const day = 1 + ((y * 7 + mo * 11 + h * 5) % 28);
  for (const gender of ['male', 'female']) one({ year: y, month: mo, day, hour: h, location: 'Beijing', gender }, 'hour');
  // one birth in twelve is also cast with no hour, as a reader who does not know it
  if (h % 12 === (y + mo) % 12) one({ year: y, month: mo, day, hour: 12, hourUnknown: true, location: 'Beijing', gender: (y + mo) % 2 ? 'male' : 'female' }, 'nohour');
}
// the pair's picture class over every ordered pair of elements, as a closed check
const ELS = ['wood', 'fire', 'earth', 'metal', 'water']; const artAll = {}; for (const a of ELS) for (const b of ELS) artAll[`${a}×${b}`] = compatArt(a, b);
const fam = (key) => { if (/ · /.test(key)) { const [h, t] = key.split(' · '); return `${h.split(' ')[0]} · ${t.split('.')[0]}`; } const tk = key.split('.'); const f = []; let i = 0; if (tk[i] === 'lived') f.push(tk[i++]); if (tk[i] === 'title') f.push(tk[i++]); f.push(tk[i]); return f.join('.'); };
const units = { tpl_depth: Object.keys(DEPTH_UNITS), tpl_stars: Object.keys(STAR_UNITS), tpl_chapters: Object.keys(ENERGY_CHAPTER_UNITS), tpl_almanac: Object.keys(ALMANAC_UNITS), tpl_year: Object.keys(__RAW_YEAR) };
const out = { run: { years: [Y0, Y1], charts: n, hourless: nHourless, mode: MODE, today: TODAY, seconds: Math.round((Date.now() - t0) / 1000), errors: Object.fromEntries(errs) }, tallies: Object.fromEntries(Object.entries(T).map(([k, m]) => [k, Object.fromEntries([...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)))])),
  year_reads: Object.fromEntries([...yearReads.entries()].sort()), compat_art_all_pairs: artAll, units, fam_of: Object.fromEntries(Object.entries(units).map(([f, ks]) => [f, Object.fromEntries(ks.map((k) => [k, fam(k)]))])) };
fs.writeFileSync(OUT, JSON.stringify(out));
console.log('charts', n, 'hourless', nHourless, 'seconds', out.run.seconds, 'tallies', Object.keys(T).length, 'errors', JSON.stringify(out.run.errors));
