// DOM-4 (domains DOM-B4 option A): the seat card hides "The body." line on a seat that rules Health,
// because the card's Health paragraph already says it. The condition lives in the seat card (JourneyStage.jsx);
// this prints what the card's rule gives for each seat of one chart, and counts the seats over the corpus.
// SHOW mirrors the card: before the fix `!!p.healthLine`, after it `!!p.healthLine && !p.domainReadings?.Health`.
import { reader, imp } from './_lib.mjs';
import fs from 'node:fs'; import path from 'node:path';
const { APP } = await import('./_lib.mjs');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const { POSITION_READINGS } = await imp('content/positions.js');
const src = fs.readFileSync(path.join(APP, 'components/journey/JourneyStage.jsx'), 'utf8');
const fixed = /p\.healthLine && !p\.domainReadings\?\.Health/.test(src);
const SHOW = (p) => !!p.healthLine && !(fixed && p.domainReadings?.Health);
console.log(`seat card condition in JourneyStage.jsx: ${fixed ? 'p.healthLine && !p.domainReadings?.Health' : 'p.healthLine'}`);
const all = Object.entries(POSITION_READINGS);
const rulesHealth = all.filter(([, r]) => r.domain_readings?.Health);
console.log(`seats in the corpus: ${all.length} · with a health line: ${all.filter(([, r]) => r.health_line).length} · ruling Health (a Health paragraph on the card): ${rulesHealth.length} · domains list and paragraph agree: ${all.every(([, r]) => (r.domains || []).includes('Health') === !!r.domain_readings?.Health)}`);
const { chart, pillars } = reader({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' });
console.log(`\ngolden chart 1995-04-29 18h · ${pillars}`);
for (const p of resolvePositions(chart, false)) {
  console.log(`  ${p.term} (${p.id}) · rules ${p.domains.join(', ')}`);
  if (p.domainReadings?.Health) console.log(`      Health. ${p.domainReadings.Health}`);
  console.log(`      The body. ${SHOW(p) ? p.healthLine : '(hidden: the Health paragraph above carries it)'}`);
}
