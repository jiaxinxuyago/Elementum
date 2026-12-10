// G3 proof of values (PLAN section 5 item 3): the changed modules of the batch against main's (the base worktree).
//   node values.mjs <base worktree> <batch worktree>
// 1. every unit the old resolvers could ask for by station key: the new lookup (the map's address, the content file)
//    gives the same words, and null where the old module held none (the whole key space of each family).
// 2. every export of each changed module that is data: deep-equal (JSON.stringify). The names of the exports listed.
// 3. the resolvers and the engine's year functions on the 27 cases of qa-words-same (22 invented charts, no hour,
//    balanced, the 丙午 meeting, the year switch) and on a spread of days: the output deep-equal.
// Invented births only.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
process.env.TZ = 'Asia/Shanghai';
const [BASE, NEW] = process.argv.slice(2).map((p) => path.resolve(p));
const imp = (root, p) => import(pathToFileURL(path.join(root, 'Elementum_App', p)).href);
let fails = 0; const bad = (m) => { fails++; if (fails <= 40) console.log('  ✗ ' + m); };
const J = (x) => JSON.stringify(x, (k, v) => (typeof v === 'function' ? '[fn]' : v === undefined ? '[undefined]' : v));

// ── 1. the key space ─────────────────────────────────────────────
const old = {
  almanac: (await imp(BASE, 'src/content/almanac.js')).ALMANAC_UNITS,
  depth: (await imp(BASE, 'src/content/depth.js')).DEPTH_UNITS,
  chapters: (await imp(BASE, 'src/content/depthChaptersEnergy.js')).ENERGY_CHAPTER_UNITS,
  year: (await imp(BASE, 'src/content/year.js')).YEAR_UNITS,
};
const nr = await imp(NEW, 'src/components/dashboard/almanac/almanacResolve.js');
const ny = await imp(NEW, 'src/components/dashboard/almanac/yearResolve.js');
const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥';
const pillarOf = (y) => HS[(((y - 4) % 10) + 10) % 10] + EB[(((y - 4) % 12) + 12) % 12];
const yearOfPillar = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [pillarOf(1984 + i), 1984 + i]));
const FN = ['body', 'mind', 'expression', 'action', 'order']; const STATE = ['need', 'grow', 'heavy', 'even', 'core_over', 'core_under', 'core_even'];
const SG = ['grow', 'release', 'even']; const GATE = ['year', 'month', 'day', 'hour']; const KIND = ['clash', 'punish', 'harm', 'bind', 'frame', 'repeat'];
const GOD = ['bijian', 'jiecai', 'shishen', 'shangguan', 'piancai', 'zhengcai', 'qisha', 'zhengguan', 'pianyin', 'zhengyin'];
const DOM = ['Career', 'Wealth', 'Love', 'Family', 'Social', 'Health', 'Mind', 'Growth'];
const STAR = ['tianyi', 'kongwang', 'taohua', 'yima', 'tiande', 'yuede', 'wenchang', 'hongluan', 'jinyu', 'guchen', 'guasu', 'huagai', 'jiangxing', 'lushen', 'yangren', 'tianchu', 'xuetang', 'hongyan', 'tianluo', 'diwang'];
const MARK = ['month', 'year', 'birthday', 'gate', 'decade']; const GROUND = ['matches', 'feeds', 'drains', 'presses', 'resists'];
const x = (...lists) => lists.reduce((acc, l) => acc.flatMap((a) => l.map((b) => [...a, b])), [[]]);
// every key the old almanacResolve.js could build (its key templates, each slot over its whole list and one stray value)
const T = 'TEMPLATED tpl_almanac · '; const stray = (l) => [...l, 'zz'];
const almKeys = new Set([
  ...x(stray(FN), ['day', 'month', 'year'], stray(STATE), ['', '.a', '.b']).map(([f, h, s, v]) => `ENERGY ${f} · ${h}.${s}${v}`),
  ...x(stray(FN), stray(SG)).map(([f, s]) => `${T}head.energy.${f}.${s}`),
  ...x(stray(KIND), stray(GATE)).flatMap(([k, g]) => [`${T}head.land.${k}.${g}`, `${T}favours_land.${k}.${g}`, ...['day', 'month', 'year'].map((h) => `${T}land.${h}.${k}.${g}`)]),
  ...stray(MARK).flatMap((m) => [`${T}head.mark.${m}`, `${T}mark.${m}`]),
  ...['return', 'turned', 'zz'].flatMap((k) => [`${T}head.${k}`, `${T}pillar.${k}`]), `${T}head.void`, `${T}land.void`, `${T}land.quiet`, `${T}rule.even`,
  ...stray(STAR).flatMap((s) => [`${T}head.star.${s}`, `STAR ${s} · day`]),
  ...x(stray(FN), ['grow', 'release', 'zz']).map(([f, d]) => `${T}rule.${f}.${d}`),
  ...stray(GROUND).map((g) => `${T}ground.${g}`), ...stray(GATE).map((g) => `${T}echo.${g}`),
  ...x(stray(GOD), ['day', 'month', 'year'], stray(DOM), ['helping', 'heavy', 'zz']).map(([g, h, d, p]) => `GOD ${g} · favours.${h}.${d}.${p}`),
  ...Object.keys(old.almanac).filter((k) => !k.startsWith('PUSH · ')),
]);
let n = 0; for (const k of almKeys) { n++; const a = old.almanac[k] || null; const b = nr.almanacWords(k) || null; if (a !== b) bad(`almanac ${k}: old ${J(a)} new ${J(b)}`); }
const pushKeys = Object.keys(old.almanac).filter((k) => k.startsWith('PUSH · '));
console.log(`1a. tpl_almanac units: ${n} keys asked (the ${Object.keys(old.almanac).length - pushKeys.length} written ones the pages read and every key the resolver's templates can build), ${fails} differ. PUSH units (the worker's, never asked by the resolver): ${pushKeys.length}`);
let f0 = fails; n = 0;
const chapKeys = new Set([
  ...x(stray(FN), stray(STATE), ['', '.b'], ['', '.early']).map(([f, s, b, e]) => `ENERGY ${f} · year.${s}${b}${e}`),
  ...x(stray(KIND), stray(GATE), ['', '.early', '.late'], ['', '.b']).map(([k, g, e, v]) => `${T}land.year.${k}.${g}${e}${v}`),
  ...Object.keys(old.chapters).filter((k) => /^ENERGY [a-z]+ · year\./.test(k) || k.startsWith(`${T}land.year.`)),
]);
for (const k of chapKeys) { n++; const a = old.chapters[k] || null; const b = nr.chapterWords(k) || null; if (a !== b) bad(`chapters ${k}: old ${J(a)} new ${J(b)}`); }
console.log(`1b. tpl_chapters year lines and landings: ${n} keys asked, ${fails - f0} differ`);
f0 = fails; n = 0;
const depthKeys = new Set([
  ...x([...KIND, 'selfpunish', 'zz'], stray(GATE)).map(([k, g]) => `TEMPLATED tpl_depth · year_bond.${k}.${g}`), ...x(stray(GOD), stray(DOM)).map(([g, d]) => `GOD ${g} · year_domain.${d}`),
  ...Object.keys(old.depth).filter((k) => k.includes('year_bond.') || k.includes('year_domain.')),
]);
for (const k of depthKeys) { n++; const a = old.depth[k] || null; const b = nr.depthWords(k) || null; if (a !== b) bad(`depth ${k}: old ${J(a)} new ${J(b)}`); }
console.log(`1c. tpl_depth year bond and year domain: ${n} keys asked, ${fails - f0} differ`);
f0 = fails; n = 0;
const signIn = (k) => (k.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [])[0];
const SIGNS = ['乙巳', '丙午', '丁未', '戊申', '甲辰']; const FAM = ['officer', 'wealth', 'output', 'seal', 'self', 'any'];
const REACT = ['yangren_qisha', 'shishen_qisha', 'sha_yin', 'guansha', 'cai_guansha', 'shangguan_guan', 'guan_yin', 'xiao_shi', 'shishang_cai', 'shangguan_yin', 'bijie_cai', 'cai_yin', 'bijie_bang', 'feeds_heavy'];
const MEET = ['day_same', 'day_opposed', 'decade_same', 'birth_same']; const WP = ['sign', 'mood', 'light', 'ends', 'work', 'gathers', 'heard', 'body', 'turns', 'asks'];
const yearBase = [
  ...x(['feel', 'makeup', 'mantra'], SIGNS, stray(FN), stray(STATE)).map((p) => p.join('.')), ...x(['seasons'], SIGNS, stray(FN), stray(SG)).map((p) => p.join('.')),
  ...x(SIGNS, [...x(stray(KIND), stray(GATE)).map((p) => p.join('.')), 'none']).map(([s, l]) => `animal.${s}.${l}`), ...x(SIGNS, stray(SG)).map(([s, g]) => `closing.${s}.${g}`),
  ...x(stray(GOD), stray(DOM)).map(([g, d]) => `domain.${g}.${d}`), ...x(stray(KIND), stray(GATE)).map(([k, g]) => `land.${k}.${g}`),
  ...x(['double', 'clash', 'loud', 'zz'], stray(SG)).map(([k, s]) => `turn.${k}.${s}`), ...x(stray(REACT), stray(FAM), ['strong', 'weak']).map((p) => `react.${p.join('.')}`),
  ...stray(STAR).map((s) => `star.${s}`), ...stray(MEET).map((m) => `meet.${m}`), 'lunar.before', 'lunar.after', 'lunar.zz', 'hex.none',
  ...Array.from({ length: 66 }, (_, i) => i).flatMap((i) => [`hexname.${i}`, `hex.${i}`, ...[1, 2, 3, 4, 5, 6, 7].map((l) => `hex.${i}.${l}`)]),
  ...x(SIGNS, stray(WP)).map(([s, k]) => `world.${s}.${k}`), ...SIGNS.map((s) => `worldname.${s}`), ...x(['seeker', 'advisor', 'zz'], SIGNS).map(([t, s]) => `tease.${t}.${s}`),
  ...['feel', 'makeup', 'mantra', 'seasons', 'turn', 'hex', 'hexline', 'zz'].map((t) => `title.${t}`), ...SIGNS.map((s) => `title.animal.${s}`), ...stray(DOM).map((d) => `title.domain.${d}`),
  ...stray(GATE).map((g) => `title.land.${g}`), ...stray(STAR).map((s) => `title.star.${s}`), ...stray(MEET).map((m) => `title.meet.${m}`), ...x(stray(REACT), stray(FAM)).map((p) => `title.react.${p.join('.')}`), ...stray(WP).map((k) => `title.world.${k}`),
];
const yearKeys = new Set([...yearBase, ...yearBase.map((k) => `lived.${k}`), ...Object.keys(old.year)]);
for (const k of yearKeys) { n++; const s = signIn(k); const a = old.year[k] ?? null; const b = ny.yearWords(k, s ? yearOfPillar[s] : null); if (a !== b) bad(`year ${k}: old ${J(a)} new ${J(b)}`); }
console.log(`1d. tpl_year units: ${n} keys asked (all ${Object.keys(old.year).length} written ones and every key the resolver's templates can build, present and lived), ${fails - f0} differ`);

