// DOM-7 item 1 (D-001, RD-005): two seats in one gate. "How you are" reads the lead seat (the highest-ranked opened seat)
// while the joined gate block read the first seat's beat. With the switch on, the joined block reads the lead seat's beat.
// Pages D074 (Wealth), D235 (Career), D158 (Career) of the re-score.
import { reader, imp, iso } from './_lib.mjs';
const { resolveDomains } = await imp('components/reading/domainsResolve.js');
const { resolveDomainView } = await imp('components/reading/depthResolve.js');
const { DOMAINS_CONTENT } = await imp('content/domains.js');
const cut = (t) => (t && t.length > 170 ? `${t.slice(0, 170)}…` : t);
for (const [id, birth, domain] of [
  ['D074', { year: 1993, month: 11, day: 4, hour: 21, gender: 'female' }, 'Wealth'],
  ['D235', { year: 1967, month: 2, day: 2, hour: 3, gender: 'male' }, 'Career'],
  ['D158', { year: 1958, month: 5, day: 23, hour: 9, gender: 'female' }, 'Career'],
]) {
  const r = reader(birth, false, { today: null }); // the audit pages read the age on the day they were built, as the app does
  const page = resolveDomains(r.chart, r.positions, DOMAINS_CONTENT, r.opts).pages.find((p) => p.domain === domain);
  console.log(`\n══ ${id} · ${domain} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender} · ${r.pillars}`);
  console.log(`  How you are (${page.howSrc}): ${cut(page.how)}`);
  for (const dom7 of [false, true]) {
    const v = resolveDomainView(page, r.chart, DOMAINS_CONTENT, { ...r.opts, dom7 });
    console.log(`  -- switch ${dom7 ? 'ON (dev site)' : 'OFF (elementum.life)'}`);
    for (const b of v.blocks.filter((x) => x.kind === 'seat' && x.count > 1)) console.log(`     ${b.name} · ${b.src}\n       ${cut(b.text)}`);
  }
}
