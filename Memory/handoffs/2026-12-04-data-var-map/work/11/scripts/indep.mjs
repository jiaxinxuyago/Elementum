// The rules of B15 written again from the document's own sentences (S3 to S9, measures 1 to 12, the ring),
// run beside the engine. The engine supplies only the pillars, the three test points and the percent shares.
process.env.TZ = 'UTC'; const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart } = await import(R + 'engine/calculator.js'); const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js');
const { dayMetrics } = await import(R + 'engine/dayMetrics.js'); const { compatMetrics } = await import(R + 'engine/compatMetrics.js'); const { periodOf } = await import(R + 'engine/almanac/index.js');
const HS = '甲乙丙丁戊己庚辛壬癸', EB = '子丑寅卯辰巳午未申酉戌亥';
const EL = { 甲: 'Wood', 乙: 'Wood', 丙: 'Fire', 丁: 'Fire', 戊: 'Earth', 己: 'Earth', 庚: 'Metal', 辛: 'Metal', 壬: 'Water', 癸: 'Water' };
const yang = (s) => HS.indexOf(s) % 2 === 0;
const GEN = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' }, CTL = { Wood: 'Earth', Earth: 'Water', Water: 'Fire', Fire: 'Metal', Metal: 'Wood' };
const HID = { 子: [['癸', 1]], 丑: [['己', .6], ['癸', .3], ['辛', .1]], 寅: [['甲', .6], ['丙', .3], ['戊', .1]], 卯: [['乙', 1]], 辰: [['戊', .6], ['乙', .3], ['癸', .1]], 巳: [['丙', .6], ['庚', .3], ['戊', .1]], 午: [['丁', .7], ['己', .3]], 未: [['己', .6], ['丁', .3], ['乙', .1]], 申: [['庚', .6], ['壬', .3], ['戊', .1]], 酉: [['辛', 1]], 戌: [['戊', .6], ['辛', .3], ['丁', .1]], 亥: [['壬', .7], ['甲', .3]] };
const god = (dm, s) => { const a = EL[dm], b = EL[s], same = yang(dm) === yang(s); if (a === b) return same ? '比肩' : '劫财'; if (GEN[a] === b) return same ? '食神' : '伤官'; if (GEN[b] === a) return same ? '偏印' : '正印'; if (CTL[a] === b) return same ? '偏财' : '正财'; return same ? '七杀' : '正官'; };
const rel = (x, d) => (x === d ? 'self' : GEN[x] === d ? 'resource' : GEN[d] === x ? 'output' : CTL[d] === x ? 'wealth' : 'officer');
// S3 + S4
function reading(chart) { const ec = buildEnergyChart(chart); const share = {}; for (const e of ec.energies) share[e.el[0].toUpperCase() + e.el.slice(1)] = e.presence; const d = EL[chart.pillars.day.stem]; const pts = chart.dayMaster.strengthTests.score;
  let cond = pts >= 5 ? 'Overfueled' : pts <= 2 ? 'Underfueled' : 'Balanced';
  if (cond === 'Balanced') { const big = Object.entries(share).filter(([k, v]) => k !== d && v >= 40).sort((a, b) => b[1] - a[1])[0]; if (big) cond = rel(big[0], d) === 'resource' ? 'Overfueled' : 'Underfueled'; }
  const sign = {}; for (const x of Object.keys(share)) { const r = rel(x, d);
    if (x === d) { sign[x] = cond === 'Overfueled' ? -1 : cond === 'Underfueled' ? 1 : 0; continue; }
    let s = cond === 'Overfueled' ? (['output', 'wealth', 'officer'].includes(r) ? 1 : -1) : cond === 'Underfueled' ? (r === 'resource' ? 1 : -1) : (['officer', 'resource'].includes(r) ? 1 : 0);
    if (share[x] >= 40) s = -1; sign[x] = s; }
  return { share, cond, sign, d, grows: Object.keys(sign).filter((x) => sign[x] > 0) }; }
