// B26 S6 proof (PLAN.md section 5, S batches). Run: node proof.mjs <worktree root> [<main ref>]
// 1. Every new unit, read back with unit() from the built content file through the loader, equals the words the app
//    code holds, for every member and form of the 14 variables. The code side is taken by a route of its own: the
//    exported tables are imported, a table that is not exported is evaluated from its exact source text (new
//    Function), and the sentences the engine and the screens build are made by running the code itself.
//      tables: every member and form, equal (the words of the code).
//      frames (the facts, the Codex line, the stand line): the code is run, and every sentence it gives equals the
//      frame of its member filled with the values the code used (each fill-in's value from a closed list the code
//      holds), and every frame is met at least once.
// 2. The file holds no other unit of the 14 variables, and every other variable of main's file is unchanged.
// 3. The app source is main's, but for the content file and the dev map copy.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = path.resolve(process.argv[2]);
const MAIN = process.argv[3] || 'origin/main';
const SRC = path.join(root, 'Elementum_App/src');
const require = createRequire('/home/user/elementum/Elementum_App/package.json');
const acorn = require('acorn'); const jsx = require('acorn-jsx'); const Parser = acorn.Parser.extend(jsx());
const out = []; const say = (s) => { out.push(s); console.log(s); };
let bad = 0; const fail = (s) => { bad++; say(`  ✗ ${s}`); };

const { createReadingContent, fill } = await import(path.join(SRC, 'content/readingContentLoader.js'));
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8'));
const rc = createReadingContent(content);
const unit = rc.unit;

// ---- the code, by its own source text
const text = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const astOf = new Map();
const ast = (f) => { if (!astOf.has(f)) astOf.set(f, Parser.parse(text(f), { ecmaVersion: 'latest', sourceType: 'module' })); return astOf.get(f); };
function nodes(f) { const list = []; const walk = (n) => { if (!n || typeof n.type !== 'string') return; list.push(n); for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } }; walk(ast(f)); return list; }
// the value of `const NAME = <expr>` in a file, evaluated from its source text, with the names it needs passed in
const constOf = (f, name, scope = {}) => {
  const d = nodes(f).find((n) => n.type === 'VariableDeclarator' && n.id.name === name);
  if (!d) throw new Error(`${f}: no ${name}`);
  return new Function(...Object.keys(scope), `return (${text(f).slice(d.init.start, d.init.end)});`)(...Object.values(scope));
};
// an expression of a file as a function of the names given
const exprFn = (f, startsWith, params) => {
  const n = nodes(f).filter((x) => x.type === 'ConditionalExpression' && text(f).slice(x.start, x.end).startsWith(startsWith));
  if (n.length !== 1) throw new Error(`${f}: ${n.length} expressions start with ${startsWith}`);
  return new Function(...params, `return (${text(f).slice(n[0].start, n[0].end)});`);
};

const IDS = ['code.CodexScreen.ENTRIES', 'code.CodexScreen.ref', 'code.AlmanacViews.CODEX_NOTE', 'code.depthResolve.STAR_GLOSS', 'code.stars.STARS', 'code.dayMetrics.STAGE_EN', 'code.dayMetrics.facts', 'code.dayMetrics.labels', 'code.compatMetrics.facts', 'code.compatMetrics.labels', 'code.CompatB1.WHERE', 'code.almanacResolve.LIFT_WORD', 'code.compatMetrics.TIE_WORD', 'code.MetricBars.stand_words'];
const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
const members = (id) => axes.find((a) => a.id === id).members.map(String);
const expected = new Map(); // `${id} > ${member} > ${form}` -> words, the units the file must hold
const want = (id, m, f, w) => { expected.set(`${id} > ${m} > ${f}`, w); };
const checked = { tables: 0, rendered: 0 };
const same = (id, m, f, w) => { want(id, m, f, w); checked.tables++; const got = unit(id, m, f); if (got !== w) fail(`${id} ${m} ${f}: the file has ${JSON.stringify(got)}, the code ${JSON.stringify(w)}`); };

