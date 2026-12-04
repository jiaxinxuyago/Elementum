// DOM-7 item 4 (B-005 with B-023): an idle self structure (建禄, 月劫, 月刃 with nothing to use the strength on) was offered
// only officer decades as its remedy, and 财多身弱 only seal decades. With the switch on, idle takes the nearest decade of
// officer, wealth or output and names which it is (子平真诠 论建禄月劫: 禄劫 with no 财官 uses 食伤), and heavywealth
// takes peer decades as well as seal decades (子平真诠 论财, 滴天髓: 财多身弱 is helped by 比劫), the label naming them.
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
for (const [id, birth, hu] of [
  ['B138 first audit (建禄, idle)', { year: 1988, month: 5, day: 3, hour: 9, gender: 'male' }],
  ['B157 first audit (月刃, idle: held, the question is open, so it reads as before in both states)', { year: 1982, month: 7, day: 4, hour: 8, gender: 'female' }],
  ['B016 (正财, heavywealth; B-023)', { year: 1982, month: 1, day: 13, hour: 16, gender: 'male' }, true],
]) {
  const r = reader(birth, !!hu, { today: null });
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender}${hu ? ' · no birth hour' : ''} · ${r.pillars}`);
  console.log(`  decades: ${r.chart.luckPillars.map((l) => `${l.startYear}(${l.startAge}) ${l.stemTenGod?.zh}`).join(' · ')}`);
  for (const dom7 of [false, true]) {
    const B = resolveBlueprint(r.chart, r.positions, { ...r.opts, dom7 });
    if (!dom7) console.log(`  ${B.title} · ${B.structure.statusLabel} ${B.structure.status.key}`);
    const x = B.structure.rescue;
    console.log(`  -- switch ${dom7 ? 'ON (dev site)' : 'OFF (elementum.life)'}\n     ${x ? `${x.label}\n     ${x.key}: ${x.text}` : 'no rescue'}`);
  }
}
