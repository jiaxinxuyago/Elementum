// ===================================================================
// ELEMENTUM · Your Almanac's golden check (EVT-1)
// ===================================================================
// Asserts the solar-term table, the periods, the energies, the lift, the
// leads with the freshness rule, the domain weights and the push schedule
// on the golden chart (1995-04-29 18:00 Beijing) against the values the
// owner read on the round 1–3 page (https://claude.ai/artifact/Rtixt7at5a6gTSre7ZhEhs).
// Dates are read in Beijing time.
//   node tools/qa-almanac-golden.mjs        # exit 1 on any mismatch
// ===================================================================
process.env.TZ = 'Asia/Shanghai';
const { calculateBaziChart } = await import('../src/engine/calculator.js');
const { termInstant } = await import('../src/engine/almanac/solarTerms.js');
const A = await import('../src/engine/almanac/index.js');

let fails = 0;
const eq = (what, got, want) => { if (got !== want) { fails++; console.log(`✗ ${what}\n    got  ${got}\n    want ${want}`); } };
const ch = calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' });
const ctx = A.almanacContext(ch, { birthDate: '1995-04-29' });

// the 节 table (F1 A): within 20 minutes of the published instants
for (const [y, i, iso] of [[2024, 1, '2024-02-04T08:27Z'], [2025, 1, '2025-02-03T14:10Z'], [2027, 1, '2027-02-04T01:46Z'], [2025, 9, '2025-10-08T00:41Z']]) {
  const off = Math.abs(termInstant(y, i) - Date.parse(iso)) / 60000; if (off > 20) { fails++; console.log(`✗ term ${y}/${i} off by ${off} min`); }
}
eq('grow/release', A.ELEMENTS.map((e) => `${e}:${ctx.sign[e]}`).join(' '), 'Wood:1 Fire:1 Earth:-1 Metal:-1 Water:1');
eq('functions', A.ELEMENTS.map((e) => ctx.fn[e]).join(' '), 'Action Order Mind Body Expression');
const per = (k, d) => { const p = A.periodOf(k, d); return `${p.start}..${p.end} ${p.stem}${p.branch}`; };
eq('month', per('month', '2026-10-20'), '2026-10-08..2026-11-06 戊戌');
eq('year', per('year', '2026-10-20'), '2026-02-04..2027-02-03 丙午');
eq('year turns', per('year', '2027-02-04'), '2027-02-04..2028-02-03 丁未');
const d20 = A.readPeriod(ctx, A.periodOf('day', '2026-10-20'));
eq('20 Oct energy', `${d20.energy.el}/${d20.energy.gel} ${d20.energy.fn} ${d20.energy.state} ${d20.energy.ground} lift ${d20.lift.value}`, 'Fire/Wood Order need feeds lift 1');
eq('20 Oct domains', A.DOMAINS.map((d) => `${d}${d20.domains[d].lvl}${d20.domains[d].dir[0]}`).join(' '), 'Career3m Wealth0q Love1o Family3m Social2o Health0q Mind0q Growth0q');
const mo = A.readPeriod(ctx, A.periodOf('month', '2026-10-20'), { asOf: '2026-10-20' });
eq('month lead', `${mo.lead.key} ${mo.loud} ${mo.lift.value}`, 'clash.month 4 -0.9');
eq('leads', A.leadsFor(ctx, '2026-10-19', 26).map((r) => `${r.period.start.slice(5)}:${r.lead.key}`).join(' '),
  '10-19:bind.year 10-20:clash.hour 10-21:repeat.month 10-22:punish.day 10-23:void 10-24:quiet.劫财 10-25:clash.day 10-26:bind.month 10-27:clash.month 10-28:bind.day 10-29:frame.month 10-30:frame.hour 10-31:bind.year 11-01:clash.hour 11-02:repeat.month 11-03:punish.day 11-04:void 11-05:quiet.伤官 11-06:turned 11-07:mark.month 11-08:clash.month 11-09:bind.day 11-10:frame.month 11-11:frame.hour 11-12:return 11-13:clash.hour');
eq('push', A.pushSchedule(ctx, '2026-10-19', 35).map((x) => `${x.date.slice(5)}:${x.code}`).join(' '),
  '10-20:Fire.order.grow:clash.hour 10-25:Water.expression.grow:clash.day 10-27:Wood.action.grow:clash.month 11-01:Earth.mind.release:clash.hour 11-06:Wood.action.grow:turned 11-07:Wood.action.grow:mark.month 11-12:Metal.body.release:return 11-15:Water.expression.grow:clash.year 11-18:Fire.order.grow:clash.day 11-20:Earth.mind.release:clash.month');

// ── the Beta 1 engine batch (owner rulings 2026-12-01) ──
const { resolveAlmanac } = await import('../src/components/dashboard/almanac/almanacResolve.js');
const born = (y, m, d, h, g = 'female') => calculateBaziChart({ year: y, month: m, day: d, hour: h, location: 'Beijing', gender: g });
const yearPage = (c, bd) => resolveAlmanac(c, { kind: 'year', date: '2026-12-01', birthDate: bd });
// ALM-9 E3: an exact pillar repeat (伏吟) is once in 60 years for a year and once in 5 years for a month; other leads keep the branch cycle
{ const y = yearPage(born(1966, 6, 15, 10), '1966-06-15'); eq('ALM-9 伏吟 year', `${y.lead.key} ${y.lead.type} ${y.rarity}`, 'punish.year 伏吟 once in 60 years');
  const m = resolveAlmanac(born(2001, 12, 20, 10, 'male'), { kind: 'month', date: '2026-12-10', birthDate: '2001-12-20' }); eq('ALM-9 伏吟 month', `${m.lead.key} ${m.lead.type} ${m.rarity}`, 'punish.month 伏吟 once in 5 years');
  eq('ALM-9 plain year', yearPage(ch, '1995-04-29').rarity, 'once in 12 years'); }
