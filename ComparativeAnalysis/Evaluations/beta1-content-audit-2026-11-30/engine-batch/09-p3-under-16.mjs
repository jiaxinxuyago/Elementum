// P-3 code half (life-chapters LC-B1 A, stars STAR-A7 engine half, almanac 4a P-3): what a reader under 16 is not shown.
// Life Chapters: no Career, Wealth or Love domain lines or chips, no year landings in a year the reader is under 16.
// Stars: the Red Matchmaker and the Blossom Charmer are not decade or year guests in a year the reader is under 16.
// Your Almanac: no Month Gate landings, no Career or Wealth pairs.
process.env.TZ = 'Asia/Shanghai';
import { reader, imp } from './_lib.mjs';
const { resolveEnergyChapters } = await imp('components/reading/chaptersResolve.js');
const { resolvePositions } = await imp('components/reading/positionsResolve.js');
const { resolveStars } = await imp('components/reading/depthResolve.js');
const { resolveAlmanac } = await imp('components/dashboard/almanac/almanacResolve.js');
const iso = (b) => `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')}`;
const cut = (t) => (t.length > 150 ? `${t.slice(0, 150)}…` : t);
export const pages = (birth) => {
  const { chart, opts, pillars } = reader(birth);
  return { chart, pillars, L: resolveEnergyChapters(chart, resolvePositions(chart, false), opts), S: resolveStars(chart, opts),
    A: (kind, date) => resolveAlmanac(chart, { kind, date, hourUnknown: false, birthDate: iso(birth) }) };
};
const show = (label, birth, days) => {
  const { pillars, L, S, A } = pages(birth);
  console.log(`\n══ ${label} · born ${iso(birth)} · ${pillars} · age ${L.age} ══`);
  console.log('LIFE CHAPTERS');
  for (const c of L.chapters) { if (c.closed) continue;
    console.log(`  ${c.name} (${c.status}) · board chips: ${c.board.map((b) => b.domain).join(' ')}`);
    for (const x of c.lines) console.log(`      line · ${x.domain}: ${cut(x.text)}`);
    for (const d of c.decades) if (d.favours) console.log(`      decade from ${d.startAge} favours: ${d.favours.map((f) => `${f.domain} (${f.lean} over ${f.over})`).join(' | ')}`); }
  for (const y of L.years) console.log(`  ${y.year} (age ${L.age + y.year - L.years[0].year}) · landing: ${y.land ? `${y.land.label}. ${cut(y.land.text)}` : 'none'} · guests: ${y.stars.map((s) => s.en).join(', ') || 'none'}`);
  console.log('STARS');
  console.log(`  claim: ${S.claim.text}`);
  console.log(`  decade guests: ${S.arriving.map((a) => `${a.en} (${a.where})`).join(' | ') || 'none'}`);
  console.log(`  year guests: ${S.yearStars.map((y) => y.label ?? `${y.year} · ${y.en}`).join(' | ') || 'none'}`);
  console.log('YOUR ALMANAC');
  for (const [kind, date] of days) { const m = A(kind, date);
    console.log(`  ${kind === 'hub' ? 'day' : kind} ${date} · age ${m.age} · lead ${m.lead.key} · headline: ${m.head.text}`);
    console.log(`      map: ${m.bonds.map((b) => `${b.kind}@${b.gate}`).join(' ') || 'no landing'}`);
    console.log(`      landing: ${[m.landing.clause, m.landing.body?.text].filter(Boolean).map(cut).join(' ')}`);
    for (const d of m.domains.filter((x) => x.lvl >= 2)) console.log(`      ${d.domain} ${d.dir}: ${d.fav ? `${d.fav.lean} over ${d.fav.over}` : d.line ? cut(d.line.text) : '(no pair shown)'}`); }
};
if (process.argv[1].endsWith('09-p3-under-16.mjs')) {
  show('a reader of 14', { year: 2012, month: 4, day: 12, hour: 9 }, [['hub', '2026-12-01'], ['hub', '2026-12-02'], ['year', '2026-12-10']]);
  show('a reader of 11', { year: 2015, month: 8, day: 20, hour: 15, gender: 'male' }, [['hub', '2026-12-03'], ['hub', '2026-12-06'], ['month', '2026-12-10']]);
  show('control: a reader of 31 (the golden chart)', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }, [['hub', '2026-10-27']]);
}
