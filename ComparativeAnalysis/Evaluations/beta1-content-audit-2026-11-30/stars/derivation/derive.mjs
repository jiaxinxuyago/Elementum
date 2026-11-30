// ===================================================================
// Stars (神煞) derivation check · Beta 1 content audit, 2026-11-30
// ===================================================================
// Read-only: builds charts with the app's calculator, prints what the engine
// (starsOf / arrivingStars) and the page resolver (resolveStars) give, derives
// the same stars independently from a hand transcription of
// research/shensha-rules.json (the T tables below; stars.js is NOT used for
// the derivation), and diffs the two.
//   node derive.mjs            → prints everything; writes derive-output.txt,
//                                 derive-result.json and chart-table.md here
// Sections of the output:
//   A  my transcription vs shensha-rules.json, cell by cell
//   B  the engine's tables (stars.js) vs shensha-rules.json, cell by cell
//   C  the charts: pillars, engine stars, page model, table derivation, diff
//   D  page checks and tallies (engine observations)
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../../..');
const APP = path.join(ROOT, 'Elementum_App/src');
const { calculateBaziChart } = await import(path.join(APP, 'engine/calculator.js'));
const { buildEnergyChart } = await import(path.join(APP, 'engine/buildEnergyChart.js'));
const { buildJourneyModel } = await import(path.join(APP, 'components/journey/journeyData.js'));
const { STEM_CARD_DATA } = await import(path.join(APP, 'content/index.js'));
const { resolveStars } = await import(path.join(APP, 'components/reading/depthResolve.js'));
const ENGINE = await import(path.join(APP, 'engine/depth/stars.js'));
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'ComparativeAnalysis/Handoffs/2026-10-17-domains/research/shensha-rules.json'), 'utf8'));

const YEAR = 2026; const TODAY = '2026-11-30';
const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥';
const GATES = ['year', 'month', 'day', 'hour'];
const lines = []; const say = (s = '') => { lines.push(s); console.log(s); };

// ── T: my transcription of the tables in shensha-rules.json ─────────
// key → target(s). Stem-keyed tables list all ten stems, branch-keyed all twelve branches.
const T = {
  天乙贵人: { key: 'stem', 甲: '丑未', 乙: '子申', 丙: '亥酉', 丁: '亥酉', 戊: '丑未', 己: '子申', 庚: '丑未', 辛: '寅午', 壬: '卯巳', 癸: '卯巳' },
  文昌贵人: { key: 'stem', 甲: '巳', 乙: '午', 丙: '申', 丁: '酉', 戊: '申', 己: '酉', 庚: '亥', 辛: '子', 壬: '寅', 癸: '卯' },
  天德贵人: { key: 'branch', 寅: '丁', 卯: '申', 辰: '壬', 巳: '辛', 午: '亥', 未: '甲', 申: '癸', 酉: '寅', 戌: '丙', 亥: '乙', 子: '巳', 丑: '庚' },
  月德贵人: { key: 'branch', 子: '壬', 丑: '庚', 寅: '丙', 卯: '甲', 辰: '壬', 巳: '庚', 午: '丙', 未: '甲', 申: '壬', 酉: '庚', 戌: '丙', 亥: '甲' },
  禄神: { key: 'stem', 甲: '寅', 乙: '卯', 丙: '巳', 丁: '午', 戊: '巳', 己: '午', 庚: '申', 辛: '酉', 壬: '亥', 癸: '子' },
  金舆: { key: 'stem', 甲: '辰', 乙: '巳', 丙: '未', 丁: '申', 戊: '未', 己: '申', 庚: '戌', 辛: '亥', 壬: '丑', 癸: '寅' },
  将星: { key: 'branch', 子: '子', 丑: '酉', 寅: '午', 卯: '卯', 辰: '子', 巳: '酉', 午: '午', 未: '卯', 申: '子', 酉: '酉', 戌: '午', 亥: '卯' },
  红鸾: { key: 'branch', 子: '卯', 丑: '寅', 寅: '丑', 卯: '子', 辰: '亥', 巳: '戌', 午: '酉', 未: '申', 申: '未', 酉: '午', 戌: '巳', 亥: '辰' },
  天喜: { key: 'branch', 子: '酉', 丑: '申', 寅: '未', 卯: '午', 辰: '巳', 巳: '辰', 午: '卯', 未: '寅', 申: '丑', 酉: '子', 戌: '亥', 亥: '戌' },
  华盖: { key: 'branch', 子: '辰', 丑: '丑', 寅: '戌', 卯: '未', 辰: '辰', 巳: '丑', 午: '戌', 未: '未', 申: '辰', 酉: '丑', 戌: '戌', 亥: '未' },
  驿马: { key: 'branch', 子: '寅', 丑: '亥', 寅: '申', 卯: '巳', 辰: '寅', 巳: '亥', 午: '申', 未: '巳', 申: '寅', 酉: '亥', 戌: '申', 亥: '巳' },
  桃花: { key: 'branch', 子: '酉', 丑: '午', 寅: '卯', 卯: '子', 辰: '酉', 巳: '午', 午: '卯', 未: '子', 申: '酉', 酉: '午', 戌: '卯', 亥: '子' },
  羊刃: { key: 'stem', 甲: '卯', 乙: '', 丙: '午', 丁: '', 戊: '午', 己: '', 庚: '酉', 辛: '', 壬: '子', 癸: '' },
  劫煞: { key: 'branch', 子: '巳', 丑: '寅', 寅: '亥', 卯: '申', 辰: '巳', 巳: '寅', 午: '亥', 未: '申', 申: '巳', 酉: '寅', 戌: '亥', 亥: '申' },
  亡神: { key: 'branch', 子: '亥', 丑: '申', 寅: '巳', 卯: '寅', 辰: '亥', 巳: '申', 午: '巳', 未: '寅', 申: '亥', 酉: '申', 戌: '巳', 亥: '寅' },
  孤辰: { key: 'branch', 子: '寅', 丑: '寅', 寅: '巳', 卯: '巳', 辰: '巳', 巳: '申', 午: '申', 未: '申', 申: '亥', 酉: '亥', 戌: '亥', 亥: '寅' },
  寡宿: { key: 'branch', 子: '戌', 丑: '戌', 寅: '丑', 卯: '丑', 辰: '丑', 巳: '辰', 午: '辰', 未: '辰', 申: '未', 酉: '未', 戌: '未', 亥: '戌' },
};
const T_KUIGANG = ['庚辰', '庚戌', '壬辰', '戊戌'];
const T_VOID = { 甲子: '戌亥', 甲戌: '申酉', 甲申: '午未', 甲午: '辰巳', 甲辰: '寅卯', 甲寅: '子丑' }; // by the head of the 旬
// what the table's "match" says each star is matched against
const T_ON = { 天德贵人: 'cell', 月德贵人: 'stem' }; // every other star: branch. cell = stem months matched on stems, trigram months (卯午酉子) on branches
const TIANDE_BRANCH_MONTHS = '卯午酉子';
// the bases marked common in shensha-rules.json that the page uses (owner W7: day stem for 天乙/文昌; year-stem bases kept as alternates)
const T_BASE = { 天乙贵人: ['dayStem'], 文昌贵人: ['dayStem'], 天德贵人: ['monthBranch'], 月德贵人: ['monthBranch'], 禄神: ['dayStem'], 金舆: ['dayStem'], 将星: ['yearBranch', 'dayBranch'], 红鸾: ['yearBranch'], 天喜: ['yearBranch'], 华盖: ['yearBranch', 'dayBranch'], 驿马: ['yearBranch', 'dayBranch'], 桃花: ['yearBranch', 'dayBranch'], 羊刃: ['dayStem'], 劫煞: ['yearBranch', 'dayBranch'], 亡神: ['yearBranch', 'dayBranch'], 孤辰: ['yearBranch'], 寡宿: ['yearBranch'] };
const ZH_OF_ID = { tianyi: '天乙贵人', wenchang: '文昌贵人', tiande: '天德贵人', yuede: '月德贵人', lu: '禄神', jinyu: '金舆', jiangxing: '将星', hongluan: '红鸾', tianxi: '天喜', huagai: '华盖', yima: '驿马', taohua: '桃花', yangren: '羊刃', jiesha: '劫煞', wangshen: '亡神', guchen: '孤辰', guasu: '寡宿', kuigang: '魁罡', kongwang: '空亡' };
const ID_OF_ZH = Object.fromEntries(Object.entries(ZH_OF_ID).map(([a, b]) => [b, a]));
const SHORT = { tianyi: '天乙', wenchang: '文昌', tiande: '天德', yuede: '月德', lu: '禄', jinyu: '金舆', jiangxing: '将星', hongluan: '红鸾', tianxi: '天喜', huagai: '华盖', yima: '驿马', taohua: '桃花', yangren: '羊刃', jiesha: '劫煞', wangshen: '亡神', guchen: '孤辰', guasu: '寡宿', kuigang: '魁罡', kongwang: '空亡' };
const G1 = { year: 'Y', month: 'M', day: 'D', hour: 'H' };

