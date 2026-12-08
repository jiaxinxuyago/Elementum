// B26 S7: the words of the 10 variables, read from the app code by its syntax tree (codeRead.mjs), never typed.
// spec(root) -> { files: { <station file under by_axis/json>: { key: value } },
//                 prov: [{ file, field, variable, places, fills, note }], also: { <variable>: [{ place, name, note }] } }
// A word the code types in more than one table is read from each, and the tables must agree, or the spec stops.
import fs from 'node:fs';
import path from 'node:path';
import { codeRead } from './codeRead.mjs';

export const AXIS_JSON = 'Reading/Database/templates/by_axis/json';
export const F = {
  structure: '00_NAMED/STRUCTURE/structures.json',
  gate: '00_NAMED/GATE/gates.json',
  pole: '00_NAMED/POLE/poles.json',
  domain: '00_NAMED/DOMAIN/domains.json',
  status: '00_NAMED/STRUCTURE_STATUS/structure_status.json',
  shown: '00_NAMED/SHOWN/shown.json',
  bond: '00_NAMED/BOND/bonds.json',
};
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: ${JSON.stringify(a)} is not ${JSON.stringify(b)}`); };

// every js and jsx file of src but the dev tools and the content modules, as paths under src
function srcFiles(root) {
  const SRC = path.join(root, 'Elementum_App/src'); const out = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) { const f = path.join(d, e.name); const rel = path.relative(SRC, f); if (e.isDirectory()) { if (rel !== 'components/dev' && rel !== 'content') walk(f); } else if (/\.jsx?$/.test(e.name)) out.push(rel); } };
  walk(SRC); return out;
}

export function spec(root) {
  const cr = codeRead(root);
  const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
  const axis = (id) => axes.find((a) => a.id === id);
  const members = (id) => axis(id).members.map(String);
  // the member of an axis a code key names: the member itself or one of its other spellings in axes.json
  const memberOf = (id, k) => { const a = axis(id); const m = a.members.map(String).find((x) => x === k || ((a.aliases || {})[x] || []).includes(k)); if (!m) throw new Error(`${id}: ${k} is no member`); return m; };
  const files = {}; const prov = []; const also = {};
  const put = (file, key, value, variable, places, fills = {}, note = '') => { (files[file] ||= {})[key] = value; prov.push({ file, field: key, variable, places, fills, note }); };
  const at = (file, n) => `${file}:${cr.line(n)}`;
  const seen = (variable, place, name, note) => { (also[variable] ||= []).push({ place, name, note }); };
  const table = (file, name) => { const n = cr.decl(file, name); return { n, v: cr.value(n), at: at(file, n) }; };
  const src = (n) => cr.src(n);

  // ---------------- STRUCTURE: the name of a structure (engine/depth/chartDepth.js)
  {
    const V = 'code.chartDepth.STRUCTURE_NAME'; const CD = 'engine/depth/chartDepth.js';
    const T = table(CD, 'STRUCTURE_NAME');
    eq(Object.keys(T.v), members('STRUCTURE'), 'STRUCTURE_NAME keys against the STRUCTURE members');
    const name = {};
    for (const m of members('STRUCTURE')) { eq(T.v[m].length, 2, `STRUCTURE_NAME ${m}`); name[m] = { zh: T.v[m][0], en: T.v[m][1] }; }
    put(F.structure, 'name', name, V, [T.at], {}, 'zh: the Chinese name of the structure. en: the English name. The engine keeps the eleven keys (Q35): structureOf returns the key, and chartDepth.js:112 and depthResolve.js:337 read the two names by it. Two structures share the English name Rival structure.');
    seen(V, T.at, 'STRUCTURE_NAME', 'zh and en of the eleven structures');
  }

  // ---------------- GATE: the words of a gate
  {
    const V = 'code.positions.GATES'; const P = 'content/positions.js';
    const G = members('GATE');
    const keyed = (T, what) => { eq(Object.keys(T.v), G, `${what} keys against the GATE members`); return T.v; };
    const GATES = table(P, 'GATES'); const CHAPTERS = table(P, 'CHAPTERS');
    const CH1 = table('components/reading/chaptersResolve.js', 'CHAPTER'); const CH2 = table('components/reading/depthResolve.js', 'CHAPTER');
    eq(CH1.v, CH2.v, 'CHAPTER of chaptersResolve.js against depthResolve.js');
    const WORD = table('components/journey/DepthViews.jsx', 'GATE_NAME');
    // the same four short words, typed again in GuidanceHub.jsx (the strip of the four chapters)
    const hub = cr.find('components/journey/GuidanceHub.jsx', (n) => n.type === 'ArrayExpression' && n.elements.length === 4 && n.elements.every((e) => e && e.type === 'Literal' && typeof e.value === 'string') && n.elements[0].value === keyed(WORD, 'GATE_NAME').year);
    eq(hub.length, 1, 'GuidanceHub.jsx: the array of the four short chapter words');
    eq(cr.value(hub[0]), G.map((g) => WORD.v[g]), 'GuidanceHub.jsx short chapter words against DepthViews.jsx GATE_NAME');
    const LIFE = table('engine/almanac/index.js', 'GATE_LIFE');
    // a second table of the part of life, for the draft line of a bond (depthResolve.js): two words the same, two of its own
    const LIFE2 = table('components/reading/depthResolve.js', 'GATE_LIFE');
    // the regular expression that reads the one word of a chapter out of its name, typed in three places
    const wordsRe = G.map((g) => WORD.v[g]).join('|');
    const res = ['components/journey/GuidanceHub.jsx', 'components/journey/ChaptersViews.jsx'].flatMap((f) => cr.find(f, (n) => n.type === 'Literal' && n.regex && n.regex.pattern === wordsRe).map((n) => [f, n]));
    eq(res.length, 3, 'the regular expressions that hold the four chapter words');
    // GuidanceHub.jsx falls back to the word of the month gate when the name holds none
    const fb = cr.find('components/journey/GuidanceHub.jsx', (n) => n.type === 'ArrayExpression' && n.elements.length === 1 && n.elements[0].type === 'Literal' && n.elements[0].value === WORD.v.month);
    eq(fb.length, 1, 'GuidanceHub.jsx: the word when a chapter name holds none'); eq(cr.line(fb[0]), cr.line(res[0][1]), 'the fallback word sits on the line of the regular expression');
    const SPAN = table('components/reading/domainsResolve.js', 'GATE_SPAN');
    const AGES = table('components/journey/DepthViews.jsx', 'GATE_AGES'); const WORDED = table('components/journey/DepthViews.jsx', 'GATE_AGES_WORDED');
    const HEAD = table('components/journey/ChaptersViews.jsx', 'AGE_SPAN');
    // the gate name, typed again in three more tables: the same words
    const same = [['engine/depth/chartDepth.js', 'GATE_OF'], ['components/reading/chaptersResolve.js', 'GATE_NAME'], ['components/journey/DomainsViews.jsx', 'GATE_NAME']].map(([f, n]) => { const T = table(f, n); eq(T.v, GATES.v, `${f} ${n} against positions.js GATES`); return [T, n]; });
    const gate = {};
    for (const g of G) gate[g] = {
      name: keyed(GATES, 'GATES')[g], chapter: keyed(CHAPTERS, 'CHAPTERS')[g], chapter_short: keyed(CH1, 'CHAPTER')[g], chapter_word: WORD.v[g],
      life: keyed(LIFE, 'GATE_LIFE')[g], life_draft: keyed(LIFE2, 'depthResolve.js GATE_LIFE')[g],
      age_span: keyed(SPAN, 'GATE_SPAN')[g], age_span_dash: keyed(AGES, 'GATE_AGES')[g], age_span_worded: keyed(WORDED, 'GATE_AGES_WORDED')[g], age_span_head: keyed(HEAD, 'AGE_SPAN')[g],
    };
    put(F.gate, 'gate', gate, V, [GATES.at, CHAPTERS.at, CH1.at, WORD.at, LIFE.at, LIFE2.at, SPAN.at, AGES.at, WORDED.at, HEAD.at], {},
      'Ten forms a gate, one for each spelling the code types. name: the gate (positions.js GATES). chapter: its chapter with The (positions.js CHAPTERS). chapter_short: the chapter with no The (CHAPTER of chaptersResolve.js and depthResolve.js). chapter_word: the one word of the chapter (DepthViews.jsx GATE_NAME, the strip of GuidanceHub.jsx). life: the part of life the gate stands for (engine/almanac/index.js GATE_LIFE). life_draft: the part of life as the draft line of a bond says it (depthResolve.js GATE_LIFE, read only where a bond has no written unit: the same words for the month and the hour, its own for the year and the day). age_span: the ages of the gate in words (domainsResolve.js GATE_SPAN). age_span_dash: the ages with a dash (DepthViews.jsx GATE_AGES). age_span_worded: the ages said as ages (DepthViews.jsx GATE_AGES_WORDED). age_span_head: the ages as a heading (ChaptersViews.jsx AGE_SPAN). The engine keeps the four keys (year, month, day, hour).');
    seen(V, GATES.at, 'GATES', 'name');
    for (const [T, n] of same) seen(V, T.at, n, 'name, the same four words');
    seen(V, CHAPTERS.at, 'CHAPTERS', 'chapter');
    seen(V, CH1.at, 'CHAPTER', 'chapter_short'); seen(V, CH2.at, 'CHAPTER', 'chapter_short, the same four words');
    seen(V, WORD.at, 'GATE_NAME', 'chapter_word');
    seen(V, at('components/journey/GuidanceHub.jsx', hub[0]), '', 'chapter_word, the same four words in the strip of the four chapters');
    for (const [f, n] of res) seen(V, at(f, n), '', f.endsWith('GuidanceHub.jsx') ? `chapter_word, the four words in the regular expression that reads the word out of a chapter name, and ${WORD.v.month} when the name holds none` : 'chapter_word, the four words in the regular expression that reads the word out of a chapter name');
    seen(V, LIFE.at, 'GATE_LIFE', 'life'); seen(V, LIFE2.at, 'GATE_LIFE', 'life_draft');
    seen(V, SPAN.at, 'GATE_SPAN', 'age_span');
    seen(V, AGES.at, 'GATE_AGES', 'age_span_dash'); seen(V, WORDED.at, 'GATE_AGES_WORDED', 'age_span_worded'); seen(V, HEAD.at, 'AGE_SPAN', 'age_span_head');
  }

  // ---------------- POLE: the role word of an energy (MergedViews.jsx pillOf), and the energy row of a period (AlmanacViews.jsx)
  {
    const V = 'code.MergedViews.pillOf'; const MV = 'components/journey/MergedViews.jsx';
    const fn = cr.decl(MV, 'pillOf');
    if (fn.type !== 'ArrowFunctionExpression' || fn.body.type !== 'ConditionalExpression') throw new Error('pillOf is not an arrow of one conditional');
    // row.pole === '<pole>' ? { t } : ... : { t }: each branch with the pole its test names, the last the pole left
    const branches = []; let c = fn.body;
    while (c.type === 'ConditionalExpression') {
      if (c.test.type !== 'BinaryExpression' || src(c.test.left) !== 'row.pole' || c.test.right.type !== 'Literal') throw new Error(`pillOf test ${src(c.test)}`);
      branches.push([memberOf('POLE', c.test.right.value), c.consequent]); c = c.alternate;
    }
    const left = members('POLE').filter((m) => !branches.some(([b]) => b === m)); eq(left.length, 1, 'pillOf: the pole of the last branch');
    branches.push([left[0], c]);
    const tOf = (obj) => obj.properties.find((p) => p.key.name === 't').value;
    const IT = "it ? ' it' : ''";
    const pill = {};
    for (const m of members('POLE')) {
      const t = tOf(branches.find(([b]) => b === m)[1]);
      pill[m] = t.type === 'Literal' ? { word: t.value, button: t.value } : { word: cr.render(t, { [IT]: { path: [1] } }), button: cr.render(t, { [IT]: { path: [0] } }) };
    }
    // the same three words in the wheel (WheelMotion.jsx VERB), and two of them on the result pill (JourneyStage.jsx)
    const VERB = table('components/journey/WheelMotion.jsx', 'VERB');
    for (const [k, w] of Object.entries(VERB.v)) eq(w, pill[memberOf('POLE', k)].word, `WheelMotion.jsx VERB ${k}`);
    eq(Object.keys(VERB.v).length, 3, 'WheelMotion.jsx VERB');
    const JS = 'components/journey/JourneyStage.jsx';
    const pills = cr.find(JS, (n) => n.type === 'JSXElement' && n.openingElement.name.name === 'span' && /className="role-pill (fric|cat)"/.test(src(n.openingElement)) && n.children.some((x) => x.type === 'JSXText' && [pill.release.word, pill.grow.word].includes(x.value)));
    eq(pills.map((n) => n.children.find((x) => x.type === 'JSXText').value).sort(), [pill.grow.word, pill.release.word].sort(), 'JourneyStage.jsx: the result pill');
    // every other place that types a role word (the map: one id for the role word wherever a page prints it): a whole
    // string, the whole text of a tag, or the template pillOf uses, in every file of src but the dev tools and content/
    const WORDS = new Map([[pill.grow.word, 'word'], [pill.release.word, 'word'], [pill.keep.word, 'word'], [pill.grow.button, 'button'], [pill.release.button, 'button']]);
    const NOT = { 'components/journey/journeyData.js:223': "verb: 'Keep'" }; // the remedy verb of the Balanced condition, a table of its own
    const hits = new Map(); // place -> Set of `form: word`
    for (const f of srcFiles(root)) {
      for (const n of cr.find(f, (x) => (x.type === 'Literal' && WORDS.has(x.value)) || (x.type === 'JSXText' && WORDS.has(x.value.trim())) || (x.type === 'TemplateLiteral' && x.expressions.length === 1 && src(x.expressions[0]) === IT && WORDS.has(x.quasis[0].value.cooked) && x.quasis[1].value.cooked === ''))) {
        const place = at(f, n);
        if (NOT[place]) { if (!fs.readFileSync(path.join(root, 'Elementum_App/src', f), 'utf8').split('\n')[cr.line(n) - 1].includes(NOT[place])) throw new Error(`${place} is not ${NOT[place]}`); continue; }
        const w = n.type === 'Literal' ? n.value : n.type === 'JSXText' ? n.value.trim() : n.quasis[0].value.cooked;
        const set = hits.get(place) || hits.set(place, new Set()).get(place);
        set.add(`${WORDS.get(w)}: ${w}`); if (n.type === 'TemplateLiteral') set.add(`button: ${w} it`);
      }
    }
    put(F.pole, 'pill', pill, V, [at(MV, fn)], {}, 'word: the role word (Grow, Release, Keep). button: the word as a button says it (pillOf with it: the code adds " it" to Grow and Release, and Keep stays Keep). The pole keys (catalyst, friction, balanced) stay in the code: grow is catalyst, release is friction, keep is balanced (the other spellings of POLE in axes.json).');
    seen(V, at(MV, fn), 'pillOf', 'word and button');
    seen(V, VERB.at, 'VERB', 'word, the same three words for the wheel');
    for (const n of pills) { const p = at(JS, n); if (!hits.has(p)) throw new Error(`${p}: the result pill is not among the places found`); }
    const first = new Set([at(MV, fn), VERB.at]);
    const say = (set) => { const by = {}; for (const x of set) { const [form, w] = x.split(': '); (by[form] ||= []).push(w); } return Object.entries(by).map(([form, ws]) => `${form}: ${ws.join(', ')}`).join('. '); };
    for (const [place, set] of [...hits].sort((a, b) => (a[0].split(':')[0] === b[0].split(':')[0] ? Number(a[0].split(':')[1]) - Number(b[0].split(':')[1]) : a[0] < b[0] ? -1 : 1))) {
      if (first.has(place)) continue;
      // the second line of pillOf and of a table is its own place
      seen(V, place, '', say(set));
    }
  }
  {
    const V = 'code.AlmanacViews.energy_row'; const AV = 'components/dashboard/almanac/AlmanacViews.jsx';
    // {e.sign > 0 ? 'you grow it' : e.sign < 0 ? 'you release it' : 'you hold it even'}: typed twice (the energy card and the Workings), the same
    const conds = cr.find(AV, (n) => n.type === 'ConditionalExpression' && src(n.test) === 'e.sign > 0');
    eq(conds.length, 2, 'AlmanacViews.jsx: the two energy rows'); eq(src(conds[0]), src(conds[1]), 'the two energy rows agree');
    const c = conds[0]; if (src(c.alternate.test) !== 'e.sign < 0') throw new Error('energy row: the second test');
    const row = { grow: cr.render(c.consequent), release: cr.render(c.alternate.consequent), keep: cr.render(c.alternate.alternate) };
    // <b>{e.el}{e.ground === 'matches' ? `, over ${e.gel}` : ''}</b> and <b ...>{e.gel} underneath</b>
    const bs = cr.find(AV, (n) => n.type === 'JSXElement' && n.openingElement.name.name === 'b');
    const overB = bs.filter((n) => n.children.length === 2 && n.children.every((x) => x.type === 'JSXExpressionContainer') && src(n.children[0].expression) === 'e.el' && n.children[1].expression.type === 'ConditionalExpression' && src(n.children[1].expression.test) === "e.ground === 'matches'");
    eq(overB.length, 2, 'AlmanacViews.jsx: the two heads of the energy row'); eq(src(overB[0]), src(overB[1]), 'the two heads agree');
    eq(cr.render(overB[0].children[1].expression.alternate), '', 'the head with no ground');
    const over = `{el}${cr.render(overB[0].children[1].expression.consequent, { 'e.gel': '{gel}' })}`;
    const underB = bs.filter((n) => n.children.length === 2 && n.children[0].type === 'JSXExpressionContainer' && src(n.children[0].expression) === 'e.gel' && n.children[1].type === 'JSXText');
    eq(underB.length, 2, 'AlmanacViews.jsx: the two ground rows'); eq(underB[0].children[1].value, underB[1].children[1].value, 'the two ground rows agree');
    const under = `{gel}${underB[0].children[1].value}`;
    put(F.pole, 'energy_row', { ...row, row: { over, under } }, V, [at(AV, conds[0]), at(AV, conds[1]), at(AV, overB[0]), at(AV, underB[0])],
      { el: 'the element of the energy the period carries', gel: 'the element under it (the ground)' },
      'grow, release, keep: what the reader does with the energy, by its sign (above 0 grow, below 0 release, 0 keep). row.over: the head of the row when the ground matches the energy. row.under: the head of the second row, the ground, when it does not match. The code keeps the glue: the head with no ground is the element alone, and the line under the head is the function, " · " and the phrase. The row is typed twice in AlmanacViews.jsx (the energy card and the Workings), the same words.');
    seen(V, at(AV, conds[0]), '', 'grow, release and keep, in the energy card'); seen(V, at(AV, conds[1]), '', 'grow, release and keep, in the Workings');
    seen(V, at(AV, overB[0]), '', 'row.over, in the energy card'); seen(V, at(AV, overB[1]), '', 'row.over, in the Workings');
    seen(V, at(AV, underB[0]), '', 'row.under, in the energy card'); seen(V, at(AV, underB[1]), '', 'row.under, in the Workings');
  }

  // ---------------- DOMAIN: the name of a part of life (positions.js), and the part of life in the reader's words (domainsResolve.js)
  {
    const V = 'code.positions.DOMAIN_TAXONOMY';
    const T = table('content/positions.js', 'DOMAIN_TAXONOMY'); const E = table('engine/almanac/index.js', 'DOMAINS');
    eq([...T.v].sort(), [...members('DOMAIN')].sort(), 'DOMAIN_TAXONOMY against the DOMAIN members');
    eq(E.v, members('DOMAIN'), 'engine DOMAINS against the DOMAIN members');
    put(F.domain, 'name', Object.fromEntries(T.v.map((d) => [d, d])), V, [T.at], {}, 'The eight names, in the order of DOMAIN_TAXONOMY. Each name is also the key of its part of life in the engine, the contract and every station file keyed by domain: the keys stay (Q35), and this is the word a page prints.');
    seen(V, T.at, 'DOMAIN_TAXONOMY', 'the eight names'); seen(V, E.at, 'DOMAINS', 'the same eight names, what the Almanac reads');
    // a third list of the eight names, which the energy page prints its row of domains from
    const ALL = table('components/journey/EnergyJourney.jsx', 'ALL'); eq([...ALL.v].sort(), [...members('DOMAIN')].sort(), 'EnergyJourney.jsx ALL against the DOMAIN members');
    seen(V, ALL.at, 'ALL', 'the same eight names, the list the energy page prints its row of domains from');
  }
  {
    const V = 'code.domainsResolve.OWN';
    const T = table('components/reading/domainsResolve.js', 'OWN');
    eq(Object.keys(T.v).sort(), [...members('DOMAIN')].sort(), 'OWN keys against the DOMAIN members');
    put(F.domain, 'own', T.v, V, [T.at], {}, 'The part of life as the closing notes say it to the reader (your money, your work).');
    seen(V, T.at, 'OWN', 'the eight phrases');
  }

  // ---------------- STRUCTURE_STATUS: the status word of a structure (depthResolve.js)
  const DR = 'components/reading/depthResolve.js'; const BF = 'components/journey/BlueprintFigures.jsx';
  {
    const V = 'code.depthResolve.statusLabel';
    const n = cr.decl(DR, 'statusLabel');
    if (n.type !== 'MemberExpression' || n.object.type !== 'ObjectExpression' || src(n.property) !== 's.status') throw new Error('statusLabel is not a table read by s.status');
    const v = cr.value(n.object); eq(Object.keys(v), members('STRUCTURE_STATUS'), 'statusLabel keys against the STRUCTURE_STATUS members');
    put(F.status, 'label', v, V, [at(DR, n)], {}, 'The word in bold before the state note of a structure.');
    seen(V, at(DR, n), 'statusLabel', 'the three words');
  }

  // ---------------- SHOWN: the label of a season need (depthResolve.js, BlueprintFigures.jsx)
  {
    const V = 'code.depthResolve.need_label';
    const SW = table(DR, 'STATE_WORD'); const FW = table(BF, 'STATE_WORD');
    eq(Object.keys(SW.v).sort(), [...members('SHOWN')].sort(), 'STATE_WORD keys against the SHOWN members'); eq(Object.keys(FW.v).sort(), [...members('SHOWN')].sort(), 'the figure STATE_WORD keys');
    // the label: `${rank} · ${a.stem}, the ${persona(a.god)} · ${STATE_WORD[a.state]}`
    const needs = cr.find(DR, (n) => n.type === 'Property' && n.key.name === 'label' && n.value.type === 'TemplateLiteral' && n.value.expressions.some((e) => src(e) === 'STATE_WORD[a.state]'));
    eq(needs.length, 1, 'depthResolve.js: the label of a need');
    const tpl = needs[0].value; const rankE = tpl.expressions[0];
    const ranksOf = (e, what) => {
      if (e.type !== 'ConditionalExpression' || src(e.test) !== "a.rank === 'primary'" || e.consequent.type !== 'LogicalExpression' || e.consequent.left.type !== 'MemberExpression' || e.consequent.left.object.type !== 'ArrayExpression') throw new Error(`${what}: the rank words are not where they were`);
      const three = cr.value(e.consequent.left.object); eq(three.length, 3, `${what}: three numbered needs`);
      return { first: three[0], second: three[1], third: three[2], need: cr.render(e.consequent.right), support: cr.render(e.alternate) };
    };
    const rank = ranksOf(rankE, 'depthResolve.js');
    const frame = cr.render(tpl, { [src(rankE)]: '{rank}', 'a.stem': '{stem}', 'persona(a.god)': '{persona}', 'STATE_WORD[a.state]': '{state}' });
    // the figure types the rank words again, the same
    const rankFn = cr.decl(BF, 'rank'); eq(ranksOf(rankFn.body, 'BlueprintFigures.jsx'), rank, 'the rank words of the figure against depthResolve.js');
    // the two lines of a stem the chart does not hold
    const abs = cr.find(BF, (n) => n.type === 'ConditionalExpression' && src(n.test) === 'hourUnknown' && n.consequent.type === 'Literal' && n.alternate.type === 'Literal' && cr.find(BF, (p) => p.type === 'LogicalExpression' && p.right === n && src(p.left) === 'STATE_WORD[a.state]').length === 1);
    eq(abs.length, 1, 'BlueprintFigures.jsx: the absent lines');
    const need = {};
    for (const m of members('SHOWN')) need[m] = { word: SW.v[m], figure: FW.v[m] };
    need.rank = rank; need.absent = { chart: abs[0].alternate.value, known_gates: abs[0].consequent.value }; need.frame = frame;
    put(F.shown, 'need_label', need, V, [SW.at, at(DR, tpl), FW.at, at(BF, rankFn), at(BF, abs[0])],
      { rank: 'the rank word (rank: first, second, third, need or support)', stem: 'the stem the season asks for', persona: 'the persona name of its god (GOD.persona_name)', state: 'the state word (word)' },
      'hidden, rooted, shown: the state word in the label of a need (word, depthResolve.js STATE_WORD) and the shorter word under the stem seal of the season figure (figure, BlueprintFigures.jsx STATE_WORD). rank: the rank of the need, the same five words in the label and under the seal. The word need is the word of a fourth first-rank need: no cell of the season table asks for more than three, so no reader meets it (the map names it out of reach). absent: the line under the seal of a stem the chart does not hold (chart), or does not hold in its three known gates when the hour is unknown (known_gates). frame: the label itself. rank, absent and frame are keyed by no state: the map names them as members beside the axis.');
    seen(V, SW.at, 'STATE_WORD', 'word'); seen(V, at(DR, tpl), '', 'frame, and the five rank words');
    seen(V, FW.at, 'STATE_WORD', 'figure'); seen(V, at(BF, rankFn), 'rank', 'the five rank words, the same'); seen(V, at(BF, abs[0]), '', 'absent: known_gates and chart');
  }

  // ---------------- BOND: the label of a bond between gates (depthResolve.js), and the sign of a tie on the gates figure
  {
    const V = 'code.depthResolve.bond_label';
    const BL = table(DR, 'BOND_LABEL'); const BK = table(DR, 'BOND_KEY');
    eq(Object.keys(BL.v), members('BOND'), 'BOND_LABEL keys against the BOND members');
    const lab = cr.find(DR, (n) => n.type === 'VariableDeclarator' && n.id.name === 'label' && n.init.type === 'ConditionalExpression' && src(n.init.test) === "b.type === '自刑'");
    eq(lab.length, 1, 'depthResolve.js: the label of a bond');
    const self = lab[0].init.consequent; const gen = lab[0].init.alternate;
    const EARLY = "GATES[gs[0]].replace(' Gate', '')"; const LATE = "GATES[gs[gs.length - 1]].replace(' Gate', '')";
    const signE = gen.expressions[gen.expressions.length - 1];
    if (signE.type !== 'ConditionalExpression') throw new Error('bond label: the sign is not a conditional');
    // the sign of each kind: the code's own expression, run for each classical type of BOND_KEY
    const signOf = new Function('b', `return (${src(signE)});`);
    const label = {};
    for (const m of members('BOND')) label[m] = { verb: BL.v[m] };
    for (const [type, kind] of Object.entries(BK.v)) {
      if (type === '自刑') { label[kind].line = cr.render(self, { [EARLY]: '{earlier}', [LATE]: '{later}', 'b.branches[0]': '{branch}' }); continue; }
      const line = cr.render(gen, { [LATE]: '{later}', 'BOND_LABEL[k].toLowerCase()': '{verb}', [EARLY]: '{earlier}', 'canon(b.branches)': '{branches}', [src(signE)]: signOf({ type }) });
      if (label[kind].line != null) eq(line, label[kind].line, `the line of ${kind} for ${type}`);
      label[kind].line = line;
    }
    for (const m of members('BOND')) if (!label[m].line) throw new Error(`no line for ${m}`);
    const trio = cr.find(DR, (n) => n.type === 'VariableDeclarator' && n.id.name === 'lab' && n.init.type === 'ConditionalExpression' && src(n.init.test) === 'b.trio');
    eq(trio.length, 1, 'depthResolve.js: the label of a three-way punishment');
    const trioT = trio[0].init.consequent; const MID = trioT.expressions[1];
    // a bond of three branches is a punishment (depthResolve.js: type 刑, trio true). It joins three gates, or four when two gates hold the same branch
    const mk = cr.find(DR, (n) => n.type === 'ObjectExpression' && n.properties.some((p) => p.key && p.key.name === 'trio'));
    eq(mk.length, 1, 'depthResolve.js: where a three-way bond is made'); eq(cr.value(mk[0]).type, '刑', 'a three-way bond is a punishment');
    label[BK.v['刑']].trio = cr.render(trioT, { [LATE]: '{later}', [src(MID)]: '{middle}', [EARLY]: '{earlier}', 'b.branches': '{branches}' });
    put(F.bond, 'label', label, V, [BL.at, at(DR, lab[0]), at(DR, trio[0])],
      { later: 'the later gate of the bond, with no Gate (Year, Month, Day, Hour)', earlier: 'the earlier gate, with no Gate', middle: 'the gate or the two gates between them, with no Gate, joined by a comma', verb: 'the verb of the bond in lower case (verb)', branches: 'the branches of the bond, in their classical order', branch: 'the branch the two gates share' },
      'verb: the verb of a bond (BOND_LABEL). line: the label of a bond between two gates, with the classical sign of its kind as the code adds it (a frame takes no sign, and a self-punishment has a line of its own). trio: the label of a punishment of three branches, which joins three or four gates. The code writes the first letter of a label as a capital, and it lowers the verb before it fills it in. The keys of the six kinds stay in the code (BOND_KEY).');
    seen(V, BL.at, 'BOND_LABEL', 'verb'); seen(V, at(DR, lab[0]), 'label', 'line'); seen(V, at(DR, trio[0]), 'lab', 'trio');
  }
  {
    const V = 'code.BlueprintFigures.TIE_ZH';
    const T = table(BF, 'TIE_ZH'); eq(Object.keys(T.v).sort(), [...members('BOND')].sort(), 'TIE_ZH keys against the BOND members');
    put(F.bond, 'sign_zh', Object.fromEntries(members('BOND').map((m) => [m, T.v[m]])), V, [T.at], {}, 'The classical sign drawn over the line of a tie on the gates figure. Six kinds, four signs: bind and frame share one, punish and selfpunish share one. The keys stay in the code.');
    seen(V, T.at, 'TIE_ZH', 'the six signs');
  }
  return { files, prov, also };
}

// node spec.mjs <worktree root>: print the words read
if (process.argv[1] && process.argv[1].endsWith('spec.mjs')) {
  const s = spec(process.argv[2]);
  console.log(JSON.stringify(s, null, 1));
}