// ── 2. the exports ───────────────────────────────────────────────
f0 = fails;
for (const m of ['src/engine/almanac/index.js', 'src/engine/almanac/yearSign.js', 'src/engine/almanac/yearReactions.js', 'src/engine/almanac/heluo.js', 'src/engine/calculator.js', 'src/components/dashboard/almanac/almanacResolve.js', 'src/components/dashboard/almanac/yearResolve.js']) {
  const a = await imp(BASE, m); const b = await imp(NEW, m); const an = Object.keys(a).sort(); const bn = Object.keys(b).sort();
  const gone = an.filter((k) => !bn.includes(k)); const added = bn.filter((k) => !an.includes(k)); let same = 0;
  for (const k of an) { if (!(k in b)) continue; if (J(a[k]) === J(b[k]) && typeof a[k] === typeof b[k]) same++; else bad(`${m} export ${k} differs`); }
  if (gone.length) bad(`${m}: exports gone ${gone.join(', ')}`);
  console.log(`2. ${m}: ${an.length} exports of main, ${same} deep-equal, gone ${gone.length}${added.length ? `, new: ${added.join(', ')}` : ''}`);
}

// ── 3. the resolvers and the engine's year functions ─────────────
f0 = fails;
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
  // beside the tool's cases: a child (the .early lines, the held gates) and a birth whose month returns (伏吟)
  ['child', { year: 2014, month: 3, day: 9, hour: 11, gender: 'female' }], ['return', { year: 2001, month: 12, day: 20, hour: 10, gender: 'male' }],
];
const DAYS = ['2025-06-16', '2026-12-07', '2027-06-16'];
for (let t = Date.UTC(2025, 0, 3); t < Date.UTC(2028, 1, 10); t += 23 * 86400000) DAYS.push(new Date(t).toISOString().slice(0, 10));
const mods = async (root) => ({ calc: (await imp(root, 'src/engine/calculator.js')).calculateBaziChart, R: await imp(root, 'src/components/dashboard/almanac/almanacResolve.js'), Y: await imp(root, 'src/components/dashboard/almanac/yearResolve.js'),
  S: await imp(root, 'src/engine/almanac/yearSign.js'), X: await imp(root, 'src/engine/almanac/yearReactions.js'), H: await imp(root, 'src/engine/almanac/heluo.js'), A: await imp(root, 'src/engine/almanac/index.js') });
