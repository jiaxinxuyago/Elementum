// Checker's own compare for B26 round 3 (S4, S5, S6): the words read from the app code of the given tree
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

// =================== S4 ===================
const POS = await import(path.join(APP, 'content/positions.js'));
{ // POSITION.term, term_zh, slot_zh: the code's own functions over the 10 gods and 7 seats, and the resolver on charts
  const { TG_PERSONA } = await import(path.join(APP, 'content/index.js'));
  const GOD_ID = literal('components/reading/positionsResolve.js', 'GOD_ID');
  for (const [god, gid] of Object.entries(GOD_ID)) for (const slot of POS.SLOTS) {
    cmp('POSITION.term', `${gid}_${slot.id}`, '-', POS.positionTerm(TG_PERSONA[god] || god, slot), null, 'positionTerm');
    cmp('POSITION.term_zh', `${gid}_${slot.id}`, '-', POS.positionZh(god, slot), null, 'positionZh');
    cmp('POSITION.slot_zh', slot.id, gid, slot.zh, null, 'SLOTS[].zh'); }
  const { resolvePositions } = await import(path.join(APP, 'components/reading/positionsResolve.js'));
  let n = 0; for (const { chart } of charts.slice(0, 200)) { const out = resolvePositions(chart, false); const list = Array.isArray(out) ? out : out.positions || out.list || Object.values(out).find(Array.isArray);
    for (const p of list) { n++; cmp('POSITION.term', p.id, '-', p.term, null, 'resolvePositions'); cmp('POSITION.term_zh', p.id, '-', p.termZh, null, 'resolvePositions'); cmp('POSITION.slot_zh', p.slot, GOD_ID[p.god], p.slotZh, null, 'resolvePositions'); } }
  if (!n) throw new Error('resolvePositions gave nothing'); }
{ // tpl_hour_chip: the JSX line
  const l = lineOf('components/reading/ReadingPillarChartCard.jsx', 'className="hour-chip"');
  cmp('tpl_hour_chip · pattern', 'one', '-', jsxText(between(l, '<div className="hour-chip">', '</div>'), {}), null, 'ReadingPillarChartCard.jsx hour-chip'); }
{ // tpl_relation_row: every code place that writes "<El> is your <Fn>", each with its own tail
  const v = 'tpl_relation_row · pattern'; const pat = U(v, 'one');
  const sites = [
    ['components/journey/LadderViews.jsx', 'className="ld-fn"', (l) => jsxText(between(l, '<p className="ld-fn">', '</p>'), { row: { name: 'Fire', fn: 'Catalyst' } }), { El: 'Fire', Fn: 'Catalyst' }, '.'],
    ['components/journey/FunctionReading.jsx', 'fnp-title">', (l) => jsxText(between(l, 'fnp-title">', '</h2>'), { s: { elName: 'Water', fnLabel: 'Mind' } }), { El: 'Water', Fn: 'Mind' }, '.'],
    ['components/journey/EnergyJourney.jsx', 'className="ej-nfn"', (l) => jsxText(between(l, '<p className="ej-nfn">', '</p>'), { s: { elName: 'Wood', fnLabel: 'Body' } }), { El: 'Wood', Fn: 'Body' }, ' energy.'],
    ['components/journey/EnergyJourney.jsx', 'className="ej-tfn"', (l) => jsxText(between(l, '<b className="ej-tfn">', '</b>'), { s: { elName: 'Metal', fnLabel: 'Order' } }), { El: 'Metal', Fn: 'Order' }, '.'],
    ['components/journey/EnergyJourney.jsx', 'ej-tile ej-tile-fn', (l) => ev({ s: { elName: 'Earth', fnLabel: 'Action' } }, tplAfter(l, 'aria-label=')), { El: 'Earth', Fn: 'Action' }, '. Read what it means in you'],
    ['components/journey/RunSequence.jsx', 'className={`dmr-en', (l) => ev({ row: { name: 'Fire', fn: 'Expression' } }, tplAfter(l, 'aria-label=')), { El: 'Fire', Fn: 'Expression' }, '. Open its page'],
    ['components/reading/ReadingDayMasterCard.jsx', 'aria-label={`${row.name}', (l) => ev({ row: { name: 'Fire', fn: 'Body' } }, tplAfter(l, 'aria-label=')), { El: 'Fire', Fn: 'Body' }, ', open its reading'],
    ['components/reading/ReadingDayMasterCard.jsx', 'className="dx-claim"', (l) => jsxText(between(l, '<span className="dx-claim">', '<Use'), { row: { name: 'Wood', fn: 'Mind' } }), { El: 'Wood', Fn: 'Mind' }, ''],
    ['components/dashboard/almanac/AlmanacYearB2.jsx', 'className="yc-thead"', (l) => jsxText(between(l, '<span className="yc-thead">', '</span>'), { e: { el: 'Fire', fn: 'Order' } }), { El: 'Fire', Fn: 'Order' }, ''],
    ['components/dashboard/almanac/AlmanacYearB2.jsx', '<Dot el={S.element} size={30} />', (l) => jsxText(between(l, '<Dot el={S.element} size={30} />', '</span>'), { e: { el: 'Water', fn: 'Action' } }), { El: 'Water', Fn: 'Action' }, ''],
    ['components/dashboard/almanac/AlmanacYearB2.jsx', '<Dot el={sign.element} size={30} />', (l) => ev({ m: { energy: { el: 'Earth', fn: 'Mind' } } }, tplAfter(l, '{m ? ')), { El: 'Earth', Fn: 'Mind' }, ''],
    ['components/journey/JourneyStage.jsx', 'serifline el-artclaim', (l) => jsxText(between(l, 'el-artclaim">', '</span>'), { s: { elName: 'Fire', fnLabel: 'Body' } }), { El: 'Fire', Fn: 'Body' }, '.'],
    ['components/journey/JourneyStage.jsx', '<LeafReader key={elScreen.el} id={`fn-${elScreen.el}`}', (l) => ev({ elScreen: { elName: 'Wood', fnLabel: 'Order' } }, tplAfter(l, 'title=')), { El: 'Wood', Fn: 'Order' }, ''],
    ['components/journey/JourneyStage.jsx', 'className="wp-ey"', (l) => jsxText(between(l, '<span className="wp-ey">', '</span>'), { kwOpen: { elName: 'Metal', fnLabel: 'Mind' } }), { El: 'Metal', Fn: 'Mind' }, ''],
  ];
  for (const [f, needle, run, vals, tail] of sites) for (const l of linesOf(f, needle).slice(0, 1)) cmpText(v, [['one', '-']], run(l), fill(pat, vals) + tail, `${f} ${needle}`);
  { const l = lineOf('components/journey/JourneyStage.jsx', '</b> is your <b>{fnNoun(m.core)}</b>'); cmpText(v, [['one', '-']], jsxText(between(l, '<span className="idg-t">', ' · it runs'), { m: { core: { name: 'Fire' } }, fnNoun: () => 'Body' }), fill(pat, { El: 'Fire', Fn: 'Body' }), 'JourneyStage.jsx idg-t (not in source.also)'); }
  for (const l of linesOf('components/journey/MergedViews.jsx', ' energy.</h3>')) cmpText(v, [['one', '-']], jsxText(between(l, '<h3>', '</h3>'), { row: { name: 'Fire', fn: 'Catalyst' } }), fill(pat, { El: 'Fire', Fn: 'Catalyst' }) + ' energy.', 'MergedViews.jsx h3'); }
{ // condition_head: the two JSX places
  const v = 'code.AlmanacDayB1.condition_head'; const f = 'components/dashboard/almanac/AlmanacDayB1.jsx';
  const ls = linesOf(f, 'runs highest'); if (ls.length !== 2) throw new Error('condition_head places ' + ls.length);
  for (const l of ls) { const x = l.slice(l.indexOf('{top.level === low.level') + 1, l.indexOf('lowest`}') + 7);
    cmp(v, 'one', 'even', ev({ top: { level: 3, label: 'Drive' }, low: { level: 3, label: 'Mood' } }, x), null, f);
    cmp(v, 'one', 'top_low', ev({ top: { level: 5, label: 'Stamina' }, low: { level: 1, label: 'Intimacy' } }, x), { top: 'Stamina', low: 'Intimacy' }, f); } }
{ // measuresHead: the function itself, every branch
  const v = 'code.CompatB1.measuresHead'; const t = S('components/dashboard/tabs/CompatB1.jsx');
  const a = t.indexOf('const FORM = '); const b = t.indexOf('function measuresHead'); const body = sliceBal(t, t.indexOf('{', t.indexOf(')', b)));
  const mh = new Function(`${t.slice(a, b)}; return function measuresHead(bars) ${body};`)();
  const L = (key, label, level) => ({ key, label, kind: 'trait', level }); const T = (key, level) => ({ key, kind: 'style', level });
  const u = (f) => U(v, 'one', f);
  const cases = [
    [[], u('even_between'), ['even_between']],
    [[T('gives', 3), T('leads', 3)], u('even_between'), ['even_between']],
    [[T('gives', 1)], u('you_give'), ['you_give']], [[T('gives', 5)], u('they_give'), ['they_give']],
    [[T('leads', 2)], u('you_lead'), ['you_lead']], [[T('leads', 4)], u('they_lead'), ['they_lead']],
    [[T('gives', 2), T('leads', 5)], `${u('you_give')} ${u('they_lead')}`, ['you_give', 'they_lead']],
    [[L('chemistry', 'Chemistry', 4), L('trust', 'Trust', 2), T('gives', 4), T('leads', 1)], `${u('they_give')} ${u('you_lead')}`, ['they_give', 'you_lead']],
    [[L('chemistry', 'Chemistry', 4), L('trust', 'Trust', 2), T('gives', 1), T('leads', 3)], `${u('you_give')} ${fill(u('highest'), { label: 'Chemistry' })}`, ['you_give', 'highest']],
    [[L('chemistry', 'Chemistry', 2), L('lasting', 'Lasting', 5), T('gives', 3), T('leads', 5)], `${u('they_lead')} ${fill(u('highest'), { label: 'Lasting' })}`, ['they_lead', 'highest']],
    [[L('comfort', 'Comfort', 3), L('growth', 'Growth', 3), T('gives', 3), T('leads', 3)], u('even'), ['even']],
    [[L('comfort', 'Comfort', 5), L('growth', 'Growth', 1), L('trust', 'Trust', 3)], fill(u('top_low'), { top: 'Comfort', low: 'Growth' }), ['top_low']],
  ];
  for (const [bars, station, forms] of cases) cmpText(v, forms.map((f) => ['one', f]), mh(bars), station, 'measuresHead()'); }
{ // landing_clause: the line of almanacResolve.js with the code's own tables
  const v = 'code.almanacResolve.landing_clause'; const f = 'components/dashboard/almanac/almanacResolve.js';
  const l = lineOf(f, 'const clause = `'); const x = tplAfter(l, 'const clause = ');
  const VERB = literal(f, 'VERB'); const GATE_LIFE = literal('components/reading/depthResolve.js', 'GATE_LIFE'); const whoSrc = between(lineOf(f, 'const who = '), 'const who = ', '[hor]');
  const WHO = ev({}, whoSrc);
  for (const hor of Object.keys(WHO)) for (const kind of Object.keys(VERB)) for (const gate of Object.keys(POS.GATES)) { const gel = ['Fire', 'Water', 'Earth'][kind.length % 3]; const sel = ['Wood', 'Metal'][gate.length % 2];
    cmp(v, 'one', '-', ev({ who: WHO[hor], r: { energy: { gel } }, VERB, L: { kind, gate }, seat: { el: sel }, GATES: POS.GATES, GATE_LIFE }, x), { Period: WHO[hor], ground: gel, verb: VERB[kind], seat: sel, gate: POS.GATES[gate], life: GATE_LIFE[gate] }, f); } }
{ // also_touched: AlmanacViews (two forms and the quiet line), AlmanacMonthB1, AlmanacYearB2
  const v = 'code.AlmanacViews.also_touched'; const AV = 'components/dashboard/almanac/AlmanacViews.jsx';
  const WHO = literal(AV, 'WHO');
  const lq = lineOf(AV, 'All eight parts of your life are quiet');
  for (const hor of Object.keys(WHO)) cmp(v, 'one', 'all_quiet', jsxText(between(lq, '<p className="al-also">', '</p>'), { WHO, hor }), { when: WHO[hor] }, AV);
  const dom = (a) => a.map((d) => ({ domain: d }));
  const sites = [[AV, 'Also touched: ${rest', (rest, quiet) => ({ rest: dom(rest), quiet: dom(quiet) })],
    ['components/dashboard/almanac/AlmanacMonthB1.jsx', 'Also touched: ${also', (also, quiet) => ({ also, quiet })],
    ['components/dashboard/almanac/AlmanacYearB2.jsx', 'Also touched: ${alsoLeft', (alsoLeft, quiet) => ({ alsoLeft, quiet })]];
  for (const [f, needle, scope] of sites) { const l = lineOf(f, needle); const inner = l.slice(l.indexOf('>{', l.indexOf('<p className=')) + 1, l.indexOf('</p>'));
    for (const [a, q] of [[['Wealth', 'Love'], ['Health']], [['Career'], []], [[], ['Mind', 'Family', 'Social']]]) {
      const code = jsxText(inner, scope(a, q)).trim().replace(/\s+/g, ' ');
      const parts = { also: a.length ? fill(U(v, 'one', 'also'), { names: a.join(', ') }) : '', quiet: q.length ? fill(U(v, 'one', 'quiet'), { names: q.join(', ') }) : '' };
      const order = f.endsWith('AlmanacYearB2.jsx') ? ['quiet', 'also'] : ['also', 'quiet'];
      cmpText(v, [...(a.length ? [['one', 'also']] : []), ...(q.length ? [['one', 'quiet']] : [])], code, order.map((k) => parts[k]).filter(Boolean).join(' '), f); } } }
{ // landHead
  const v = 'code.AlmanacMonthB1.landHead'; const f = 'components/dashboard/almanac/AlmanacMonthB1.jsx';
  const listJoin = ev({}, constExpr(lineOf(f, 'const listJoin = '), 'const listJoin =')); 
  const x = constExpr(lineOf(f, 'const landHead = '), 'const landHead =');
  cmp(v, 'one', 'none', ev({ lead: [], listJoin }, x), null, f);
  cmp(v, 'one', 'one', ev({ lead: ['Career'], listJoin }, x), { part: 'Career' }, f);
  cmp(v, 'one', 'pair', ev({ lead: ['Wealth', 'Love'], listJoin }, x), { first: 'Wealth', second: 'Love' }, f); }
{ // season_month_line: two JSX places
  const v = 'code.AlmanacViews.season_month_line'; const f = 'components/dashboard/almanac/AlmanacViews.jsx';
  const ls = linesOf(f, 'This month brings it.'); if (ls.length !== 2) throw new Error('season places ' + ls.length);
  for (const l of ls) { const inner = between(l, '<span className="al-t" style={{ fontSize: 13 }}>', '</span>');
    for (const [form, season] of [['brings', [{ el: 'Fire', state: 'met' }, { el: 'Wood', state: 'trace' }]], ['trace', [{ el: 'Water', state: 'trace' }]], ['none', [{ el: 'Metal', state: 'none' }, { el: 'Earth', state: 'none' }]]])
      cmp(v, 'one', form, jsxText(inner, { m: { season } }), { elements: season.map((x) => x.el).join(' and ') }, f); } }
{ // void_line: three JSX places
  const v = 'code.AlmanacDayB1.void_line'; let n = 0;
  for (const f of ['components/dashboard/almanac/AlmanacDayB1.jsx', 'components/dashboard/almanac/AlmanacViews.jsx']) for (const l of linesOf(f, 'A Void day')) { n++;
    cmp(v, 'one', '-', jsxText(between(l, '<span className="al-t" style={{ fontSize: 13 }}>', '</span>'), {}), null, f); }
  if (n !== 3) throw new Error('void places ' + n); }
{ // ahead
  const v = 'code.almanacResolve.ahead'; const f = 'components/dashboard/almanac/almanacResolve.js';
  const ly = lineOf(f, 'year begins'); for (const el of ['Fire', 'Earth', 'Water', 'Wood', 'Metal']) cmp(v, 'one', 'year', ev({ nextYear: { energy: { el } } }, tplAfter(ly, 'text: ')), { A: /^[AEIOU]/.test(el) ? 'An' : 'A', element: el }, f);
  const lg = lineOf(f, 'opens, at'); const gates = ev({}, between(lg, 'for (const g of ', ') if'));
  for (const g of gates) cmp(v, 'one', 'gate', ev({ GATES: POS.GATES, g }, tplAfter(lg, 'text: ')), { gate: POS.GATES[g[0]], age: g[1] }, f);
  const ld = lineOf(f, 'A new decade, at'); for (const a of [7, 34]) cmp(v, 'one', 'decade', ev({ nextDec: { startAge: a } }, tplAfter(ld, 'text: ')), { age: a }, f); }
{ // lock_whole_year: two places
  const v = 'code.AlmanacYearB2.lock_whole_year'; let n = 0;
  for (const f of ['components/dashboard/almanac/AlmanacYearB2.jsx', 'components/dashboard/almanac/AlmanacViews.jsx']) for (const l of linesOf(f, 'The whole of ${')) { n++;
    for (const name of ['The Fire Horse Year', 'The Year of the Wood Snake']) cmp(v, 'one', '-', ev({ y: { name } }, tplAfter(l, f.endsWith('B2.jsx') ? "lockLine('Advisor', " : 'what={')), { year: name.replace(/^The /, 'the ') }, f); }
  if (n !== 2) throw new Error('lock places ' + n); }

