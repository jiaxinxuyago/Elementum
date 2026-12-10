process.env.TZ = process.env.TZ || 'UTC'; const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart } = await import(R + 'engine/calculator.js'); const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js');
const { dayMetrics, lifeStage } = await import(R + 'engine/dayMetrics.js'); const { compatMetrics, branchTie } = await import(R + 'engine/compatMetrics.js');
const { almanacContext, periodOf, readPeriod } = await import(R + 'engine/almanac/index.js'); const { voidOf } = await import(R + 'engine/depth/stars.js');
const lib = await import('./indep_lib.mjs'); const { shares } = await import('./s2new.mjs');
const mk = (y, m, d, h, g) => calculateBaziChart({ year: y, month: m, day: d, hour: h, gender: g, location: 'Beijing' });
const pil = (c) => ['year', 'month', 'day', 'hour'].map((k) => c.pillars[k].stem + c.pillars[k].branch).join(' ');
const DATE = process.argv[2] || '2026-12-07';
for (const g of ['male', 'female']) { const A = mk(1984, 9, 13, 16, g), B = mk(1991, 4, 28, 16, g);
  for (const [n, c] of [['A', A], ['B', B]]) { const ec = buildEnergyChart(c); console.log(n, g, pil(c), c.dayMaster.strength, JSON.stringify(c.dayMaster.strengthTests), ec.band, ec.energies.map((e) => `${e.el} ${e.presence} [${e.roles}]`).join(' | '), 'void', voidOf(c.pillars.day).join(''), '| by hand from S2', JSON.stringify(shares(c.pillars).tenth), 'engine tenths', JSON.stringify(Object.fromEntries(Object.entries(c.elements).map(([k, v]) => [k, Math.round(v.score * 1000) / 10])))); }
  if (g === 'female') { const cm = compatMetrics(A, B); console.log('  female pair', cm.bars.map((b) => b.level).join(''), cm.number, 'day', dayMetrics(A, { date: DATE, birthDate: '1984-09-13' }).bars.map((b) => b.level).join('')); continue; }
  const ctx = almanacContext(A, { birthDate: '1984-09-13' }); const p = periodOf('day', DATE); const r = readPeriod(ctx, p);
  console.log('day', DATE, p.stem + p.branch, 'god', r.god, 'stage', lifeStage('庚', p.branch), 'lift', r.lift.value, 'stars', r.stars.join(','), 'void', r.isVoid, 'month in force', periodOf('month', DATE).stem + periodOf('month', DATE).branch, 'sign', JSON.stringify(ctx.sign));
  for (const s of ['day', 'month', 'year']) console.log('  tie', s, JSON.stringify(branchTie(p.branch, A.pillars[s].branch)));
  const e = dayMetrics(A, { date: DATE, birthDate: '1984-09-13' }); const mine = lib.day(A, p.stem, p.branch, false);
  e.bars.forEach((b, i) => console.log(`  ${b.label}: engine raw ${b.raw} level ${b.level} | from the sentences raw ${mine[5][i].toFixed(4)} level ${mine[i]}`));
  const cm = compatMetrics(A, B); const pm = lib.pairM(A, B, false, false); console.log('  pair engine levels', cm.bars.map((b) => `${b.label} ${b.level}`).join(', '), 'ring', cm.number); console.log('  pair from the sentences', pm.levels.join(','), 'ring', pm.ring, JSON.stringify(pm.raw));
  console.log('  reversed', compatMetrics(B, A).bars.map((b) => b.level).join(''));
}
