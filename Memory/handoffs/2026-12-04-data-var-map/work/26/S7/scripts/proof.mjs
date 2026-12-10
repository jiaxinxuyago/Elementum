// B26 S7 proof (PLAN.md section 5, S batches). Run: node proof.mjs <worktree root> [<base ref>]
// 1. Every new unit, read back with unit() from the built content file through the loader, equals the words the app
//    code holds, for every member and form of the 10 variables. The code side is taken by a route of its own, not by
//    spec.mjs: an exported table is imported, a table that is not exported is evaluated from its exact source text
//    (new Function), and the lines the resolver and the screens build are made by running the code itself:
//      1a tables: every member and form, equal.
//      1b pillOf, run from its source for every pole, alone and on a button.
//      1c the energy row: the exact JSX of the two rows of AlmanacViews.jsx (the energy card and the Workings), run
//         through React for every sign, ground and element.
//      1d resolveBlueprint on invented charts: the structure name, the status word, every label of a season need and
//         every label of a bond equal the units filled with the values the resolver used.
//      1e the season figure and the gates figure of BlueprintFigures.jsx, rendered by React: the rank word, the state
//         word or the absent line under each seal, and the sign over each tie.
// 2. The file holds no other unit of the 10 variables, and every other variable of the base file is unchanged.
// 3. The app source is the base's, but for the content file and the dev map copy.
// Invented charts only (a seeded generator).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const root = path.resolve(process.argv[2]);
const BASE = process.argv[3] || 'origin/main';
const APP = path.join(root, 'Elementum_App'); const SRC = path.join(APP, 'src');
const require = createRequire(path.join(APP, 'package.json'));
const acorn = require('acorn'); const jsx = require('acorn-jsx'); const Parser = acorn.Parser.extend(jsx());
const out = []; const say = (s) => { out.push(s); console.log(s); };
let bad = 0; const fail = (s) => { bad++; if (bad <= 60) say(`  ✗ ${s}`); };

const { createReadingContent, fill } = await import(path.join(SRC, 'content/readingContentLoader.js'));
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8'));
const rc = createReadingContent(content);
const unit = rc.unit;

// ---- the code, by its own source text
const text = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const astOf = new Map();
const ast = (f) => { if (!astOf.has(f)) astOf.set(f, Parser.parse(text(f), { ecmaVersion: 'latest', sourceType: 'module', locations: true })); return astOf.get(f); };
function nodes(f) { const list = []; const walk = (n) => { if (!n || typeof n.type !== 'string') return; list.push(n); for (const k of Object.keys(n)) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } }; walk(ast(f)); return list; }
const srcOf = (f, n) => text(f).slice(n.start, n.end);
// the value of `const NAME = <expr>` in a file, evaluated from its source text, with the names it needs passed in
const constOf = (f, name, scope = {}) => {
  const d = nodes(f).find((n) => n.type === 'VariableDeclarator' && n.id.name === name);
  if (!d) throw new Error(`${f}: no ${name}`);
  return new Function(...Object.keys(scope), `return (${srcOf(f, d.init)});`)(...Object.values(scope));
};

const IDS = ['code.chartDepth.STRUCTURE_NAME', 'code.positions.GATES', 'code.MergedViews.pillOf', 'code.AlmanacViews.energy_row', 'code.positions.DOMAIN_TAXONOMY', 'code.domainsResolve.OWN', 'code.depthResolve.statusLabel', 'code.depthResolve.need_label', 'code.depthResolve.bond_label', 'code.BlueprintFigures.TIE_ZH'];
const [V_STRUCT, V_GATE, V_PILL, V_ROW, V_DOM, V_OWN, V_STATUS, V_NEED, V_BOND, V_SIGN] = IDS;
const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
const axis = (id) => axes.find((a) => a.id === id);
const members = (id) => axis(id).members.map(String);
const memberOf = (id, k) => members(id).find((m) => m === k || ((axis(id).aliases || {})[m] || []).includes(k));
const expected = new Map(); // `${id} > ${member} > ${form}` -> words, the units the file must hold
const met = new Map();      // the same key -> how many times a run of the code gave it
const checked = { tables: 0, runs: 0 };
const want = (id, m, f, w) => { const k = `${id} > ${m} > ${f}`; if (expected.has(k) && expected.get(k) !== w) fail(`${k}: the code gives ${JSON.stringify(expected.get(k))} and ${JSON.stringify(w)}`); expected.set(k, w); };
const same = (id, m, f, w, where) => { want(id, m, f, w); checked.tables++; const got = unit(id, m, f); if (got !== w) fail(`${id} ${m} ${f}: the file has ${JSON.stringify(got)}, ${where} ${JSON.stringify(w)}`); };
const U = (id, m, f = '-') => { const k = `${id} > ${m} > ${f}`; met.set(k, (met.get(k) || 0) + 1); const w = unit(id, m, f); if (w === null) fail(`the file lacks ${k}`); return w; };
const ran = (got, exp, what) => { checked.runs++; if (got !== exp) fail(`${what}: the code gives ${JSON.stringify(got)}, the units give ${JSON.stringify(exp)}`); };
const keysAre = (obj, ax, what) => { if (JSON.stringify(Object.keys(obj).sort()) !== JSON.stringify([...members(ax)].sort())) fail(`${what}: its keys are not the ${ax} members`); };

