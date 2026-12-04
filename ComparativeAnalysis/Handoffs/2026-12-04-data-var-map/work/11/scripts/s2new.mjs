// S2 of B15 as corrected, written again from its sentences alone. The engine gives only the pillars, and its own shares to compare.
process.env.TZ = 'UTC'; const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart } = await import(R + 'engine/calculator.js'); const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js');
const EL = { 甲: 'Wood', 乙: 'Wood', 丙: 'Fire', 丁: 'Fire', 戊: 'Earth', 己: 'Earth', 庚: 'Metal', 辛: 'Metal', 壬: 'Water', 癸: 'Water' };
const HID = { 子: [['癸', 1]], 丑: [['己', .6], ['癸', .3], ['辛', .1]], 寅: [['甲', .6], ['丙', .3], ['戊', .1]], 卯: [['乙', 1]], 辰: [['戊', .6], ['乙', .3], ['癸', .1]], 巳: [['丙', .6], ['庚', .3], ['戊', .1]], 午: [['丁', .7], ['己', .3]], 未: [['己', .6], ['丁', .3], ['乙', .1]], 申: [['庚', .6], ['壬', .3], ['戊', .1]], 酉: [['辛', 1]], 戌: [['戊', .6], ['辛', .3], ['丁', .1]], 亥: [['壬', .7], ['甲', .3]] };
const ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const SEASON = { 寅: [1.3, 1.1, .6, .7, .9], 卯: [1.3, 1.1, .6, .7, .9], 辰: [.8, .9, 1.3, 1.1, .8], 巳: [.9, 1.3, 1.1, .6, .7], 午: [.9, 1.3, 1.1, .6, .7], 未: [.7, 1.0, 1.3, .9, .6], 申: [.6, .7, .9, 1.3, 1.1], 酉: [.6, .7, .9, 1.3, 1.1], 戌: [.6, .8, 1.3, 1.2, .8], 亥: [1.1, .6, .7, .9, 1.3], 子: [1.1, .6, .7, .9, 1.3], 丑: [.9, .6, 1.3, 1.0, .9] };
const WUHE = [['甲', '己', 'Earth'], ['乙', '庚', 'Metal'], ['丙', '辛', 'Water'], ['丁', '壬', 'Wood'], ['戊', '癸', 'Fire']];
const LIUHE = [['子', '丑', 'Earth'], ['寅', '亥', 'Wood'], ['卯', '戌', 'Fire'], ['辰', '酉', 'Metal'], ['巳', '申', 'Water'], ['午', '未', 'Earth']];
const TRIO = [['寅', '午', '戌', 'Fire'], ['申', '子', '辰', 'Water'], ['亥', '卯', '未', 'Wood'], ['巳', '酉', '丑', 'Metal']];
const CHONG = ['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'];
const SEATS = ['year', 'month', 'day', 'hour']; const WS = { year: .05, month: .15, hour: .10 }, WB = { year: .05, month: .40, day: .20, hour: .05 };
export function shares(P, mode = 'adjacent') {
  const mb = P.month.branch; const sf = (e) => SEASON[mb][ORDER.indexOf(e)]; const branches = SEATS.map((s) => P[s].branch).filter(Boolean);
  const rooted = (el, b) => !!b && HID[b].some(([s]) => EL[s] === el);
  const stemC = {}, branchC = {}; // seat -> [{el, v}]
  for (const s of ['year', 'month', 'hour']) { const st = P[s].stem; if (!st) continue; const el = EL[st]; const root = rooted(el, P[s].branch) ? 1.30 : branches.some((b) => rooted(el, b)) ? 1.15 : 0.85; stemC[s] = [{ el, v: WS[s] * root * sf(el) }]; }
  for (const s of SEATS) { const b = P[s].branch; if (!b) continue; branchC[s] = HID[b].map(([h, w]) => ({ el: EL[h], v: WB[s] * w * sf(EL[h]) })); }
  const raw = Object.fromEntries(ORDER.map((e) => [e, 0])); for (const c of [...Object.values(stemC), ...Object.values(branchC)].flat()) raw[c.el] += c.v;
  const adj = { ...raw }; const move = (list, to, pct) => { for (const c of list || []) if (c.el !== to) { const a = c.v * pct; adj[c.el] = Math.max(0, adj[c.el] - a); adj[to] += a; } };
  const mainEl = EL[HID[mb][0][0]]; const monthClashed = CHONG.some((p) => p.includes(mb) && branches.includes(p.replace(mb, '')));
  const pairsAdj = (get, x, y) => { const out = []; for (let i = 0; i < 3; i++) { const a = get(SEATS[i]), b = get(SEATS[i + 1]); if ((a === x && b === y) || (a === y && b === x)) out.push([SEATS[i], SEATS[i + 1]]); } return out; };
  const firstSeat = (get, v, seats) => seats.find((s) => get(s) === v);
  for (const [x, y, to] of WUHE) { const ps = pairsAdj((s) => P[s].stem, x, y); if (!ps.length || mainEl !== to || monthClashed) continue;
    const seats = mode === 'adjacent' ? [...new Set(ps.flat())].filter((s) => s !== 'day') : [x, y].filter((v) => v !== P.day.stem).map((v) => firstSeat((s) => P[s].stem, v, ['year', 'month', 'hour'])).filter(Boolean);
    for (const s of seats) move(stemC[s], to, .8); }
  for (const [x, y, to] of LIUHE) { const ps = pairsAdj((s) => P[s].branch, x, y); if (!ps.length || mainEl !== to || monthClashed) continue;
    const seats = mode === 'adjacent' ? [...new Set(ps.flat())] : [x, y].map((v) => firstSeat((s) => P[s].branch, v, SEATS));
    for (const s of seats) move(branchC[s], to, .8); }
  for (const [a, b, c, to] of TRIO) { const present = [a, b, c].filter((v) => branches.includes(v)); if (present.length < 2) continue;
    if (present.length === 3) { if (monthClashed) continue; const seats = mode === 'adjacent' ? SEATS.filter((s) => present.includes(P[s].branch)) : present.map((v) => firstSeat((s) => P[s].branch, v, SEATS)); for (const s of seats) move(branchC[s], to, .9); continue; }
    const ps = pairsAdj((s) => P[s].branch, present[0], present[1]); if (!ps.length || mainEl !== to || monthClashed) continue;
    const seats = mode === 'adjacent' ? [...new Set(ps.flat())] : present.map((v) => firstSeat((s) => P[s].branch, v, SEATS)); for (const s of seats) move(branchC[s], to, .55); }
  const tot = Object.values(adj).reduce((s, v) => s + v, 0); const tenth = Object.fromEntries(ORDER.map((e) => [e, Math.round(adj[e] / tot * 1000) / 10]));
  return { tenth, moved: ORDER.some((e) => Math.abs(adj[e] - raw[e]) > 1e-12) };
}
// the second rounding: rounded down, the points left over to the largest remainders. tie: the order given
export function whole(tenth, tieOrder, renorm) { const sum = Object.values(tenth).reduce((s, v) => s + v, 0); const v = Object.fromEntries(ORDER.map((e) => [e, renorm ? tenth[e] / sum * 100 : tenth[e]]));
  const out = Object.fromEntries(ORDER.map((e) => [e, Math.floor(v[e] + 1e-9)])); let left = 100 - Object.values(out).reduce((s, x) => s + x, 0);
  const ranked = [...tieOrder].sort((p, q) => (Math.round((v[q] - Math.floor(v[q] + 1e-9)) * 1e6) - Math.round((v[p] - Math.floor(v[p] + 1e-9)) * 1e6)) || (tieOrder.indexOf(p) - tieOrder.indexOf(q)));
  for (const e of ranked) { if (left <= 0) break; out[e]++; left--; } return out; }