// =================== S5 ===================
const JD = await import(path.join(APP, 'components/journey/journeyData.js'));
{ // words_sheet: buildGlossary run for the three conditions, and the DEPTH_WORDS literal
  const v = 'code.journeyData.words_sheet';
  for (const condition of ['Overfueled', 'Underfueled', 'Balanced']) { const g = JD.buildGlossary({ condition });
    cmp(v, 'one', 'core', g.core.body, null, 'buildGlossary'); cmp(v, 'one', 'cat', g.cat.body, null, 'buildGlossary'); cmp(v, 'one', 'fric', g.fric.body, null, 'buildGlossary');
    if (condition === 'Balanced') cmp(v, 'one', 'cond_balanced', g.cond.body, { defline: JD.DEFLINE[condition], balanced_line: JD.FOLD_VERDICT.Balanced }, 'buildGlossary');
    else { const a = JD.APPR_LINE[condition === 'Overfueled' ? 'Channel' : 'Refill']; cmp(v, 'one', 'cond', g.cond.body, { defline: JD.DEFLINE[condition], remedy: a.verb.toLowerCase(), tail: a.tail }, 'buildGlossary'); } }
  const DW = literal('components/journey/JourneyStage.jsx', 'DEPTH_WORDS'); if (Object.keys(DW).length !== 4) throw new Error('DEPTH_WORDS');
  for (const [k, w] of Object.entries(DW)) cmp(v, 'one', k, w.body, null, 'DEPTH_WORDS'); }
{ // body_mind_line: two JSX places
  const v = 'code.RunSequence.body_mind_line'; let n = 0;
  for (const [f, open] of [['components/journey/RunSequence.jsx', '<p className="paper-p">For you'], ['components/journey/MergedViews.jsx', '<p className="mg-you">For you'], ['components/reading/ReadingDayMasterCard.jsx', '<p className="cr-you">For you']]) for (const l of linesOf(f, 'For you, Body is')) { n++; const o = { body: 'Wood', mind: 'Water' };
    cmp(v, 'one', '-', jsxText(l.slice(l.indexOf(open) + open.length - 7, l.indexOf('</p>', l.indexOf(open))), { g: o, run: o }), o, f); }
  if (n !== 3) throw new Error('body mind places ' + n); }
{ // mechTitle: the line, and the model built on charts
  const v = 'code.journeyData.mechTitle'; const l = lineOf('components/journey/journeyData.js', 'mechTitle: r.isCore');
  const x = constExpr(l, 'mechTitle:');
  cmp(v, 'one', 'core', ev({ r: { isCore: true, name: 'Fire' }, fnLabel: 'Body' }, x), null, 'journeyData.js line');
  cmp(v, 'one', 'other', ev({ r: { isCore: false, name: 'Metal' }, fnLabel: 'Order' }, x), { element: 'Metal', function: 'Order' }, 'journeyData.js line');
  const { buildEnergyChart } = await import(path.join(APP, 'engine/buildEnergyChart.js')); const { STEM_CARD_DATA } = await import(path.join(APP, 'content/index.js'));
  let n = 0; for (const { chart } of charts.slice(0, 60)) { const m = JD.buildJourneyModel({ chart, ec: buildEnergyChart(chart), identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    for (const el of Object.keys(m.byEl)) { const s = JD.buildElementScreen(m, el); if (!s?.mechTitle) continue; n++; const r = m.byEl[el];
      if (r.isCore) cmp(v, 'one', 'core', s.mechTitle, null, 'buildElementScreen'); else cmp(v, 'one', 'other', s.mechTitle, { element: r.name, function: JD.fnLabelFor(m, r) }, 'buildElementScreen'); } }
  if (n < 100) throw new Error('mechTitle from the model: ' + n); }
{ // AcrossChart
  const v = 'code.V5Views.AcrossChart'; const f = 'components/journey/V5Views.jsx';
  const lh = lineOf(f, 'const hits = '); const arr = ev({ t: {} }, between(lh, 'const hits = ', '.filter('));
  for (const [k, label] of arr) cmp(v, 'one', `period_${k}`, label, null, f);
  const andJoin = (a) => a.join(', ').replace(/, ([^,]*)$/, ' and $1');
  const la = lineOf(f, 'Your ten years from age'); const ll = lineOf(f, 'Your decade from ${');
  const xa = la.trim().replace(/^\? /, ''); const xl = ll.trim().replace(/^: /, '').replace(/\}<\/span>$/, '');
  for (const ages of [[24], [4, 14], [4, 34, 64]]) { const dec = ages.map((a) => ({ startAge: a })); const many = ages.length > 1;
    cmp(v, 'one', many ? 'decade_many_aged' : 'decade_one_aged', ev({ dec, name: 'Fire' }, xa), many ? { ages: andJoin(ages), element: 'Fire' } : { age: ages[0], element: 'Fire' }, f);
    cmp(v, 'one', many ? 'decade_many' : 'decade_one', ev({ dec, name: 'Water' }, xl), many ? { ages: andJoin(ages), element: 'Water' } : { age: ages[0], element: 'Water' }, f); }
  const lr = lineOf(f, 'Open your Almanac.'); const inner = between(lr, '<span className="v5-anote">', '</span>');
  for (const idx of [[0], [1], [2], [0, 1], [0, 2], [0, 1, 2]]) { const hits = idx.map((i) => arr[i]); const labels = idx.map((i) => U(v, 'one', `period_${arr[i][0]}`));
    const form = idx.length > 1 ? 'returns_many' : 'returns_one';
    cmpText(v, [['one', form], ...idx.map((i) => ['one', `period_${arr[i][0]}`])], jsxText(inner, { hits, name: 'Earth' }), fill(U(v, 'one', form), { periods: andJoin(labels), element: 'Earth' }), f); } }
{ // v5Next: JourneyStage line, V5Views and DepthViews say the same words
  const v = 'code.JourneyStage.v5Next'; const l = lineOf('components/journey/JourneyStage.jsx', 'chapters: `You are in your');
  const depth = { chapters: { gateNow: 'month', chapters: [{ key: 'year', name: 'The Early Chapter' }, { key: 'month', name: 'The Career Chapter' }] } };
  cmp(v, 'one', '-', ev({ depth }, tplAfter(l, 'chapters: ')), { chapter: 'Career Chapter' }, 'JourneyStage.jsx');
  const l2 = lineOf('components/journey/V5Views.jsx', 'You are in your {chapName}');
  cmpText(v, [['one', '-']], jsxText(between(l2, '<b className="v5-cl">', '{L.current'), { chapName: 'Home Chapter' }), fill(U(v, 'one'), { chapter: 'Home Chapter' }), 'V5Views.jsx');
  const l3 = lineOf('components/journey/DepthViews.jsx', 'You are in your <b>');
  cmpText(v, [['one', '-']], jsxText(between(l3, '<span className="idg-t">', '{L.current'), { L: { gateNow: 'day', chapters: [{ key: 'day', name: 'The Home Chapter' }] } }), fill(U(v, 'one'), { chapter: 'Home Chapter' }), 'DepthViews.jsx'); }
{ // the hour finder
  const f = 'components/dashboard/ChartResonanceScreen.jsx';
  const ROUNDS = literal(f, 'ROUNDS'); if (ROUNDS.length !== 3) throw new Error('ROUNDS');
  ROUNDS.forEach((r, i) => { cmp('code.ChartResonanceScreen.ROUNDS', 'one', `${i + 1}.question`, r.q, null, f); r.opts.forEach((o, j) => cmp('code.ChartResonanceScreen.ROUNDS', 'one', `${i + 1}.answers.${j + 1}`, o.t, null, f)); });
  const t = S(f); const cn = ev({}, sliceBal(t, t.indexOf('{', t.indexOf('const confNote = '))));
  for (const [k, w] of Object.entries(cn)) cmp('code.ChartResonanceScreen.confNote', 'one', k, w, null, f);
  const v = 'code.ChartResonanceScreen.result_templates';
  const la = lineOf(f, 'Add this hour to my chart'); for (const c of ['high', 'moderate', 'approximate']) cmp(v, 'one', 'add', jsxText(la.trim(), { result: { confidence: c } }), { mark: c !== 'high' ? '(~)' : '' }, f);
  const lr = lineOf(f, 'also resonant'); const inner = lr.slice(lr.indexOf('}}>') + 3, lr.indexOf('</span>'));
  for (const DP2 of [false, true]) cmp(v, 'one', 'runner', jsxText(inner, { h: { br: '午', win: '11am–1pm', animal: 'Horse' }, DP2 }), { branch: '午', hour: DP2 ? '11am–1pm' : 'Horse' }, f); }

// =================== S6 ===================
const CX = 'components/dashboard/CodexScreen.jsx';
const { tgPersona } = await import(path.join(APP, 'content/index.js'));
const ENTRIES = literal(CX, 'ENTRIES', { tgPersona, ELEMENT_ORDER: literal(CX, 'ELEMENT_ORDER') });
{ const v = 'code.CodexScreen.ENTRIES'; if (ENTRIES.length !== 8) throw new Error('ENTRIES');
  for (const e of ENTRIES) { cmp(v, e.title, 'title', e.title, null, CX); cmp(v, e.title, 'hanzi', e.hanzi, null, CX); cmp(v, e.title, 'def', e.def, null, CX); e.body.forEach((b, i) => cmp(v, e.title, `body.${i + 1}`, b, null, CX)); } }
{ // ref: each entry's own function, run on invented charts
  const v = 'code.CodexScreen.ref'; const by = Object.fromEntries(ENTRIES.map((e) => [e.key, e]));
  const P = { year: { stem: '甲', branch: '子' }, month: { stem: '丙', branch: '寅' }, day: { stem: '戊', branch: '辰' }, hour: { stem: '庚', branch: '申' } };
  cmp(v, by.fourpillars.title, '-', by.fourpillars.ref({ pillars: P }), { year_stem: '甲', year_branch: '子', month_stem: '丙', month_branch: '寅', day_stem: '戊', day_branch: '辰', hour_stem: '庚', hour_branch: '申' }, 'ref');
  for (const dm of [{ stem: '辛', polarity: 'yin', element: 'Metal', strength: 'very_strong' }, { stem: '甲', polarity: 'yang', element: 'Wood', strength: 'weak' }]) {
    const pol = dm.polarity === 'yin' ? 'Yin' : 'Yang';
    cmp(v, by.daymaster.title, 'band', by.daymaster.ref({ dayMaster: dm }), { stem: dm.stem, polarity: pol, element: dm.element, band: dm.strength.replace(/_/g, ' ') }, 'ref');
    cmp(v, by.daymaster.title, 'no_band', by.daymaster.ref({ dayMaster: { ...dm, strength: '' } }), { stem: dm.stem, polarity: pol, element: dm.element }, 'ref');
    cmp(v, by.yinyang.title, '-', by.yinyang.ref({ dayMaster: dm }), { polarity: pol, element: dm.element }, 'ref'); }
  const els = { Metal: { count: 2 }, Wood: { count: 1 }, Water: { count: 3, dominant: true }, Fire: { count: 1 }, Earth: { count: 1 } }; const counts = 'Metal 2 · Wood 1 · Water 3 · Fire 1 · Earth 1';
  cmp(v, by.fiveelements.title, 'dominant', by.fiveelements.ref({ elements: els }), { counts, dominant: 'Water' }, 'ref');
  cmp(v, by.fiveelements.title, 'no_dominant', by.fiveelements.ref({ elements: { ...els, Water: { count: 3 } } }), { counts }, 'ref');
  const tg = { yearStem: { zh: '七杀' }, monthStem: { zh: '正印' }, hourStem: { zh: '食神' } };
  cmp(v, by.tengods.title, '-', by.tengods.ref({ tenGods: tg }), { names: [tgPersona('七杀'), tgPersona('正印'), tgPersona('食神')].join(', ') }, 'ref');
  cmp(v, by.luckcycles.title, '-', by.luckcycles.ref({ luckPillars: [{ isCurrent: false }, { isCurrent: true, element: 'Fire', startAge: 34, endAge: 43 }] }), { element: 'Fire', start: 34, end: 43 }, 'ref');
  for (const n of [0, 1, 2, 5]) cmp(v, by.clashescombos.title, n === 1 ? 'one' : 'many', by.clashescombos.ref({ patterns: Array(n).fill({}) }), { number: n }, 'ref');
  if (by.voidbranch.ref({}) !== null) throw new Error('the Void entry now has a ref line');
  // on real engine charts too
  for (const { chart } of charts.slice(0, 40)) { const c = chart; const dm = c.dayMaster; const pol = dm.polarity === 'yin' ? 'Yin' : 'Yang';
    const band = (dm.strength || '').replace(/_/g, ' '); cmp(v, by.daymaster.title, band ? 'band' : 'no_band', by.daymaster.ref(c), { stem: dm.stem, polarity: pol, element: dm.element, band }, 'ref on a chart');
    const p = c.pillars; cmp(v, by.fourpillars.title, '-', by.fourpillars.ref(c), { year_stem: p.year.stem, year_branch: p.year.branch, month_stem: p.month.stem, month_branch: p.month.branch, day_stem: p.day.stem, day_branch: p.day.branch, hour_stem: p.hour.stem, hour_branch: p.hour.branch }, 'ref on a chart'); } }
{ const v = 'code.AlmanacViews.CODEX_NOTE'; const T = literal('components/dashboard/almanac/AlmanacViews.jsx', 'CODEX_NOTE'); const title = Object.fromEntries(ENTRIES.map((e) => [e.key, e.title]));
  if (Object.keys(T).length !== 4) throw new Error('CODEX_NOTE'); for (const [k, w] of Object.entries(T)) cmp(v, title[k], '-', w, null, 'CODEX_NOTE');
  // the same notes typed again at three Codex doors
  for (const [f, key, n] of [['components/dashboard/almanac/AlmanacViews.jsx', 'luckcycles', 572], ['components/dashboard/almanac/AlmanacYearB2.jsx', 'luckcycles', 146], ['components/dashboard/tabs/CompatB1.jsx', 'clashescombos', 342]]) { const l = lineAt(f, n); const i = l.indexOf('<small>', l.indexOf('The terms, in the Codex')); if (i < 0) throw new Error(`no Codex door at ${f}:${n}`); cmp(v, title[key], '-', l.slice(i + 7, l.indexOf('</small>', i)), null, `${f}:${n}`); } }
{ const T = literal('components/reading/depthResolve.js', 'STAR_GLOSS'); for (const [k, w] of Object.entries(T)) cmp('code.depthResolve.STAR_GLOSS', k, '-', w, null, 'STAR_GLOSS'); }
{ // the stars' names: the engine tables, and the engine run on charts (the Empty Seat is named only there)
  const v = 'code.stars.STARS'; const st = await import(path.join(APP, 'engine/depth/stars.js'));
  for (const s of [...st.STARS, ...st.DAY_PILLAR_STARS]) { cmp(v, s.id, 'en', s.en, null, 'STARS'); cmp(v, s.id, 'zh', s.zh, null, 'STARS'); }
  const SN = literal('components/reading/depthResolve.js', 'STAR_NAME'); for (const [k, a] of Object.entries(SN)) { cmp(v, k, 'en', a[0], null, 'STAR_NAME'); cmp(v, k, 'zh', a[1], null, 'STAR_NAME'); }
  const fns = Object.entries(st).filter(([, f]) => typeof f === 'function'); let n = 0;
  const walk = (o, d = 0) => { if (!o || typeof o !== 'object' || d > 4) return; if (Array.isArray(o)) return o.forEach((x) => walk(x, d + 1)); if (typeof o.id === 'string' && typeof o.en === 'string' && typeof o.zh === 'string') { n++; cmp(v, o.id, 'en', o.en, null, 'engine run'); cmp(v, o.id, 'zh', o.zh, null, 'engine run'); } for (const x of Object.values(o)) walk(x, d + 1); };
  for (const { chart } of charts.slice(0, 120)) for (const [name, fn] of fns) { if (!/natal|stars/i.test(name)) continue; try { walk(fn(chart, {})); } catch { /* a helper with another signature */ } }
  res[v].engineRows = n; }
{ const T = literal('engine/dayMetrics.js', 'STAGE_EN'); for (const [k, w] of Object.entries(T)) cmp('code.dayMetrics.STAGE_EN', k, '-', w, null, 'STAGE_EN'); }
{ const W = literal('components/dashboard/tabs/CompatB1.jsx', 'WHERE'); const v = 'code.CompatB1.WHERE'; const stand = ev({ WHERE: W }, constExpr(lineOf('components/dashboard/tabs/CompatB1.jsx', 'const stand = '), 'const stand ='));
  for (let lv = 1; lv <= 5; lv++) { cmp(v, W[lv], '-', W[lv], null, 'WHERE'); cmp(v, W[lv], '-', stand({ kind: 'style', level: lv }), null, 'stand()'); }
  cmp(v, 'Even', '-', stand({ kind: 'style', level: 9 }), null, 'stand() fallback'); }
{ const v = 'code.almanacResolve.LIFT_WORD'; for (const f of ['components/dashboard/almanac/almanacResolve.js', 'components/reading/chaptersResolve.js']) { const A = literal(f, 'LIFT_WORD'); if (A.length !== 5) throw new Error('LIFT_WORD'); for (const w of A) cmp(v, w, '-', w, null, f); } }
const DAY_TIE = literal('engine/dayMetrics.js', 'TIE_WORD'); const PAIR_TIE = literal('engine/compatMetrics.js', 'TIE_WORD');
{ const v = 'code.compatMetrics.TIE_WORD'; for (const [k, w] of Object.entries(PAIR_TIE)) cmp(v, k, 'word', w, null, 'compatMetrics TIE_WORD'); for (const [k, w] of Object.entries(DAY_TIE)) cmp(v, k, 'verb', w, null, 'dayMetrics TIE_WORD'); }
{ // stand_words: MetricBars.jsx and AlmanacDayB1.jsx
  const v = 'code.MetricBars.stand_words'; const l = lineOf('components/journey/MetricBars.jsx', 'Between the two'); const x = between(l, '<small>{', '}</small>');
  const stand = ev({}, constExpr(lineOf('components/dashboard/almanac/AlmanacDayB1.jsx', 'const stand = '), 'const stand ='));
  for (let lv = 1; lv <= 5; lv++) for (const run of [(b) => ev({ b }, x), stand]) {
    cmp(v, String(lv), 'trait', run({ kind: 'trait', level: lv }), null, 'trait');
    for (const ends of [['Instinct', 'Intellect'], ['You', 'Them']]) cmp(v, String(lv), 'style', run({ kind: 'style', level: lv, ends }), { end: lv < 3 ? ends[0] : ends[1] }, 'style'); } }

// the measures: the engine run on invented charts, every fact matched to a frame of its own measure
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const frameRe = (frame, allowed) => new RegExp('^' + frame.split(/(\{[^{}]+\})/).map((p) => { const m = p.match(/^\{([^{}]+)\}$/); if (!m) return esc(p); const a = allowed[m[1]]; if (!a) throw new Error(`no values for {${m[1]}} in "${frame}"`); return a instanceof RegExp ? `(?:${a.source})` : `(?:${a.map(esc).join('|')})`; }).join('') + '$');
const { STEM_ELEM, getTenGod } = await import(path.join(APP, 'engine/calculator.js'));
const { FUNCTION_METRICS } = await import(path.join(APP, 'content/metrics.js'));
const GOD_EN = Object.fromEntries(Object.values(FUNCTION_METRICS).flatMap((f) => f.bars.filter((b) => b.god).map((b) => [b.god, b.persona.replace(/^The /, 'the ')])));
const STAGE_EN = literal('engine/dayMetrics.js', 'STAGE_EN');
const frames = (v) => Object.fromEntries(Object.entries(rc.units(v)).map(([m, forms]) => [m, Object.fromEntries(Object.entries(forms).map(([f, alts]) => [f, alts['-']]))]));
const matchFacts = (v, bar, allowed, where) => { const F = frames(v)[bar.key]; if (!F) { note(v, false, { where, code: `no member ${bar.key}` }); return; }
  for (const fact of bar.facts) { const hit = Object.entries(F).filter(([, fr]) => frameRe(fr, allowed).test(fact)); for (const [f] of hit) mark(v, bar.key, f);
    note(v, hit.length >= 1, { member: bar.key, where, code: fact, station: 'no frame of this measure gives this sentence' }); } };
{ const { dayMetrics } = await import(path.join(APP, 'engine/dayMetrics.js')); const vf = 'code.dayMetrics.facts'; const vl = 'code.dayMetrics.labels';
  for (let i = 0; i < charts.length; i++) { const { chart, bd } = charts[i]; for (let k = 0; k < 6; k++) {
    const date = new RealDate(RealDate.UTC(2026, 0, 1) + ((i * 37 + k * 61) % 720) * 86400000 + 4 * 3600000);
    const out = dayMetrics(chart, { date, birthDate: bd }); if (!out) continue; const dm = chart.pillars.day.stem; const god = getTenGod(dm, out.stem)?.zh;
    const allowed = { god: [god], god_en: [GOD_EN[god] || god], stem: [out.stem], dm: [dm], element: [STEM_ELEM[dm]], stage: [out.stage], stage_en: [STAGE_EN[out.stage]], tie: Object.values(DAY_TIE), condition: ['Overfueled', 'Balanced', 'Underfueled'] };
    for (const b of out.bars) { matchFacts(vf, b, allowed, 'dayMetrics()');
      if (i < 3 && k === 0) { cmp(vl, b.key, 'label', b.label, null, 'dayMetrics()'); (b.ends || []).forEach((e, j) => cmp(vl, b.key, `ends.${j + 1}`, e, null, 'dayMetrics()')); if (!b.ends && rc.unit(vl, b.key, 'ends.1') != null) note(vl, false, { member: b.key, code: 'no ends in code', station: 'ends in station' }); } } } } }
{ const { compatMetrics } = await import(path.join(APP, 'engine/compatMetrics.js')); const vf = 'code.compatMetrics.facts'; const vl = 'code.compatMetrics.labels';
  const num = /\d+(?:\.\d+)?/;
  for (let i = 0; i < 2400; i++) { const a = charts[Math.floor(rnd() * charts.length)].chart; const b = charts[Math.floor(rnd() * charts.length)].chart; const hu = i % 5 === 0;
    const out = compatMetrics(a, b, { hourUnknownUser: hu }); if (!out) continue;
    const allowed = { your_stem: [a.pillars.day.stem], their_stem: [b.pillars.day.stem], tie: Object.values(PAIR_TIE), Number: ['One', 'Two', 'Three', 'Four'], seats: [out.hourUsed ? 'four' : 'three'], your_share: num, their_share: num };
    for (const bar of out.bars) { matchFacts(vf, bar, allowed, 'compatMetrics()');
      if (i < 3) { cmp(vl, bar.key, 'label', bar.label, null, 'compatMetrics()'); (bar.ends || []).forEach((e, j) => cmp(vl, bar.key, `ends.${j + 1}`, e, null, 'compatMetrics()')); if (!bar.ends && rc.unit(vl, bar.key, 'ends.1') != null) note(vl, false, { member: bar.key, code: 'no ends in code', station: 'ends in station' }); } } } }

// ---- the tally: every unit of every variable reached by at least one check ----
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
const ids = Object.keys(res); let unitsTotal = 0, unreached = 0;
console.log('variable | checks | differences | units in the content file | units reached | map units');
for (const v of ids) { const all = []; for (const [m, forms] of Object.entries(rc.units(v) || {})) for (const f of Object.keys(forms)) all.push(`${m}|${f}`);
  const miss = all.filter((k) => !seen[v]?.has(k)); const extra = [...(seen[v] || [])].filter((k) => !all.includes(k)); unitsTotal += all.length; unreached += miss.length;
  const r = vars.find((x) => x.id === v);
  console.log(`${v} | ${res[v].checks} | ${res[v].diffs.length} | ${all.length} | ${all.length - miss.length} | ${r?.units}${res[v].engineRows != null ? ` | engine rows ${res[v].engineRows}` : ''}`);
  if (miss.length) console.log('   NOT REACHED: ' + miss.join(' ; ')); if (extra.length) console.log('   CHECKED BUT NOT IN FILE: ' + extra.slice(0, 10).join(' ; '));
  for (const d of res[v].diffs.slice(0, 6)) console.log('   DIFF ' + JSON.stringify(d)); }
console.log(`\n${ids.length} variables, ${total} checks, ${bad} differences, ${unitsTotal} units, ${unreached} not reached`);
process.exit(bad || unreached ? 1 : 0);
