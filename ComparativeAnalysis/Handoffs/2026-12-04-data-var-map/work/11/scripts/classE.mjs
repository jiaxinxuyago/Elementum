process.env.TZ = 'UTC'; const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js'); const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js'); const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js'); const { resolveChapters } = await import(A + 'src/components/reading/depthResolve.js');
for (const [y, mo, d] of [[1966, 11, 3], [1983, 7, 26]]) for (const g of ['male', 'female']) { const chart = calculateBaziChart({ year: y, month: mo, day: d, hour: 12, location: 'Beijing', gender: g });
  const ec = buildEnergyChart(chart); const m = jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  const opts = { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: '2026-12-04' };
  const ch = resolveChapters(chart, resolvePositions(chart, false), opts); const found = []; const walk = (v) => { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) return v.forEach(walk); if (typeof v.key === 'string' && /ground\.matches\.grow\.lived\.b/.test(v.key)) found.push(v.draft ? 'draft' : 'written'); for (const k of Object.keys(v)) if (k !== 'chart') walk(v[k]); }; walk(ch);
  console.log(y, mo, d, g, 'ground.matches.grow.lived.b:', found.join(',') || 'not drawn'); }
