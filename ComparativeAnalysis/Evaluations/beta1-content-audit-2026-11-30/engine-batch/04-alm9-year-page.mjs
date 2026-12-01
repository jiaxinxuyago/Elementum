// ALM-9 (almanac section 5, the rows confirmed in code): E3 the rarity of an exact pillar repeat (伏吟),
// E4 the Year page's decade rows include the Month Gate, E5 a year-only row sorts by the birthday.
process.env.TZ = 'Asia/Shanghai';
import { reader, imp } from './_lib.mjs';
const { resolveAlmanac } = await imp('components/dashboard/almanac/almanacResolve.js');
const iso = (b) => `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')}`;
const page = (label, birth, kind, date = '2026-12-01') => {
  const { chart, pillars } = reader(birth);
  const m = resolveAlmanac(chart, { kind, date, hourUnknown: false, birthDate: iso(birth) });
  console.log(`\n${label} · born ${iso(birth)} · ${pillars} · ${kind} page for ${date} (${m.stem}${m.branch}, ${m.period.start} to ${m.period.end})`);
  console.log(`  lead: ${m.lead.key}${m.lead.type ? ` (${m.lead.type})` : ''} · "Where it lands" rarity: ${m.rarity || '(none)'}`);
  if (m.ahead) { console.log(`  age ${m.age} · the rows ahead:`); for (const a of m.ahead) console.log(`    ${a.when} · ${a.text}`); }
};
page('E3 · the year repeats her year pillar', { year: 1966, month: 6, day: 15, hour: 10 }, 'year');
page('E3 · the month repeats his month pillar', { year: 2001, month: 12, day: 20, hour: 10, gender: 'male' }, 'month', '2026-12-10');
page('E3 · control, a plain clash year', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }, 'year');
page('E4 · a reader of 14', { year: 2012, month: 4, day: 12, hour: 9 }, 'year');
page('E5 · a decade that turns in 2027', { year: 1979, month: 6, day: 14, hour: 10 }, 'year');
