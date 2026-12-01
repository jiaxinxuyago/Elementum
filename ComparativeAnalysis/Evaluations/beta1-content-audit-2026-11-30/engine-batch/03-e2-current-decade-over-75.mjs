// E-2 (life-chapters E1): a reader of 76 or over keeps the current decade on Life Chapters.
// The claim line names it, so the chapter must show it. Charts L100 and L106 of the audit.
import { reader, imp } from './_lib.mjs';
const { resolveEnergyChapters } = await imp('components/reading/chaptersResolve.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const show = (label, birth, hu = false) => {
  const { chart, opts, pillars } = reader(birth, hu);
  const L = resolveEnergyChapters(chart, resolvePositions(chart, hu), opts);
  console.log(`\n${label} · ${pillars} · age ${L.age}`);
  console.log('  claim:', L.claim?.text ?? L.claim);
  console.log('  decade strip:', L.strip.map((s) => `${s.startAge}${s.now ? '(now)' : ''}`).join(' '));
  for (const c of L.chapters) for (const d of c.decades || []) if (d.tense === 'now' || d.startAge >= 66) console.log(`  ${c.key} chapter · decade from age ${d.startAge} · ${d.tense} · ${d.el} ${d.fn}\n      [${d.key}] ${d.text}`);
  const now = L.chapters.flatMap((c) => c.decades || []).find((d) => d.tense === 'now');
  console.log('  current decade shown:', now ? 'yes' : 'NO');
};
show('L100 born 1946-02-17 03h', { year: 1946, month: 2, day: 17, hour: 3 });
show('L106 born 1949-11-20 21h', { year: 1949, month: 11, day: 20, hour: 21 });
show('aged 88, born 1938-03-05 10h (a lived decade past 75 as well)', { year: 1938, month: 3, day: 5, hour: 10 });
