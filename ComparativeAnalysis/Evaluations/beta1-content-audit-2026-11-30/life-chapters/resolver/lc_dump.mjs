// Life Chapters rewrite batch (2026-12-03), the resolver half: one chart's Life Chapters page as text (the sections
// pages.mjs --surface chapters reads, with each unit's key), for the before and after files in this folder.
//   node lc_dump.mjs 2012 4 12 9 female            the page
//   node lc_dump.mjs --almanac 2012 4 12 9 female  Your Almanac's Year page landing for 2026 as well
import { calculateBaziChart } from '../../../../../Elementum_App/src/engine/calculator.js';
import { buildEnergyChart } from '../../../../../Elementum_App/src/engine/buildEnergyChart.js';
import { buildJourneyModel } from '../../../../../Elementum_App/src/components/journey/journeyData.js';
import { STEM_CARD_DATA } from '../../../../../Elementum_App/src/content/index.js';
import { resolvePositions } from '../../../../../Elementum_App/src/components/reading/positionsResolve.js';
import { resolveEnergyChapters } from '../../../../../Elementum_App/src/components/reading/chaptersResolve.js';
const args = process.argv.slice(2); const ALM = args[0] === '--almanac'; if (ALM) args.shift();
const [y, mo, d, h, gender] = args;
const chart = calculateBaziChart({ location: 'Beijing', year: +y, month: +mo, day: +d, hour: +h, gender }); const ec = buildEnergyChart(chart);
const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
const L = resolveEnergyChapters(chart, resolvePositions(chart, false), { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026 });
const short = (k) => k.replace(/^(ENERGY |TEMPLATED tpl_\w+ · )/, '');
const say = (head, u) => console.log(`${head}\n    ${u.text}   <${short(u.key)}>`);
console.log(`born ${y}-${mo}-${d} ${h}:00 ${gender} · age ${L.age} · ${L.claim.text}`);
for (const c of L.chapters) {
  console.log(`\n${c.name} · ${c.status}${c.energy ? ` · ${c.energy.el}, ${c.energy.fn}, ${c.energy.dir}` : ' · closed'}`);
  if (c.groundU) say(`  UNDERNEATH · ${c.energy.ground.el}`, c.groundU);
  for (const x of c.decades) { say(`  DECADE · ${x.label} · ${x.tense}`, x); if (x.ground) say(`  DECADE · UNDERNEATH · ${x.groundEl}`, x.ground); }
}
console.log('');
for (const yr of L.years) { say(`YEAR ${yr.year} · age ${L.age + yr.year - L.years[0].year} · ${yr.el}, ${yr.fn}, ${yr.state}`, yr); if (yr.land) say(`  LANDS · ${yr.land.label}`, yr.land); else console.log('  LANDS · (no landing shown)'); }
if (ALM) {
  const { resolveAlmanac } = await import('../../../../../Elementum_App/src/components/dashboard/almanac/almanacResolve.js');
  const bd = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const r = resolveAlmanac(chart, { kind: 'year', date: '2026-12-01', birthDate: bd });
  console.log(`\nYOUR ALMANAC · Year page 2026 · age ${r.age} · lead ${r.lead?.key}`);
  const walk = (o, p = '') => { if (!o || typeof o !== 'object') return; if (typeof o.key === 'string' && /land\.year|year_bond/.test(o.key) && typeof o.text === 'string') console.log(`    ${o.text}   <${short(o.key)}> at ${p}`); for (const [k, v] of Object.entries(o)) walk(v, p ? `${p}.${k}` : k); };
  walk(r);
}