// ── A · my transcription vs the JSON ────────────────────────────────
say('=== A · transcription (T) vs shensha-rules.json, cell by cell ===');
const flat = (v) => (v == null ? '' : Array.isArray(v) ? v.join('') : typeof v === 'object' ? v.target : String(v));
let aCells = 0; let aDiff = 0;
for (const [zh, t] of Object.entries(T)) {
  const jt = RULES.stars[zh].table;
  for (const k of (t.key === 'stem' ? HS : EB)) { aCells++; if (flat(jt[k]) !== t[k]) { aDiff++; say(`  T differs ${zh} ${k}: T ${t[k]} · json ${flat(jt[k])}`); } }
}
for (const [h, v] of Object.entries(T_VOID)) { aCells++; if (flat(RULES.stars.空亡.table[`${h}旬`]) !== v) { aDiff++; say(`  T differs 空亡 ${h}旬`); } }
aCells += 4; if (RULES.stars.魁罡.table.day_pillars.join() !== T_KUIGANG.join()) { aDiff++; say('  T differs 魁罡'); }
for (const k of EB) { const kind = RULES.stars.天德贵人.table[k].kind.startsWith('branch'); if (kind !== TIANDE_BRANCH_MONTHS.includes(k)) { aDiff++; say(`  T differs 天德 kind ${k}`); } }
say(`  ${aCells} cells, ${aDiff} differ`);

