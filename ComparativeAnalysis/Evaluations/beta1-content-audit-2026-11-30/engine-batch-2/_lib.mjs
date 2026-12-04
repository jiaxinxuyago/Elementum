// Shared helper for the engine-batch-2 before/after scripts (Beta 1 content audit, DOM-7 and three plain bugs, 2026-12-04).
// Each NN-*.mjs prints one chart through the app's own resolvers. Nothing here edits the app.
// The DOM-7 switch: each script prints the page twice, with { dom7: false } (elementum.life today) and { dom7: true }
// (the dev site). Before the fix both read the same.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
process.env.TZ = 'Asia/Shanghai';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const APP = path.resolve(HERE, '../../../../Elementum_App/src');
export const imp = (p) => import(path.join(APP, p));
const { calculateBaziChart } = await imp('engine/calculator.js');
const { buildEnergyChart } = await imp('engine/buildEnergyChart.js');
const { buildJourneyModel } = await imp('components/journey/journeyData.js');
const { STEM_CARD_DATA } = await imp('content/index.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
export { resolvePositions };

/** birth = { year, month, day, hour, gender }; hu = hour unknown (the app passes it to the calculator too). */
export function reader(birth, hu = false, extra = {}) {
  const chart = calculateBaziChart({ location: 'Beijing', gender: 'female', ...birth, hourUnknown: hu });
  const ec = buildEnergyChart(chart);
  const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-04', ...extra };
  const p = chart.pillars;
  const pillars = ['year', 'month', 'day', 'hour'].map((g) => (hu && g === 'hour' ? '··' : `${p[g].stem}${p[g].branch}`)).join(' ');
  return { chart, ec, m, opts, pillars, positions: resolvePositions(chart, hu) };
}
export const iso = (b) => `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')}`;
