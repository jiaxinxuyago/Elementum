// the 51,000-chart method of work/2/base/scripts/count_engine.mjs, cut down: every resolver over the even set,
// keys drawn (W written, D draft), the year module's reads, and a hash of every string each page model carries.
// usage: node run.mjs <repo root> <out.json> [step] [Y0] [Y1] [dropSpec]
//   dropSpec: "file-suffix::key" removes one unit line from a content module in memory (a mutation test)
import fs from 'node:fs'; import crypto from 'node:crypto'; import { registerHooks } from 'node:module';
process.env.TZ = 'UTC';
const ROOT = process.argv[2]; const OUT = process.argv[3]; const STEP = Number(process.argv[4] || 1); const Y0 = Number(process.argv[5] || 1940); const Y1 = Number(process.argv[6] || 2024); const DROP = process.argv[7] || null;
const A = ROOT + '/Elementum_App/'; const TODAY = '2026-12-04';
const yearReads = new Map(); globalThis.__yr = (k, has) => { const e = yearReads.get(k); if (e) e[0]++; else yearReads.set(k, [1, has]); };
let dropped = 0;
registerHooks({ load(url, ctx, next) { const r = next(url, ctx);
  let src = null;
  if (DROP) { const [suf, key] = DROP.split('::'); if (url.endsWith(suf)) { src = String(r.source); const lines = src.split('\n'); const keep = lines.filter((l) => !l.includes(key)); dropped = lines.length - keep.length; src = keep.join('\n'); } }
  if (url.endsWith('/src/content/year.js')) { src = (src ?? String(r.source)).replace('export const YEAR_UNITS = {', 'const __RAW = {') + '\nexport const YEAR_UNITS = new Proxy(__RAW, { get(t, k) { if (typeof k === "string") globalThis.__yr(k, t[k] != null); return t[k]; } });\n'; }
  return src != null ? { ...r, source: src } : r; } });
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js');
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js');
const { resolveDomainView, resolveBlueprint, resolveChapters, resolveStars } = await import(A + 'src/components/reading/depthResolve.js');
const { resolveAlmanac } = await import(A + 'src/components/dashboard/almanac/almanacResolve.js');
const { resolveYear } = await import(A + 'src/components/dashboard/almanac/yearResolve.js');
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js');
const T = {}; const inc = (name, key, n = 1) => { const m = (T[name] ||= new Map()); m.set(key, (m.get(key) || 0) + n); };
const errs = new Map(); const safe = (name, f) => { try { return f(); } catch (e) { const k = `${name}: ${String(e.message).slice(0, 90)}`; errs.set(k, (errs.get(k) || 0) + 1); return null; } };
const H = {}; // page -> running hash of every string
function eat(model, name, withKeys = true) {
  const h = (H[name] ||= crypto.createHash('sha1')); const seen = new Set();
  const walk = (v, d) => {
    if (v == null || d > 16) return; if (typeof v === 'string') { h.update(v); h.update('\u0000'); return; } if (typeof v === 'number' || typeof v === 'boolean') { h.update(String(v)); return; }
    if (typeof v !== 'object') return; if (seen.has(v)) return; seen.add(v);
    if (Array.isArray(v)) { for (const x of v) walk(x, d + 1); return; }
    if (withKeys) { if (typeof v.key === 'string' && 'text' in v && / · /.test(v.key)) inc(`keys`, `${v.draft ? 'D' : 'W'}|${v.key}`);
      if (Array.isArray(v.keys) && 'text' in v) for (const k of v.keys) if (typeof k === 'string') inc(`keys`, `${v.draft ? 'D' : 'W'}|${k}`);
      for (const f of ['src', 'howSrc', 'headlineSrc']) if (typeof v[f] === 'string' && / · /.test(v[f])) inc(`src`, v[f]); }
    for (const k of Object.keys(v)) { if (k === 'chart' || k === 'pillars') continue; h.update(k); walk(v[k], d + 1); }
  };
  walk(model, 0);
}
let n = 0; const t0 = Date.now();
function one(input) {
  const chart = safe('chart', () => calculateBaziChart(input)); if (!chart) return; n++;
  const hu = !!input.hourUnknown; const dm = chart.pillars.day.stem; const bd = chart.meta.birthDate;
  const ec = buildEnergyChart(chart); const m = safe('journey', () => jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[dm] })); if (!m) return;
  const mm = safe('merged', () => jd.buildMergedModel(m, chart)); eat(mm, 'merged', false);
  for (const r of m.els) { const s = safe('elscreen', () => jd.buildElementScreen(m, r.el)); eat(s, 'elementScreen', false); if (s?.mech?.turn) inc('turn', 'has'); }
  const dg = safe('diagnosis', () => (jd.buildDiagnosisModel ? jd.buildDiagnosisModel(m, chart) : null)); eat(dg, 'diagnosis', false);
  const pos = resolvePositions(chart, hu);
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY };
  eat(safe('blueprint', () => resolveBlueprint(chart, pos, opts)), 'blueprint');
  eat(safe('stars', () => resolveStars(chart, opts)), 'stars');
  eat(safe('chapters', () => resolveChapters(chart, pos, opts)), 'chapters');
  const dom = safe('domains', () => resolveDomains(chart, pos, DOMAINS_CONTENT, opts));
  if (dom) { eat(dom, 'domains'); for (const pg of dom.pages) eat(safe('domainView', () => resolveDomainView(pg, chart, DOMAINS_CONTENT, opts)), 'domainView'); }
  const dayN = (n * 37) % 1461; const date = new Date(Date.UTC(2025, 0, 1) + dayN * 86400000).toISOString().slice(0, 10);
  for (const kind of ['day', 'month', 'year']) eat(safe(`almanac.${kind}`, () => resolveAlmanac(chart, { kind, date, hourUnknown: hu, birthDate: bd })), `almanac.${kind}`);
  eat(safe('almanac.hub', () => resolveAlmanac(chart, { kind: 'hub', date: TODAY, hourUnknown: hu, birthDate: bd })), 'almanac.hub');
  for (const [dt, lived] of [['2025-07-01', true], [TODAY, false], ['2027-07-01', false]]) { const yr = safe('year', () => resolveYear(chart, { date: dt, lived, hourUnknown: hu, birthDate: bd, tier: 'advisor' })); eat(yr, 'year', false); if (yr) inc('YEAR.missing', String(yr.missing.length)); }
}
let k = 0;
for (let y = Y0; y <= Y1; y++) for (let mo = 1; mo <= 12; mo++) for (let h = 0; h < 24; h++) {
  const day = 1 + ((y * 7 + mo * 11 + h * 5) % 28);
  for (const gender of ['male', 'female']) { if ((k++) % STEP === 0) one({ year: y, month: mo, day, hour: h, location: 'Beijing', gender }); }
  if (h % 12 === (y + mo) % 12) { if ((k++) % STEP === 0) one({ year: y, month: mo, day, hour: 12, hourUnknown: true, location: 'Beijing', gender: (y + mo) % 2 ? 'male' : 'female' }); }
}
const out = { charts: n, seconds: Math.round((Date.now() - t0) / 1000), dropped, errors: Object.fromEntries(errs), hashes: Object.fromEntries(Object.entries(H).map(([k2, h]) => [k2, h.digest('hex').slice(0, 16)])),
  tallies: Object.fromEntries(Object.entries(T).map(([k2, m]) => [k2, Object.fromEntries([...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)))])), year_reads: Object.fromEntries([...yearReads.entries()].sort()) };
fs.writeFileSync(OUT, JSON.stringify(out));
console.log('charts', n, 'seconds', out.seconds, 'keys', Object.keys(out.tallies.keys || {}).length, 'yearReads', yearReads.size, 'dropped', dropped, 'errors', JSON.stringify(out.errors), JSON.stringify(out.hashes));
