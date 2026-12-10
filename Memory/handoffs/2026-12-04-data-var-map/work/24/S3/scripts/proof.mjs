// B26 S3 proof: every new unit, read back with unit() from the built content file, equals the code words.
// node proof.mjs <worktree root>
//  1. The words: for every unit of spec.mjs, the source piece is in the code file as it stands (the app files of the
//     worktree are main's, checked against origin/main), and unit(variable, member, form) gives exactly the words
//     the piece holds once its fill-ins are named.
//  2. The render: where the piece is a whole JS expression (or JSX text), the proof runs the code's own expression on
//     test values (the helpers NUMW, pl, an, CHAPTER, GATE_START and list are taken from the code files) and checks that
//     fill(unit, values) gives the same string, with the code's glue around it where the code adds some.
//  3. The content file: the units of the 7,610 that were there before are unchanged (bag of words by variable,
//     against origin/main's reading-content.json), and the new units are exactly the 48 of the spec.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { UNITS, wordsOf, linesOf } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const { createReadingContent, fill } = await import(path.join(ROOT, 'Elementum_App/src/content/readingContentLoader.js'));
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
const rc = createReadingContent(data);
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const src = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// the helpers, taken from the code
const defOf = (file, name) => {
  const m = new RegExp(`^(?:export )?const ${name} = (.*);\\s*(?://.*)?$`, 'm').exec(src(file));
  if (!m) throw new Error(`${name} is not defined in ${file}`);
  return new Function(`return (${m[1]});`)();
};
const DR = 'Elementum_App/src/components/reading/depthResolve.js';
const DO = 'Elementum_App/src/components/reading/domainsResolve.js';
const DV = 'Elementum_App/src/components/journey/DepthViews.jsx';
const DM = 'Elementum_App/src/components/journey/DomainsViews.jsx';
const H = { NUMW: defOf(DR, 'NUMW'), NUMW_DV: defOf(DV, 'NUMW'), an: defOf(DR, 'an'), pl: defOf(DR, 'pl'), CHAPTER: defOf(DR, 'CHAPTER'), GATE_START: defOf(DO, 'GATE_START'), list: defOf(DM, 'list') };
const persona = (x) => x;
// gateTense, taken whole from the code: the tense word the seat line ends in is its value, shown as the code shows it
const GATE_END = defOf(DR, 'GATE_END');
const gtSrc = /export function gateTense\(g, age\) \{[\s\S]*?\n\}/.exec(src(DR))[0].replace(/^export /, '');
const gateTense = new Function('GATE_START', 'GATE_END', `${gtSrc}; return gateTense;`)(H.GATE_START, GATE_END);
const shownTense = "((t) => t === 'now' ? 'now' : t)(gateTense('day', AGE))";
const GATES = { year: 'Year Gate', month: 'Month Gate', day: 'Day Gate', hour: 'Hour Gate' };
const l = { god: 'Oracle', startYear: 2020, endYear: 2029 };
const decSrc = UNITS.find((u) => u.variable === 'code.depthResolve.period_label' && u.form === 'decade').src;
const decLabel = (l) => new Function('an', 'persona', 'l', `return (${decSrc});`)(H.an, persona, l);