// ── B · the engine's tables vs the JSON ─────────────────────────────
say('\n=== B · engine tables (stars.js) vs shensha-rules.json, cell by cell ===');
const tableB = [];
const eTargets = (star, k) => (star.fn ? star.fn(k) : star.map?.[k]) || '';
for (const star of ENGINE.STARS) {
  const zh = star.zh === '文昌' ? '文昌贵人' : star.zh; const jt = RULES.stars[zh].table; const t = T[zh];
  const keys = [...(t.key === 'stem' ? HS : EB)]; const diffs = [];
  for (const k of keys) { const e = [...eTargets(star, k)].sort().join(''); const j = [...flat(jt[k])].sort().join(''); if (e !== j) diffs.push(`${k}: code ${e || '—'} · table ${j || '—'}`); }
  const jsonBases = RULES.stars[zh].bases.filter((b) => b.common).map((b) => b.base).join(' + ');
  tableB.push({ id: star.id, zh: star.zh, codeBase: star.base.join(' + '), codeOn: star.on, jsonBases, allJsonBases: RULES.stars[zh].bases.map((b) => `${b.base}${b.common ? '' : ' (uncommon)'}`).join('; '), match: RULES.stars[zh].match, cells: keys.length, diffs, kind: star.kind, valence: RULES.stars[zh].valence });
  say(`  ${star.zh.padEnd(5, '　')} base ${star.base.join('+').padEnd(22)} on ${star.on.padEnd(6)} cells ${keys.length} differ ${diffs.length}${diffs.length ? ' → ' + diffs.join('; ') : ''}   | table common bases: ${jsonBases} | kind ${star.kind} · table valence ${RULES.stars[zh].valence}`);
}
// 空亡: all 60 pillars
{ let d = 0; const diffs = [];
  for (let i = 0; i < 60; i++) { const s = HS[i % 10]; const b = EB[i % 12]; const head = HS[0] + EB[((i % 12) - (i % 10) + 12) % 12]; const e = ENGINE.voidOf({ stem: s, branch: b }).join(''); if (e !== T_VOID[head]) { d++; diffs.push(`${s}${b}: code ${e} · table ${T_VOID[head]}`); } }
  tableB.push({ id: 'kongwang', zh: '空亡', codeBase: 'dayPillar', codeOn: 'branch (year, month, hour)', jsonBases: RULES.stars.空亡.bases.filter((b) => b.common).map((b) => b.base).join(' + '), cells: 60, diffs, kind: 'test', valence: RULES.stars.空亡.valence, match: RULES.stars.空亡.match });
  say(`  空亡　　　 voidOf over the 60 pillars: differ ${d} | table common bases: ${RULES.stars.空亡.bases.filter((b) => b.common).map((b) => b.base).join(' + ')} | kind test · table valence ${RULES.stars.空亡.valence}`);
  const kd = ENGINE.DAY_PILLAR_STARS[0].days; const kdiff = [...kd].sort().join() === [...T_KUIGANG].sort().join() ? [] : [`code ${kd} · table ${T_KUIGANG}`];
  tableB.push({ id: 'kuigang', zh: '魁罡', codeBase: 'dayPillar', codeOn: 'day pillar', jsonBases: 'day pillar', cells: 4, diffs: kdiff, kind: 'test', valence: RULES.stars.魁罡.valence, match: RULES.stars.魁罡.match });
  say(`  魁罡　　　 days ${kd.join(' ')}: differ ${kdiff.length} (60 pillars checked: ${[...Array(60)].filter((_, i) => kd.includes(HS[i % 10] + EB[i % 12]) !== T_KUIGANG.includes(HS[i % 10] + EB[i % 12])).length} differ) | kind test · table valence ${RULES.stars.魁罡.valence}`);
}
// the alternates the code keeps (not shown): do they match the variants in the JSON?
say('  alternates kept in code (alt, not shown on the page):');
{ const ty = ENGINE.STARS.find((s) => s.id === 'tianyi'); say(`    天乙 alt 庚 → ${ty.alt.map.庚} · json variant 庚 → ${RULES.stars.天乙贵人.variants[0].change.庚.join('')}`);
  const yr = ENGINE.STARS.find((s) => s.id === 'yangren'); say(`    羊刃 alt ${JSON.stringify(yr.alt.map)} · json variant ${JSON.stringify(RULES.stars.羊刃.variants[0].change)}`); }

// ── the independent derivation ──────────────────────────────────────
const baseValue = (p, base) => ({ dayStem: p.day.stem, yearBranch: p.year.branch, dayBranch: p.day.branch, monthBranch: p.month.branch })[base];
const ownGate = { yearBranch: 'year', dayBranch: 'day', monthBranch: 'month' };
const voidFromTable = (pillar) => { const s = HS.indexOf(pillar.stem); const b = EB.indexOf(pillar.branch); return T_VOID[`甲${EB[(b - s + 12) % 12]}`]; };
/** natal stars from the tables: [{ id, gate, part, base }]; rules: W13 (no star on its own base), S5 (the Virtues count on the day stem), hour skipped when unknown */
function tableNatal(p, hu) {
  const out = []; const seen = new Set();
  for (const [zh, t] of Object.entries(T)) for (const base of T_BASE[zh]) {
    const k = baseValue(p, base); const targets = t[k] || '';
    const on = T_ON[zh] === 'stem' ? 'stem' : T_ON[zh] === 'cell' ? (TIANDE_BRANCH_MONTHS.includes(k) ? 'branch' : 'stem') : 'branch';
    for (const g of GATES) {
      if (hu && g === 'hour') continue;
      if (on === 'branch' && ownGate[base] === g) continue; // W13
      if (!targets.includes(p[g][on])) continue;
      const key = `${ID_OF_ZH[zh]}@${g}`; if (seen.has(key)) continue; seen.add(key);
      out.push({ id: ID_OF_ZH[zh], gate: g, part: on, base });
    }
  }
  if (T_KUIGANG.includes(p.day.stem + p.day.branch)) out.push({ id: 'kuigang', gate: 'day', part: 'pillar', base: 'dayPillar' });
  const vd = voidFromTable(p.day);
  for (const g of ['year', 'month', 'hour']) if (!(hu && g === 'hour') && vd.includes(p[g].branch)) out.push({ id: 'kongwang', gate: g, part: 'branch', base: 'dayPillar' });
  return out;
}
/** the stars a passing pillar meets, from the tables (every base the page uses; no natal filter) */
function tableArriving(p, x) {
  const out = [];
  if (voidFromTable(p.day).includes(x.branch)) out.push('kongwang');
  for (const [zh, t] of Object.entries(T)) {
    const hit = T_BASE[zh].some((base) => { const k = baseValue(p, base); const targets = t[k] || ''; const on = T_ON[zh] === 'stem' ? 'stem' : T_ON[zh] === 'cell' ? (TIANDE_BRANCH_MONTHS.includes(k) ? 'branch' : 'stem') : 'branch'; return targets.includes(x[on]); });
    if (hit) out.push(ID_OF_ZH[zh]);
  }
  return out;
}
/** W13 nuance: a base branch that is its own star (午 year = its own 将星) and is lit all the same, through the other base */
const crossSeat = (p, rows) => rows.filter((r) => { const zh = ZH_OF_ID[r.id]; const t = T[zh]; if (!t || !T_BASE[zh] || T_BASE[zh].length < 2) return false; return (r.gate === 'year' && r.base === 'dayBranch' && t[p.year.branch] === p.year.branch) || (r.gate === 'day' && r.base === 'yearBranch' && t[p.day.branch] === p.day.branch); }).map((r) => `${ZH_OF_ID[r.id]}@${r.gate}`);
const yearPillar = (y) => ({ stem: HS[(((y - 4) % 10) + 10) % 10], branch: EB[(((y - 4) % 12) + 12) % 12] });
// 立春 (Beijing civil date and hour) for the birth years used below, to check the calculator's year pillar independently
const LICHUN = { 1947: [2, 4, 23], 1967: [2, 4, 20], 1984: [2, 4, 23], 1990: [2, 4, 10], 1992: [2, 4, 21], 1995: [2, 4, 15], 1998: [2, 4, 8], 2000: [2, 4, 20], 2006: [2, 4, 7] };

