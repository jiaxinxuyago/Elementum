// ===================================================================
// ELEMENTUM · the year reading's coverage (REA_20)
// ===================================================================
// Walks a spread of charts through each year whose words are written and
// fails if any chart asks the station for a unit that is not there, or if
// a tier comes back thin. Part of npm run check.
//   node tools/qa-year-coverage.mjs            # check
//   node tools/qa-year-coverage.mjs --show     # print the reference chart's reading
// ===================================================================
import { calculateBaziChart } from '../src/engine/calculator.js';
import { resolveYear } from '../src/components/dashboard/almanac/yearResolve.js';
import { fileURLToPath } from 'node:url'; import { readContentFiles } from './lib/readingContentFiles.mjs'; // B26 G6: the generated module year.js is gone

// the reader's own sign is checked from the day its units are in the station
const HEX = Boolean(readContentFiles(fileURLToPath(new URL('..', import.meta.url))).whole.variables['tpl_year · hexname']);

const YEARS = ['2026-06-15', '2027-06-15']; // one local date inside each written year
if (process.argv.includes('--show')) {
  const m = resolveYear(calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }), { date: YEARS[0], birthDate: '1995-04-29' });
  console.log(`${m.name}\n\n"${m.mantra}"\n`); for (const s of m.free) console.log(`## ${s.title}\n${s.text}\n`); console.log(`${m.closing}\n\n[Seeker] ${m.teaseSeeker}\n`);
  for (const s of m.seeker) console.log(`## ${s.title}${s.mark ? `  · ${s.mark}` : ''}\n${s.text}\n`);
  console.log(`## ${m.turns.title}`); for (const t of m.turns.items) console.log(`${t.start} to ${t.end}: ${t.text}`); console.log(`\n[Advisor] ${m.teaseAdvisor}\n\n${m.world.zh} ${m.world.name}`); for (const x of m.world.parts) console.log(`## ${x.title}\n${x.text}\n`);
  console.log(`## ${m.own.title}\n${m.own.zh || ''} ${m.own.name || ''}\n${m.own.text}\n\n## ${m.own.lineTitle || ''}\n${m.own.lineText || ''}`); process.exit(0);
}
const missing = new Map(); let n = 0; let thin = 0; const used = new Set();
const LIVED = ['2025-06-15']; // one local date inside each year written as a year already lived
for (const [date, lived] of [...YEARS.map((d) => [d, false]), ...LIVED.map((d) => [d, true])]) for (let y = 1936; y <= 2016; y += 1) for (const [mo, d] of [[1, 20], [3, 9], [5, 27], [8, 14], [10, 30], [12, 22]]) for (const hour of [1, 7, 13, 19, null]) for (const gender of ['male', 'female']) {
  if ((y * 7 + mo + (hour ?? 3)) % 3) continue; // a third of the grid, spread evenly
  const birth = { year: y, month: mo, day: d, hour: hour ?? 12, hourUnknown: hour == null, location: 'Beijing', gender };
  const m = resolveYear(calculateBaziChart(birth), { date, birthDate: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`, hourUnknown: hour == null, lived }); n++;
  if (!m) { missing.set('(no reading at all)', (missing.get('(no reading at all)') || 0) + 1); continue; }
  for (const k of m.missing) if (HEX || !/^hex(name)?\.\d/.test(k)) missing.set(k, (missing.get(k) || 0) + 1);
  if (m.free.length < 4 || !m.mantra || !m.closing || m.seeker.length < 3 || !m.turns || m.turns.items.length < 3) thin++;
  if (lived) { if (!m.world || m.world.parts.length < 10 || m.own) thin++; for (const x of [...m.free, ...m.seeker, ...m.world.parts]) used.add(x.key); continue; }
  if (!m.world || m.world.parts.length < 10 || (HEX && (!m.own?.text || (!m.own.none && (!m.own.name || !m.own.lineText))))) thin++;
  for (const s of [...m.free, ...m.seeker, ...(m.world?.parts || [])]) used.add(s.key); if (m.own && !m.own.none) { used.add(`hex.${m.own.number}`); used.add(`hex.${m.own.number}.${m.own.line}`); }
}
if (missing.size || thin) { for (const [k, c] of [...missing].sort()) console.error(`✗ missing ${k} (${c} charts)`); console.error(`✗ year reading: ${missing.size} unit(s) missing, ${thin} thin reading(s), over ${n} charts`); process.exit(1); }
console.log(`✓ year reading: ${n} charts, every unit found, ${used.size} different paragraphs used`);
