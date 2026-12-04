// DOM-7 item 2 (B-001 with B-010 to B-012; RB-002): part 4 of the Blueprint printed a pairing the STATE above it already
// names as its cure (官杀化印, 伤官配印: 杀印相生, 官印相生, 伤官配印 again), and pairings the state overrules
// (食神制杀 beside 食逢枭就杀, 财官相生 beside a strained officer, 枭神夺食 with the Alchemist only inside a branch).
// With the switch on those pairings are not printed. The rescore pages (B029 to B111) and the first audit's (B074, B095, B017).
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
for (const [id, birth, hu] of [
  ['B029', { year: 2003, month: 9, day: 19, hour: 16, gender: 'female' }],
  ['B066', { year: 1995, month: 2, day: 27, hour: 10, gender: 'male' }],
  ['B075', { year: 1989, month: 9, day: 11, hour: 12, gender: 'female' }],
  ['B090', { year: 1976, month: 11, day: 12, hour: 3, gender: 'female' }],
  ['B111', { year: 2007, month: 1, day: 28, hour: 1, gender: 'male' }, true],
  ['B074 (first audit; B-010)', { year: 1958, month: 2, day: 3, hour: 10, gender: 'female' }],
  ['B095 (first audit; B-011)', { year: 1977, month: 7, day: 12, hour: 4, gender: 'female' }],
  ['B017 (B-012, RB-009)', { year: 1998, month: 5, day: 19, hour: 19, gender: 'female' }],
]) {
  const r = reader(birth, !!hu, { today: null });
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender}${hu ? ' · no birth hour' : ''} · ${r.pillars}`);
  for (const dom7 of [false, true]) {
    const B = resolveBlueprint(r.chart, r.positions, { ...r.opts, dom7 });
    if (!dom7) console.log(`  ${B.title} · ${B.structure.statusLabel} ${B.structure.status.key}\n    "${B.structure.status.text}"`);
    console.log(`  -- switch ${dom7 ? 'ON (dev site)' : 'OFF (elementum.life)'} · pairings: ${B.pairs.pairs.map((p) => p.label).join(' | ') || 'none'}`);
  }
}
