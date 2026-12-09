// Checker's own compare for B26 round 4 (S7, S8): the words read from the app code of the given tree
// (a literal sliced from the source, an exported table imported, the code's own expression sliced from its line and
// run with real values, or the engine run on invented charts) against unit() from the content file.
// Usage: node words.mjs <worktree> [--content <reading-content.json>]
import fs from 'node:fs';
import path from 'node:path';
process.env.TZ = 'UTC';
const FIXED = Date.UTC(2026, 11, 3, 4, 0, 0); const RealDate = Date;
class FrozenDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(FIXED); } static now() { return FIXED; } }
globalThis.Date = FrozenDate;
const WT = process.argv[2];
const APP = path.join(WT, 'Elementum_App/src');
const loader = await import(path.join(APP, 'content/readingContentLoader.js'));
const ci = process.argv.indexOf('--content');
const rc = ci > 0 ? loader.createReadingContent(JSON.parse(fs.readFileSync(process.argv[ci + 1], 'utf8'))) : loader.readingContent;
const fill = rc.fill;
const S = (f) => fs.readFileSync(path.join(APP, f), 'utf8');
const linesOf = (f, needle) => S(f).split('\n').filter((l) => l.includes(needle));
const lineOf = (f, needle) => { const ls = linesOf(f, needle); if (ls.length !== 1) throw new Error(`${f}: ${ls.length} lines with ${needle}`); return ls[0]; };
const lineAt = (f, n) => S(f).split('\n')[n - 1];
// the object, array or expression that follows `const NAME = ` in a file, sliced by bracket matching
const sliceBal = (t, i) => { const open = t[i]; const close = { '{': '}', '[': ']', '(': ')' }[open]; let d = 0, q = null, j = i;
  for (; j < t.length; j++) { const c = t[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === '/' && t[j + 1] === '/') { j = t.indexOf('\n', j); if (j < 0) j = t.length; continue; }
    if (c === '/' && t[j + 1] === '*') { j = t.indexOf('*/', j) + 1; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === open) d++; else if (c === close) { d--; if (!d) break; } }
  return t.slice(i, j + 1); };
const literalSrc = (f, name) => { const t = S(f); const m = t.match(new RegExp(`(?:export )?const ${name} = `)); if (!m) throw new Error(`no ${name} in ${f}`); return sliceBal(t, m.index + m[0].length); };
const ev = (scope, expr) => new Function(...Object.keys(scope), `return (${expr});`)(...Object.values(scope));
const literal = (f, name, scope = {}) => ev(scope, literalSrc(f, name));
// a template literal that starts at the first backtick after `from` in a line
const tplAfter = (line, from) => { const i = line.indexOf('`', line.indexOf(from)); if (i < 0) throw new Error(`no template after ${from}`); let j = i + 1; for (; j < line.length; j++) { if (line[j] === '\\') { j++; continue; } if (line[j] === '`') break; } return line.slice(i, j + 1); };
// the text of a JSX fragment: tags dropped, {expr} run in the scope
const jsxText = (inner, scope) => { let out = ''; for (let i = 0; i < inner.length;) { const c = inner[i];
  if (c === '{') { const x = sliceBal(inner, i); const val = ev(scope, x.slice(1, -1)); out += val == null || val === false ? '' : String(val); i += x.length; continue; }
  if (c === '<') { let j = i + 1; for (; j < inner.length && inner[j] !== '>'; j++) if (inner[j] === '{') j += sliceBal(inner, j).length - 1; i = j + 1; continue; }
  out += c; i++; } return out; };
const constExpr = (line, name) => { const k = `${name} `; const i = line.indexOf(k); if (i < 0) throw new Error(`no ${name}`); return line.slice(i + k.length).trim().replace(/[;,]\s*$/, ''); };
const between = (s, a, b) => { const i = s.indexOf(a); if (i < 0) throw new Error(`no ${a}`); const j = s.indexOf(b, i + a.length); if (j < 0) throw new Error(`no ${b} after ${a}`); return s.slice(i + a.length, j); };