// S6
const pair = (list, a, b) => list.some((p) => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
const LIUHE = ['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未'], CHONG = ['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'], XING = ['寅巳', '巳申', '寅申', '丑戌', '戌未', '丑未', '子卯'], HAI = ['子未', '丑午', '寅巳', '卯辰', '申亥', '酉戌'], TRIO = ['申子辰', '亥卯未', '寅午戌', '巳酉丑'];
function tie(a, b) { const k = { he: pair(LIUHE, a, b), san: a !== b && TRIO.some((t) => t.includes(a) && t.includes(b)), chong: pair(CHONG, a, b), xing: pair(XING, a, b), hai: pair(HAI, a, b), same: a === b && !'辰午酉亥'.includes(a), zixing: a === b && '辰午酉亥'.includes(a) };
  return { ...k, v: (k.he ? 2 : 0) + (k.san ? 1 : 0) + (k.same ? .5 : 0) - (k.chong ? 2 : 0) - (k.xing ? 1 : 0) - (k.hai ? 1 : 0) }; }
// S7
const BORN = { 甲: '亥', 丙: '寅', 戊: '寅', 庚: '巳', 壬: '申', 乙: '午', 丁: '酉', 己: '酉', 辛: '子', 癸: '卯' }; const STG = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'];
const SV = { 帝旺: 2, 临官: 1.75, 冠带: 1.25, 长生: 1.25, 沐浴: .25, 养: .25, 衰: 0, 胎: -.25, 病: -.75, 墓: -.75, 死: -1.5, 绝: -1.75 };
const stage = (s, b) => STG[yang(s) ? (EB.indexOf(b) - EB.indexOf(BORN[s]) + 12) % 12 : (EB.indexOf(BORN[s]) - EB.indexOf(b) + 12) % 12];
// S8
const TIANYI = { 甲: '丑未', 戊: '丑未', 庚: '丑未', 乙: '子申', 己: '子申', 丙: '亥酉', 丁: '亥酉', 辛: '寅午', 壬: '卯巳', 癸: '卯巳' }, WENCHANG = { 甲: '巳', 乙: '午', 丙: '申', 丁: '酉', 戊: '申', 己: '酉', 庚: '亥', 辛: '子', 壬: '寅', 癸: '卯' };
const TIANDE = { 寅: '丁', 卯: '申', 辰: '壬', 巳: '辛', 午: '亥', 未: '甲', 申: '癸', 酉: '寅', 戌: '丙', 亥: '乙', 子: '巳', 丑: '庚' }; const grp = (b) => TRIO.find((t) => t.includes(b));
const YUEDE = { 寅午戌: '丙', 申子辰: '壬', 亥卯未: '甲', 巳酉丑: '庚' }, PEACH = { 申子辰: '酉', 寅午戌: '卯', 巳酉丑: '午', 亥卯未: '子' }; const HONG = { 子: '卯', 丑: '寅', 寅: '丑', 卯: '子', 辰: '亥', 巳: '戌', 午: '酉', 未: '申', 申: '未', 酉: '午', 戌: '巳', 亥: '辰' };
const voidOf = (p) => { const s = HS.indexOf(p.stem), b = EB.indexOf(p.branch); return EB[(b - s + 10 + 12) % 12] + EB[(b - s + 11 + 12) % 12]; };
const lvl = (x, t) => (x >= t[3] ? 5 : x >= t[2] ? 4 : x >= t[1] ? 3 : x >= t[0] ? 2 : 1);
const MOOD = { 食神: 1, 正印: .8, 正财: .5, 正官: .4, 偏财: .3, 比肩: .2, 偏印: -.3, 劫财: -.5, 伤官: -.7, 七杀: -1 };
const ORDER = ['正印', '偏印', '比肩', '劫财', '食神', '伤官', '正财', '偏财', '正官', '七杀']; const BODY = { Overfueled: [-.2, -.3, -.3, -.4, .8, .5, .3, .3, 0, -.5], Balanced: [.8, .5, .4, .2, .2, -.4, -.2, -.4, -.4, -1], Underfueled: [1, .7, .6, .4, -.3, -.7, -.5, -.6, -.6, -1.2] };
const CLOSE = { 正财: .5, 正官: .5, 偏财: .3, 七杀: .3, 食神: .3, 正印: 0, 偏印: -.1, 比肩: -.1, 伤官: -.2, 劫财: -.5 }; const SIDE = (g) => (['正印', '食神', '正官', '正财', '比肩'].includes(g) ? 1 : -1);
const WUHE = ['甲己', '乙庚', '丙辛', '丁壬', '戊癸'], SCLASH = ['甲庚', '乙辛', '丙壬', '丁癸'];
function day(chart, ds, db, hu) { const P = chart.pillars, dm = P.day.stem, r = reading(chart); const g = god(dm, ds); const sv = SV[stage(dm, db)];
  const mix = {}; mix[EL[ds]] = .5; for (const [s, w] of HID[db]) mix[EL[s]] = (mix[EL[s]] || 0) + .5 * w; const lift = process.env.ROUND ? Math.round(Object.entries(mix).reduce((a, [e, w]) => a + r.sign[e] * w, 0) * 100) / 100 : Object.entries(mix).reduce((a, [e, w]) => a + r.sign[e] * w, 0);
  const tD = tie(db, P.day.branch), tM = tie(db, P.month.branch), tY = tie(db, P.year.branch); const inVoid = voidOf(P.day).includes(db);
  const tianyi = TIANYI[dm].includes(db), wen = WENCHANG[dm] === db, tiande = [ds, db].includes(TIANDE[P.month.branch]), yuede = YUEDE[grp(P.month.branch)] === ds, peach = [P.year.branch, P.day.branch].some((b) => PEACH[grp(b)] === db), hong = HONG[P.year.branch] === db;
  const comb = pair(WUHE, ds, dm), sc = pair(SCLASH, ds, dm);
  const drive = sv * .8 + lift - (tD.chong ? .5 : 0) - (inVoid ? .5 : 0);
  const mood = tD.v * .6 + tM.v * .3 + tY.v * .15 + MOOD[g] + (comb ? .5 : 0) - (sc ? .5 : 0) + (tianyi ? .4 : 0) + (tiande || yuede ? .3 : 0) + lift * .4;
  const strain = (tD.chong ? 1.2 : 0) + (tD.xing ? .8 : 0) + (tD.hai ? .5 : 0) + (tD.zixing ? .3 : 0) + (tM.chong ? .4 : 0);
  const stam = sv * .5 + BODY[r.cond][ORDER.indexOf(g)] - strain + (tiande || yuede ? .5 : 0) - (inVoid ? .3 : 0);
  const seat = (tD.he ? 2 : 0) + (tD.san ? 1 : 0) + (tD.same ? .3 : 0) - (tD.chong ? 2 : 0) - (tD.xing ? 1 : 0) - (tD.hai ? 1.3 : 0) - (tD.zixing ? .4 : 0);
  const close = seat + (comb ? 1.5 : 0) - (sc ? .5 : 0) + (peach ? 1 : 0) + (hong ? .8 : 0) + CLOSE[g];
  const under = HID[db].reduce((a, [s, w]) => a + SIDE(god(dm, s)) * w, 0) / HID[db].reduce((a, [, w]) => a + w, 0);
  let n = 0, w = 0; for (const k of ['year', 'month', 'day', 'hour']) { if (k === 'hour' && hu) continue; if (k !== 'day') { n += SIDE(god(dm, P[k].stem)); w += 1; } for (const [s, x] of HID[P[k].branch]) { n += SIDE(god(dm, s)) * x; w += x; } }
  const mind = SIDE(g) + under * .8 + (n / w) * .4 + (wen ? .5 : 0);
  return [lvl(drive, [-1.5, -.6, .45, 1.5]), lvl(mood, [-1.3, -.45, .45, 1.4]), lvl(stam, [-1.3, -.5, .35, 1.1]), lvl(close, [-1.5, -.3, .75, 1.5]), mind <= -1.2 ? 1 : mind <= -.4 ? 2 : mind < .4 ? 3 : mind < 1.2 ? 4 : 5, [drive, mood, stam, close, mind]]; }
function pairM(a, b, huA, huB) { const A = a.pillars, B = b.pillars, ra = reading(a), rb = reading(b); const ea = ra.d, eb = rb.d;
  const feeds = GEN[ea] === eb || GEN[eb] === ea, checks = CTL[ea] === eb || CTL[eb] === ea, same = ea === eb, samePol = yang(A.day.stem) === yang(B.day.stem), comb = pair(WUHE, A.day.stem, B.day.stem);
  const sup = (taker, giver) => taker.grows.reduce((s, x) => s + giver.share[x], 0); const toA = sup(ra, rb), toB = sup(rb, ra), mutual = (toA + toB) / 2;
  const seats = ['year', 'month', 'day', ...(huA || huB ? [] : ['hour'])]; const t = Object.fromEntries(seats.map((s) => [s, tie(A[s].branch, B[s].branch)]));
  const pk = (x) => [PEACH[grp(x.day.branch)], PEACH[grp(x.year.branch)]]; const p1 = pk(A).includes(B.day.branch) || pk(A).includes(B.year.branch) ? 1 : 0, p2 = pk(B).includes(A.day.branch) || pk(B).includes(A.year.branch) ? 1 : 0;
  const chem = (comb ? 3 : checks ? 1.5 : 0) + (samePol ? 0 : 1) + Math.min(1.5, p1 + p2) - (A.day.stem === B.day.stem ? .5 : 0);
  const comfort = (feeds ? 2 : same ? 1.5 : 0) + t.year.v * .75 + (samePol ? .5 : 0);
  const trust = 1.5 + (t.day.v > 0 ? t.day.v + 1 : t.day.v) + (comb ? 1 : 0) + (mutual >= 45 ? .5 : 0);
  const growth = (mutual >= 55 ? 3 : mutual >= 45 ? 2.5 : mutual >= 35 ? 2 : mutual >= 25 ? 1 : mutual >= 15 ? .5 : 0) + t.month.v * .75 + (feeds ? .5 : 0);
  const gap = (s) => Math.max(...Object.values(s)) - Math.min(...Object.values(s)); const avg = Object.fromEntries(Object.keys(ra.share).map((k) => [k, (ra.share[k] + rb.share[k]) / 2]));
  const lasting = 1.5 + seats.reduce((s, k) => s + t[k].v, 0) * .5 + (gap(avg) < gap(ra.share) ? .75 : 0) + (gap(avg) < gap(rb.share) ? .75 : 0) - (seats.filter((k) => t[k].chong).length >= 2 ? 1 : 0);
  const d = toB - toA; const gives = d >= 20 ? 1 : d >= 8 ? 2 : d > -8 ? 3 : d > -20 ? 4 : 5;
  const fuel = (r) => r.share[r.d] + r.share[Object.keys(GEN).find((k) => GEN[k] === r.d)];
  const lead = (CTL[ea] === eb ? 14 : CTL[eb] === ea ? -14 : 0) + (fuel(ra) - fuel(rb)) / 2 + (yang(A.day.stem) === yang(B.day.stem) ? 0 : yang(A.day.stem) ? 3 : -3); const leads = lead >= 15 ? 1 : lead >= 6 ? 2 : lead > -6 ? 3 : lead > -15 ? 4 : 5;
  const L = [lvl(chem, [.5, 1.5, 2.5, 3.5]), lvl(comfort, [0, 1, 2, 3]), lvl(trust, [.5, 1.5, 3, 4]), lvl(growth, [.5, 1.5, 2.5, 3.5]), lvl(lasting, [.5, 1.5, 3, 4])];
  return [...L, gives, leads, 50 + 2 * L.reduce((s, x) => s + x - 1, 0)]; }
let seed = 777; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const charts = []; while (charts.length < 2500) { const d = new Date(Date.UTC(1930, 0, 1) + Math.floor(rnd() * 95 * 365.25) * 86400000); const hu = rnd() < 0.1; try { charts.push({ c: calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), hourUnknown: hu, location: 'Beijing', gender: rnd() < .5 ? 'male' : 'female' }), hu, bd: d.toISOString().slice(0, 10) }); } catch {} }
const NAME = ['Drive', 'Mood', 'Stamina', 'Intimacy', 'Mind']; const miss = {}; let nd = 0, rawMax = 0; const eg = [];
for (const { c, hu, bd } of charts) for (let k = 0; k < 20; k++) { const date = new Date(Date.UTC(2024, 0, 1) + Math.floor(rnd() * 5 * 365) * 86400000).toISOString().slice(0, 10); const p = periodOf('day', date); const e = dayMetrics(c, { date, hourUnknown: hu, birthDate: bd }); const mine = day(c, p.stem, p.branch, hu); nd++;
  e.bars.forEach((b, i) => { rawMax = Math.max(rawMax, Math.abs(b.raw - mine[5][i])); if (b.level !== mine[i]) { miss[NAME[i]] = (miss[NAME[i]] || 0) + 1; if (eg.length < 6) eg.push(`${NAME[i]} ${bd} ${date} engine ${b.level} (${b.raw}) mine ${mine[i]} (${mine[5][i].toFixed(3)})`); } }); }
console.log('days', nd, 'level mismatches', JSON.stringify(miss), 'largest raw gap', rawMax.toFixed(4)); eg.forEach((x) => console.log('  ', x));
const PN = ['Chemistry', 'Comfort', 'Trust', 'Growth', 'Lasting', 'Who gives', 'Who leads', 'ring']; const pm = {}; let np = 0; const pe = [];
for (let i = 0; i < 40000; i++) { const x = charts[Math.floor(rnd() * charts.length)], y = charts[Math.floor(rnd() * charts.length)]; if (x === y) continue; np++; const e = compatMetrics(x.c, y.c, { hourUnknownUser: x.hu, hourUnknownOther: y.hu }); const mine = pairM(x.c, y.c, x.hu, y.hu);
  [...e.bars.map((b) => b.level), e.number].forEach((v, k) => { if (v !== mine[k]) { pm[PN[k]] = (pm[PN[k]] || 0) + 1; if (pe.length < 6) pe.push(`${PN[k]} ${x.bd}/${y.bd} engine ${v} mine ${mine[k]}`); } }); }
console.log('pairs', np, 'mismatches', JSON.stringify(pm)); pe.forEach((x) => console.log('  ', x));