// ── C · the charts ──────────────────────────────────────────────────
const B = (year, month, day, hour, gender, hu = false, note = '') => ({ birth: { year, month, day, hour, location: 'Beijing', gender }, hu, note });
const CHARTS = [
  B(1995, 4, 29, 18, 'male', false, 'qa review chart'),
  B(1990, 9, 17, 5, 'male', false, 'qa review chart'),
  B(1992, 5, 25, 12, 'female', true, 'qa review chart · hour unknown'),
  B(1985, 4, 29, 10, 'female', false, '魁罡 戊戌'),
  B(1992, 1, 5, 10, 'male', false, '魁罡 庚辰 · born before 立春'),
  B(1970, 9, 27, 10, 'female', false, '魁罡 庚戌'),
  B(1995, 8, 29, 10, 'male', false, '魁罡 壬辰'),
  B(1990, 2, 3, 12, 'female', false, 'born before 立春'),
  B(1984, 2, 4, 12, 'male', false, 'born on the 立春 day, before its hour'),
  B(2000, 1, 1, 8, 'female', false, 'born before 立春'),
  B(1967, 2, 3, 15, 'male', true, 'born before 立春 · hour unknown'),
  B(1998, 2, 2, 20, 'female', false, 'born before 立春 · 魁罡 庚辰'),
  B(1990, 2, 4, 12, 'male', false, 'born on the 立春 day, after its hour (control)'),
  B(1995, 1, 19, 9, 'female', false, 'born before 立春 · 魁罡 庚戌'),
  B(1976, 7, 15, 3, 'female', false, ''),
  B(1988, 11, 8, 14, 'male', false, ''),
  B(2003, 3, 21, 7, 'female', true, 'hour unknown'),
  B(1961, 6, 10, 22, 'male', false, ''),
  B(1979, 12, 25, 16, 'female', false, ''),
  B(2008, 10, 2, 11, 'male', false, ''),
  B(1954, 5, 5, 6, 'female', false, ''),
  B(1999, 6, 30, 1, 'male', true, 'hour unknown'),
  B(1982, 8, 18, 19, 'female', false, ''),
  B(2012, 4, 12, 9, 'male', false, 'reader under sixteen'),
  B(2019, 9, 9, 13, 'female', false, 'reader under sixteen'),
  B(1947, 3, 9, 17, 'male', false, ''),
  B(1993, 12, 12, 23, 'female', false, 'late 子 hour'),
  B(2005, 7, 7, 0, 'male', false, ''),
  B(1986, 3, 3, 21, 'female', true, 'hour unknown'),
  B(1972, 10, 30, 4, 'male', false, ''),
  B(2006, 1, 20, 14, 'female', false, 'born before 立春'),
  B(1964, 11, 22, 8, 'male', true, 'hour unknown'),
];
say(`\n=== C · ${CHARTS.length} charts (resolveStars options as qa-reading-coverage.mjs: year ${YEAR}, today '${TODAY}') ===`);
const cover = { stem: new Set(), yb: new Set(), mb: new Set(), kg: new Set() }; const result = [];
const tally = { natalDiff: 0, arrDiff: 0, noteDiff: 0, dupCard: 0, multiNote: 0, countMismatch: 0, hiddenHour: 0, yearPillarWrong: 0, yearVoid: 0, mutualVoid: 0, ownSeat: 0, arrivingTwice: 0, natalInArriving: 0, kindHelpTaohua: 0 };
const starHits = {}; const touch = (k, id) => { (tally[k + 'Charts'] ||= new Set()).add(id); };
CHARTS.forEach((c, i) => {
  const id = `C${String(i + 1).padStart(2, '0')}`; const { birth, hu } = c;
  const chart = calculateBaziChart(birth); const p = chart.pillars;
  const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[p.day.stem] });
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: YEAR, today: TODAY };
  const pil = GATES.map((g) => p[g].stem + p[g].branch).join(' ');
  cover.stem.add(p.day.stem); cover.yb.add(p.year.branch); cover.mb.add(p.month.branch); if (T_KUIGANG.includes(p.day.stem + p.day.branch)) cover.kg.add(p.day.stem + p.day.branch);
  const bd = `${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')}`;
  say(`\n── ${id} · ${bd} ${String(birth.hour).padStart(2, '0')}:00 ${birth.gender}${hu ? ' · HOUR UNKNOWN' : ''}${c.note ? ` · ${c.note}` : ''}`);
  say(`   pillars  year ${p.year.stem}${p.year.branch} · month ${p.month.stem}${p.month.branch} · day ${p.day.stem}${p.day.branch} · hour ${p.hour.stem}${p.hour.branch}${hu ? ' (not read)' : ''}   void of the day: ${voidFromTable(p.day)}`);
  // the year pillar against 立春, independently
  const lc = LICHUN[birth.year]; let ypNote = '';
  if (birth.month <= 2 && lc) {
    const before = birth.month < lc[0] || (birth.month === lc[0] && (birth.day < lc[1] || (birth.day === lc[1] && birth.hour < lc[2])));
    const exp = yearPillar(before ? birth.year - 1 : birth.year); const ok = exp.stem === p.year.stem && exp.branch === p.year.branch;
    ypNote = `${before ? 'before' : 'after'} 立春 ${birth.year}-0${lc[0]}-0${lc[1]} ~${lc[2]}h → expect ${exp.stem}${exp.branch}: ${ok ? 'OK' : 'WRONG'}`; if (!ok) { tally.yearPillarWrong++; }
    say(`   year pillar check: ${ypNote}`);
  }
  // engine
  const eN = ENGINE.starsOf(chart, { hourUnknown: hu });
  say(`   engine starsOf : ${eN.map((s) => `${s.zh}@${s.gate}(${s.part}, ${s.base})`).join(' · ') || '(none)'}`);
  // table
  const tN = tableNatal(p, hu);
  say(`   table natal    : ${tN.map((s) => `${ZH_OF_ID[s.id]}@${s.gate}(${s.part}, ${s.base})`).join(' · ') || '(none)'}`);
  const eSet = new Set(eN.map((s) => `${s.id}@${s.gate}`)); const tSet = new Set(tN.map((s) => `${s.id}@${s.gate}`));
  const onlyE = [...eSet].filter((x) => !tSet.has(x)); const onlyT = [...tSet].filter((x) => !eSet.has(x));
  const partDiff = eN.filter((s) => { const t = tN.find((x) => x.id === s.id && x.gate === s.gate); return t && t.part !== s.part; }).map((s) => `${s.id}@${s.gate}`);
  if (onlyE.length || onlyT.length || partDiff.length) { tally.natalDiff++; say(`   NATAL DIFF     : engine only [${onlyE}] · table only [${onlyT}] · part differs [${partDiff}]`); } else say('   natal diff     : none');
  for (const s of eN) (starHits[s.id] ||= new Set()).add(id);
  // page model
  const R = resolveStars(chart, opts);
  const cards = [...R.help, ...R.test];
  say(`   page title     : "${R.claim.text}"   (age ${R.age}; count ${R.count}; cards ${cards.length}: help ${R.help.length}, test ${R.test.length})`);
  for (const grp of ['help', 'test']) for (const s of R[grp]) say(`     ${grp} card  ${s.zh} ${s.en} · where "${s.where}" · readings ${s.readings.map((r) => `${r.gate}.${r.tense}${r.emptyNote ? ' +EMPTY-SEAT-NOTE' : ''}${r.draft ? ' (draft)' : ''}`).join(', ')}`);
  // page checks
  const ids = cards.map((s) => s.id); if (new Set(ids).size !== ids.length) { tally.dupCard++; say('   PAGE: the same guest has two cards'); }
  const numWord = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  const titleN = numWord.indexOf(R.claim.text.split(' ')[0]) >= 0 ? numWord.indexOf(R.claim.text.split(' ')[0]) : Number(R.claim.text.split(' ')[0]);
  if (titleN !== cards.length || new Set(eN.map((s) => s.id)).size !== cards.length) { tally.countMismatch++; say(`   PAGE: title says ${titleN}, cards ${cards.length}, distinct natal stars ${new Set(eN.map((s) => s.id)).size}`); }
  for (const s of cards) { const n = s.readings.filter((r) => r.emptyNote).length; if (n > 1) { tally.multiNote++; touch('multiNote', id); say(`   PAGE: ${s.zh} carries the Empty Seat note ${n} times on one card (gates ${s.readings.filter((r) => r.emptyNote).map((r) => r.gate)})`); } }
  if (cards.some((s) => s.id === 'kongwang') && cards.some((s) => s.readings.some((r) => r.emptyNote))) touch('emptyCardAndNote', id);
  // Empty Seat notes against the table
  const vd = voidFromTable(p.day);
  const expNotes = tN.filter((s) => s.id !== 'kongwang' && s.part === 'branch' && vd.includes(p[s.gate].branch)).map((s) => `${s.id}@${s.gate}`).sort();
  const gotNotes = cards.flatMap((s) => s.readings.filter((r) => r.emptyNote).map((r) => `${s.id}@${r.gate}`)).sort();
  if (expNotes.join() !== gotNotes.join()) { tally.noteDiff++; say(`   NOTE DIFF      : page [${gotNotes}] · table [${expNotes}]`); } else say(`   Empty Seat notes: ${gotNotes.join(', ') || 'none'} (as the table gives)`);
  // a stem-matched Virtue on a pillar whose branch is void: no note by rule (the star is on the stem)
  const stemOnVoid = tN.filter((s) => s.part === 'stem' && s.gate !== 'day' && vd.includes(p[s.gate].branch)).map((s) => `${s.id}@${s.gate}`); if (stemOnVoid.length) { touch('stemOnVoid', id); say(`   note: stem-matched star on a pillar whose branch is void, no note printed: ${stemOnVoid}`); }
  // arriving: decades
  const age = (() => { const t = new Date(`${TODAY}T12:00:00`); return t.getFullYear() - birth.year - (t.getMonth() + 1 < birth.month || (t.getMonth() + 1 === birth.month && t.getDate() < birth.day) ? 1 : 0); })();
  const luck = chart.luckPillars || []; const cur = luck.find((l) => l.startAge <= age && age <= (l.endAge ?? l.startAge + 9)); const next = cur ? luck[luck.indexOf(cur) + 1] : luck.find((l) => l.startAge > age);
  const shownNatal = new Set(tN.map((s) => s.id)); // what the reader sees as natal
  const fullNatal = new Set(tableNatal(p, false).map((s) => s.id)); const hidden = [...fullNatal].filter((x) => !shownNatal.has(x));
  if (hu && hidden.length) say(`   hour unknown   : stars that sit only on the unread hour pillar (not shown as cards): ${hidden.map((x) => ZH_OF_ID[x])}`);
  let arrDiffHere = false;
  for (const [l, tag] of [[cur, 'now'], [next, 'coming']]) {
    if (!l) continue;
    const eAll = ENGINE.arrivingStars(chart, l); const ePage = R.arriving.filter((s) => s.decade.startYear === l.startYear).map((s) => s.id);
    const tAll = tableArriving(p, l); const tPage = tAll.filter((x) => !shownNatal.has(x));
    say(`   decade ${tag.padEnd(6)} ${l.stem}${l.branch} ${l.startYear}–${l.endYear ?? l.startYear + 9}: engine ${eAll.map((s) => `${s.zh}${s.natal ? '(natal)' : ''}`).join(' ') || '—'} | page shows ${ePage.map((x) => SHORT[x]).join(' ') || '—'} | table (not natal on the page) ${tPage.map((x) => SHORT[x]).join(' ') || '—'}`);
    if ([...ePage].sort().join() !== [...tPage].sort().join()) { arrDiffHere = true; const miss = tPage.filter((x) => !ePage.includes(x)); const extra = ePage.filter((x) => !tPage.includes(x)); say(`   ARRIVING DIFF  : decade ${l.stem}${l.branch}: table has, page lacks [${miss.map((x) => ZH_OF_ID[x])}] · page has, table lacks [${extra.map((x) => ZH_OF_ID[x])}]${miss.some((x) => hidden.includes(x)) ? '  ← natal only on the unread hour pillar' : ''}`); if (miss.some((x) => hidden.includes(x))) touch('hiddenHour', id); }
    if ([...eAll.map((s) => s.id)].sort().join() !== [...tAll].sort().join()) { arrDiffHere = true; say(`   ARRIVING DIFF  : decade ${l.stem}${l.branch} before the natal filter: engine [${eAll.map((s) => s.id)}] · table [${tAll}]`); }
  }
  // arriving: years
  for (let y = YEAR; y <= YEAR + 4; y++) {
    const x = yearPillar(y); const ePage = R.yearStars.filter((s) => s.year === y).map((s) => s.id); const tAll = tableArriving(p, x); const tPage = tAll.filter((k) => !shownNatal.has(k));
    say(`   year ${y} ${x.stem}${x.branch}: page shows ${ePage.map((k) => SHORT[k]).join(' ') || '—'} | table (not natal on the page) ${tPage.map((k) => SHORT[k]).join(' ') || '—'}`);
    if (new Set(ePage).size !== ePage.length) say('   PAGE: the same guest twice under one year');
    if ([...ePage].sort().join() !== [...tPage].sort().join()) { arrDiffHere = true; const miss = tPage.filter((k) => !ePage.includes(k)); const extra = ePage.filter((k) => !tPage.includes(k)); say(`   ARRIVING DIFF  : year ${y}: table has, page lacks [${miss.map((k) => ZH_OF_ID[k])}] · page has, table lacks [${extra.map((k) => ZH_OF_ID[k])}]${miss.some((k) => hidden.includes(k)) ? '  ← natal only on the unread hour pillar' : ''}`); if (miss.some((k) => hidden.includes(k))) touch('hiddenHour', id); }
  }
  if (arrDiffHere) tally.arrDiff++;
  const arrIds = R.arriving.map((s) => s.id); if (new Set(arrIds).size !== arrIds.length) { tally.arrivingTwice++; touch('arrivingTwice', id); say(`   page: a guest is listed under both decades: ${arrIds.filter((x, k) => arrIds.indexOf(x) !== k).map((x) => ZH_OF_ID[x])}`); }
  if ([...R.arriving, ...R.yearStars].some((s) => ids.includes(s.id))) { tally.natalInArriving++; say('   PAGE: a natal guest is also listed as arriving'); }
  // what the natal filter drops: stars a decade or year meets that are natal in another gate
  const droppedD = [cur, next].filter(Boolean).flatMap((l) => tableArriving(p, l).filter((x) => shownNatal.has(x)).map((x) => `${SHORT[x]}@${l.stem}${l.branch}`));
  const droppedY = [0, 1, 2, 3, 4].flatMap((k) => { const x = yearPillar(YEAR + k); return tableArriving(p, x).filter((z) => shownNatal.has(z)).map((z) => `${SHORT[z]}@${YEAR + k}`); });
  if (droppedD.length || droppedY.length) { touch('natalDropped', id); say(`   natal filter   : met again by a decade or a year but not listed (already a card): ${[...droppedD, ...droppedY].join(' ')}`); }
  // the table's bases the page does not use: the year pillar's 空亡
  const yv = voidFromTable(p.year); const yvHits = ['month', 'day', 'hour'].filter((g) => !(hu && g === 'hour') && yv.includes(p[g].branch));
  const mutual = yv.includes(p.day.branch) && vd.includes(p.year.branch);
  if (yvHits.length) { tally.yearVoid++; touch('yearVoid', id); say(`   table extra    : year-pillar 空亡 (${yv}) falls on ${yvHits.join(', ')}${mutual ? ' · 互换空亡 (year and day void each other)' : ''}; the engine reads the day pillar only`); }
  if (mutual) tally.mutualVoid++;
  // W13 own-seat cases (ruled): the base branch is its own star
  const own = []; for (const [zh, t] of Object.entries(T)) for (const base of T_BASE[zh]) if (ownGate[base] && base !== 'monthBranch' && t[baseValue(p, base)] === baseValue(p, base) && !tSet.has(`${ID_OF_ZH[zh]}@${ownGate[base]}`)) own.push(`${zh}@${ownGate[base]}`);
  if (own.length) { tally.ownSeat++; touch('ownSeat', id); say(`   W13 (ruled)    : not lit on its own base: ${own.join(', ')}`); }
  const cs = crossSeat(p, eN); if (cs.length) { touch('crossSeat', id); say(`   W13 nuance     : a base branch carries its own star through the other base: ${cs.join(', ')}`); }
  if (/helper is on the way/.test(R.claim.text) && R.arriving.filter((s) => s.kind === 'help').every((s) => ['taohua', 'huagai', 'yima'].includes(s.id))) { touch('helperMixed', id); say(`   title          : "a helper is on the way" rests only on ${R.arriving.filter((s) => s.kind === 'help').map((s) => s.zh).join(', ')} (table valence mixed or inauspicious)`); }
  if (cards.some((s) => s.id === 'taohua')) touch('taohuaHelp', id);
  if (cards.some((s) => ['huagai', 'yima'].includes(s.id))) touch('mixedHelp', id);
  if (cards.some((s) => ['yangren', 'kuigang', 'kongwang'].includes(s.id))) touch('mixedTest', id);
  result.push({ id, birth: bd, hour: birth.hour, gender: birth.gender, hu, note: c.note, pillars: pil, void: vd, ypNote, engine: [...eSet], table: [...tSet], onlyE, onlyT, title: R.claim.text, cards: cards.length, notes: gotNotes, arriving: R.arriving.map((s) => `${SHORT[s.id]}@${s.decade.stem}${s.decade.branch}`), years: R.yearStars.map((s) => `${SHORT[s.id]}@${s.year}`), arrDiff: arrDiffHere });
});

