// E-1 (stars E-02): with the hour unknown, a guest that sits only on the unread hour pillar
// must still arrive with a decade or a year. Chart C03 of the derivation: 1992-05-25, hour unknown.
import { reader, imp } from './_lib.mjs';
const { resolveStars } = await imp('components/reading/depthResolve.js');
const { resolveEnergyChapters } = await imp('components/reading/chaptersResolve.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const { starsOf, arrivingStars } = await imp('engine/depth/stars.js');
const { chart, opts, pillars } = reader({ year: 1992, month: 5, day: 25, hour: 12 }, true);
console.log(`1992-05-25, hour unknown · ${pillars} (hour pillar is not read)`);
console.log('natal cards (starsOf, hour not read):', starsOf(chart, { hourUnknown: true }).map((s) => `${s.zh}@${s.gate}`).join(' '));
console.log('stars only on the unread hour pillar:', starsOf(chart).filter((s) => s.gate === 'hour').map((s) => s.zh).join(' ') || 'none');
console.log('engine, 2026 丙午, as each caller calls it:', arrivingStars(chart, { stem: '丙', branch: '午' }, { hourUnknown: true }).map((s) => `${s.zh}${s.natal ? '(natal)' : ''}`).join(' '));
const S = resolveStars(chart, opts);
console.log('\nStars page');
console.log('  claim:', S.claim.text);
console.log('  decade guests:', S.arriving.map((a) => `${a.en} · ${a.where}`).join(' | ') || 'none');
console.log('  year guests:', S.yearStars.map((y) => `${y.year} ${y.en}`).join(' | ') || 'none');
if (resolvePositions) {
  const L = resolveEnergyChapters(chart, resolvePositions(chart, true), opts);
  console.log('\nLife Chapters, the years');
  for (const y of L.years || []) console.log(`  ${y.year}: ${y.stars.map((s) => s.en).join(', ') || 'no guest'}`);
}
