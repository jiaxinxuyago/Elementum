process.env.TZ = 'UTC';
const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { resolveStars } = await import(A + 'src/components/reading/depthResolve.js');
const TODAY = '2026-12-04';
const seen = new Map();
for (const y of [1900, 1902, 1905, 1906, 1907, 1930]) for (const mo of [1, 6, 11, 12]) for (const h of [3, 12, 21]) {
  const chart = calculateBaziChart({ year: y, month: mo, day: 5, hour: h, location: 'Beijing', gender: 'female' });
  const ec = buildEnergyChart(chart); const m = jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  const opts = { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY };
  const st = resolveStars(chart, opts);
  const walk = (v) => { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) return v.forEach(walk); if (typeof v.key === 'string' && /reading\.hour\./.test(v.key)) { const k = `${y}|${v.key.split(' · ')[1]}|${v.draft ? 'draft' : 'written'}`; seen.set(k, (seen.get(k) || 0) + 1); if (/lived/.test(v.key) && seen.get(k) === 1 && y === 1902) console.log('  e.g.', y, mo, h, v.key, '=>', v.text.slice(0, 90)); } for (const k of Object.keys(v)) if (k !== 'chart') walk(v[k]); };
  walk(st);
}
for (const [k, n] of [...seen].sort()) console.log(k, n);