// test values per unit: env for the code's expression, values for fill, glue around the unit where the code adds some
const CASES = {
  'claim.single': { env: { tops: ['Wealth'] }, values: { domain: 'Wealth' } },
  'claim.pair': { env: { tops: ['Wealth', 'Career'], list: H.list }, values: { first: 'Wealth', second: 'Career' } },
  'claim.even': {},
  'domain_intro.rules_one': { env: { NUMW: H.NUMW, pl: H.pl, n: 1, d: 'Love', where: 'W.' }, values: { Number: 'One', domain: 'Love' }, glue: (s) => `${s} W.` },
  'domain_intro.rules_many': { env: { NUMW: H.NUMW, pl: H.pl, n: 3, d: 'Love', where: 'W.' }, values: { Number: 'Three', domain: 'Love' }, glue: (s) => `${s} W.` },
  'domain_intro.rules_none': { env: { d: 'Love' }, values: { domain: 'Love' } },
  'domain_intro.sits_one': { env: { NUMW: H.NUMW, CHAPTER: H.CHAPTER, n: 1, per: [['day', 1]] }, values: { chapter: 'Home Chapter' } },
  'domain_intro.sits_both': { env: { NUMW: H.NUMW, CHAPTER: H.CHAPTER, n: 2, per: [['day', 2]] }, values: { chapter: 'Home Chapter' } },
  'domain_intro.sits_all': { env: { NUMW: H.NUMW, CHAPTER: H.CHAPTER, n: 4, per: [['day', 4]] }, values: { number: 'four', chapter: 'Home Chapter' } },
  'domain_intro.split_first_one': { env: { NUMW: H.NUMW, pl: H.pl, CHAPTER: H.CHAPTER, i: 0, k: 1, g: 'month' }, values: { Number: 'One', chapter: 'Rising Chapter' } },
  'domain_intro.split_first_many': { env: { NUMW: H.NUMW, pl: H.pl, CHAPTER: H.CHAPTER, i: 0, k: 2, g: 'month' }, values: { Number: 'Two', chapter: 'Rising Chapter' } },
  'domain_intro.split_next': { env: { NUMW: H.NUMW, pl: H.pl, CHAPTER: H.CHAPTER, i: 1, k: 2, g: 'hour' }, values: { number: 'two', chapter: 'Late Chapter' } },
  'seat_head.one': { env: { NUMW: H.NUMW_DV, seatCount: 1, v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'seat_head.many': { env: { NUMW: H.NUMW_DV, seatCount: 3, v: { domain: 'Love' } }, values: { number: 'three', domain: 'Love' } },
  'seat_head.none': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'seat_meta.from': { env: { GATE_START: H.GATE_START, p: { gateKey: 'day' }, birthYear: null }, values: { age: 35 } },
  'seat_meta.from_year': { env: { GATE_START: H.GATE_START, p: { gateKey: 'day' }, birthYear: 1990 }, values: { age: 35, year: 2025 } },
  'seat_meta.plain_view': { env: { p: { kind: 'stem' } } },
  'seat_meta.tense_coming': { expr: shownTense.replace('AGE', '20'), env: { gateTense } },
  'seat_meta.tense_now': { expr: shownTense.replace('AGE', '40'), env: { gateTense } },
  'seat_meta.tense_lived': { expr: shownTense.replace('AGE', '50'), env: { gateTense } },
  'gap_label': { env: { CHAPTER: H.CHAPTER, GATE_START: H.GATE_START, gateNow: 'day', d: 'Love' }, values: { chapter: 'Home Chapter', age: 35, domain: 'Love' } },
  'period_label.decade': { env: { an: H.an, persona, l }, values: { A: 'An', persona: 'Oracle', start: 2020, end: 2029 } },
  'period_label.decade_now': { env: { decLabel, l, cur: l }, values: { A: 'An', persona: 'Oracle', start: 2020, end: 2029 } },
  'period_label.year': { env: { an: H.an, persona, y: { year: 2026, god: 'Rebel' } }, values: { year: 2026, a: 'a', persona: 'Rebel' } },
  'notes.later_none': { env: { OWN: { Wealth: 'your money' }, d: 'Wealth' }, values: { own: 'your money' } },
  'notes.love_before35': {}, 'notes.love_from35': {}, 'notes.hour_with_seats': {},
  'notes.all_open': { env: { OWN: { Wealth: 'your money' }, d: 'Wealth' }, values: { own: 'your money' } },
  'notes.hour_no_seat': { env: { OWN: { Wealth: 'your money' }, d: 'Wealth' }, values: { own: 'your money' } },
  'frames.eyebrow': { jsx: true, env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.eyebrow_caps': { jsx: true, env: { v: { domain: 'Love' } }, values: { DOMAIN: 'LOVE' } },
  'frames.back': { expr: "'YOUR DOMAINS · ' + domView.domain.toUpperCase()", env: { domView: { domain: 'Love' } }, values: { DOMAIN: 'LOVE' } },
  'frames.door': { jsx: true, env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.read': { jsx: true, env: { p: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.seat_lock': { jsx: true, env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.seats_lock': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.decade_lock': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.decade_none': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.year_lock': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'frames.year_none': { env: { v: { domain: 'Love' } }, values: { domain: 'Love' } },
  'star_where.gate': { env: { GATES, CHAPTER: H.CHAPTER, GATE_START: H.GATE_START, g: 'day', t: 'lived', birthYear: 1990 }, values: { gate: 'Day Gate', chapter: 'Home Chapter' } },
  'star_where.gate_now': { env: { GATES, CHAPTER: H.CHAPTER, GATE_START: H.GATE_START, g: 'day', t: 'now', birthYear: 1990 }, values: { gate: 'Day Gate', chapter: 'Home Chapter' } },
  'star_where.gate_from': { env: { GATES, CHAPTER: H.CHAPTER, GATE_START: H.GATE_START, g: 'day', t: 'coming', birthYear: 1990 }, values: { gate: 'Day Gate', chapter: 'Home Chapter', year: 2025 } },
  'star_where.decade': { env: { persona, l }, values: { persona: 'Oracle', start: 2020, end: 2029 } },
  'star_where.decades': { env: { pl: H.pl, a: { decades: [{ persona: 'Oracle' }, { persona: 'Rebel' }], decade: { startYear: 2020 } }, b: { decade: { endYear: 2039 } } }, values: { personas: 'Oracle and Rebel', start: 2020, end: 2039 } },
  'years_lock': { env: { years: [2026, 2027, 2028] }, values: { first: 2026, last: 2028 } },
};

const out = [];
let wordsOk = 0; let renderOk = 0; let renderSkipped = 0; const bad = [];
// 0. the app files the units are read from are main's
const appDiff = git('diff', '--name-only', 'origin/main', '--', 'Elementum_App/src').split('\n').filter((f) => f && !/reading-content\.json$|dataVarMap\.generated\.json$/.test(f));
out.push(`app source files that differ from origin/main (but the content file and the dev map): ${appDiff.length}${appDiff.length ? ' ' + appDiff.join(', ') : ''}`);
for (const u of UNITS) {
  const id = u.form ? `${u.key}.${u.form}` : u.key;
  const text = src(u.file);
  const lines = linesOf(text, u.src);
  const want = wordsOf(u);
  const got = rc.unit(u.variable, 'one', u.form || '-', '-');
  const okWords = lines.length > 0 && got === want;
  if (okWords) wordsOk++; else bad.push(`${u.variable} ${id}: code "${want}" (found at ${lines.join(', ') || 'nowhere'}), unit() "${got}"`);
  // the helper a sub stands for
  if (u.helper) { const f = defOf(u.helper.file, u.helper.call); const r = f(...u.helper.args); if (r !== '{first} and {second}') bad.push(`${id}: the helper gives "${r}"`); }
  // the render
  const c = CASES[id];
  let rend = 'words only (a piece of a statement)';
  if (c === undefined) bad.push(`${id}: no test case`);
  else {
    const expr = c.expr || (c.jsx ? '`' + u.src.replace(/\{/g, '${') + '`' : /^[`'"]/.test(u.src) ? u.src : null);
    const expr2 = expr || (u.src.startsWith('p.kind') ? u.src : null);
    if (expr2) {
      const env = c.env || {};
      const code = new Function(...Object.keys(env), `return (${expr2});`)(...Object.values(env));
      const filled = fill(got, c.values || {});
      const mine = c.glue ? c.glue(filled) : filled;
      if (code === mine) { renderOk++; rend = `render "${code}"`; } else bad.push(`${id}: the code renders "${code}", the unit filled "${mine}"`);
    } else renderSkipped++;
  }
  out.push(`${okWords ? 'ok ' : 'BAD'} ${u.variable} · one · ${u.form || '-'} · - = "${got}" · ${u.file.replace(/^Elementum_App\/src\//, '')}:${lines.join(', ')} · ${rend}`);
}
// 3. the content file against main's
const main = JSON.parse(git('show', 'origin/main:Elementum_App/src/content/reading-content.json'));
const leaves = (o, p = [], acc = []) => { if (typeof o === 'string') acc.push([p.join(' > '), o]); else for (const [k, x] of Object.entries(o || {})) leaves(x, [...p, k], acc); return acc; };
const before = new Map(leaves(main.variables)); const after = new Map(leaves(data.variables));
let changed = 0; let gone = 0; const added = [];
for (const [k, t] of before) { if (!after.has(k)) gone++; else if (after.get(k) !== t) changed++; }
for (const k of after.keys()) if (!before.has(k)) added.push(k);
const specKeys = new Set(UNITS.map((u) => [u.variable, '-', 'one', u.form || '-', '-'].join(' > ')));
const addedNotSpec = added.filter((k) => !specKeys.has(k));
const bag = (vars) => { const m = {}; for (const [k, t] of leaves(vars)) { const v = k.split(' > ')[0]; (m[v] ||= []).push(t); } for (const v in m) m[v].sort(); return m; };
const bm = bag(main.variables); const ba = bag(data.variables);
const bagDiff = Object.keys(bm).filter((v) => JSON.stringify(bm[v]) !== JSON.stringify(ba[v]));
out.push('');
out.push(`units: ${UNITS.length} in the spec, ${wordsOk} read back with unit() equal to the code words, ${renderOk} rendered by the code's own expression equal to fill(unit), ${renderSkipped} words only`);
out.push(`content file: main ${main.counts.units} units of ${main.counts.variables} variables, now ${data.counts.units} of ${data.counts.variables}. Main's units changed ${changed}, removed ${gone}. Added ${added.length}, of them not in the spec ${addedNotSpec.length}. Variables whose bag of words differs from main's: ${bagDiff.length}. out_of_reach equal: ${JSON.stringify(main.out_of_reach) === JSON.stringify(data.out_of_reach)}`);
out.push(`differences: ${bad.length + changed + gone + addedNotSpec.length + bagDiff.length + appDiff.length}`);
for (const b of bad) out.push(`BAD ${b}`);
console.log(out.join('\n'));
process.exit(bad.length + changed + gone + addedNotSpec.length + bagDiff.length + appDiff.length ? 1 : 0);