// ======== 1a. tables
say('1a. Tables: every member and form against the code table');
const depthIdx = await import(path.join(SRC, 'engine/depth/index.js'));
const chartDepth = await import(path.join(SRC, 'engine/depth/chartDepth.js'));
const positions = await import(path.join(SRC, 'content/positions.js'));
const almanac = await import(path.join(SRC, 'engine/almanac/index.js'));
const domainsResolve = await import(path.join(SRC, 'components/reading/domainsResolve.js'));
const depthResolve = await import(path.join(SRC, 'components/reading/depthResolve.js'));
const DR = 'components/reading/depthResolve.js'; const BF = 'components/journey/BlueprintFigures.jsx'; const DV = 'components/journey/DepthViews.jsx';
// STRUCTURE
keysAre(depthIdx.STRUCTURE_NAME, 'STRUCTURE', 'STRUCTURE_NAME');
for (const [k, [zh, en]] of Object.entries(depthIdx.STRUCTURE_NAME)) { same(V_STRUCT, k, 'zh', zh, 'chartDepth.js'); same(V_STRUCT, k, 'en', en, 'chartDepth.js'); }
// GATE
const G = members('GATE');
const gateTable = (tbl, form, where) => { keysAre(tbl, 'GATE', where); for (const g of G) same(V_GATE, g, form, tbl[g], where); };
gateTable(positions.GATES, 'name', 'positions.js GATES'); gateTable(chartDepth.GATE_OF, 'name', 'chartDepth.js GATE_OF');
gateTable(constOf('components/reading/chaptersResolve.js', 'GATE_NAME'), 'name', 'chaptersResolve.js GATE_NAME'); gateTable(constOf('components/journey/DomainsViews.jsx', 'GATE_NAME'), 'name', 'DomainsViews.jsx GATE_NAME');
gateTable(positions.CHAPTERS, 'chapter', 'positions.js CHAPTERS');
gateTable(depthResolve.CHAPTER, 'chapter_short', 'depthResolve.js CHAPTER'); gateTable(constOf('components/reading/chaptersResolve.js', 'CHAPTER'), 'chapter_short', 'chaptersResolve.js CHAPTER');
gateTable(constOf(DV, 'GATE_NAME'), 'chapter_word', 'DepthViews.jsx GATE_NAME');
{ // the strip of GuidanceHub.jsx types the four short words in gate order
  const lit = `[${G.map((g) => `'${unit(V_GATE, g, 'chapter_word')}'`).join(', ')}].map(`;
  checked.tables++; if (text('components/journey/GuidanceHub.jsx').split(lit).length !== 2) fail(`GuidanceHub.jsx does not hold ${lit} once`);
}
gateTable(almanac.GATE_LIFE, 'life', 'engine/almanac/index.js GATE_LIFE'); gateTable(constOf(DR, 'GATE_LIFE'), 'life_draft', 'depthResolve.js GATE_LIFE');
{ // the regular expression that reads the chapter word out of a chapter name: once in GuidanceHub.jsx (with the month's word when none is found), twice in ChaptersViews.jsx
  const re = `/${G.map((g) => unit(V_GATE, g, 'chapter_word')).join('|')}/`;
  checked.tables += 3;
  if (text('components/journey/GuidanceHub.jsx').split(re).length !== 2) fail(`GuidanceHub.jsx does not hold ${re} once`);
  if (!text('components/journey/GuidanceHub.jsx').includes(`${re}) || ['${unit(V_GATE, 'month', 'chapter_word')}'])`)) fail('GuidanceHub.jsx: the word when a chapter name holds none');
  if (text('components/journey/ChaptersViews.jsx').split(re).length !== 3) fail(`ChaptersViews.jsx does not hold ${re} twice`);
}
gateTable(domainsResolve.GATE_SPAN, 'age_span', 'domainsResolve.js GATE_SPAN');
gateTable(constOf(DV, 'GATE_AGES'), 'age_span_dash', 'DepthViews.jsx GATE_AGES'); gateTable(constOf(DV, 'GATE_AGES_WORDED'), 'age_span_worded', 'DepthViews.jsx GATE_AGES_WORDED');
gateTable(constOf('components/journey/ChaptersViews.jsx', 'AGE_SPAN'), 'age_span_head', 'ChaptersViews.jsx AGE_SPAN');
// POLE: the wheel's table, and the two words typed on the result pill
const VERB = constOf('components/journey/WheelMotion.jsx', 'VERB');
if (Object.keys(VERB).length !== 3) fail('WheelMotion.jsx VERB does not hold three poles');
for (const [k, w] of Object.entries(VERB)) same(V_PILL, memberOf('POLE', k), 'word', w, 'WheelMotion.jsx VERB');
for (const [m, icon] of [['release', 'ar-down'], ['grow', 'ar-up']]) { const lit = `<Use id="${icon}" />${unit(V_PILL, m, 'word')}</span>`; checked.tables++; if (!text('components/journey/JourneyStage.jsx').includes(lit)) fail(`JourneyStage.jsx does not hold ${lit}`); }
// DOMAIN
if (JSON.stringify([...positions.DOMAIN_TAXONOMY].sort()) !== JSON.stringify([...members('DOMAIN')].sort())) fail('DOMAIN_TAXONOMY is not the DOMAIN members');
for (const d of positions.DOMAIN_TAXONOMY) same(V_DOM, d, '-', d, 'positions.js DOMAIN_TAXONOMY');
for (const d of almanac.DOMAINS) same(V_DOM, d, '-', d, 'engine DOMAINS');
const OWN = constOf('components/reading/domainsResolve.js', 'OWN'); keysAre(OWN, 'DOMAIN', 'OWN');
for (const [d, w] of Object.entries(OWN)) same(V_OWN, d, '-', w, 'domainsResolve.js OWN');
// SHOWN: the two tables of state words
const SW = constOf(DR, 'STATE_WORD'); const FW = constOf(BF, 'STATE_WORD'); keysAre(SW, 'SHOWN', 'depthResolve.js STATE_WORD'); keysAre(FW, 'SHOWN', 'BlueprintFigures.jsx STATE_WORD');
for (const m of members('SHOWN')) { same(V_NEED, m, 'word', SW[m], 'depthResolve.js STATE_WORD'); same(V_NEED, m, 'figure', FW[m], 'BlueprintFigures.jsx STATE_WORD'); }
// BOND: the verbs and the signs
const BOND_LABEL = constOf(DR, 'BOND_LABEL'); keysAre(BOND_LABEL, 'BOND', 'BOND_LABEL');
for (const [k, w] of Object.entries(BOND_LABEL)) same(V_BOND, k, 'verb', w, 'depthResolve.js BOND_LABEL');
const TIE_ZH = constOf(BF, 'TIE_ZH'); keysAre(TIE_ZH, 'BOND', 'TIE_ZH');
for (const [k, w] of Object.entries(TIE_ZH)) same(V_SIGN, k, '-', w, 'BlueprintFigures.jsx TIE_ZH');
say(`  ${checked.tables} checks.`);

