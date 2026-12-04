// Domains corrective batch resolver change (2026-12-04, re-score rule 6, RD-003): prints each Domains page's notes for one
// chart, as text, with the page view (resolveDomainView) the app shows. node dump.mjs <y> <m> <d> <h> <gender> [--before]
// --before reads the code at HEAD before the change (domainsResolve.before.js, a copy made beside the resolver for the run).
import { calculateBaziChart } from '../../../../../../Elementum_App/src/engine/calculator.js';
import { buildEnergyChart } from '../../../../../../Elementum_App/src/engine/buildEnergyChart.js';
import { buildJourneyModel } from '../../../../../../Elementum_App/src/components/journey/journeyData.js';
import { STEM_CARD_DATA } from '../../../../../../Elementum_App/src/content/index.js';
import { resolvePositions } from '../../../../../../Elementum_App/src/components/reading/positionsResolve.js';
import { resolveDomainView } from '../../../../../../Elementum_App/src/components/reading/depthResolve.js';
import { DOMAINS_CONTENT } from '../../../../../../Elementum_App/src/content/domains.js';
const before = process.argv.includes('--before');
const { resolveDomains } = await import(before ? '../../../../../../Elementum_App/src/components/reading/domainsResolve.before.js' : '../../../../../../Elementum_App/src/components/reading/domainsResolve.js');
const [y, m, d, h, gender] = process.argv.slice(2);
const birth = { year: +y, month: +m, day: +d, hour: +h, gender, location: 'Beijing', hourUnknown: false };
const chart = calculateBaziChart(birth); const ec = buildEnergyChart(chart);
const mo = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
const opts = { hourUnknown: false, condition: mo.condition, roles: Object.fromEntries(Object.entries(mo.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01' };
const dm = resolveDomains(chart, resolvePositions(chart, false), DOMAINS_CONTENT, opts);
const out = [`${y}-${m}-${d} ${h}h ${gender}, aged ${dm.age} (${before ? 'before: the code at HEAD' : 'after'})`];
for (const p of dm.pages) {
  const v = resolveDomainView(p, chart, DOMAINS_CONTENT, opts);
  out.push(`${p.domain} · ${p.count}`);
  for (const n of v.notes) out.push(`  note: ${n}`);
  if (!v.notes.length) out.push('  (no note)');
}
console.log(out.join('\n'));
