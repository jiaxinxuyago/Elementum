// Life Chapters re-score resolver changes (2026-12-04): prints what the resolvers read for one chart, as text, so the
// before (the code at HEAD) and the after can be laid side by side. node dump.mjs <y> <m> <d> <h> <gender> [--scan]
import { calculateBaziChart } from '../../../../../../Elementum_App/src/engine/calculator.js';
import { buildEnergyChart } from '../../../../../../Elementum_App/src/engine/buildEnergyChart.js';
import { buildJourneyModel } from '../../../../../../Elementum_App/src/components/journey/journeyData.js';
import { STEM_CARD_DATA } from '../../../../../../Elementum_App/src/content/index.js';
import { resolvePositions } from '../../../../../../Elementum_App/src/components/reading/positionsResolve.js';
import { resolveEnergyChapters } from '../../../../../../Elementum_App/src/components/reading/chaptersResolve.js';
import { resolveAlmanac } from '../../../../../../Elementum_App/src/components/dashboard/almanac/almanacResolve.js';
const page = (birth) => {
  const chart = calculateBaziChart({ location: 'Beijing', ...birth, hourUnknown: false }); const ec = buildEnergyChart(chart);
  const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  const opts = { hourUnknown: false, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01' };
  const bd = `${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')}`;
  return { chart, L: resolveEnergyChapters(chart, resolvePositions(chart, false), opts), Y: () => resolveAlmanac(chart, { kind: 'year', date: '2026-12-01', birthDate: bd }) };
};
const sk = (u) => (u ? u.key.replace(/^(ENERGY |TEMPLATED tpl_\w+ · )/, '') : '-');
const show = (birth) => {
  const { L, Y } = page(birth); const out = [`${birth.year}-${birth.month}-${birth.day} ${birth.hour}h ${birth.gender}, aged ${L.age}`];
  for (const c of L.chapters) {
    out.push(`${c.short} (${c.status})${c.closed ? ' closed' : ''}`);
    if (c.closed) continue;
    out.push(`  THE ENERGY  ${sk(c.energyU)}: ${c.energyU.text}`);
    out.push(`  WHERE IT LANDS  ${c.lines.length ? c.lines.map((x) => `${x.domain} (${sk(x)})`).join(', ') : '(no domain lines)'}`);
    for (const x of c.lines) out.push(`    ${x.text}`);
    out.push(`  WORKING WITH IT  ${c.manual ? `${sk(c.manual)}: ${c.manual.text}` : '(none)'}`);
    for (const d of c.decades) out.push(`  decade from ${d.startAge} (${d.tense})  ${sk(d)}${d.favours ? `  chips: ${d.favours.map((f) => f.domain).join(', ')}` : ''}`);
  }
  out.push('Years');
  for (const y of L.years) out.push(`  ${y.year}  ${sk(y)}: ${y.text}${y.land ? `\n        landing ${sk(y.land)}: ${y.land.text}` : ''}`);
  const yp = Y(); out.push(`Your Almanac, Year page (2026)\n  ${sk(yp.line)}: ${yp.line.text}`);
  return out.join('\n');
};
const a = process.argv.slice(2);
if (a[0] === '--scan') { // readers from 65: a current Late Chapter that picks Career, or a current decade from 65 with a Career chip
  for (let y = 1940; y <= 1961; y++) for (const m of [1, 3, 5, 7, 9, 11]) for (const d of [4, 18]) {
    const { L } = page({ year: y, month: m, day: d, hour: 9, gender: 'female' }); if (L.age < 65) continue;
    const h = L.chapters.find((c) => c.key === 'hour' && c.status === 'now');
    const line = h?.lines.some((x) => x.domain === 'Career'); const chip = L.chapters.some((c) => c.decades.some((dd) => dd.startAge >= 65 && dd.favours?.some((f) => f.domain === 'Career')));
    if (line || chip) console.log(y, m, d, L.age, line ? 'line' : '', chip ? 'chip' : '');
  }
} else console.log(show({ year: +a[0], month: +a[1], day: +a[2], hour: +a[3], gender: a[4] || 'female' }));