const res = {}; let total = 0, bad = 0; const seen = {};
const mark = (v, member, form) => (seen[v] ??= new Set()).add(`${member}|${form}`);
const note = (v, ok, d) => { res[v] ??= { checks: 0, diffs: [] }; res[v].checks++; total++; if (!ok) { bad++; res[v].diffs.push(d); } };
const cmp = (v, member, form, codeWords, values = null, where = '') => {
  const w = rc.unit(v, member, form, '-'); const got = w == null ? null : values ? fill(w, values) : w;
  mark(v, member, form); note(v, got === codeWords, { member, form, where, code: codeWords, station: got });
};
// a composed sentence: code words against station words the checker joins itself
const cmpText = (v, addrs, codeWords, stationWords, where = '') => { for (const [m, f] of addrs) mark(v, m, f); note(v, codeWords === stationWords, { addrs, where, code: codeWords, station: stationWords }); };
const U = (v, m, f = '-') => { const w = rc.unit(v, m, f, '-'); if (w == null) throw new Error(`no unit ${v} | ${m} | ${f}`); return w; };

// ---- invented charts (seeded, never the real birth the rules name) ----
const { calculateBaziChart } = await import(path.join(APP, 'engine/calculator.js'));
let seed = 20261208; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10);
const charts = []; { const start = RealDate.UTC(1940, 0, 1); const span = RealDate.UTC(2010, 11, 31) - start;
  while (charts.length < 500) { const d = new RealDate(start + Math.floor(rnd() * span)); if (iso(d) === '1995-04-29') continue;
    const birth = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' };
    let chart; try { chart = calculateBaziChart(birth); } catch { continue; } charts.push({ chart, bd: iso(d) }); } }

const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1); const low1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const table = (v, T, form, where, member = (k) => k) => { for (const [k, w] of Object.entries(T)) cmp(v, member(k), form, w, null, where); };
const sizeIs = (T, n, what) => { if (Object.keys(T).length !== n) throw new Error(`${what}: ${Object.keys(T).length} entries, not ${n}`); };

