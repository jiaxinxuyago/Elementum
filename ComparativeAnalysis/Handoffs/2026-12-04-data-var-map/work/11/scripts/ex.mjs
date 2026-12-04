process.env.TZ = process.env.TZ || 'UTC';
const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart, getTenGod, HIDDEN_STEMS } = await import(R + 'engine/calculator.js');
const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js');
const { dayMetrics, lifeStage } = await import(R + 'engine/dayMetrics.js');
const { compatMetrics, branchTie } = await import(R + 'engine/compatMetrics.js');
const { almanacContext, periodOf, readPeriod } = await import(R + 'engine/almanac/index.js');
const { voidOf } = await import(R + 'engine/depth/stars.js');
const mk = (y, m, d, h, g, extra = {}) => calculateBaziChart({ year: y, month: m, day: d, hour: h, gender: g, location: 'Beijing', ...extra });
for (const g of ['male', 'female']) {
  const A = mk(1995, 4, 29, 18, g), B = mk(1995, 5, 5, 12, g);
  const show = (n, c, bd) => {
    const P = c.pillars; const ec = buildEnergyChart(c);
    console.log(n, g, ['year', 'month', 'day', 'hour'].map((k) => P[k].stem + P[k].branch).join(' '), 'DM', c.dayMaster.stem, c.dayMaster.element, c.dayMaster.polarity, c.dayMaster.strength, JSON.stringify(c.dayMaster.tests || c.dayMaster.strengthTests || null));
    console.log('  band', ec.band, ec.energies.map((e) => `${e.el} ${e.presence} [${e.roles}]`).join(' | '), 'void', voidOf(P.day).join(''));
    console.log('  raw scores', JSON.stringify(c.elements));
    const ctx = almanacContext(c, { birthDate: bd }); console.log('  sign', JSON.stringify(ctx.sign), ctx.condition);
    return ctx;
  };
  const ca = show('A', A, '1995-04-29'); show('B', B, '1995-05-05');
  const p = periodOf('day', '2026-12-04'); const r = readPeriod(ca, p);
  console.log('day', p.stem + p.branch, 'god', r.god, 'stage', lifeStage(A.pillars.day.stem, p.branch), 'lift', JSON.stringify(r.lift), 'mix', JSON.stringify(r.mix), 'stars', r.stars, 'void', r.isVoid);
  for (const s of ['day', 'month', 'year', 'hour']) console.log('  tie', s, JSON.stringify(branchTie(p.branch, A.pillars[s].branch)));
  const dm = dayMetrics(A, { date: '2026-12-04', birthDate: '1995-04-29' });
  for (const b of dm.bars) console.log('  ', b.label, 'raw', b.raw, 'level', b.level, '|', b.facts.join(' ; '));
  const cm = compatMetrics(A, B);
  for (const b of cm.bars) console.log('  ', b.label, 'level', b.level, '|', b.facts.join(' ; '));
  console.log('  ring', cm.number, 'hourUsed', cm.hourUsed);
  for (const s of ['year', 'month', 'day', 'hour']) console.log('  pairtie', s, A.pillars[s].branch + B.pillars[s].branch, JSON.stringify(branchTie(A.pillars[s].branch, B.pillars[s].branch)));
  const cm2 = compatMetrics(B, A); console.log('  reversed', cm2.bars.map((b) => b.level).join(''), cm2.number);
}
// cross-gender
const A = mk(1995, 4, 29, 18, 'male'), B = mk(1995, 5, 5, 12, 'female');
console.log('m/f', compatMetrics(A, B).bars.map((b) => b.level).join(''), 'f/m', compatMetrics(mk(1995, 4, 29, 18, 'female'), mk(1995, 5, 5, 12, 'male')).bars.map((b) => b.level).join(''));
