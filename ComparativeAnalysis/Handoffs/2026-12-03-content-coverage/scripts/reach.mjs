// CB · which transcribed station fields ever reach a page model, over seeded charts. Read-only.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/'; const OUT = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const rr = await import(A + 'src/components/reading/readingResolve.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js');
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js');
const { resolveDomainView, resolveBlueprint, resolveChapters, resolveStars } = await import(A + 'src/components/reading/depthResolve.js');
const { resolveEnergyChapters } = await import(A + 'src/components/reading/chaptersResolve.js');
const { resolveAlmanac } = await import(A + 'src/components/dashboard/almanac/almanacResolve.js');
const { resolveYear } = await import(A + 'src/components/dashboard/almanac/yearResolve.js');
const { computeCompatibility } = await import(A + 'src/engine/compatibility.js');
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js');
let seed = 20261203; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10); const N = Number(process.argv[2] || 600);
const seen = new Set(); const walk = (v, d = 0) => { if (v == null || d > 12) return; if (typeof v === 'string') { if (v.length > 12) seen.add(v); return; } if (Array.isArray(v)) { for (const x of v) walk(x, d + 1); return; } if (typeof v === 'object') { for (const k of Object.keys(v)) { if (k === 'chart' || k === 'pillars') continue; walk(v[k], d + 1); } } };
const T = (f) => { try { walk(f()); } catch { /* a builder that throws is counted by the sweeps, not here */ } };
const start = Date.UTC(1940, 0, 1); const span = Date.UTC(2010, 11, 31) - start; let n = 0; let prev = null;
while (n < N) {
  const d = new Date(start + Math.floor(rnd() * span)); let chart; try { chart = calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }); } catch { continue; } n++;
  const bd = iso(d); const ec = buildEnergyChart(chart); const card = STEM_CARD_DATA[chart.pillars.day.stem]; let m;
  T(() => (m = jd.buildJourneyModel({ chart, ec, identity: {}, card }))); if (!m) continue;
  T(() => jd.buildMergedModel(m, chart)); T(() => jd.buildDiagnosisModel(m)); T(() => jd.buildGlossary(m));
  for (const el of ['metal', 'earth', 'water', 'wood', 'fire']) T(() => jd.buildElementScreen(m, el));
  T(() => rr.resolveDayMasterReading(chart.dayMaster.stem, chart, m.band));
  for (const e of ec.energies) T(() => rr.resolveEnergyReading(chart.dayMaster.element, e.el[0].toUpperCase() + e.el.slice(1), e.leadGod));
  const hu = rnd() < 0.2; const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: '2026-12-03' };
  let pos; T(() => (pos = resolvePositions(chart, hu))); T(() => pos);
  T(() => { const dm = resolveDomains(chart, pos, DOMAINS_CONTENT, opts); walk(dm); for (const p of dm.pages) walk(resolveDomainView(p, chart, DOMAINS_CONTENT, opts)); });
  T(() => resolveBlueprint(chart, pos, opts)); T(() => resolveChapters(chart, pos, opts)); T(() => resolveStars(chart, opts)); T(() => resolveEnergyChapters(chart, pos, opts));
  T(() => resolveAlmanac(chart, { kind: 'hub', date: '2026-12-03', hourUnknown: hu, birthDate: bd }));
  for (let k = 0; k < 6; k++) { const date = iso(new Date(Date.UTC(2025, 0, 1) + Math.floor(rnd() * 3 * 365) * 86400000)); T(() => resolveAlmanac(chart, { kind: 'day', date, hourUnknown: hu, birthDate: bd })); if (k < 3) { T(() => resolveAlmanac(chart, { kind: 'month', date, hourUnknown: hu, birthDate: bd })); T(() => resolveAlmanac(chart, { kind: 'year', date, hourUnknown: hu, birthDate: bd })); } }
  for (const [date, lived] of [['2025-06-15', true], ['2026-06-15', false], ['2027-06-15', false]]) for (const tier of ['free', 'seeker', 'advisor']) T(() => resolveYear(chart, { date, lived, hourUnknown: hu, birthDate: bd, tier }));
  if (prev) T(() => computeCompatibility(chart.dayMaster, prev.dayMaster)); prev = chart;
}
const hay = [...seen].join('\u0001');
const codemap = JSON.parse(fs.readFileSync(OUT + 'codemap.json', 'utf8'));
const WORD = /[A-Za-z0-9'’%]+/g; const wc = (s) => (s.match(WORD) || []).length;
const probe = (s) => { const segs = s.split(/\{[^}]*\}|\|/).map((x) => x.trim()).filter((x) => x.length >= 14); if (!segs.length) return null; const seg = segs.sort((a, b) => b.length - a.length)[0]; return seg.slice(0, 60); };
const F = {};
const leaves = (v, cb) => { if (typeof v === 'string') cb(v); else if (Array.isArray(v)) v.forEach((x) => leaves(x, cb)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!['dim', 'echo_of', 'door', 'face', 'god', 'key', 'persona'].includes(k)) leaves(x, cb); }); };
for (const e of codemap) for (const [field, v] of Object.entries(e.fields)) {
  const subfields = (e.axis === 'TEMPLATED' && field === 'units') ? null : (v && typeof v === 'object' && !Array.isArray(v) && ['mechanism', 'function', 'carry', 'carry_yin', 'mechanism_yin', 'fn_reading', 'edge', 'ladder'].includes(field)) ? Object.keys(v) : null;
  const run = (name, val) => leaves(val, (s) => { if (wc(s) < 4) return; const p = probe(s); if (!p) return; const f = (F[name] ||= { units: 0, words: 0, reached: 0 }); f.units++; f.words += wc(s); if (hay.includes(p)) f.reached++; });
  if (e.axis === 'TEMPLATED' && field === 'units') { for (const [k, s] of Object.entries(v)) { const head = k.split(' · ')[0].split(' ')[0]; const tail = (k.split(' · ')[1] || '').split('.')[0]; run(`${e.name}.units ${head} ${tail}`, s); } }
  else if (subfields) for (const sf of subfields) run(`${e.axis}.${field}.${sf}`, v[sf]);
  else run(`${e.axis === 'TEMPLATED' ? e.name : e.axis}.${field}`, v);
}
fs.writeFileSync(OUT + 'reach.json', JSON.stringify({ charts: N, strings: seen.size, fields: F }, null, 1));
console.log('charts', N, 'distinct strings in the models', seen.size);
const rows = Object.entries(F).sort((a, b) => (a[1].reached / a[1].units) - (b[1].reached / b[1].units));
for (const [k, f] of rows) if (f.reached / f.units < 0.5) console.log(`${k.padEnd(52)} units ${String(f.units).padStart(5)} words ${String(f.words).padStart(6)} reached ${String(f.reached).padStart(5)} (${(f.reached * 100 / f.units).toFixed(0)}%)`);
const tot = Object.values(F).reduce((a, f) => ({ u: a.u + f.units, r: a.r + f.reached, w: a.w + f.words }), { u: 0, r: 0, w: 0 }); console.log('TOTAL code-mapped units probed', tot.u, 'reached', tot.r, 'words', tot.w);
