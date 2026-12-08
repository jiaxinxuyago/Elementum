// B26 S5 proof: every new unit, read back with unit() from the built content file, equals the code words.
// node proof.mjs <worktree root> [base ref, default origin/main]
//  1. The words: for every unit of spec.mjs, its source piece (and the wrap and twin pieces) is in the code file as it
//     stands, the app files of the worktree are the base's, and unit(variable, 'one', form) gives exactly the words
//     the piece holds once its fill-ins are named.
//  2. The render: the code's own expression is run on test values (journeyData.js is imported whole and its
//     buildGlossary called, the tables DEPTH_WORDS, ROUNDS and confNote are read from their files and evaluated, a
//     template or a JSX text is evaluated with the same names), and fill(unit, values) must give the same string. The
//     values that are themselves words of the code (the definition line, the remedy, the period names) are taken from
//     the code, or, for the period names, from the station's own units, so a whole line built from the station
//     equals the line the code builds.
//  3. The content file: the units of the base are unchanged (each leaf, and the bag of words by variable), out_of_reach
//     is the same, and the units added are exactly the 42 of the spec.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { unitsOf, wordsOf, linesOf, JD, JS, RS, V5, CR } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const BASE = process.argv[3] || 'origin/main';
const APP = path.join(ROOT, 'Elementum_App');
const { createReadingContent, fill } = await import(path.join(APP, 'src/content/readingContentLoader.js'));
const data = JSON.parse(fs.readFileSync(path.join(APP, 'src/content/reading-content.json'), 'utf8'));
const rc = createReadingContent(data);
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const src = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const UNITS = unitsOf(ROOT);
const U = (key, form) => rc.unit(UNITS.find((u) => u.key === key).variable, 'one', form ?? '-', '-');

// a balanced block that follows `const NAME = ` in a file, evaluated
function blockOf(file, name) {
  const s = src(file);
  const at = s.indexOf(`const ${name} = `);
  if (at < 0) throw new Error(`no const ${name} in ${file}`);
  let i = at + `const ${name} = `.length;
  const open = s[i]; const close = { '{': '}', '[': ']' }[open];
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (c === "'" || c === '"' || c === '`') { for (j++; j < s.length && s[j] !== c; j++) if (s[j] === '\\') j++; continue; }
    if (c === '/' && s[j + 1] === '/') { j = s.indexOf('\n', j); continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) return { text: s.slice(i, j + 1), value: new Function(`return (${s.slice(i, j + 1)});`)() };
  }
  throw new Error(`the block of ${name} in ${file} does not close`);
}
const run = (expr, env = {}) => new Function(...Object.keys(env), `return (${expr});`)(...Object.values(env));
// JSX text with {expr} children, as the browser joins it into the element's text (a <b> or </b> tag adds no text)
const jsx = (piece) => '`' + piece.replace(/<\/?b>/g, '').replace(/\{/g, '${') + '`';

const jd = await import(path.join(ROOT, JD));
const DEPTH_WORDS = blockOf(JS, 'DEPTH_WORDS').value;
const ROUNDS = blockOf(CR, 'ROUNDS').value;
const confNote = blockOf(CR, 'confNote').value;
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s);
const hitsExpr = /const hits = (.*);$/m.exec(src(V5))[1];
const joinCode = (xs) => xs.join(', ').replace(/, ([^,]*)$/, ' and $1'); // the glue of V5Views.jsx, checked below to be in the file
if (!src(V5).includes(".join(', ').replace(/, ([^,]*)$/, ' and $1')")) throw new Error('the list glue is not in V5Views.jsx');
const pieceOf = (key, form) => UNITS.find((u) => u.key === key && (u.form ?? null) === (form ?? null)).src;