// ALM-9 E4: a reader of 14 is shown the Month Gate at 16. E5: a year-only row sorts by the birthday, after a dated row earlier in its year
eq('ALM-9 rows at 14', yearPage(born(2012, 4, 12, 9), '2012-04-12').ahead.map((a) => `${a.when} ${a.text}`).join(' | '), '2027-02-04 A Fire year begins | 2028 Your Month Gate opens, at 16 | 2035 A new decade, at 23');
eq('ALM-9 rows sort', yearPage(born(1979, 6, 14, 10), '1979-06-14').ahead.map((a) => `${a.when} ${a.text}`).join(' | '), '2027-02-04 A Fire year begins | 2027 Your Hour Gate opens, at 48 | 2027 A new decade, at 48');

// ALM-3 A: the favours pair follows its row. 1962-04-17 (乙, Earth even, Metal and Water grow); 1988-02-10 (Water heavy).
{ const favs = (c, bd, kind, date) => resolveAlmanac(c, { kind, date, birthDate: bd }).domains.filter((d) => d.lvl >= 2).map((d) => `${d.domain}:${d.dir}:${d.fav ? d.fav.key.replace(/^(GOD|TEMPLATED tpl_almanac) /, '').replace(/· favours(_land)?\./, '') : d.held || '-'}`).join(' ');
  const vine = born(1962, 4, 17, 14, 'male');
  eq('ALM-3 even day', favs(vine, '1962-04-17', 'hub', '2026-12-01'), 'Career:open:bind.month Wealth:open:even Family:open:even Social:open:even'); // no god pair on an even energy
  eq('ALM-3 even month', favs(vine, '1962-04-17', 'month', '2026-12-01'), 'Wealth:open:even Family:open:bind.year Social:open:even');
  eq('ALM-3 tested rows', favs(vine, '1962-04-17', 'hub', '2026-12-02'), 'Career:tested:clash.month Love:tested:harm.day Family:tested:punish.hour Social:open:zhengguan day.Social.helping'); // the landing's pair, not the god's helping one
  eq('ALM-3 heavy energy', favs(born(1988, 2, 10, 12), '1988-02-10', 'hub', '2026-12-15'), 'Career:mixed:bind.month Mind:tested:pianyin day.Mind.heavy Growth:tested:pianyin day.Growth.heavy'); // a heavy pair stays on a row the energy alone tests
}

// P-3 A: a reader under sixteen. The Month Gate's landings are held back (no lead, no mark on the map, no weight on a
// domain) and the Career and Wealth pairs are not shown. 2015-08-20 (aged 11): 6 Dec 2026 strikes the Month and Hour Gates.
{ const kid = born(2015, 8, 20, 15, 'male'); const d = resolveAlmanac(kid, { kind: 'hub', date: '2026-12-06', birthDate: '2015-08-20' });
  eq('P-3 day lead', `${d.age} ${d.lead.key} ${d.bonds.map((b) => `${b.kind}@${b.gate}`).join(' ')}`, '11 clash.hour clash@hour punish@hour');
  eq('P-3 Career and Wealth rows', d.domains.filter((x) => x.domain === 'Career' || x.domain === 'Wealth').map((x) => `${x.domain}:${x.lvl >= 2 ? (x.fav ? 'pair' : x.held || '-') : 'unlit'}`).join(' '), 'Career:age Wealth:unlit');
  const cx = A.almanacContext(kid, { birthDate: '2015-08-20' });
  eq('P-3 no Month Gate lead in 60 days', String(A.leadsFor(cx, '2026-12-01', 60).some((r) => r.lead.gate === 'month' || r.bonds.some((b) => b.gate === 'month'))), 'false');
  eq('P-3 adult control', String(A.leadsFor(ctx, '2026-12-01', 60).some((r) => r.lead.gate === 'month')), 'true'); }
// P-3 A, the child lines (the Life Chapters rewrite batch, 2026-12-03): the Year page of a reader under sixteen reads the
// landing's .early line where one is written; an adult reads the base line. 2011-05-16 (aged 15): 2026 ties into the Day Gate.
{ const body = (c, bd) => { const r = resolveAlmanac(c, { kind: 'year', date: '2026-12-01', birthDate: bd }); return `${r.age} ${r.lead.key} ${(r.landing?.body?.key || '-').split(' · ').pop()}`; };
  eq('P-3 year landing, child line', body(born(2011, 5, 16, 9, 'male'), '2011-05-16'), '15 bind.day land.year.bind.day.early');
  eq('P-3 year landing, adult control', body(born(1981, 5, 16, 9, 'male'), '1981-05-16').replace(/^\d+ \S+ /, '').endsWith('.early'), false); }
// The Life Chapters corrective batch (2026-12-04): the Year page's year line reads the child line (.early) for a reader under
// sixteen where one is written, as Life Chapters does; an adult reads the base line. 2012-04-12 (aged 14): Fire, Action, heavy.
{ const line = (c, bd) => resolveAlmanac(c, { kind: 'year', date: '2026-12-01', birthDate: bd }).line.key.split(' · ').pop();
  eq('child year line', line(born(2012, 4, 12, 9), '2012-04-12'), 'year.heavy.early');
  eq('child year line, adult control', line(born(1995, 4, 29, 18, 'male'), '1995-04-29').endsWith('.early'), false); }

console.log(fails ? `${fails} mismatch(es)` : 'almanac golden: all match');
process.exit(fails ? 1 : 0);