// ── D · tallies ─────────────────────────────────────────────────────
say('\n=== D · coverage and tallies ===');
say(`  day stems ${cover.stem.size}/10 (${[...HS].filter((x) => !cover.stem.has(x)).join('') || 'all'}) · year branches ${cover.yb.size}/12 (${[...EB].filter((x) => !cover.yb.has(x)).join('') || 'all'}) · month branches ${cover.mb.size}/12 (${[...EB].filter((x) => !cover.mb.has(x)).join('') || 'all'}) · 魁罡 days ${[...cover.kg].join(' ')} · hour unknown ${CHARTS.filter((c) => c.hu).length} · born 1 Jan to 立春 ${result.filter((r) => r.ypNote.startsWith('before')).length}`);
say(`  charts with a natal diff ${tally.natalDiff} · with an arriving diff ${tally.arrDiff} · with an Empty Seat note diff ${tally.noteDiff}`);
say(`  year pillar wrong for a birth near 立春: ${tally.yearPillarWrong}`);
say(`  page: two cards for one guest ${tally.dupCard} · title count ≠ cards ${tally.countMismatch} · natal guest also arriving ${tally.natalInArriving}`);
const S = (k) => [...(tally[k + 'Charts'] || [])].join(' ') || '—';
say(`  Empty Seat note more than once on a card: ${S('multiNote')}`);
say(`  a guest under both decades: ${S('arrivingTwice')}`);
say(`  hour unknown, a star natal only on the unread hour pillar is dropped from the arriving lists: ${S('hiddenHour')}`);
say(`  a natal guest met again by a decade or year and not listed: ${S('natalDropped')}`);
say(`  year-pillar 空亡 the engine does not read: ${S('yearVoid')} (互换空亡 in ${tally.mutualVoid})`);
say(`  W13 own-seat cases (ruled): ${S('ownSeat')}`);
say(`  桃花 shown as a helper: ${S('taohuaHelp')}`);
say(`  W13 nuance, a base branch lit as its own star through the other base: ${S('crossSeat')}`);
say(`  title "a helper is on the way" resting only on 桃花 / 华盖 / 驿马: ${S('helperMixed')}`);
say(`  华盖 / 驿马 shown as helpers: ${S('mixedHelp')}`);
say(`  羊刃 / 魁罡 / 空亡 shown as test: ${S('mixedTest')}`);
say(`  a Virtue matched on the stem of a pillar whose branch is void (no note): ${S('stemOnVoid')}`);
say(`  stars reached natally: ${Object.keys(ZH_OF_ID).map((k) => `${SHORT[k]} ${starHits[k]?.size || 0}`).join(' · ')}`);