// test cases: [code string, unit words filled] per unit, several where the code has several paths to one form
const CASES = {};
const add = (id, code, filled) => (CASES[id] ||= []).push([code, filled]);
for (const c of ['Overfueled', 'Balanced', 'Underfueled']) {
  const g = jd.buildGlossary({ condition: c });
  add('words_sheet.core', g.core.body, U('words_sheet', 'core'));
  add('words_sheet.cat', g.cat.body, U('words_sheet', 'cat'));
  add('words_sheet.fric', g.fric.body, U('words_sheet', 'fric'));
  if (c === 'Balanced') add('words_sheet.cond_balanced', g.cond.body, fill(U('words_sheet', 'cond_balanced'), { defline: jd.DEFLINE[c], balanced_line: jd.FOLD_VERDICT.Balanced }));
  else { const r = c === 'Overfueled' ? jd.APPR_LINE.Channel : jd.APPR_LINE.Refill; add('words_sheet.cond', g.cond.body, fill(U('words_sheet', 'cond'), { defline: jd.DEFLINE[c], remedy: r.verb.toLowerCase(), tail: r.tail })); }
}
for (const k of ['seat', 'gate', 'decade', 'star']) add(`words_sheet.${k}`, DEPTH_WORDS[k].body, U('words_sheet', k));
add('body_mind_line', run(jsx(pieceOf('body_mind_line')), { g: { body: 'Wood', mind: 'Water' } }), fill(U('body_mind_line'), { body: 'Wood', mind: 'Water' }));
const mt = /mechTitle: (r\.isCore \? .*),$/m.exec(src(JD))[1];
add('mech_title.core', run(mt, { r: { isCore: true, name: 'Fire' }, fnLabel: 'Drive' }), U('mech_title', 'core'));
add('mech_title.other', run(mt, { r: { isCore: false, name: 'Fire' }, fnLabel: 'Drive' }), fill(U('mech_title', 'other'), { element: 'Fire', function: 'Drive' }));
// across_chart: the whole note line as the code builds it (V5Views.jsx:266 to 268), under DP2 and on the live build
const noteExpr = /<span className="v5-anote">\{(DP2\n[\s\S]*?carry \$\{name\}\.`\))\}<\/span>/.exec(src(V5))[1];
for (const [DP2, one, many] of [[false, 'decade_one', 'decade_many'], [true, 'decade_one_aged', 'decade_many_aged']]) {
  for (const dec of [[{ startAge: 7 }], [{ startAge: 7 }, { startAge: 27 }], [{ startAge: 7 }, { startAge: 27 }, { startAge: 47 }]]) {
    const code = run(noteExpr, { DP2, dec, name: 'Metal' });
    const filled = dec.length === 1 ? fill(U('across_chart', one), { age: dec[0].startAge, element: 'Metal' }) : fill(U('across_chart', many), { ages: joinCode(dec.map((d) => d.startAge)), element: 'Metal' });
    add(`across_chart.${dec.length === 1 ? one : many}`, code, filled);
  }
}
// the returns line: hits from the code's own table, the line from the code's JSX, against the station's period names
const PERIOD = { day: U('across_chart', 'period_day'), month: U('across_chart', 'period_month'), year: U('across_chart', 'period_year') };
for (const t of [{ day: 'metal' }, { month: 'METAL' }, { year: 'Metal' }, { day: 'Metal', year: 'Metal' }, { day: 'Metal', month: 'Metal', year: 'Metal' }, { day: 'Wood', month: 'Metal' }]) {
  const hits = run(hitsExpr, { t, cap, name: 'Metal' });
  const code = run(jsx(pieceOf('across_chart', 'returns_one')), { hits, name: 'Metal' });
  const periods = joinCode(['day', 'month', 'year'].filter((k) => t[k] && cap(t[k]) === 'Metal').map((k) => PERIOD[k]));
  const form = hits.length > 1 ? 'returns_many' : 'returns_one';
  add(`across_chart.${form}`, code, fill(U('across_chart', form), { periods, element: 'Metal' }));
}
for (const k of ['day', 'month', 'year']) add(`across_chart.period_${k}`, run(`(${pieceOf('across_chart', `period_${k}`)})[1]`, { t: {} }), PERIOD[k]);
const depth = { chapters: { gateNow: 'day', chapters: [{ key: 'month', name: 'The Rising Chapter' }, { key: 'day', name: 'The Home Chapter' }] } };
add('next_chapters', run(pieceOf('next_chapters'), { depth }), fill(U('next_chapters'), { chapter: 'Home Chapter' }));
ROUNDS.forEach((r, i) => {
  add(`rounds.${i + 1}.question`, r.q, U('rounds', `${i + 1}.question`));
  r.opts.forEach((o, j) => add(`rounds.${i + 1}.answers.${j + 1}`, o.t, U('rounds', `${i + 1}.answers.${j + 1}`)));
});
for (const k of ['high', 'moderate', 'approximate']) add(`conf_note.${k}`, confNote[k], U('conf_note', k));
const h = { br: '午', win: '11am–1pm', animal: 'Horse' };
for (const DP2 of [false, true]) add('result.runner', run(jsx(pieceOf('result', 'runner')), { h, DP2 }), fill(U('result', 'runner'), { branch: '午', hour: DP2 ? h.win : h.animal }));
for (const confidence of ['high', 'moderate', 'approximate']) add('result.add', run(jsx(pieceOf('result', 'add')), { result: { confidence } }), fill(U('result', 'add'), { mark: confidence !== 'high' ? '(~)' : '' }));

const out = [];
const bad = [];
let wordsOk = 0; let renders = 0;
const appDiff = git('diff', '--name-only', BASE, '--', 'Elementum_App/src').split('\n').filter((f) => f && !/reading-content\.json$|dataVarMap\.generated\.json$/.test(f));
out.push(`base ${BASE} = ${git('rev-parse', '--short', BASE).trim()}. App source files that differ from it (but the content file and the dev map): ${appDiff.length}${appDiff.length ? ' ' + appDiff.join(', ') : ''}`);
for (const u of UNITS) {
  const id = u.form ? `${u.key}.${u.form}` : u.key;
  const text = src(u.file);
  const lines = linesOf(text, u.src);
  const extra = [u.wrap, u.twin].filter(Boolean).every((p) => linesOf(text, p.src).length > 0);
  const want = wordsOf(u);
  const got = rc.unit(u.variable, 'one', u.form || '-', '-');
  const ok = lines.length > 0 && extra && got === want;
  if (ok) wordsOk++; else bad.push(`${u.variable} ${id}: code "${want}" (found at ${lines.join(', ') || 'nowhere'}${extra ? '' : ', its wrap or twin missing'}), unit() "${got}"`);
  const cs = CASES[id] || [];
  if (!cs.length) bad.push(`${id}: no render case`);
  let r = 0;
  for (const [code, filled] of cs) { if (code === filled) r++; else bad.push(`${id}: the code gives "${code}", the unit filled gives "${filled}"`); }
  renders += r;
  out.push(`${ok && r === cs.length ? 'ok ' : 'BAD'} ${u.variable} · one · ${u.form || '-'} · - = ${JSON.stringify(got)} · ${u.file.replace(/^Elementum_App\/src\//, '')}:${lines.join(', ')} · ${r} of ${cs.length} renders equal`);
}
// 3. the content file against the base's
const main = JSON.parse(git('show', `${BASE}:Elementum_App/src/content/reading-content.json`));
const leaves = (o, p = [], acc = []) => { if (typeof o === 'string') acc.push([p.join(' > '), o]); else for (const [k, x] of Object.entries(o || {})) leaves(x, [...p, k], acc); return acc; };
const before = new Map(leaves(main.variables)); const after = new Map(leaves(data.variables));
let changed = 0; let gone = 0; const added = [];
for (const [k, t] of before) { if (!after.has(k)) gone++; else if (after.get(k) !== t) changed++; }
for (const k of after.keys()) if (!before.has(k)) added.push(k);
const specKeys = new Set(UNITS.map((u) => [u.variable, '-', 'one', u.form || '-', '-'].join(' > ')));
const addedNotSpec = added.filter((k) => !specKeys.has(k));
const specNotAdded = [...specKeys].filter((k) => !added.includes(k));
const bag = (vars) => { const m = {}; for (const [k, t] of leaves(vars)) { const v = k.split(' > ')[0]; (m[v] ||= []).push(t); } for (const v in m) m[v].sort(); return m; };
const bm = bag(main.variables); const ba = bag(data.variables);
const bagDiff = Object.keys(bm).filter((v) => JSON.stringify(bm[v]) !== JSON.stringify(ba[v]));
const oor = JSON.stringify(main.out_of_reach) === JSON.stringify(data.out_of_reach);
out.push('');
out.push(`units: ${UNITS.length} in the spec (8 variables), ${wordsOk} read back with unit() equal to the code words, ${renders} renders by the code's own expression equal to fill(unit)`);
out.push(`content file: base ${main.counts.units} units of ${main.counts.variables} variables, now ${data.counts.units} of ${data.counts.variables}. Base units changed ${changed}, removed ${gone}. Added ${added.length}, of them not in the spec ${addedNotSpec.length}, spec units not added ${specNotAdded.length}. Variables whose bag of words differs from the base's: ${bagDiff.length}. out_of_reach equal: ${oor}`);
const n = bad.length + changed + gone + addedNotSpec.length + specNotAdded.length + bagDiff.length + appDiff.length + (oor ? 0 : 1);
out.push(`differences: ${n}`);
for (const b of bad) out.push(`BAD ${b}`);
for (const k of addedNotSpec) out.push(`ADDED NOT IN SPEC ${k}`);
console.log(out.join('\n'));
process.exit(n ? 1 : 0);
