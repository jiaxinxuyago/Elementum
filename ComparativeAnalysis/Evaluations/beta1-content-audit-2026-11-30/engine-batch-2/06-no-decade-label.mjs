// Item 6 (RB-003, live at once): "no decade of yours brings it" was printed when the character's decade starts after 75
// (the reading window, DEC_MAX). The Blueprint now looks at every decade the engine computes before it says none brings
// it: the MISSING label reads the existing dated form ("it arrives with your decade …"), and the rescue reads its existing
// form for decades still to come ("… in a later decade", the label naming the decade) where it read the .none form.
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
for (const [id, birth] of [
  ['B014 re-score', { year: 1978, month: 12, day: 26, hour: 18, gender: 'female' }],
  ['B095 re-score', { year: 2000, month: 12, day: 8, hour: 23, gender: 'male' }],
  ['B060 re-score', { year: 1963, month: 6, day: 23, hour: 21, gender: 'male' }],
  ['rescue .none (建禄 unchecked, its Artisan decade from 85)', { year: 1979, month: 12, day: 22, hour: 9, gender: 'female' }],
  ['rescue .none (正官 strained by the Virtuoso, its Sage decade from 77)', { year: 1977, month: 1, day: 27, hour: 12, gender: 'female' }],
]) {
  const r = reader(birth, false, { today: null }); const B = resolveBlueprint(r.chart, r.positions, r.opts);
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender} · ${r.pillars} · ${B.title}`);
  console.log(`  decades: ${r.chart.luckPillars.map((l) => `${l.startYear}(${l.startAge}) ${l.stemTenGod?.zh}`).join(' · ')}`);
  for (const m of B.runs.missing) console.log(`  MISSING ${m.label}`);
  const x = B.structure.rescue; if (x) console.log(`  WHAT PROTECTS IT · ${x.label}\n    ${x.key}: ${x.text}`);
}