// ======== 1a. tables
say('1a. Tables: every member and form against the code table');
const CX = 'components/dashboard/CodexScreen.jsx';
const { tgPersona } = await import(path.join(SRC, 'content/index.js'));
const ELEMENT_ORDER = constOf(CX, 'ELEMENT_ORDER');
const ENTRIES = constOf(CX, 'ENTRIES', { tgPersona, ELEMENT_ORDER });
for (const e of ENTRIES) { same('code.CodexScreen.ENTRIES', e.title, 'title', e.title); same('code.CodexScreen.ENTRIES', e.title, 'hanzi', e.hanzi); same('code.CodexScreen.ENTRIES', e.title, 'def', e.def); e.body.forEach((b, i) => same('code.CodexScreen.ENTRIES', e.title, `body.${i + 1}`, b)); }
if (JSON.stringify(ENTRIES.map((e) => e.title)) !== JSON.stringify(members('CODEX_ENTRY'))) fail('ENTRIES titles are not the CODEX_ENTRY members');
const CODEX_NOTE = constOf('components/dashboard/almanac/AlmanacViews.jsx', 'CODEX_NOTE');
for (const [k, w] of Object.entries(CODEX_NOTE)) same('code.AlmanacViews.CODEX_NOTE', ENTRIES.find((e) => e.key === k).title, '-', w);
const stars = await import(path.join(SRC, 'engine/depth/stars.js'));
const STAR_NAME = constOf('components/reading/depthResolve.js', 'STAR_NAME');
const STAR_GLOSS = constOf('components/reading/depthResolve.js', 'STAR_GLOSS');
for (const s of [...stars.STARS, ...stars.DAY_PILLAR_STARS]) { same('code.stars.STARS', s.id, 'en', s.en); same('code.stars.STARS', s.id, 'zh', s.zh); }
for (const [id, [en, zh]] of Object.entries(STAR_NAME)) { same('code.stars.STARS', id, 'en', en); same('code.stars.STARS', id, 'zh', zh); }
for (const [id, w] of Object.entries(STAR_GLOSS)) same('code.depthResolve.STAR_GLOSS', id, '-', w);
const DM = 'engine/dayMetrics.js'; const CM = 'engine/compatMetrics.js';
const STAGE_EN = constOf(DM, 'STAGE_EN'); for (const [k, w] of Object.entries(STAGE_EN)) same('code.dayMetrics.STAGE_EN', k, '-', w);
const TIE_C = constOf(CM, 'TIE_WORD'); const TIE_D = constOf(DM, 'TIE_WORD');
for (const m of members('TIE')) { same('code.compatMetrics.TIE_WORD', m, 'word', TIE_C[m]); same('code.compatMetrics.TIE_WORD', m, 'verb', TIE_D[m]); }
const WHERE = constOf('components/dashboard/tabs/CompatB1.jsx', 'WHERE');
members('THREAD_STAND').forEach((m, i) => same('code.CompatB1.WHERE', m, '-', WHERE[i + 1]));
const LIFT_A = constOf('components/dashboard/almanac/almanacResolve.js', 'LIFT_WORD'); const LIFT_C = constOf('components/reading/chaptersResolve.js', 'LIFT_WORD');
members('LIFT').forEach((m, i) => { same('code.almanacResolve.LIFT_WORD', m, '-', LIFT_A[i]); if (LIFT_C[i] !== LIFT_A[i]) fail(`chaptersResolve LIFT_WORD[${i}] differs`); });
// the labels, as the engine returns them
const { calculateBaziChart } = await import(path.join(SRC, 'engine/calculator.js'));
const { dayMetrics } = await import(path.join(SRC, 'engine/dayMetrics.js'));
const { compatMetrics } = await import(path.join(SRC, 'engine/compatMetrics.js'));
// invented charts only (never the real birth the rules name), from a fixed seed
let seed = 20261208; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pickN = (a) => a[Math.floor(rnd() * a.length)];
const charts = [];
while (charts.length < 240) {
  const y = 1940 + Math.floor(rnd() * 75); const mo = 1 + Math.floor(rnd() * 12); const d = 1 + Math.floor(rnd() * 28); const h = Math.floor(rnd() * 24);
  if (y === 1995 && mo === 4 && d === 29) continue;
  charts.push({ chart: calculateBaziChart({ year: y, month: mo, day: d, hour: h, location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }), birth: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` });
}
const db = dayMetrics(charts[0].chart, { date: new Date(Date.UTC(2026, 11, 4, 4)), birthDate: charts[0].birth }).bars;
for (const b of db) { same('code.dayMetrics.labels', b.key, 'label', b.label); (b.ends || []).forEach((e, i) => same('code.dayMetrics.labels', b.key, `ends.${i + 1}`, e)); }
const pb = compatMetrics(charts[0].chart, charts[1].chart).bars;
for (const b of pb) { same('code.compatMetrics.labels', b.key, 'label', b.label); (b.ends || []).forEach((e, i) => same('code.compatMetrics.labels', b.key, `ends.${i + 1}`, e)); }
say(`  ${checked.tables} units equal the code tables`);

// ======== 1b. frames: run the code, every sentence equals a frame of its member filled with values the code holds
say('1b. Frames: the code is run, every sentence is a frame of its member filled with known values, every frame met');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const frameRe = (f) => { const names = []; const re = new RegExp(`^${f.split(/(\{[^{}]+\})/).map((p) => { const m = /^\{([^{}]+)\}$/.exec(p); if (m) { names.push(m[1]); return '(.+?)'; } return esc(p); }).join('')}$`); return { re, names }; };
const GODS = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'];
const STEMS = '甲乙丙丁戊己庚辛壬癸'.split(''); const ELS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const { FUNCTION_METRICS } = await import(path.join(SRC, 'content/metrics.js'));
const GOD_EN = constOf(DM, 'GOD_EN', { FUNCTION_METRICS });
const NUM = ['One', 'Two', 'Three', 'Four']; const SEATN = ['three', 'four'];
const allowed = {
  element: ELS, stage_en: Object.values(STAGE_EN), stage: Object.keys(STAGE_EN), god: GODS, god_en: [...Object.values(GOD_EN), ...GODS],
  stem: STEMS, dm: STEMS, condition: ['Overfueled', 'Balanced', 'Underfueled'],
  your_stem: STEMS, their_stem: STEMS, Number: NUM, seats: SEATN, your_share: null, their_share: null,
};
function matchFacts(id, member, sentence, seen) {
  const frames = rc.units(id)[member] || {};
  const hits = [];
  for (const [form, alts] of Object.entries(frames)) {
    const { re, names } = frameRe(alts['-']); const m = re.exec(sentence);
    if (!m) continue;
    const vals = Object.fromEntries(names.map((n, i) => [n, m[i + 1]]));
    const tieOk = (v) => (id === 'code.dayMetrics.facts' ? Object.values(TIE_D) : Object.values(TIE_C)).includes(v);
    const ok = names.every((n) => (n === 'tie' ? tieOk(vals[n]) : allowed[n] === null ? /^\d+$/.test(vals[n]) : allowed[n] && allowed[n].includes(vals[n])));
    if (ok && fill(alts['-'], vals) === sentence) hits.push(form);
  }
  if (!hits.length) { fail(`${id} ${member}: no frame gives "${sentence}"`); return; }
  for (const h of hits) seen.add(`${member} > ${h}`);
}
const daySeen = new Set(); const daySentences = new Set(); let dayRuns = 0;
for (const { chart, birth } of charts) {
  for (let k = 0; k < 9; k++) {
    const date = new Date(Date.UTC(2024, 0, 1 + Math.floor(rnd() * 1100), 4));
    const r = dayMetrics(chart, { date, birthDate: birth, hourUnknown: rnd() < 0.1 }); dayRuns++;
    for (const b of r.bars) for (const s of b.facts) { daySentences.add(`${b.key}|${s}`); matchFacts('code.dayMetrics.facts', b.key, s, daySeen); }
  }
}
const pairSeen = new Set(); const pairSentences = new Set(); let pairRuns = 0;
for (let k = 0; k < 2400; k++) {
  const a = pickN(charts).chart; const b = pickN(charts).chart; const r = compatMetrics(a, b, { hourUnknownUser: rnd() < 0.1, hourUnknownOther: rnd() < 0.1 }); pairRuns++;
  for (const x of r.bars) for (const s of x.facts) { pairSentences.add(`${x.key}|${s}`); matchFacts('code.compatMetrics.facts', x.key, s, pairSeen); }
}
const frameList = (id) => Object.entries(rc.units(id)).flatMap(([m, forms]) => Object.keys(forms).map((f) => `${m} > ${f}`));
for (const [id, seen, runs, sent] of [['code.dayMetrics.facts', daySeen, dayRuns, daySentences], ['code.compatMetrics.facts', pairSeen, pairRuns, pairSentences]]) {
  const all = frameList(id); const miss = all.filter((x) => !seen.has(x));
  say(`  ${id}: ${runs} runs, ${sent.size} distinct sentences, each a frame of its member. Frames met: ${all.length - miss.length} of ${all.length}.`);
  for (const x of miss) fail(`${id}: the frame ${x} was never met`);
  for (const x of all) { const [m, f] = x.split(' > '); expected.set(`${id} > ${m} > ${f}`, unit(id, m, f)); }
}
checked.rendered += daySentences.size + pairSentences.size;

// the Codex line: the code's own ref() on each chart, and on charts with a part taken away, against the frame filled
const refSeen = new Set(); let refRuns = 0;
const variants = (c) => {
  const out = [c];
  out.push({ ...c, dayMaster: { ...c.dayMaster, strength: '' } });
  out.push({ ...c, elements: Object.fromEntries(Object.entries(c.elements).map(([k, v]) => [k, { ...v, dominant: false }])) });
  out.push({ ...c, patterns: (c.patterns || []).slice(0, 1) });
  return out;
};
for (const { chart } of charts) for (const c of variants(chart)) for (const e of ENTRIES) {
  const line = e.ref(c); refRuns++;
  const dm = c.dayMaster; const p = c.pillars; const pol = dm.polarity === 'yin' ? 'Yin' : 'Yang';
  let form = '-'; let vals = {};
  if (e.key === 'fourpillars') vals = Object.fromEntries(['year', 'month', 'day', 'hour'].flatMap((g) => [[`${g}_stem`, p[g].stem], [`${g}_branch`, p[g].branch]]));
  else if (e.key === 'daymaster') { const band = (dm.strength || '').replace(/_/g, ' '); form = band ? 'band' : 'no_band'; vals = { stem: dm.stem, polarity: pol, element: dm.element, band }; }
  else if (e.key === 'fiveelements') { const counts = ELEMENT_ORDER.filter((k) => c.elements[k]).map((k) => `${k} ${c.elements[k].count}`).join(' · '); const dom = ELEMENT_ORDER.find((k) => c.elements[k]?.dominant); form = dom ? 'dominant' : 'no_dominant'; vals = { counts, dominant: dom }; }
  else if (e.key === 'tengods') { const names = [...new Set(['yearStem', 'monthStem', 'hourStem'].map((k) => tgPersona(c.tenGods[k]?.zh)).filter(Boolean))]; if (!names.length) { if (line !== null) fail('tengods: a line with no names'); continue; } vals = { names: names.join(', ') }; }
  else if (e.key === 'luckcycles') { const d = (c.luckPillars || []).find((x) => x.isCurrent); if (!d) { if (line !== null) fail('luckcycles: a line with no current chapter'); continue; } vals = { element: d.element, start: d.startAge, end: d.endAge }; }
  else if (e.key === 'clashescombos') { const n = (c.patterns || []).length; form = n === 1 ? 'one' : 'many'; vals = { number: n }; }
  else if (e.key === 'yinyang') vals = { polarity: pol, element: dm.element };
  else if (e.key === 'voidbranch') { if (line !== null) fail('the Void entry gives a line'); if (unit('code.CodexScreen.ref', e.title) !== null || Object.keys(rc.units('code.CodexScreen.ref')[e.title] || {}).length) fail('the Void entry has a unit'); continue; }
  const u = unit('code.CodexScreen.ref', e.title, form);
  if (fill(u, vals) !== line) fail(`ref ${e.key} ${form}: ${JSON.stringify(fill(u, vals))} against the code ${JSON.stringify(line)}`);
  refSeen.add(`${e.title} > ${form}`);
}
const refAll = frameList('code.CodexScreen.ref');
for (const x of refAll) { const [m, f] = x.split(' > '); expected.set(`code.CodexScreen.ref > ${m} > ${f}`, unit('code.CodexScreen.ref', m, f)); if (!refSeen.has(x)) fail(`ref: the form ${x} was never met`); }
say(`  code.CodexScreen.ref: ${refRuns} runs of the code's own ref() on ${charts.length} charts and three variants each. Forms met: ${refAll.filter((x) => refSeen.has(x)).length} of ${refAll.length}.`);

// the stand line: the expression of each of the three screens, run for every level and kind
const MB = exprFn('components/journey/MetricBars.jsx', "b.kind === 'style' ? (b.level < 3", ['b']);
const AD = exprFn('components/dashboard/almanac/AlmanacDayB1.jsx', "b.kind === 'style' ? (b.level < 3", ['b']);
const CB = exprFn('components/dashboard/tabs/CompatB1.jsx', "b.kind === 'style' ? (WHERE[b.level]", ['b', 'WHERE']);
let standN = 0;
for (const m of members('LEVEL')) {
  const level = Number(m);
  for (const ends of [['Instinct', 'Intellect'], ['You', 'Them']]) {
    const style = { kind: 'style', level, ends }; const trait = { kind: 'trait', level };
    const end = level < 3 ? ends[0] : ends[1];
    for (const [where, f] of [['MetricBars.jsx:67', MB], ['AlmanacDayB1.jsx:194', AD]]) {
      if (fill(unit('code.MetricBars.stand_words', m, 'style'), { end }) !== f(style)) fail(`stand style ${m} at ${where}: ${f(style)}`);
      if (unit('code.MetricBars.stand_words', m, 'trait') !== f(trait)) fail(`stand trait ${m} at ${where}: ${f(trait)}`);
      standN += 2;
    }
    if (unit('code.MetricBars.stand_words', m, 'trait') !== CB(trait, WHERE)) fail(`stand trait ${m} at CompatB1.jsx:72`);
    if (unit('code.CompatB1.WHERE', members('THREAD_STAND')[level - 1], '-') !== CB(style, WHERE)) fail(`thread ${m} at CompatB1.jsx:72`);
    standN += 2;
  }
  want('code.MetricBars.stand_words', m, 'style', unit('code.MetricBars.stand_words', m, 'style')); want('code.MetricBars.stand_words', m, 'trait', unit('code.MetricBars.stand_words', m, 'trait'));
}
say(`  code.MetricBars.stand_words: ${standN} renders of the three screens' expressions (every level, kind and pair of ends) equal the unit filled.`);

// ======== 2. the file holds these units and no other of the 14, and main's variables are unchanged
say('2. The content file against main');
let n14 = 0;
for (const id of IDS) for (const [sign, ms] of Object.entries(content.variables[id] || {})) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const [a, w] of Object.entries(alts)) {
  n14++;
  if (sign !== '-' || a !== '-') fail(`${id} ${m} ${f}: sign ${sign}, alternate ${a}`);
  const k = `${id} > ${m} > ${f}`;
  if (!expected.has(k)) fail(`the file holds ${k}, which the code does not give`); else if (expected.get(k) !== w) fail(`${k} differs`);
}
for (const k of expected.keys()) { const [id, m, f] = k.split(' > '); if (unit(id, m, f) === null) fail(`the file lacks ${k}`); }
say(`  ${n14} units of the 14 variables in the file, ${expected.size} the code gives: ${n14 === expected.size ? 'the same set' : 'NOT the same set'}.`);
if (n14 !== expected.size) fail('the set differs');
const mainText = execFileSync('git', ['-C', root, 'show', `${MAIN}:Elementum_App/src/content/reading-content.json`], { encoding: 'utf8', maxBuffer: 1 << 26 });
const main = JSON.parse(mainText);
const ids = Object.keys(main.variables); let changed = 0;
for (const id of ids) if (JSON.stringify(main.variables[id]) !== JSON.stringify(content.variables[id])) { changed++; fail(`${id} changed against main`); }
const added = Object.keys(content.variables).filter((id) => !(id in main.variables));
if (JSON.stringify(added.sort()) !== JSON.stringify([...IDS].sort())) fail(`added variables: ${added.join(', ')}`);
if (JSON.stringify(main.out_of_reach) !== JSON.stringify(content.out_of_reach)) fail('out_of_reach differs');
say(`  main (${MAIN}): ${main.counts.units} units of ${ids.length} variables, ${changed} changed. Now ${content.counts.units} units of ${content.counts.variables} variables: added ${added.length} variables, ${content.counts.units - main.counts.units} units. out_of_reach equal: ${JSON.stringify(main.out_of_reach) === JSON.stringify(content.out_of_reach)}.`);

// ======== 3. the app source is main's
const diff = execFileSync('git', ['-C', root, 'diff', '--name-only', MAIN, '--', 'Elementum_App/src'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const other = diff.filter((f) => !['Elementum_App/src/content/reading-content.json', 'Elementum_App/src/components/dev/dataVarMap.generated.json'].includes(f));
say(`3. App source against ${MAIN}: ${diff.length} files differ (${diff.join(', ') || 'none'}). Other than the content file and the dev map copy: ${other.length}.`);
for (const f of other) fail(`${f} differs from main`);

say(bad ? `FAIL: ${bad} problems` : `PASS: ${expected.size} units of 14 variables equal the code (${checked.tables} by table, the rest by running the code: ${checked.rendered} distinct fact sentences, ${refRuns} Codex lines, ${standN} stand lines), main unchanged.`);
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), 'proof.out.txt'), out.join('\n') + '\n');
process.exit(bad ? 1 : 0);