const A = await mods(BASE); const B = await mods(NEW); let runs = 0;
const cmp = (what, fa, fb) => { runs++; let a, b; try { a = J(fa()); } catch (e) { a = 'THROW ' + e.message; } try { b = J(fb()); } catch (e) { b = 'THROW ' + e.message; } if (a !== b) bad(`${what}: differs`); };
for (const [id, birth] of CASES) {
  const bd = `${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')}`; const hu = !!birth.hourUnknown;
  const input = { ...birth, hour: birth.hour ?? 12, location: 'Beijing' };
  const ca = A.calc(input); const cb = B.calc(input);
  cmp(`${id} chart`, () => ca, () => cb);
  for (const d of DAYS) {
    for (const kind of ['day', 'hub', 'month', 'year']) cmp(`${id} resolveAlmanac ${kind} ${d}`, () => A.R.resolveAlmanac(ca, { kind, date: d, hourUnknown: hu, birthDate: bd }), () => B.R.resolveAlmanac(cb, { kind, date: d, hourUnknown: hu, birthDate: bd }));
    for (const lived of [false, true]) cmp(`${id} resolveYear ${d} lived ${lived}`, () => A.Y.resolveYear(ca, { date: d, birthDate: bd, hourUnknown: hu, lived }), () => B.Y.resolveYear(cb, { date: d, birthDate: bd, hourUnknown: hu, lived }));
    cmp(`${id} yearSign ${d}`, () => A.S.yearSign(ca, d), () => B.S.yearSign(cb, d));
    cmp(`${id} pushCodes ${d}`, () => A.R.almanacPushCodes(ca, { date: new Date(`${d}T04:00:00Z`), hourUnknown: hu, birthDate: bd }), () => B.R.almanacPushCodes(cb, { date: new Date(`${d}T04:00:00Z`), hourUnknown: hu, birthDate: bd }));
  }
  for (const t of ['free', 'seeker', 'advisor']) for (const d of DAYS.slice(0, 6)) cmp(`${id} yearPlan`, () => A.Y.yearPlan(d, t), () => B.Y.yearPlan(d, t));
}
for (let y = 2018; y <= 2040; y++) cmp(`worldSign ${y}`, () => A.X.worldSign(y), () => B.X.worldSign(y));
for (let i = 0; i < 64; i++) { const l = [0, 1, 2, 3, 4, 5].map((b) => (i >> b) & 1); cmp(`hexOf ${i}`, () => A.H.hexOf(l), () => B.H.hexOf(l)); }
for (let i = 0; i <= 65; i++) cmp(`linesOf ${i}`, () => A.H.linesOf(i), () => B.H.linesOf(i));
console.log(`3. resolvers and engine year functions: ${runs} outputs compared on ${CASES.length} invented charts and ${DAYS.length} days, ${fails - f0} differ`);
console.log(fails ? `FAIL: ${fails} differences` : 'PASS: 0 differences');
process.exit(fails ? 1 : 0);