if (process.argv[2] === 'run') {
  const mk = (y, m, d, h, x = {}) => calculateBaziChart({ year: y, month: m, day: d, hour: h, gender: 'male', location: 'Beijing', ...x });
  const eng = (c) => { const ec = buildEnergyChart(c); return Object.fromEntries(ec.energies.map((e) => [e.el[0].toUpperCase() + e.el.slice(1), e.presence])); };
  const engTenth = (c) => Object.fromEntries(ORDER.map((e) => [e, Math.round(c.elements[e].score * 1000) / 10]));
  const TIE = ['Metal', 'Earth', 'Water', 'Wood', 'Fire'];
  for (const [n, c] of [['A', mk(1995, 4, 29, 18)], ['B', mk(1995, 5, 5, 12)], ['C', mk(1974, 1, 14, 10)]]) { const s = shares(c.pillars); console.log(n, SEATS.map((k) => c.pillars[k].stem + c.pillars[k].branch).join(' '), 'mine tenths', JSON.stringify(s.tenth), '| engine tenths', JSON.stringify(engTenth(c)), '| mine whole', JSON.stringify(whole(s.tenth, TIE, true)), '| engine', JSON.stringify(eng(c)), 'moved', s.moved); }
  let seed = 4242; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const N = Number(process.argv[3] || 100000); let n = 0, moved = 0; const miss = { tenthAdj: 0, tenthFirst: 0, wholeAdj: 0, wholeFirst: 0, wholeNoRenorm: 0, wholeOtherTie: 0, sumNot100: 0, tieMatters: 0 }; const eg = [];
  while (n < N) { const d = new Date(Date.UTC(1900, 0, 1) + Math.floor(rnd() * 127 * 365.25) * 86400000); const hu = rnd() < 0.08; let c; try { c = mk(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), Math.floor(rnd() * 24), { hourUnknown: hu }); } catch { continue; } n++;
    const et = engTenth(c), ew = eng(c); const PP = hu ? { ...c.pillars, hour: { stem: null, branch: null } } : c.pillars; const a = shares(PP, "adjacent"), f = shares(PP, "first"); if (f.moved) moved++;
    const same = (p, q) => ORDER.every((e) => Math.abs(p[e] - q[e]) < 1e-6);
    if (!same(a.tenth, et)) { miss.tenthAdj++; if (eg.length < 5) eg.push(`${SEATS.map((k) => (c.pillars[k].stem || '-') + (c.pillars[k].branch || '-')).join(' ')} mine ${JSON.stringify(a.tenth)} engine ${JSON.stringify(et)}`); } if (!same(f.tenth, et)) miss.tenthFirst++;
    if (!same(whole(a.tenth, TIE, true), ew)) miss.wholeAdj++; if (!same(whole(f.tenth, TIE, true), ew)) miss.wholeFirst++;
    if (!same(whole(et, TIE, false), ew)) miss.wholeNoRenorm++; if (!same(whole(et, ORDER, true), ew)) miss.wholeOtherTie++;
    if (Math.abs(Object.values(et).reduce((s, v) => s + v, 0) - 100) > 1e-6) miss.sumNot100++; }
  console.log('charts', n, 'with a 合化 that moves weight', moved, JSON.stringify(miss)); eg.forEach((x) => console.log('  ', x));
}
