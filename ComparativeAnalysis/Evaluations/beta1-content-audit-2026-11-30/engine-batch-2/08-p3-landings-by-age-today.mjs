// Item 8 (Life Chapters R4-001, R2-002, R3-002; ruling P-3, live at once): a year's landing chose its child line by the
// reader's age in that year, so a reader of 12 read an adult landing (a partner, a workplace) for the year they turn 16.
// P-3 is about what a reader under 16 sees: the child line (.early) is now chosen by the reader's age today. Where no
// child line is written for that landing, a reader under 16 sees no landing, as before for a year lived under 16.
import { reader, imp, iso, resolvePositions } from './_lib.mjs';
const { resolveEnergyChapters } = await imp('components/reading/chaptersResolve.js');
const cut = (t) => (t && t.length > 120 ? `${t.slice(0, 120)}…` : t);
for (const [id, birth] of [
  ['a reader of 14 (golden P-3 chart)', { year: 2012, month: 4, day: 12, hour: 9, gender: 'female' }],
  ['a reader of 12', { year: 2014, month: 6, day: 30, hour: 8, gender: 'male' }],
  ['control: a reader of 31 (the golden chart)', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }],
]) {
  const r = reader(birth); const L = resolveEnergyChapters(r.chart, resolvePositions(r.chart, false), r.opts);
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender} · ${r.pillars} · age ${L.age}`);
  for (const y of L.years) console.log(`  ${y.year} (age ${L.age + y.year - L.years[0].year}) · ${y.land ? `${y.land.label} · ${y.land.key.split('· ')[1]}\n      ${cut(y.land.text)}` : 'no landing'}`);
}