// =================== S7 ===================
const CD = await import(path.join(APP, 'engine/depth/chartDepth.js'));
const POS = await import(path.join(APP, 'content/positions.js'));
const ALM = await import(path.join(APP, 'engine/almanac/index.js'));
const DR = 'components/reading/depthResolve.js'; const BF = 'components/journey/BlueprintFigures.jsx';
{ const v = 'code.chartDepth.STRUCTURE_NAME'; sizeIs(CD.STRUCTURE_NAME, 11, v); for (const [k, [zh, en]] of Object.entries(CD.STRUCTURE_NAME)) { cmp(v, k, 'zh', zh, null, 'STRUCTURE_NAME'); cmp(v, k, 'en', en, null, 'STRUCTURE_NAME'); } }
{ const v = 'code.positions.GATES'; const G = ['year', 'month', 'day', 'hour'];
  table(v, POS.GATES, 'name', 'positions GATES'); table(v, CD.GATE_OF, 'name', 'chartDepth GATE_OF'); table(v, literal('components/reading/chaptersResolve.js', 'GATE_NAME'), 'name', 'chaptersResolve GATE_NAME'); table(v, literal('components/journey/DomainsViews.jsx', 'GATE_NAME'), 'name', 'DomainsViews GATE_NAME');
  table(v, POS.CHAPTERS, 'chapter', 'positions CHAPTERS');
  table(v, literal('components/reading/chaptersResolve.js', 'CHAPTER'), 'chapter_short', 'chaptersResolve CHAPTER'); table(v, literal(DR, 'CHAPTER'), 'chapter_short', 'depthResolve CHAPTER');
  table(v, literal('components/journey/DepthViews.jsx', 'GATE_NAME'), 'chapter_word', 'DepthViews GATE_NAME');
  { const l = lineAt('components/journey/GuidanceHub.jsx', 47); const arr = ev({}, sliceBal(l, l.indexOf("['Early'"))); G.forEach((g, i) => cmp(v, g, 'chapter_word', arr[i], null, 'GuidanceHub.jsx:47')); }
  for (const [f, n] of [['components/journey/GuidanceHub.jsx', 40], ['components/journey/ChaptersViews.jsx', 145], ['components/journey/ChaptersViews.jsx', 208]]) { const m = /match\(\/([^/]+)\/\)/.exec(lineAt(f, n)); if (!m) throw new Error(`no chapter word pattern at ${f}:${n}`); const ws = m[1].split('|'); if (ws.length !== 4) throw new Error('pattern'); G.forEach((g, i) => cmp(v, g, 'chapter_word', ws[i], null, `${f}:${n}`)); }
  table(v, ALM.GATE_LIFE, 'life', 'almanac GATE_LIFE'); table(v, literal(DR, 'GATE_LIFE'), 'life_draft', 'depthResolve GATE_LIFE');
  table(v, literal('components/reading/domainsResolve.js', 'GATE_SPAN'), 'age_span', 'GATE_SPAN'); table(v, literal('components/journey/DepthViews.jsx', 'GATE_AGES'), 'age_span_dash', 'GATE_AGES'); table(v, literal('components/journey/DepthViews.jsx', 'GATE_AGES_WORDED'), 'age_span_worded', 'GATE_AGES_WORDED'); table(v, literal('components/journey/ChaptersViews.jsx', 'AGE_SPAN'), 'age_span_head', 'AGE_SPAN'); }
{ const v = 'code.MergedViews.pillOf'; const f = 'components/journey/MergedViews.jsx'; const t = S(f); const i = t.indexOf('const pillOf = '); const pillOf = ev({}, t.slice(i + 15, t.indexOf(';\n', i)));
  for (const [pole, m] of [['friction', 'release'], ['catalyst', 'grow'], ['balanced', 'keep']]) { cmp(v, m, 'word', pillOf({ pole }, false).t, null, 'pillOf'); cmp(v, m, 'button', pillOf({ pole }, true).t, null, 'pillOf'); }
  const VERB = literal('components/journey/WheelMotion.jsx', 'VERB'); for (const [pole, m] of [['friction', 'release'], ['catalyst', 'grow'], ['balanced', 'keep']]) cmp(v, m, 'word', VERB[pole], null, 'WheelMotion VERB'); }
{ const v = 'code.positions.DOMAIN_TAXONOMY'; const lists = [[POS.DOMAIN_TAXONOMY, 'DOMAIN_TAXONOMY'], [ALM.DOMAINS, 'almanac DOMAINS'], [ev({}, sliceBal(lineOf('components/journey/EnergyJourney.jsx', 'const ALL = ['), lineOf('components/journey/EnergyJourney.jsx', 'const ALL = [').indexOf('['))), 'EnergyJourney ALL']];
  for (const [L, where] of lists) { if (L.length !== 8) throw new Error(where); for (const w of L) cmp(v, w, '-', w, null, where); } }
{ table('code.domainsResolve.OWN', literal('components/reading/domainsResolve.js', 'OWN'), '-', 'OWN'); table('code.BlueprintFigures.TIE_ZH', literal(BF, 'TIE_ZH'), '-', 'TIE_ZH'); }
const STATUS = (() => { const l = lineOf(DR, 'const statusLabel = '); return ev({}, sliceBal(l, l.indexOf('{'))); })();
{ sizeIs(STATUS, 3, 'statusLabel'); table('code.depthResolve.statusLabel', STATUS, '-', 'statusLabel'); }
const persona = (await import(path.join(APP, 'content/index.js'))).tgPersona;
{ // need_label: the two state tables, the rank words and the frame from the code's own line, the two lines of the figure
  const v = 'code.depthResolve.need_label';
  const SW = (() => { const l = lineOf(DR, 'const STATE_WORD = '); return ev({}, sliceBal(l, l.indexOf('{'))); })(); sizeIs(SW, 3, 'STATE_WORD'); table(v, SW, 'word', 'depthResolve STATE_WORD');
  const FW = literal(BF, 'STATE_WORD'); sizeIs(FW, 3, 'figure STATE_WORD'); table(v, FW, 'figure', 'BlueprintFigures STATE_WORD');
  const lx = tplAfter(lineOf(DR, "label: `${a.rank === 'primary'"), 'label: ');
  const rankFn = ev({ primary: ['甲', '乙', '丙', '丁'] }, constExpr(lineOf(BF, 'const rank = (a) =>'), 'const rank ='));
  const order = ['甲', '乙', '丙', '丁']; const names = ['first', 'second', 'third', 'need'];
  order.forEach((stem, i) => { for (const state of Object.keys(SW)) { const god = ['正印', '七杀', '食神'][i % 3];
    const code = ev({ a: { rank: 'primary', stem, god, state }, primaryOrder: order, persona, STATE_WORD: SW }, lx);
    cmpText(v, [['frame', '-'], ['rank', names[i]], [state, 'word']], code, fill(U(v, 'frame'), { rank: U(v, 'rank', names[i]), stem, persona: persona(god), state: U(v, state, 'word') }), 'depthResolve label line'); }
    cmp(v, 'rank', names[i], rankFn({ rank: 'primary', stem }), null, 'BlueprintFigures rank'); });
  cmpText(v, [['frame', '-'], ['rank', 'support']], ev({ a: { rank: 'secondary', stem: '戊', god: '正财', state: 'shown' }, primaryOrder: order, persona, STATE_WORD: SW }, lx), fill(U(v, 'frame'), { rank: U(v, 'rank', 'support'), stem: '戊', persona: persona('正财'), state: U(v, 'shown', 'word') }), 'depthResolve label line');
  cmp(v, 'rank', 'support', rankFn({ rank: 'secondary', stem: '戊' }), null, 'BlueprintFigures rank');
  const le = lineOf(BF, "<em>{STATE_WORD[a.state] ||"); const inner = between(le, '<em>', '</em>');
  cmp(v, 'absent', 'known_gates', jsxText(inner, { STATE_WORD: FW, a: { state: 'absent' }, hourUnknown: true }), null, 'figure, absent'); cmp(v, 'absent', 'chart', jsxText(inner, { STATE_WORD: FW, a: { state: 'absent' }, hourUnknown: false }), null, 'figure, absent');
  for (const s of Object.keys(FW)) cmp(v, s, 'figure', jsxText(inner, { STATE_WORD: FW, a: { state: s }, hourUnknown: false }), null, 'figure em'); }
