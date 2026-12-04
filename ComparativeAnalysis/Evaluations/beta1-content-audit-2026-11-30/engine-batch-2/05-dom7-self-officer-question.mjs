// DOM-7 item 5 (B-006): STOPPED, nothing changed in the app. 建禄, 月劫 and 月刃 read "formed" on the officer path as soon
// as an officer is present and never test 伤官见官. This script prints the two test charts and what each reading of the
// report's rule would give, so the owner can choose. Then a sweep: how many charts the choice touches.
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
const { getTenGod } = await imp('engine/calculator.js');
const G = ['year', 'month', 'day', 'hour'];
const stems = (r, hu) => G.filter((g) => g !== 'day' && !(hu && g === 'hour')).map((g) => `${g} ${r.chart.pillars[g].stem} ${getTenGod(r.chart.pillars.day.stem, r.chart.pillars[g].stem)?.zh}`).join(' · ');
for (const [id, birth] of [
  ['B015 first audit (建禄, officer path)', { year: 1979, month: 11, day: 20, hour: 23, gender: 'male' }],
  ['B145 first audit (月刃, officer path)', { year: 2004, month: 3, day: 16, hour: 22, gender: 'female' }],
]) {
  const r = reader(birth, false, { today: null }); const B = resolveBlueprint(r.chart, r.positions, r.opts);
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender} · ${r.pillars}`);
  console.log(`  stems: ${stems(r)}`);
  console.log(`  seated: ${r.positions.map((p) => `${p.gateKey}-${p.kind} ${p.god}`).join(' · ')}`);
  console.log(`  today, both states: ${B.title} · ${B.structure.statusLabel} ${B.structure.status.key}`);
}
console.log(`
  B015: the officer test the Magistrate structure uses (正官格: 伤官 seated → a seal anywhere cures it, 官逢伤而透印) finds
        the seal 庚 on the hour stem and keeps it formed. The report's parenthetical (伤官 on a stem beside the officer
        strains it unless a seal or wealth sits between) finds 乙 beside 己 with nothing between and strains it.
  B145: the officer is the General 庚, inside the year branch 申. The officer structures' test for a General treats the
        Virtuoso 丁 as its control (伤官驾杀, 食神制杀), not a breaker; the report counts 丁 on show as the breaker.`);
// the sweep: self structures on the officer path with the Virtuoso seated
let sd = 20261204; const rnd = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648);
const t = {}; let n = 0;
for (let i = 0; i < 3000; i++) {
  const b = { year: 1958 + Math.floor(rnd() * 50), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), gender: rnd() < 0.5 ? 'male' : 'female' };
  const r = reader(b, false, { today: null }); const B = resolveBlueprint(r.chart, r.positions, r.opts); n++;
  if (!/(jianlu|yuejie|yueren)_ge · status\.formed\.none\.officer/.test(B.structure.status.key)) continue;
  const has = (g) => r.positions.some((p) => p.god === g); const shows = (g) => r.positions.some((p) => p.god === g && p.kind === 'stem');
  const k = `${B.structure.status.key.split(' ')[1]} · officer ${shows('正官') ? '正官 on show' : has('正官') ? '正官 inside' : '七杀 only'} · 伤官 ${shows('伤官') ? 'on show' : has('伤官') ? 'inside' : 'none'} · seal ${has('正印') || has('偏印') ? 'yes' : 'no'} · wealth ${has('正财') || has('偏财') ? 'yes' : 'no'}`;
  t[k] = (t[k] || 0) + 1;
}
console.log(`\nSweep of ${n} charts: self structures formed on the officer path, by what sits with the officer`);
for (const [k, v] of Object.entries(t).sort((a, b) => b[1] - a[1])) console.log(`  ${v}\t${k}`);
