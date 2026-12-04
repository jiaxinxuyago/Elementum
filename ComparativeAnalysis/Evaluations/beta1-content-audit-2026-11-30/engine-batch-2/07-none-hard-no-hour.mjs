// Item 7 (RB-006): bond.none_hard says "the four chapters of your chart" to a reader with no birth hour, who has three.
// STOPPED, no app change: the station holds one live form of the line (the four chapters), and the form that held without
// the hour ("because nothing your chart shows pulls hard against the rest", BB-23) was retired to __ore on 2026-12-03 by
// the Domains rewrite batch (B-022). A no-hour line has to be written (owner's sample-first method).
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
for (const [id, birth] of [
  ['B016', { year: 1982, month: 1, day: 13, hour: 16, gender: 'male' }],
  ['B022', { year: 1973, month: 9, day: 24, hour: 13, gender: 'male' }],
  ['B048', { year: 1998, month: 7, day: 18, hour: 0, gender: 'male' }],
]) {
  const r = reader(birth, true, { today: null }); const B = resolveBlueprint(r.chart, r.positions, r.opts);
  console.log(`${id} · born ${iso(birth)}, no birth hour · ${r.pillars} · ${B.pairs.noneHard ? `${B.pairs.noneHard.key}: ${B.pairs.noneHard.text}` : 'a hard bond prints'}`);
}
