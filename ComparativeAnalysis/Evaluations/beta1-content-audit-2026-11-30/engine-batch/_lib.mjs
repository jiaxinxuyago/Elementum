// Shared helper for the engine-batch before/after scripts (Beta 1 content audit, 2026-12-01).
// Each NN-*.mjs prints one chart through the app's own resolvers. Run it before the fix
// (> NN-*.before.txt) and after (> NN-*.after.txt); nothing here edits the app.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const APP = path.resolve(HERE, '../../../../Elementum_App/src');
export const imp = (p) => import(path.join(APP, p));
const { calculateBaziChart } = await imp('engine/calculator.js');
const { buildEnergyChart } = await imp('engine/buildEnergyChart.js');
const { buildJourneyModel } = await imp('components/journey/journeyData.js');
const { STEM_CARD_DATA } = await imp('content/index.js');

/** birth = { year, month, day, hour, gender }; hu = hour unknown (the app passes it to the calculator too). */
export function reader(birth, hu = false, extra = {}) {
  const chart = calculateBaziChart({ location: 'Beijing', gender: 'female', ...birth, hourUnknown: hu });
  const ec = buildEnergyChart(chart);
  const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01', ...extra };
  const p = chart.pillars;
  const pillars = ['year', 'month', 'day', 'hour'].map((g) => `${p[g].stem}${p[g].branch}`).join(' ');
  return { chart, ec, m, opts, pillars };
}
