// g3-by-function.mjs <main (L0) worktree> <tree> : part 3 of G3's values.mjs (27 invented charts, 53 days), counted by
// function, so a difference is known to be the year reading's (dev only) or another's. Invented births only.
// In the kit since 9 December 2026 (the checker's script, with an exit code): exit 1 when a function differs from main.
// With --withheld (the run with the dev only part not joined, register-no-dev-part.mjs) resolveYear, the dev only year
// reading, is expected to give nothing: there it must differ, and every other function must still be main's.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TZ = 'Asia/Shanghai';
const WITHHELD = process.argv.includes('--withheld'); const [BASE, NEW] = process.argv.slice(2).filter((x) => !x.startsWith('--')).map((p) => path.resolve(p)); const imp = (root, p) => import(pathToFileURL(path.join(root, 'Elementum_App', p)).href);
const J = (x) => JSON.stringify(x, (k, v) => (typeof v === 'function' ? '[fn]' : v === undefined ? '[undefined]' : v));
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
const mods = async (root) => ({ calc: (await imp(root, 'src/engine/calculator.js')).calculateBaziChart, R: await imp(root, 'src/components/dashboard/almanac/almanacResolve.js'), Y: await imp(root, 'src/components/dashboard/almanac/yearResolve.js'), S: await imp(root, 'src/engine/almanac/yearSign.js'), X: await imp(root, 'src/engine/almanac/yearReactions.js'), H: await imp(root, 'src/engine/almanac/heluo.js') });
const A = await mods(BASE); const B = await mods(NEW); const tally = {};
const cmp = (what, fa, fb) => { let a, b; try { a = J(fa()); } catch (e) { a = 'THROW ' + e.message; } try { b = J(fb()); } catch (e) { b = 'THROW ' + e.message; } const t = (tally[what] ||= { n: 0, differ: 0, first: null }); t.n++; if (a !== b) { t.differ++; t.first ||= `main ${a?.slice(0, 90)} | the tree ${b?.slice(0, 90)}`; } };
for (const [, birth] of CASES) {
  const bd = `${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')}`; const hu = !!birth.hourUnknown; const input = { ...birth, hour: birth.hour ?? 12, location: 'Beijing' }; const ca = A.calc(input); const cb = B.calc(input);
  for (const d of DAYS) {
    for (const kind of ['day', 'hub', 'month', 'year']) cmp(`resolveAlmanac ${kind}`, () => A.R.resolveAlmanac(ca, { kind, date: d, hourUnknown: hu, birthDate: bd }), () => B.R.resolveAlmanac(cb, { kind, date: d, hourUnknown: hu, birthDate: bd }));
    for (const lived of [false, true]) cmp(`resolveYear (the year reading, dev only)${lived ? ', lived' : ''}`, () => A.Y.resolveYear(ca, { date: d, birthDate: bd, hourUnknown: hu, lived }), () => B.Y.resolveYear(cb, { date: d, birthDate: bd, hourUnknown: hu, lived }));
    cmp('yearSign', () => A.S.yearSign(ca, d), () => B.S.yearSign(cb, d));
    cmp('almanacPushCodes', () => A.R.almanacPushCodes(ca, { date: new Date(`${d}T04:00:00Z`), hourUnknown: hu, birthDate: bd }), () => B.R.almanacPushCodes(cb, { date: new Date(`${d}T04:00:00Z`), hourUnknown: hu, birthDate: bd }));
  }
  for (const t of ['free', 'seeker', 'advisor']) for (const d of DAYS.slice(0, 6)) cmp('yearPlan', () => A.Y.yearPlan(d, t), () => B.Y.yearPlan(d, t));
}
for (let y = 2018; y <= 2040; y++) cmp('worldSign', () => A.X.worldSign(y), () => B.X.worldSign(y));
for (let i = 0; i < 64; i++) { const l = [0, 1, 2, 3, 4, 5].map((b) => (i >> b) & 1); cmp('hexOf', () => A.H.hexOf(l), () => B.H.hexOf(l)); }
for (let i = 0; i <= 65; i++) cmp('linesOf', () => A.H.linesOf(i), () => B.H.linesOf(i));
let n = 0, d = 0; for (const [k, t] of Object.entries(tally)) { n += t.n; d += t.differ; console.log(`  ${String(t.differ).padStart(5)} of ${String(t.n).padStart(5)} differ  ${k}${t.first ? `\n          the first: ${t.first}` : ''}`); }
console.log(`${n} outputs, ${d} differ`);
const devOnly = (k) => k.startsWith('resolveYear'); const live = Object.entries(tally).filter(([k]) => !devOnly(k)); const year = Object.entries(tally).filter(([k]) => devOnly(k));
const liveDiffer = live.reduce((a, [, t]) => a + t.differ, 0); const yearDiffer = year.reduce((a, [, t]) => a + t.differ, 0);
if (WITHHELD) { const ok = liveDiffer === 0 && yearDiffer > 0; console.log(ok ? `PASS with the dev only part withheld: every function of the live design is main's (0 of ${live.reduce((a, [, t]) => a + t.n, 0)} differ), and the dev only year reading gives nothing (${yearDiffer} differ, as it must)` : liveDiffer ? `FAIL: ${liveDiffer} outputs of the live design differ from main's with the dev only part withheld. A function the live build reaches reads a dev only unit` : 'FAIL: the year reading is the same with the part withheld, so the part was not withheld'); process.exit(ok ? 0 : 1); }
console.log(d ? `FAIL: ${d} differ` : 'PASS: 0 differ'); process.exit(d ? 1 : 0);