const BOND_LABEL = literal(DR, 'BOND_LABEL'); const BOND_KEY = literal(DR, 'BOND_KEY');
{ // bond_label: the verbs, and the code's own two label lines run on made bonds
  const v = 'code.depthResolve.bond_label'; sizeIs(BOND_LABEL, 6, 'BOND_LABEL'); table(v, BOND_LABEL, 'verb', 'BOND_LABEL');
  const x1 = constExpr(lineOf(DR, 'const label = b.type ==='), 'const label ='); const x2 = constExpr(lineOf(DR, 'const lab = b.trio ?'), 'const lab =');
  const canonSrc = S(DR).match(/const canon = ([^\n]+);\n/); const CANON = ev({}, constExpr(lineOf(DR, 'const CANON ='), 'const CANON =')); const canon = canonSrc ? ev({ CANON }, canonSrc[1]) : null; if (!canon) throw new Error('no canon in depthResolve');
  const short = (g) => POS.GATES[g].replace(' Gate', '');
  const cases = [['六合', ['year', 'day'], '子丑'], ['六冲', ['month', 'hour'], '寅申'], ['六害', ['year', 'month'], '子未'], ['刑', ['day', 'hour'], '丑戌'], ['半合', ['year', 'hour'], '申子'], ['三合', ['year', 'month', 'hour'], '申子辰'], ['自刑', ['month', 'day'], '午午']];
  for (const [type, gs, branches] of cases) { const k = BOND_KEY[type]; const b = { type, branches };
    const label = ev({ b, gs, GATES: POS.GATES, BOND_LABEL, k, canon }, x1); const lab = ev({ b, gs, GATES: POS.GATES, label }, x2);
    const st = type === '自刑' ? fill(U(v, k, 'line'), { earlier: short(gs[0]), later: short(gs.at(-1)), branch: branches[0] }) : fill(U(v, k, 'line'), { later: short(gs.at(-1)), verb: U(v, k, 'verb').toLowerCase(), earlier: short(gs[0]), branches: canon(branches) });
    cmpText(v, [[k, 'line'], [k, 'verb']], lab, st, `label lines, ${type}`); }
  for (const gs of [['year', 'month', 'day'], ['year', 'month', 'day', 'hour']]) { const b = { type: '刑', branches: '寅巳申', trio: true }; const label = ev({ b, gs, GATES: POS.GATES, BOND_LABEL, k: 'punish', canon }, x1);
    cmpText(v, [['punish', 'trio']], ev({ b, gs, GATES: POS.GATES, label }, x2), fill(U(v, 'punish', 'trio'), { later: short(gs.at(-1)), middle: gs.slice(1, -1).map(short).join(', '), earlier: short(gs[0]), branches: '寅巳申' }), 'trio line'); } }
{ // energy_row: the two JSX places of AlmanacViews
  const v = 'code.AlmanacViews.energy_row'; const f = 'components/dashboard/almanac/AlmanacViews.jsx';
  const ls = linesOf(f, "'you grow it'"); if (ls.length !== 2) throw new Error('energy row places ' + ls.length);
  for (const l of ls) { const x = l.slice(l.indexOf('{e.sign > 0 ?') + 1, l.indexOf("'you hold it even'}") + 18);
    for (const [sign, m] of [[1, 'grow'], [-1, 'release'], [0, 'keep']]) cmp(v, m, '-', ev({ e: { sign } }, x), null, f);
    const b = l.slice(l.indexOf('<div className="al-fx"><b>') + 26, l.indexOf('</b>', l.indexOf('<div className="al-fx"><b>')));
    cmp(v, 'row', 'over', jsxText(b, { e: { el: 'Fire', gel: 'Wood', ground: 'matches' } }), { el: 'Fire', gel: 'Wood' }, f);
    if (jsxText(b, { e: { el: 'Fire', gel: 'Wood', ground: 'feeds' } }) !== 'Fire') throw new Error('the energy row without a matching ground'); }
  const lu = linesOf(f, '{e.gel} underneath</b>'); if (lu.length !== 2) throw new Error('ground row places ' + lu.length);
  for (const l of lu) { const i = l.indexOf('<b style={{ fontSize: 15 }}>'); cmp(v, 'row', 'under', jsxText(l.slice(i + 28, l.indexOf('</b>', i)), { e: { gel: 'Water' } }), { gel: 'Water' }, f); } }

