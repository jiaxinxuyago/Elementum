// g3-resolvers-only.mjs <stack worktree> : part 3 of G3's values.mjs on the stack alone (the Almanac resolvers and the
// year functions on its 27 invented charts and 53 days), so the checker's trace holds what a page can ask and not the
// stray keys part 1 of that script asks on purpose. Invented births only.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TZ = 'Asia/Shanghai';
const NEW = path.resolve(process.argv[2]); const imp = (p) => import(pathToFileURL(path.join(NEW, 'Elementum_App', p)).href);
const CASES = [
  ['c01', { year: 1958, month: 1, day: 1, hour: 0, gender: 'female' }], ['c02', { year: 1965, month: 6, day: 14, hour: 7, gender: 'male' }], ['c03', { year: 1972, month: 11, day: 27, hour: 14, gender: 'female' }],
  ['c04', { year: 1979, month: 4, day: 12, hour: 21, gender: 'male' }], ['c05', { year: 1986, month: 9, day: 25, hour: 4, gender: 'female' }], ['c06', { year: 2007, month: 12, day: 8, hour: 1, gender: 'male' }],
  ['c07', { year: 1964, month: 5, day: 21, hour: 8, gender: 'female' }], ['c08', { year: 1971, month: 10, day: 6, hour: 15, gender: 'male' }], ['c09', { year: 1978, month: 3, day: 19, hour: 22, gender: 'female' }],
  ['c10', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }], ['c11', { year: 1999, month: 6, day: 2, hour: 19, gender: 'male' }], ['c12', { year: 2006, month: 11, day: 15, hour: 2, gender: 'female' }],
  ['c13', { year: 1963, month: 4, day: 28, hour: 9, gender: 'male' }], ['c14', { year: 1970, month: 9, day: 13, hour: 16, gender: 'female' }], ['c15', { year: 1977, month: 2, day: 26, hour: 23, gender: 'male' }],
  ['c16', { year: 1969, month: 8, day: 20, hour: 17, gender: 'male' }], ['c17', { year: 1983, month: 6, day: 18, hour: 7, gender: 'male' }], ['c18', { year: 2004, month: 9, day: 1, hour: 4, gender: 'female' }],
  ['c19', { year: 1989, month: 10, day: 10, hour: 15, gender: 'male' }], ['c20', { year: 1967, month: 6, day: 6, hour: 19, gender: 'male' }], ['c21', { year: 1981, month: 4, day: 4, hour: 9, gender: 'male' }],
  ['c22', { year: 1988, month: 9, day: 17, hour: 16, gender: 'female' }], ['nohour', { year: 1968, month: 12, day: 25, hour: null, hourUnknown: true, gender: 'female' }],
  ['balanced', { year: 1995, month: 5, day: 13, hour: 16, gender: 'male' }], ['meet', { year: 1966, month: 6, day: 15, hour: 10, gender: 'female' }],
  ['child', { year: 2014, month: 3, day: 9, hour: 11, gender: 'female' }], ['return', { year: 2001, month: 12, day: 20, hour: 10, gender: 'male' }],
];
const DAYS = ['2025-06-16', '2026-12-07', '2027-06-16'];
for (let t = Date.UTC(2025, 0, 3); t < Date.UTC(2028, 1, 10); t += 23 * 86400000) DAYS.push(new Date(t).toISOString().slice(0, 10));
const calc = (await imp('src/engine/calculator.js')).calculateBaziChart; const R = await imp('src/components/dashboard/almanac/almanacResolve.js'); const Y = await imp('src/components/dashboard/almanac/yearResolve.js'); const S = await imp('src/engine/almanac/yearSign.js');
let runs = 0, threw = 0; const go = (f) => { runs++; try { f(); } catch { threw++; } };
for (const [, birth] of CASES) {
  const bd = `${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')}`; const hu = !!birth.hourUnknown; const c = calc({ ...birth, hour: birth.hour ?? 12, location: 'Beijing' });
  for (const d of DAYS) { for (const kind of ['day', 'hub', 'month', 'year']) go(() => R.resolveAlmanac(c, { kind, date: d, hourUnknown: hu, birthDate: bd })); for (const lived of [false, true]) go(() => Y.resolveYear(c, { date: d, birthDate: bd, hourUnknown: hu, lived })); go(() => S.yearSign(c, d)); go(() => R.almanacPushCodes(c, { date: new Date(`${d}T04:00:00Z`), hourUnknown: hu, birthDate: bd })); }
}
console.log(`${runs} calls on ${CASES.length} charts and ${DAYS.length} days, ${threw} threw`);
