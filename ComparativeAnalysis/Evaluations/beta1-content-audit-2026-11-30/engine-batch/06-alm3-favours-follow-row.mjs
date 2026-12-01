// ALM-3 (almanac ALM-B3 option A): a row the landing marks "tested" or "mixed" shows the landing's pair, not the god's
// helping pair; on an even energy the god's pairs are not shown. Prints the domain board of a Day or Month page.
process.env.TZ = 'Asia/Shanghai';
import { reader, imp } from './_lib.mjs';
const { resolveAlmanac } = await imp('components/dashboard/almanac/almanacResolve.js');
const iso = (b) => `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')}`;
export const board = (birth, kind, date) => {
  const { chart } = reader(birth);
  const m = resolveAlmanac(chart, { kind: kind === 'day' ? 'hub' : kind, date, hourUnknown: false, birthDate: iso(birth) });
  return { m, rows: m.domains.filter((d) => d.lvl >= 2) };
};
const page = (label, birth, kind, date) => {
  const { m, rows } = board(birth, kind, date);
  console.log(`\n${label} · born ${iso(birth)} · ${kind} page ${date} · ${m.stem}${m.branch}`);
  console.log(`  energy: ${m.energy.el} ${m.energy.fn}, ${m.energy.sign > 0 ? 'grow' : m.energy.sign < 0 ? 'release' : 'even'} (${m.energy.state})`);
  console.log(`  use it: ${m.rule.text}`);
  for (const d of rows) console.log(`  ${d.domain.padEnd(7)} ${d.dir.padEnd(6)} [${d.why.join(', ')}]\n      ${d.fav ? `${d.fav.lean} over ${d.fav.over}   <${d.fav.key}>` : d.line ? d.line.text : '(no pair shown)'}`);
};
if (process.argv[1].endsWith('06-alm3-favours-follow-row.mjs')) {
  const vine = { year: 1962, month: 4, day: 17, hour: 14, gender: 'male' };
  page('an even energy (day)', vine, 'day', '2026-12-01');
  page('an even energy (month)', vine, 'month', '2026-12-01');
  page('rows the landing marks tested, on a helping energy', vine, 'day', '2026-12-02');
  page('a row the landing marks mixed, on a helping energy', vine, 'day', '2026-12-04');
  page('a heavy energy and a bind: mixed', { year: 1988, month: 2, day: 10, hour: 12 }, 'day', '2026-12-15');
  page('control: the golden chart, 20 Oct 2026', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }, 'day', '2026-10-20');
}