// =================== S8 ===================
{ const v = 'code.chaptersResolve.LAND_VERB'; const T = literal('components/reading/chaptersResolve.js', 'LAND_VERB'); sizeIs(T, 6, v); table(v, T, '-', 'LAND_VERB');
  const V = literal('components/dashboard/almanac/almanacResolve.js', 'VERB'); sizeIs(V, 6, 'VERB'); for (const [k, w] of Object.entries(V)) cmpText(v, [[k, '-']], w, low1(U(v, k)), 'almanacResolve VERB, small first letter'); }
{ const v = 'code.almanac.RARITY'; for (const [period, T] of Object.entries(ALM.RARITY)) for (const [k, w] of Object.entries(T)) { if (w === '') { if (rc.unit(v, k, period) != null) note(v, false, { member: k, form: period, code: '', station: rc.unit(v, k, period) }); continue; } cmp(v, k, period, w, null, 'RARITY'); }
  const X = literal('engine/almanac/index.js', 'RARITY_EXACT'); sizeIs(X, 2, 'RARITY_EXACT'); for (const [period, w] of Object.entries(X)) cmp(v, 'punish', `exact.${period}`, w, null, 'RARITY_EXACT'); }
{ const v = 'code.CompatB1.TIE'; const T = literal('components/dashboard/tabs/CompatB1.jsx', 'TIE'); sizeIs(T, 5, v); for (const [k, o] of Object.entries(T)) { cmp(v, k, 'said', o.said, null, 'TIE'); cmp(v, k, 'sign', o.zh, null, 'TIE'); } }
{ const v = 'code.yearSign.YEAR_ANIMAL'; const YS = await import(path.join(APP, 'engine/almanac/yearSign.js')); sizeIs(YS.YEAR_ANIMAL, 12, v);
  for (const w of Object.values(YS.YEAR_ANIMAL)) cmp(v, w, '-', w, null, 'yearSign YEAR_ANIMAL'); const T2 = literal('components/dashboard/almanac/AlmanacViews.jsx', 'YEAR_ANIMAL'); sizeIs(T2, 12, 'AlmanacViews YEAR_ANIMAL'); for (const w of Object.values(T2)) cmp(v, w, '-', w, null, 'AlmanacViews YEAR_ANIMAL');
  if (JSON.stringify(T2) !== JSON.stringify(YS.YEAR_ANIMAL)) throw new Error('the two animal tables differ'); }
{ const v = 'code.AlmanacViews.CUE'; const A = literal('components/dashboard/almanac/AlmanacViews.jsx', 'CUE'); const B = literal('components/journey/DepthViews.jsx', 'YEAR_CUE'); sizeIs(A, 4, 'CUE'); sizeIs(B, 4, 'YEAR_CUE'); table(v, A, '-', 'CUE'); table(v, B, '-', 'YEAR_CUE'); }
const YR = await import(path.join(APP, 'engine/almanac/yearReactions.js'));
{ // the year reactions: the id table, the names of TABLE and the two typed pushes, and reactions() run on charts
  const v = 'code.yearReactions.REACTION_ID'; const ids = Object.entries(YR.REACTION_ID).filter(([n]) => n !== 'feeds_heavy'); if (ids.length !== 13) throw new Error('REACTION_ID');
  for (const [name, id] of ids) cmp(v, id, '-', name, null, 'REACTION_ID');
  const T = literal('engine/almanac/yearReactions.js', 'TABLE'); for (const row of T) cmp(v, YR.REACTION_ID[row[2]], '-', row[2], null, 'TABLE');
  for (const n of [64, 70]) { const m = /push\(\{ name: '([^']+)'/.exec(lineAt('engine/almanac/yearReactions.js', n)); if (!m) throw new Error('no typed push at ' + n); cmp(v, YR.REACTION_ID[m[1]], '-', m[1], null, `yearReactions.js:${n}`); }
  let n = 0; for (const { chart } of charts) for (const stem of '甲乙丙丁戊己庚辛壬癸') for (const r of YR.reactions(chart, stem, { decade: { stem: '庚', branch: '午' } })) { if (r.name === 'feeds_heavy') continue; n++; cmp(v, r.id.split('.')[0], '-', r.name, null, 'reactions()'); }
  res[v].engineRows = n; }
{ // the bond signs: the engine run. branchBonds on charts with a passing branch, and readPeriod over days, months and years
  const v = 'code.almanac.BOND_KIND'; const BK = literal('engine/almanac/index.js', 'BOND_KIND'); const EBs = '子丑寅卯辰巳午未申酉戌亥'; let n = 0;
  for (const { chart } of charts.slice(0, 250)) for (const br of EBs) for (const b of CD.branchBonds(chart, { extra: { label: 'now', branch: br } })) { n++; cmp(v, BK[b.type], b.type, b.type, null, 'branchBonds()'); }
  for (let i = 0; i < charts.length; i++) { const { chart, bd } = charts[i]; const ctx = ALM.almanacContext(chart, { hourUnknown: false, birthDate: bd });
    for (const kind of ['day', 'month', 'year']) for (let k = 0; k < (kind === 'day' ? 6 : 14); k++) { const d = new RealDate(RealDate.UTC(2020 + (kind === 'year' ? k * 4 + (i % 4) : 0), kind === 'month' ? k : 0, 1) + (kind === 'day' ? (i * 37 + k * 61) % 720 : 40) * 86400000 + 4 * 3600000);
      const r = ALM.readPeriod(ctx, ALM.periodOf(kind, d)); for (const b of r.bonds) { n++; cmp(v, b.kind, b.type, b.type, null, `readPeriod(${kind})`); } } }
  res[v].engineRows = n; }
{ // the 64 names: the grid, hexOf run for every number, and the world signs
  const v = 'code.heluo.GRID'; const HL = await import(path.join(APP, 'engine/almanac/heluo.js')); const G = literal('engine/almanac/heluo.js', 'GRID'); const all = Object.values(G).flat(); if (all.length !== 64) throw new Error('GRID');
  for (const [num, zh] of all) cmp(v, String(num), '-', zh, null, 'GRID');
  for (let k = 1; k <= 64; k++) { const h = HL.hexOf(HL.linesOf(k)); const num = Array.isArray(h) ? h[0] : h.number; const zh = Array.isArray(h) ? h[1] : h.zh; if (num !== k) throw new Error(`hexOf(linesOf(${k})) gives ${num}`); cmp(v, String(k), '-', zh, null, 'hexOf()'); }
  const W = (() => { const l = lineOf('engine/almanac/yearReactions.js', 'const WORLD = '); return ev({}, sliceBal(l, l.indexOf('{'))); })(); sizeIs(W, 9, 'WORLD'); for (const [num, zh] of Object.values(W)) cmp(v, String(num), '-', zh, null, 'WORLD');
  for (const y of Object.keys(W)) { const w = YR.worldSign(+y); cmp(v, String(w.number), '-', w.zh, null, 'worldSign()'); } }
{ // the current: the profile's own expression, and the same two words typed as labels on three screens
  const v = 'code.ProfileScreen.energy_current'; const x = constExpr(lineOf('components/dashboard/tabs/ProfileScreen.jsx', 'const energyCurrent ='), 'const energyCurrent =');
  for (const p of ['yin', 'yang']) cmp(v, p, '-', ev({ chart: { dayMaster: { polarity: p } } }, x), null, 'ProfileScreen');
  for (const [f, a, b] of [['components/onboarding/OnboardingSteps.jsx', 923, 924], ['components/dashboard/CompatFriendSteps.jsx', 260, 261], ['components/dashboard/CompatFriendB1.jsx', 267, 268]]) for (const [n, p] of [[a, 'yang'], [b, 'yin']]) {
    const ln = lineAt(f, n); const m = new RegExp(`\\('${p}', '([^']+)'`).exec(ln) || (ln.includes(`current === '${p}'`) ? />([^<>{}]+)<\/Option>/.exec(ln) : null); if (!m) throw new Error(`no label of the current at ${f}:${n}: ${lineAt(f, n).trim().slice(0, 80)}`); cmp(v, p, '-', m[1], null, `${f}:${n}`); } }
{ const v = 'code.ChartResonanceScreen.HOURS'; const H = literal('components/dashboard/ChartResonanceScreen.jsx', 'HOURS'); if (H.length !== 12) throw new Error('HOURS'); for (const h of H) { cmp(v, h.br, 'sign', h.br, null, 'HOURS'); cmp(v, h.br, 'animal', h.animal, null, 'HOURS'); cmp(v, h.br, 'window', h.win, null, 'HOURS'); } }

// the Blueprint run on invented charts: the structure names, the status word, the need labels and the bond labels as a reader gets them
{ const { resolvePositions } = await import(path.join(APP, 'components/reading/positionsResolve.js')); const D = await import(path.join(APP, DR));
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const frameRe = (frame, allowed) => new RegExp('^' + frame.split(/(\{[^{}]+\})/).map((p) => { const m = p.match(/^\{([^{}]+)\}$/); if (!m) return esc(p); const a = allowed[m[1]]; if (!a) throw new Error(`no values for {${m[1]}}`); return a instanceof RegExp ? `(?:${a.source})` : `(?:${a.map(esc).join('|')})`; }).join('') + '$');
  const short = (g) => POS.GATES[g].replace(' Gate', ''); const BR = /[子丑寅卯辰巳午未申酉戌亥]{1,4}/; const seenRank = new Set(); let nb = 0, nn = 0, most = 0;
  for (let i = 0; i < charts.length; i++) { const { chart } = charts[i]; for (const hu of i % 6 === 0 ? [false, true] : [false]) { const bp = D.resolveBlueprint(chart, resolvePositions(chart, hu), { hourUnknown: hu, today: '2026-12-03' }); if (!bp) continue;
    const sv = 'code.chartDepth.STRUCTURE_NAME'; const key = Object.keys(CD.STRUCTURE_NAME).find((k) => CD.STRUCTURE_NAME[k][0] === bp.zh && CD.STRUCTURE_NAME[k][1] === bp.en);
    if (key) { cmp(sv, key, 'zh', bp.zh, null, 'resolveBlueprint'); cmp(sv, key, 'en', bp.en, null, 'resolveBlueprint'); } else note(sv, false, { where: 'resolveBlueprint', code: `${bp.zh} ${bp.en}`, station: 'no structure of that name' });
    const stKey = Object.keys(STATUS).find((k) => STATUS[k] === bp.structure.statusLabel); if (stKey) cmp('code.depthResolve.statusLabel', stKey, '-', bp.structure.statusLabel, null, 'resolveBlueprint'); else note('code.depthResolve.statusLabel', false, { code: bp.structure.statusLabel, station: 'no such status' });
    const prim = (bp.fig?.asks || []).filter((a) => a.rank === 'primary').length; most = Math.max(most, prim);
    for (const nd of bp.runs.needs || []) { nn++; const v = 'code.depthResolve.need_label'; const fr = U(v, 'frame'); const ranks = ['first', 'second', 'third', 'need', 'support']; const states = ['shown', 'rooted', 'hidden'];
      const hit = ranks.flatMap((r) => states.map((s) => [r, s])).filter(([r, s]) => frameRe(fr, { rank: [U(v, 'rank', r)], stem: /[甲乙丙丁戊己庚辛壬癸]/, persona: /[A-Z][a-z]+/, state: [U(v, s, 'word')] }).test(nd.label));
      for (const [r, s] of hit) { mark(v, 'frame', '-'); mark(v, 'rank', r); mark(v, s, 'word'); seenRank.add(r); } note(v, hit.length === 1, { where: 'resolveBlueprint needs', code: nd.label, station: `${hit.length} fits of the frame` }); }
    for (const b of bp.pairs.bonds || []) { nb++; const v = 'code.depthResolve.bond_label'; const k = b.kind; const gs = b.gates; const later = short(gs.at(-1)), earlier = short(gs[0]);
      const cands = [['line', { later: [later], verb: [U(v, k, 'verb').toLowerCase()], earlier: [earlier], branches: BR, branch: /[子丑寅卯辰巳午未申酉戌亥]/ }], ...(k === 'punish' ? [['trio', { later: [later], middle: [gs.slice(1, -1).map(short).join(', ')], earlier: [earlier], branches: BR }]] : [])];
      const hit = cands.filter(([f, al]) => frameRe(cap1(U(v, k, f)).replace(/^\{later\}|^\{earlier\}/, (t) => t), al).test(low1(b.label)) || frameRe(U(v, k, f), al).test(b.label));
      for (const [f] of hit) { mark(v, k, f); if (f === 'line' && k !== 'selfpunish') mark(v, k, 'verb'); } note(v, hit.length === 1, { where: 'resolveBlueprint bonds', code: b.label, station: `${hit.length} fits (${k}, ${b.type})` }); } } }
  res['code.depthResolve.need_label'].blueprint = `needs ${nn}, rank words met on charts: ${[...seenRank].join(', ')}, most first-rank needs in one chart: ${most}`; res['code.depthResolve.bond_label'].blueprint = `bonds ${nb}`; }

// ---- the tally: every unit of every variable reached by at least one check ----
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
const ids = Object.keys(res); let unitsTotal = 0, unreached = 0;
console.log('variable | checks | differences | units in the content file | units reached | map units');
for (const v of ids) { const all = []; for (const [m, forms] of Object.entries(rc.units(v) || {})) for (const f of Object.keys(forms)) all.push(`${m}|${f}`);
  const miss = all.filter((k) => !seen[v]?.has(k)); const extra = [...(seen[v] || [])].filter((k) => !all.includes(k)); unitsTotal += all.length; unreached += miss.length;
  const r = vars.find((x) => x.id === v);
  console.log(`${v} | ${res[v].checks} | ${res[v].diffs.length} | ${all.length} | ${all.length - miss.length} | ${r?.units}` + (res[v].engineRows != null ? ` | engine rows ${res[v].engineRows}` : '') + (res[v].blueprint ? ` | ${res[v].blueprint}` : ''));
  if (miss.length) console.log('   NOT REACHED: ' + miss.join(' ; ')); if (extra.length) console.log('   CHECKED BUT NOT IN FILE: ' + extra.slice(0, 10).join(' ; '));
  for (const d of res[v].diffs.slice(0, 6)) console.log('   DIFF ' + JSON.stringify(d)); }
console.log(`\n${ids.length} variables, ${total} checks, ${bad} differences, ${unitsTotal} units, ${unreached} not reached`);
process.exit(bad || unreached ? 1 : 0);
