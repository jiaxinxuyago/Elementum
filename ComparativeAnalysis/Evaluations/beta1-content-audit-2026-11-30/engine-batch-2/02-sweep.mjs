// Sweep for item 2: over 1,500 charts (the audit page builder's random births), which pairings the switch holds back, by structure state.
import { reader, imp } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
let sd = 20261204; const rnd = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648);
const tally = {}; let pages = 0; let changed = 0;
for (let i = 0; i < 1500; i++) {
  const b = { year: 1958 + Math.floor(rnd() * 50), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), gender: rnd() < 0.5 ? 'male' : 'female' };
  const r = reader(b, false, { today: null }); pages++;
  const off = resolveBlueprint(r.chart, r.positions, { ...r.opts, dom7: false }); const on = resolveBlueprint(r.chart, r.positions, { ...r.opts, dom7: true });
  const a = off.pairs.pairs.map((p) => p.label.split(' · ')[1]); const c = on.pairs.pairs.map((p) => p.label.split(' · ')[1]);
  if (a.join() !== c.join()) changed++;
  for (const x of a.filter((y) => !c.includes(y))) { const k = `${x} held · ${off.structure.status.key.replace(/^STRUCTURE /, '')}`; tally[k] = (tally[k] || 0) + 1; }
  for (const x of c.filter((y) => !a.includes(y))) { const k = `${x} NEW · ${off.structure.status.key.replace(/^STRUCTURE /, '')}`; tally[k] = (tally[k] || 0) + 1; }
}
console.log(`${changed} of ${pages} Blueprint pages change their pairings with the switch on`);
for (const [k, n] of Object.entries(tally).sort((x, y) => y[1] - x[1])) console.log(`  ${n}\t${k}`);