// ── the hand check (hand-check.json, written by the auditor from the printed pillars) ──
const handFile = path.join(HERE, 'hand-check.json');
if (fs.existsSync(handFile)) {
  const hand = JSON.parse(fs.readFileSync(handFile, 'utf8')); say('\n=== E · hand derivation (hand-check.json) vs the engine ===');
  const rev = Object.fromEntries(Object.entries(SHORT).map(([a, b]) => [b, a])); const GL = { Y: 'year', M: 'month', D: 'day', H: 'hour' };
  const rows = ['| chart | birth | pillars (year month day hour) | hand derivation from the tables | engine `starsOf` | match |', '|---|---|---|---|---|---|']; let ok = 0; let n = 0;
  for (const r of result) {
    const h = hand[r.id]; if (!h) continue; n++;
    const hs = new Set(h.split(/\s+/).filter(Boolean).map((x) => { const [zh, g] = x.split('@'); return [...g].map((c) => `${rev[zh]}@${GL[c]}`); }).flat());
    const es = new Set(r.engine); const same = hs.size === es.size && [...hs].every((x) => es.has(x)); if (same) ok++;
    const fmt = (set) => { const by = {}; for (const x of set) { const [i, g] = x.split('@'); (by[i] ||= []).push(G1[g]); } return Object.keys(SHORT).filter((k) => by[k]).map((k) => `${SHORT[k]}@${GATES.map((g) => G1[g]).filter((g) => by[k].includes(g)).join('')}`).join(' '); };
    rows.push(`| ${r.id} | ${r.birth} ${String(r.hour).padStart(2, '0')}h${r.hu ? ' (hour unknown)' : ''} | ${r.pillars}${r.hu ? ' (hour not read)' : ''} | ${fmt(hs)} | ${fmt(es)} | ${same ? 'yes' : `NO: hand only [${[...hs].filter((x) => !es.has(x))}] engine only [${[...es].filter((x) => !hs.has(x))}]`} |`);
    if (!same) say(`  ${r.id} HAND DIFF: hand only [${[...hs].filter((x) => !es.has(x))}] · engine only [${[...es].filter((x) => !hs.has(x))}]`);
  }
  say(`  ${ok} of ${n} hand-derived charts agree with the engine`);
  fs.writeFileSync(path.join(HERE, 'chart-table.md'), rows.join('\n') + '\n');
}
// ── F · a wide sweep (same pseudo-random births as qa-reading-coverage.mjs: 1930–2024, one in four with the hour unknown) ──
{
  const N = 3000; let s = 20261114; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  const start = Date.UTC(1930, 0, 1); const span = Date.UTC(2024, 11, 31) - start;
  const f = { n: 0, hu: 0, natalDiff: 0, noteDiff: 0, multiNote: 0, dup: 0, count: 0, natalArr: 0, huDrop: 0, huDropStars: 0, yearVoid: 0, mutual: 0, natalDropped: 0, twice: 0, emptyArrOnHelper: 0, ex: {} };
  const ex = (k, v) => { (f.ex[k] ||= []).length < 3 && f.ex[k].push(v); };
  for (let i = 0; i < N; i++) {
    const d = new Date(start + Math.floor(rnd() * span));
    const birth = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }; const hu = rnd() < 0.25;
    let chart; try { chart = calculateBaziChart(birth); } catch { continue; }
    const p = chart.pillars; const tag = `${birth.year}-${birth.month}-${birth.day} ${birth.hour}h${hu ? ' hour unknown' : ''} · ${GATES.map((g) => p[g].stem + p[g].branch).join(' ')}`;
    const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[p.day.stem] });
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: YEAR, today: TODAY };
    f.n++; if (hu) f.hu++;
    const eSet = new Set(ENGINE.starsOf(chart, { hourUnknown: hu }).map((x) => `${x.id}@${x.gate}`)); const tN = tableNatal(p, hu); const tSet = new Set(tN.map((x) => `${x.id}@${x.gate}`));
    if (eSet.size !== tSet.size || [...eSet].some((x) => !tSet.has(x))) { f.natalDiff++; ex('natalDiff', tag); }
    const R = resolveStars(chart, opts); const cards = [...R.help, ...R.test]; const ids = cards.map((x) => x.id);
    if (new Set(ids).size !== ids.length) f.dup++;
    if (R.count !== cards.length || !R.claim.text.startsWith((['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][cards.length] || cards.length) + ' ')) { f.count++; ex('count', `${tag} · "${R.claim.text}" cards ${cards.length}`); }
    const vd = voidFromTable(p.day);
    const exp = tN.filter((x) => x.id !== 'kongwang' && x.part === 'branch' && vd.includes(p[x.gate].branch)).map((x) => `${x.id}@${x.gate}`).sort().join();
    const got = cards.flatMap((c) => c.readings.filter((r) => r.emptyNote).map((r) => `${c.id}@${r.gate}`)).sort().join(); if (exp !== got) { f.noteDiff++; ex('noteDiff', tag); }
    for (const c of cards) { const n = c.readings.filter((r) => r.emptyNote).length; if (n > 1) { f.multiNote++; ex('multiNote', `${tag} · ${c.zh} note ×${n} (${c.readings.filter((r) => r.emptyNote).map((r) => r.gate)}) void ${vd}`); } }
    if ([...R.arriving, ...R.yearStars].some((x) => ids.includes(x.id))) f.natalArr++;
    const shownNatal = new Set(tN.map((x) => x.id)); const hidden = new Set(tableNatal(p, false).map((x) => x.id).filter((x) => !shownNatal.has(x)));
    const pills = [...new Set(R.arriving.map((x) => x.decade))]; const ctxAge = R.age; const luck = chart.luckPillars || []; const cur = luck.find((l) => l.startAge <= ctxAge && ctxAge <= (l.endAge ?? l.startAge + 9)); const next = cur ? luck[luck.indexOf(cur) + 1] : luck.find((l) => l.startAge > ctxAge);
    let drop = 0; let dropNatal = 0;
    const check = (x, pageIds, label) => { const tAll = tableArriving(p, x); const want = tAll.filter((k) => !shownNatal.has(k)); const miss = want.filter((k) => !pageIds.includes(k)); const extra = pageIds.filter((k) => !want.includes(k)); if (extra.length || miss.some((k) => !hidden.has(k))) ex('arrivingOther', `${tag} · ${label} miss ${miss} extra ${extra}`); drop += miss.filter((k) => hidden.has(k)).length; dropNatal += tAll.filter((k) => shownNatal.has(k)).length; };
    for (const l of [cur, next].filter(Boolean)) check(l, R.arriving.filter((x) => x.decade.startYear === l.startYear).map((x) => x.id), `decade ${l.stem}${l.branch}`);
    for (let y = YEAR; y <= YEAR + 4; y++) check(yearPillar(y), R.yearStars.filter((x) => x.year === y).map((x) => x.id), `year ${y}`);
    if (drop) { f.huDrop++; f.huDropStars += drop; ex('huDrop', tag); }
    if (dropNatal) f.natalDropped++;
    if (crossSeat(p, ENGINE.starsOf(chart, { hourUnknown: hu })).length) f.cross = (f.cross || 0) + 1;
    if (cards.some((c) => c.id === 'taohua')) f.taohua = (f.taohua || 0) + 1;
    if (/helper is on the way/.test(R.claim.text) && R.arriving.filter((x) => x.kind === 'help').every((x) => ['taohua', 'huagai', 'yima'].includes(x.id))) f.helperMixed = (f.helperMixed || 0) + 1;
    if (/helper is on the way/.test(R.claim.text)) f.helper = (f.helper || 0) + 1;
    const arrIds = R.arriving.map((x) => x.id); if (new Set(arrIds).size !== arrIds.length) f.twice++;
    const yv = voidFromTable(p.year); if (['month', 'day', 'hour'].some((g) => !(hu && g === 'hour') && yv.includes(p[g].branch))) f.yearVoid++; if (yv.includes(p.day.branch) && vd.includes(p.year.branch)) f.mutual++;
    // a helper arriving on a decade whose branch is one of the reader's void branches (no note is printed on arriving cards)
    if ([cur, next].filter(Boolean).some((l) => vd.includes(l.branch) && R.arriving.some((x) => x.decade.startYear === l.startYear && x.id !== 'kongwang'))) f.emptyArrOnHelper++;
  }
  say(`\n=== F · sweep of ${f.n} pseudo-random births 1930–2024 (${f.hu} with the hour unknown) ===`);
  say(`  natal: engine ≠ table in ${f.natalDiff} charts · Empty Seat notes ≠ table in ${f.noteDiff}`);
  say(`  page: two cards for one guest ${f.dup} · title count ≠ cards ${f.count} · a natal guest also listed as arriving ${f.natalArr}`);
  say(`  the Empty Seat note printed more than once on one card: ${f.multiNote} cards${f.ex.multiNote ? ' e.g. ' + f.ex.multiNote.join(' | ') : ''}`);
  say(`  hour unknown: ${f.huDrop} of ${f.hu} charts lose at least one arriving star because it is natal only on the unread hour pillar (${f.huDropStars} star listings)${f.ex.huDrop ? ' e.g. ' + f.ex.huDrop[0] : ''}`);
  say(`  arriving lists differ from the table for any other reason: ${f.ex.arrivingOther ? f.ex.arrivingOther.join(' | ') : 'none'}`);
  say(`  a natal guest is met again by a shown decade or year and not listed: ${f.natalDropped} charts · a guest under both decades: ${f.twice} charts`);
  say(`  year-pillar 空亡 falls on another pillar (not read by the engine): ${f.yearVoid} charts · 互换空亡: ${f.mutual}`);
  say(`  W13 nuance, a base branch lit as its own star through the other base: ${f.cross} charts`);
  say(`  桃花 on a card under "Guests who help": ${f.taohua} charts · title says "a helper is on the way": ${f.helper} charts, of which resting only on 桃花 / 华盖 / 驿马: ${f.helperMixed}`);
  say(`  a non-void guest arrives with a decade whose branch is a void branch (no note on arriving cards): ${f.emptyArrOnHelper} charts`);
}
fs.writeFileSync(path.join(HERE, 'derive-output.txt'), lines.join('\n') + '\n');
fs.writeFileSync(path.join(HERE, 'derive-result.json'), JSON.stringify({ tableB, result }, null, 1));
