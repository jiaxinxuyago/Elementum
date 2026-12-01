// ST-6 (stars STAR-A10 option A): under "by year" one row per guest with every year in its label, and one
// Empty Seat chip (one card) when it visits this decade and the next. No new text.
import { reader, imp } from './_lib.mjs';
const { resolveStars } = await imp('components/reading/depthResolve.js');
export const stars = (birth, hu = false) => { const { chart, opts, pillars } = reader(birth, hu); return { S: resolveStars(chart, opts), pillars }; };
const show = (label, birth) => {
  const { S, pillars } = stars(birth);
  console.log(`\n${label} · ${pillars} · age ${S.age}`);
  console.log('  Guests on their way, by decade (one card each; the hub tile shows the first two as chips):');
  for (const a of S.arriving) console.log(`    [chip] ${a.en} · ${a.decade.startYear}–${a.decade.endYear}\n      ${a.where}\n      <${a.reading.key}> ${a.reading.text}`);
  console.log('  By year:');
  for (const y of S.yearStars) console.log(`    ${y.label ?? `${y.year} · ${y.en}`}\n      <${y.reading.key}> ${y.reading.text}`);
};
if (process.argv[1].endsWith('08-st6-one-row-per-guest.mjs')) {
  show('a guest in two of the five years, the Empty Seat in two decades running', { year: 1977, month: 5, day: 9, hour: 10 });
  show('control: the golden chart', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' });
}
