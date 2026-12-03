// ST-3 (the Empty Seat note): one chart's Stars cards as text, for the before and after in st3-T001.before.txt / .after.txt.
//   node st3_dump.mjs 1967 9 7 16 male
import { calculateBaziChart } from '../../../../Elementum_App/src/engine/calculator.js';
import { buildEnergyChart } from '../../../../Elementum_App/src/engine/buildEnergyChart.js';
import { buildJourneyModel } from '../../../../Elementum_App/src/components/journey/journeyData.js';
import { STEM_CARD_DATA } from '../../../../Elementum_App/src/content/index.js';
import { resolveStars } from '../../../../Elementum_App/src/components/reading/depthResolve.js';
const [y, mo, d, h, gender] = process.argv.slice(2);
const chart = calculateBaziChart({ location: 'Beijing', year: +y, month: +mo, day: +d, hour: +h, gender }); const ec = buildEnergyChart(chart);
const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
const S = resolveStars(chart, { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01' });
for (const [h2, list] of [['GUESTS WHO HELP', S.help], ['GUESTS WHO TEST', S.test]]) { console.log(h2);
  for (const s of list) { console.log(`  ${s.en} · ${s.where}\n    ${s.line.text}`);
    for (const r of s.readings) { console.log(`    ${r.label ? `[${r.label}] ` : ''}(${r.gate}, ${r.tense}) ${r.text}`); if (r.emptyNote) console.log(`      NOTE: ${r.emptyNote.text}   <${r.emptyNote.key.split(' · ')[1]}>`); } } }