// ======== 1b. pillOf, run from its source
say('1b. pillOf (MergedViews.jsx), run for every pole, alone and on a button');
{
  const pillOf = constOf('components/journey/MergedViews.jsx', 'pillOf');
  for (const pole of ['catalyst', 'friction', 'balanced']) for (const it of [false, true]) {
    const m = memberOf('POLE', pole); const f = it ? 'button' : 'word'; const w = pillOf({ pole }, it).t;
    want(V_PILL, m, f, w); ran(w, U(V_PILL, m, f), `pillOf ${pole} ${it ? 'with it' : ''}`);
  }
  // a pole it does not name falls to the last branch, as a Balanced chart does
  ran(pillOf({ pole: undefined }, true).t, unit(V_PILL, 'keep', 'button'), 'pillOf with no pole');
}

// ======== React, for 1c and 1e: the screens' own JSX, loaded by Vite and rendered to text
const { createServer } = await import(pathToFileURL(require.resolve('vite')).href);
const react = (await import(pathToFileURL(require.resolve('@vitejs/plugin-react')).href)).default;
const React = require('react'); const { renderToStaticMarkup } = require('react-dom/server');
const server = await createServer({ configFile: false, root: APP, logLevel: 'error', appType: 'custom', plugins: [react()], optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, watch: null, ws: false } });
const plain = (html) => html.replace(/<!-- -->/g, '');
const inner = (html, tag) => [...plain(html).matchAll(new RegExp(`<${tag}(?: [^>]*)?>(.*?)</${tag}>`, 'g'))].map((m) => m[1].replace(/<[^>]+>/g, ''));
const scratch = path.join(APP, '.s7-proof'); fs.mkdirSync(scratch, { recursive: true });
try {
  // ======== 1c. the energy row
  say('1c. The energy row (AlmanacViews.jsx): the JSX of the two rows, in the energy card and in the Workings, run through React');
  {
    const AV = 'components/dashboard/almanac/AlmanacViews.jsx';
    const isRow = (n) => n.type === 'JSXElement' && n.openingElement.name.name === 'div' && /className="al-row"/.test(srcOf(AV, n.openingElement));
    const tops = nodes(AV).filter((n) => isRow(n) && srcOf(AV, n).includes('e.sign > 0'));
    const grounds = nodes(AV).filter((n) => n.type === 'JSXExpressionContainer' && n.expression.type === 'ConditionalExpression' && srcOf(AV, n.expression.test) === "e.ground !== 'matches'" && isRow(n.expression.consequent));
    if (tops.length !== 2 || grounds.length !== 2) fail(`AlmanacViews.jsx: ${tops.length} energy rows and ${grounds.length} ground rows, not 2 and 2`);
    const mod = `const Dot = () => null; const Use = () => null; const FNI = {};\nexport const rows = [\n${tops.map((t, i) => `  (e) => <>${srcOf(AV, t)}${srcOf(AV, grounds[i])}</>,`).join('\n')}\n];\n`;
    fs.writeFileSync(path.join(scratch, 'row.jsx'), mod);
    const { rows } = await server.ssrLoadModule('/.s7-proof/row.jsx');
    const ELS = almanac.ELEMENTS; const FNS = ['Body', 'Mind', 'Expression', 'Action', 'Order'];
    let n = 0;
    rows.forEach((row, ri) => {
      for (const sign of [1, -1, 0]) for (const ground of ['matches', 'feeds', 'resists']) for (const el of ELS) for (const gel of ELS) for (const fn of FNS) {
        const e = { el, gel, fn, fnGround: FNS[(FNS.indexOf(fn) + 2) % 5], sign, signGround: -sign, ground };
        const html = renderToStaticMarkup(row(e)); const b = inner(html, 'b'); const span = inner(html, 'span');
        const pole = sign > 0 ? 'grow' : sign < 0 ? 'release' : 'keep'; n++;
        const where = `row ${ri + 1} sign ${sign} ${ground} ${el} ${gel}`;
        ran(span[0], ` ${fn} · ${U(V_ROW, pole)}`, `${where}: the line`);
        if (ground === 'matches') { ran(b.length, 1, `${where}: one head`); ran(b[0], fill(U(V_ROW, 'row', 'over'), { el, gel }), `${where}: the head`); }
        else { ran(b.length, 2, `${where}: two heads`); ran(b[0], el, `${where}: the head`); ran(b[1], fill(U(V_ROW, 'row', 'under'), { gel }), `${where}: the ground head`); ran(span[1], ` ${e.fnGround}`, `${where}: the ground line`); }
      }
    });
    // the words the row holds, from the expression itself
    const cond = nodes(AV).filter((x) => x.type === 'ConditionalExpression' && srcOf(AV, x.test) === 'e.sign > 0');
    for (const c of cond) { const f = new Function('e', `return (${srcOf(AV, c)});`); want(V_ROW, 'grow', '-', f({ sign: 1 })); want(V_ROW, 'release', '-', f({ sign: -1 })); want(V_ROW, 'keep', '-', f({ sign: 0 })); }
    const one = (e) => inner(renderToStaticMarkup(rows[0](e)), 'b');
    want(V_ROW, 'row', 'over', one({ el: '{el}', gel: '{gel}', sign: 1, ground: 'matches' })[0]); want(V_ROW, 'row', 'under', one({ el: 'x', gel: '{gel}', sign: 1, ground: 'feeds' })[1]);
    say(`  ${n} rows rendered (2 copies, 3 signs, 3 grounds, 25 pairs of elements, 5 functions).`);
  }

  // ======== 1d. resolveBlueprint on invented charts
  say('1d. resolveBlueprint (depthResolve.js) on invented charts');
  const { calculateBaziChart } = await import(path.join(SRC, 'engine/calculator.js'));
  const { buildEnergyChart } = await import(path.join(SRC, 'engine/buildEnergyChart.js'));
  const { buildJourneyModel } = await import(path.join(SRC, 'components/journey/journeyData.js'));
  const { STEM_CARD_DATA, TG_PERSONA } = await import(path.join(SRC, 'content/index.js'));
  const { resolvePositions } = await import(path.join(SRC, 'components/reading/positionsResolve.js'));
  const persona = constOf(DR, 'persona', { TG_PERSONA });
  let seed = 20261208; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const N = 6000; const BR = '子丑寅卯辰巳午未申酉戌亥';
  const short = (g) => U(V_GATE, g, 'name').replace(' Gate', '');
  const stat = { charts: 0, needs: 0, bonds: 0, trio: 0, four: 0, figures: 0, ties: 0, structures: new Set(), statuses: new Set() };
  const figs = await server.ssrLoadModule('/src/components/journey/BlueprintFigures.jsx');
  const Use = () => null;
  for (let i = 0; i < N; i++) {
    const birth = { year: 1940 + Math.floor(rnd() * 80), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' };
    const hu = rnd() < 0.15;
    let chart; try { chart = calculateBaziChart({ ...birth, hourUnknown: hu }); } catch { continue; }
    const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01' };
    const B = depthResolve.resolveBlueprint(chart, resolvePositions(chart, hu), opts); stat.charts++;
    // the structure name: the title and its two names
    const key = Object.keys(depthIdx.STRUCTURE_NAME).find((k) => depthIdx.STRUCTURE_NAME[k][0] === B.zh);
    if (!key) { fail(`chart ${i}: no structure reads ${B.zh}`); continue; }
    stat.structures.add(key);
    ran(B.zh, U(V_STRUCT, key, 'zh'), `chart ${i}: the Chinese name`); ran(B.en, U(V_STRUCT, key, 'en'), `chart ${i}: the English name`);
    ran(B.title.replace(/^An? /, ''), `${unit(V_STRUCT, key, 'en')} · ${unit(V_STRUCT, key, 'zh')}`, `chart ${i}: the title`);
    // the status word: the status is in the key of the state note
    const st = (/· status\.(formed|strained|broken)\b/.exec(B.structure.status?.key || '') || [])[1];
    if (!st) fail(`chart ${i}: no status in ${B.structure.status?.key}`); else { stat.statuses.add(st); ran(B.structure.statusLabel, U(V_STATUS, st), `chart ${i}: the status word`); }
    // the labels of the season needs
    const season = depthIdx.seasonOf(chart, { hourUnknown: hu });
    const asks = season ? season.asks : []; const primary = asks.filter((a) => a.rank === 'primary').map((a) => a.stem);
    const rankOf = (a) => (a.rank === 'primary' ? (['first', 'second', 'third'][primary.indexOf(a.stem)] || 'need') : 'support');
    const shown = asks.filter((a) => a.state !== 'absent');
    ran(B.runs.needs.length, shown.length, `chart ${i}: the number of needs`);
    shown.forEach((a, j) => { stat.needs++; ran(B.runs.needs[j]?.label, fill(U(V_NEED, 'frame'), { rank: U(V_NEED, 'rank', rankOf(a)), stem: a.stem, persona: persona(a.god), state: U(V_NEED, a.state, 'word') }), `chart ${i}: the label of need ${a.stem}`); });
    // the labels of the bonds
    for (const b of B.pairs.bonds) {
      stat.bonds++;
      const gs = b.gates; const first = gs[0]; const last = gs[gs.length - 1]; const at = b.label.lastIndexOf(' · '); const tail = b.label.slice(at + 3);
      const own = new Set(gs.map((g) => chart.pillars[g].branch));
      let exp;
      if (b.kind === 'selfpunish') exp = fill(U(V_BOND, 'selfpunish', 'line'), { earlier: short(first), later: short(last), branch: chart.pillars[first].branch });
      else {
        const trio = b.kind === 'punish' && gs.length > 2; if (trio) { stat.trio++; if (gs.length === 4) stat.four++; }
        // the branches the code spells: each a branch of one of the gates, two or three of them
        const br = [...tail].filter((c) => BR.includes(c)).join('');
        if (br.length < 2 || br.length > 3 || [...br].some((c) => !own.has(c)) || !tail.startsWith(br)) fail(`chart ${i}: the branches of ${b.label}`);
        exp = trio ? fill(U(V_BOND, 'punish', 'trio'), { later: short(last), middle: gs.slice(1, -1).map(short).join(', '), earlier: short(first), branches: br })
          : fill(U(V_BOND, b.kind, 'line'), { later: short(last), verb: U(V_BOND, b.kind, 'verb').toLowerCase(), earlier: short(first), branches: br });
      }
      ran(b.label, exp.charAt(0).toUpperCase() + exp.slice(1), `chart ${i}: the label of a ${b.kind} bond`);
    }
    // ======== 1e. the figures of this chart, rendered (the first 1,500 charts)
    if (i < 1500) {
      if (B.fig.asks.length) {
        const html = renderToStaticMarkup(React.createElement(figs.SeasonFigure, { col: { branch: chart.pillars.month.branch, branchEl: 'wood' }, asks: B.fig.asks, hourUnknown: hu, Use }));
        const smalls = inner(html, 'small').slice(1); const ems = inner(html, 'em'); // the first small is "your birth month asks for"
        stat.figures++;
        B.fig.asks.forEach((a, j) => {
          ran(smalls[j], U(V_NEED, 'rank', rankOf(a)), `chart ${i}: the rank under ${a.stem}`);
          ran(ems[j], a.state === 'absent' ? U(V_NEED, 'absent', hu ? 'known_gates' : 'chart') : U(V_NEED, a.state, 'figure'), `chart ${i}: the state under ${a.stem}`);
        });
      }
      if (B.pairs.bonds.length) {
        const cols = ['year', 'month', 'day', 'hour'].map((g) => ({ key: g, stem: chart.pillars[g].stem, branch: chart.pillars[g].branch, stemEl: 'wood', branchEl: 'wood' }));
        const html = renderToStaticMarkup(React.createElement(figs.GatesFigure, { cols, mode: 'ties', bonds: B.pairs.bonds, Use }));
        const signs = [...plain(html).matchAll(/<span class="bpf-tie (?:soft|hard)"[^>]*title="[^"]*"><b>(.*?)<\/b><\/span>/g)].map((x) => x[1]);
        // one sign a bond (the first span of its gates), the joins first, as the figure draws them
        const soft = new Set(['bind', 'frame']); const order = [...B.pairs.bonds.filter((b) => soft.has(b.kind)), ...B.pairs.bonds.filter((b) => !soft.has(b.kind))].filter((b) => b.gates.length > 1);
        ran(signs.length, order.length, `chart ${i}: the number of signs on the gates figure`);
        order.forEach((b, j) => { stat.ties++; ran(signs[j], U(V_SIGN, b.kind), `chart ${i}: the sign of a ${b.kind} tie`); });
      }
    }
  }
  say(`  ${stat.charts} charts. ${stat.structures.size} of 11 structures and ${stat.statuses.size} of 3 statuses met. ${stat.needs} need labels, ${stat.bonds} bond labels (${stat.trio} of them a punishment of three branches, ${stat.four} of those over four gates).`);
  say(`1e. The figures (BlueprintFigures.jsx) rendered by React: ${stat.figures} season figures, ${stat.ties} signs on the gates figures.`);
  if (stat.structures.size !== 11 || stat.statuses.size !== 3) fail('not every structure or status was met');
  // the rank words and the absent lines of the figure, from its own expressions (the words the table check has not seen)
  {
    const rank = constOf(BF, 'rank', { primary: ['a', 'b', 'c', 'd'] });
    [['first', 'a'], ['second', 'b'], ['third', 'c'], ['need', 'd']].forEach(([f, stem]) => want(V_NEED, 'rank', f, rank({ rank: 'primary', stem })));
    want(V_NEED, 'rank', 'support', rank({ rank: 'secondary', stem: 'a' }));
    const em = nodes(BF).filter((n) => n.type === 'LogicalExpression' && srcOf(BF, n.left) === 'STATE_WORD[a.state]');
    if (em.length !== 1) fail('BlueprintFigures.jsx: the line under a seal');
    const f = new Function('STATE_WORD', 'a', 'hourUnknown', `return (${srcOf(BF, em[0])});`);
    want(V_NEED, 'absent', 'chart', f(FW, { state: 'absent' }, false)); want(V_NEED, 'absent', 'known_gates', f(FW, { state: 'absent' }, true));
    // the frame and the lines of a bond, from the resolver's own expressions with the fill-ins named
    const tpl = nodes(DR).find((n) => n.type === 'Property' && n.key.name === 'label' && n.value.type === 'TemplateLiteral' && srcOf(DR, n.value).includes('STATE_WORD[a.state]')).value;
    want(V_NEED, 'frame', '-', new Function('a', 'primaryOrder', 'persona', 'STATE_WORD', `return (${srcOf(DR, tpl)});`)({ rank: 'x', stem: '{stem}', god: 'g', state: 's' }, [], () => '{persona}', { s: '{state}' }).replace(/^support/, '{rank}'));
    const GATES = { year: '{earlier} Gate', month: '{middle} Gate', hour: '{later} Gate' };
    const lab = nodes(DR).find((n) => n.type === 'VariableDeclarator' && n.id.name === 'label' && srcOf(DR, n.init).startsWith("b.type === '自刑'"));
    const trio = nodes(DR).find((n) => n.type === 'VariableDeclarator' && n.id.name === 'lab');
    const BOND_KEY = constOf(DR, 'BOND_KEY');
    const run = (b, gs, k) => new Function('b', 'gs', 'k', 'GATES', 'BOND_LABEL', 'canon', `const label = (${srcOf(DR, lab.init)}); return (${srcOf(DR, trio.init)});`)(b, gs, k, GATES, Object.fromEntries(Object.keys(BOND_LABEL).map((x) => [x, '{VERB}'])), () => '{branches}');
    for (const [type, kind] of Object.entries(BOND_KEY)) want(V_BOND, kind, 'line', run({ type, branches: ['{branch}'] }, ['year', 'hour'], kind));
    want(V_BOND, BOND_KEY['刑'], 'trio', run({ type: '刑', trio: true, branches: '{branches}' }, ['year', 'month', 'hour'], 'punish'));
    // the status word, from the resolver's own table
    const sl = nodes(DR).find((n) => n.type === 'VariableDeclarator' && n.id.name === 'statusLabel');
    for (const st of members('STRUCTURE_STATUS')) want(V_STATUS, st, '-', new Function('s', `return (${srcOf(DR, sl.init)});`)({ status: st }));
  }
} finally {
  await server.close(); fs.rmSync(scratch, { recursive: true, force: true });
}
// every unit that a line is built from was met by a run of the code (the verb of a self-punishment is in no label: its line has its own words)
// Two units no run can meet. The verb of a self-punishment: its label has words of its own (share), and the verb is read only
// by the draft line of a bond with no written unit. The rank word "need": the word of a fourth first-rank need, and no
// cell of the season table asks for more than three (checked here on the table itself).
const { SEASON_TABLE } = await import(path.join(SRC, 'engine/depth/seasonTable.js'));
const primaries = Object.values(SEASON_TABLE).flatMap((row) => Object.values(row)).map((c) => c.primary.length);
const maxPrimary = Math.max(...primaries);
const exempt = new Set([`${V_BOND} > selfpunish > verb`, ...(maxPrimary <= 3 ? [`${V_NEED} > rank > need`] : [])]);
const mustRun = [...expected.keys()].filter((k) => [V_STRUCT, V_PILL, V_ROW, V_STATUS, V_NEED, V_BOND, V_SIGN].some((id) => k.startsWith(`${id} >`)) && !exempt.has(k));
const never = mustRun.filter((k) => !met.has(k));
say(`  Units of the lines the code builds (7 variables): ${mustRun.length}, met by a run of the code: ${mustRun.length - never.length}. Held by a table alone: ${expected.size - mustRun.length} (the gate words but the name, the domain names and phrases, and ${[...exempt].join(' and ')}). The season table asks for at most ${maxPrimary} first-rank stems in a cell.`);
for (const k of never) fail(`no run of the code met ${k}`);

// ======== 2. the file holds these units and no other of the 10, and the base's variables are unchanged
say('2. The content file against the base');
let n10 = 0;
for (const id of IDS) for (const [sign, ms] of Object.entries(content.variables[id] || {})) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const [a, w] of Object.entries(alts)) {
  n10++;
  if (sign !== '-' || a !== '-') fail(`${id} ${m} ${f}: sign ${sign}, alternate ${a}`);
  const k = `${id} > ${m} > ${f}`;
  if (!expected.has(k)) fail(`the file holds ${k}, which the code does not give`); else if (expected.get(k) !== w) fail(`${k}: the file has ${JSON.stringify(w)}, the code ${JSON.stringify(expected.get(k))}`);
}
for (const k of expected.keys()) { const [id, m, f] = k.split(' > '); if (unit(id, m, f) === null) fail(`the file lacks ${k}`); }
say(`  ${n10} units of the 10 variables in the file, ${expected.size} the code gives: ${n10 === expected.size ? 'the same set' : 'NOT the same set'}.`);
if (n10 !== expected.size) fail('the set differs');
// out of reach: the one word no chart can meet (the rank word need), and only while the season table asks for at most three
for (const id of IDS) { const off = JSON.stringify((content.out_of_reach || {})[id] || []); const exp = id === V_NEED && maxPrimary <= 3 ? JSON.stringify([['-', 'rank', 'need', '-']]) : '[]'; if (off !== exp) fail(`${id}: out of reach ${off}, expected ${exp}`); }
const baseText = execFileSync('git', ['-C', root, 'show', `${BASE}:Elementum_App/src/content/reading-content.json`], { encoding: 'utf8', maxBuffer: 1 << 26 });
const base = JSON.parse(baseText);
const ids = Object.keys(base.variables); let changed = 0;
for (const id of ids) if (JSON.stringify(base.variables[id]) !== JSON.stringify(content.variables[id])) { changed++; fail(`${id} changed against the base`); }
const added = Object.keys(content.variables).filter((id) => !(id in base.variables));
const mine = added.filter((id) => IDS.includes(id)); const others = added.filter((id) => !IDS.includes(id));
if (mine.length !== IDS.length) fail(`not every one of the 10 variables was added: ${mine.join(', ')}`);
// (on a merged stack, --stack, a variable another batch added is not the base's: its cells out of reach are for the union check. R4, 9 December)
const offNow = Object.fromEntries(Object.entries(content.out_of_reach || {}).filter(([id]) => !IDS.includes(id) && (!process.argv.includes('--stack') || id in base.variables)));
if (JSON.stringify(base.out_of_reach) !== JSON.stringify(offNow)) fail('out_of_reach of the base variables differs');
say(`  base (${BASE}): ${base.counts.units} units of ${ids.length} variables, ${changed} changed. Now ${content.counts.units} units of ${content.counts.variables} variables: added ${added.length} variables${others.length ? ` (${others.length} not of this batch: ${others.join(', ')})` : ''}, ${content.counts.units - base.counts.units} units. out_of_reach of the base variables equal: ${JSON.stringify(base.out_of_reach) === JSON.stringify(offNow)}.`);
if (!process.argv.includes('--stack') && (others.length || content.counts.units - base.counts.units !== expected.size)) fail('the file holds new units that are not of this batch (pass --stack on a merged stack)');

// ======== 3. the app source is the base's
const diff = execFileSync('git', ['-C', root, 'diff', '--name-only', BASE, '--', 'Elementum_App/src'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const other = diff.filter((f) => !['Elementum_App/src/content/reading-content.json', 'Elementum_App/src/components/dev/dataVarMap.generated.json'].includes(f));
say(`3. App source against ${BASE}: ${diff.length} files differ (${diff.join(', ') || 'none'}). Other than the content file and the dev map copy: ${other.length}.`);
if (!process.argv.includes('--stack')) for (const f of other) fail(`${f} differs from the base`);

say(bad ? `FAIL: ${bad} problems` : `PASS: ${expected.size} units of 10 variables equal the code (${checked.tables} table checks, ${checked.runs} checks on lines the code built), the base unchanged.`);
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'proof.out.txt'), out.join('\n') + '\n');
process.exit(bad ? 1 : 0);
