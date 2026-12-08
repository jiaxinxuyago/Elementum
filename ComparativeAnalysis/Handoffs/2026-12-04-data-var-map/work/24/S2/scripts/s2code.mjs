// B26 S2: the words of the ten S2 variables, read from the app code at their exact place.
// Never retyped: every word comes out of the source text by evaluating the code's own expression.
//   patterns(root)  -> { 'code.x.y': { file, key, forms: { form: pattern } } }   the station words, with {tokens}
//   code(root)      -> the code's own functions, for the proof (real values in, the app's words out)
// root: the worktree (the folder that holds Elementum_App).
import fs from 'node:fs';
import path from 'node:path';

const SRC = (root, f) => fs.readFileSync(path.join(root, 'Elementum_App/src', f), 'utf8');

// the text from the one place `start` occurs up to the first `end` after it (end not included)
function cut(src, start, end, { from = 0, count = 1, nth = 0 } = {}) {
  const at = [];
  for (let i = src.indexOf(start, from); i >= 0; i = src.indexOf(start, i + 1)) at.push(i);
  if (at.length !== count) throw new Error(`"${start}" occurs ${at.length} times, expected ${count}`);
  const i = at[nth] + start.length;
  const j = src.indexOf(end, i);
  if (j < 0) throw new Error(`no "${end}" after "${start}"`);
  return src.slice(i, j);
}
// evaluate a JavaScript expression of the app with the names given
const run = (expr, scope) => new Function(...Object.keys(scope), `return (${expr});`)(...Object.values(scope));
// JSX children text -> a template literal of the same words
const jsxText = (t) => '`' + t.replace(/\{/g, '${') + '`';

export function snippets(root) {
  const d = SRC(root, 'components/reading/depthResolve.js');
  const c = SRC(root, 'components/reading/chaptersResolve.js');
  const v = SRC(root, 'components/journey/ChaptersViews.jsx');
  const lockA = cut(v, 'what={', '} onUpgrade', { count: 2, nth: 0 });
  const lockB = cut(v, 'what={', '} onUpgrade', { count: 2, nth: 1 });
  return {
    // depthResolve.js helpers
    NUMW: cut(d, 'const NUMW = ', ';\n'),
    anD: cut(d, 'const an = ', ';\n'),
    pl: cut(d, 'const pl = ', ';\n'),
    starsClaim: cut(d, 'const claim = `${NUMW', ';\n').replace(/^/, '`${NUMW'),
    shareWords: cut(d, 'const shareWords = ', ';\n'),
    WHEN: cut(d, 'const WHEN = ', ';\n'),
    rescueLabel: cut(d, 'label: rescueDecs.length ? ', ',\n').replace(/^/, 'rescueDecs.length ? '),
    missingTag: cut(d, 'const tag = ', ';\n'),
    // chaptersResolve.js
    anC: cut(c, 'const an = ', ';\n'),
    CHAPTER: cut(c, 'const CHAPTER = ', ';\n'),
    decadeLabel: cut(c, "label: `${dt === 'now' ? 'Now · ' : ''}", ',\n').replace(/^/, "`${dt === 'now' ? 'Now · ' : ''}"),
    brings: cut(c, 'brings: first ? ', ' };\n').replace(/^/, 'first ? '),
    chaptersClaim: cut(c, 'const claim = `You are in your ', ';\n').replace(/^/, '`You are in your '),
    // ChaptersViews.jsx
    anV: cut(v, 'const an = ', ';\n'),
    newDecade: jsxText(cut(v, '<span className="lc-newdec">', '</span>')),
    yearHead: jsxText(cut(cut(v, '<div className="lc-yh">', '</div>'), '<b>', '</b>')),
    yearSmall: jsxText(cut(cut(v, '<div className="lc-yh">', '</div>'), '<small>', '</small>')),
    lockA, lockB,
  };
}

// the string and template literals of an expression, in order (no nesting inside ${} other than plain names)
function literals(expr) {
  const out = [];
  for (let i = 0; i < expr.length; i++) {
    const q = expr[i];
    if (q !== "'" && q !== '`') continue;
    let j = i + 1; let depth = 0;
    for (; j < expr.length; j++) {
      if (expr[j] === '\\') { j++; continue; }
      if (q === '`' && expr[j] === '$' && expr[j + 1] === '{') { depth++; j++; continue; }
      if (q === '`' && depth && expr[j] === '}') { depth--; continue; }
      if (!depth && expr[j] === q) break;
    }
    out.push(expr.slice(i, j + 1));
    i = j;
  }
  return out;
}

export function code(root) {
  const s = snippets(root);
  const NUMW = run(s.NUMW, {});
  const anD = run(s.anD, {});
  const pl = run(s.pl, {});
  const anC = run(s.anC, {});
  const anV = run(s.anV, {});
  const CHAPTER = run(s.CHAPTER, {});
  return {
    s, NUMW, anD, anC, anV, pl, CHAPTER,
    starsClaim: (n, helper) => run(s.starsClaim, { NUMW, n, pl, helper }),
    shareWords: run(s.shareWords, {}),
    WHEN: run(s.WHEN, {}),
    rescueLabel: (rescueDecs, persona) => run(s.rescueLabel, { rescueDecs, persona }),
    missingTag: ({ hu, seasonGods, g, persona, nowOrNext, age, decs }) => run(s.missingTag, { hu, seasonGods, g, persona, nowOrNext, age, decs }),
    decadeLabel: (dt, l) => run(s.decadeLabel, { dt, l, an: anC }),
    brings: (first, brings, decTense) => run(s.brings, { first, brings, decTense }),
    chaptersClaim: (gateNow, chNow, cur) => run(s.chaptersClaim, { CHAPTER, gateNow, chNow, cur, an: anC }),
    newDecade: (y) => run(s.newDecade, { y }),
    yearHead: (y) => run(s.yearHead, { y, an: anV }),
    yearSmall: (y) => run(s.yearSmall, { y }),
    lockA: (nowYear, L) => run(s.lockA, { nowYear, L, an: anV }),
    lockB: (nowYear, L) => run(s.lockB, { nowYear, L, an: anV }),
  };
}

// The station words: the code's expressions evaluated with each name bound to its {token}.
const T = (name) => `{${name}}`;
const tok = (name) => () => T(name); // a function of the app that returns a word, bound to its token
export function patterns(root) {
  const k = code(root);
  const { s, pl } = k;
  const D = 'TEMPLATED/tpl_depth.json';
  const C = 'TEMPLATED/tpl_chapters.json';
  const out = {};

  // depthResolve.js resolveStars claim: one guest or many (pl), with or without the helper clause
  const sc = (n, helper) => run(s.starsClaim, { NUMW: new Proxy([], { get: (_, p) => (p === 'length' ? 0 : T('Count')) }), n, pl, helper });
  out['code.depthResolve.stars_claim'] = { file: D, key: 'stars_claim', forms: { single: sc(1, false), many: sc(2, false), single_helper: sc(1, true), many_helper: sc(2, true) } };

  // resolveBlueprint rescue.label: the label alone, and the words of one decade (the code joins them with a middle dot)
  const rl = literals(s.rescueLabel);
  const decadeItem = literals(rl[0].slice(1, -1)).find((x) => x.includes('decade'));
  out['code.depthResolve.rescue_label'] = { file: D, key: 'rescue_label', forms: {
    label: run(s.rescueLabel, { rescueDecs: [], persona: tok('god') }),
    decade: run(decadeItem, { persona: tok('god'), l: { god: '', startYear: T('start_year'), endYear: T('end_year') } }),
  } };

  // resolveBlueprint missing[].label: seven clauses the code joins with a middle dot
  const ml = literals(s.missingTag).filter((x) => x !== "' · '");
  if (ml.length !== 7) throw new Error(`missing label: ${ml.length} clauses, expected 7`);
  const mScope = { persona: tok('god'), g: { god: '' }, nowOrNext: { startYear: T('start_year'), endYear: T('end_year') }, decs: [{ startYear: T('start_year'), endYear: T('end_year') }] };
  const mv = ml.map((x) => run(x, mScope));
  const mName = (w) => (/^not in your three known gates/.test(w) ? 'hour_unknown' : /^no \{god\}$/.test(w) ? 'no_god' : /season/.test(w) ? 'season' : /comes with your decade now/.test(w) ? 'decade_now' : /arrives with your decade/.test(w) ? 'decade_coming' : /is lived$/.test(w) ? 'decade_lived' : /^no decade of yours/.test(w) ? 'no_decade' : null);
  out['code.depthResolve.missing_label'] = { file: D, key: 'missing_label', forms: Object.fromEntries(mv.map((w) => { const n = mName(w); if (!n) throw new Error(`missing label: no name for "${w}"`); return [n, w]; })) };

  // shareWords: four phrases by the share of the leading elements
  out['code.depthResolve.shareWords'] = { file: D, key: 'share', forms: { from_72: k.shareWords(0.72), from_60: k.shareWords(0.6), from_50: k.shareWords(0.5), under_50: k.shareWords(0.49) } };

  // WHEN: seven phrases by which decades bring the protection (the code's keys, spaces as underscores)
  out['code.depthResolve.WHEN'] = { file: D, key: 'when', forms: Object.fromEntries(Object.entries(k.WHEN).map(([w, x]) => [w.replace(/ /g, '_'), x])) };

  // chaptersResolve.js resolveEnergyChapters claim: with or without the chapter's energy and the decade
  const cc = (energy, cur) => run(s.chaptersClaim, { CHAPTER: { G: T('chapter') }, gateNow: 'G', chNow: energy ? { energy: { el: T('el') } } : null, cur: cur ? { el: T('decade_el') } : null, an: tok('an') });
  out['code.chaptersResolve.claim'] = { file: C, key: 'claim', forms: { plain: cc(false, false), carrying: cc(true, false), decade: cc(false, true), carrying_decade: cc(true, true) } };

  // decades[].label: the line, and the line of the decade you are in (its article in small letters)
  const dl = (dt) => run(s.decadeLabel, { dt, an: () => 'a{an}', l: { el: T('el'), startAge: T('start_age'), endAge: T('end_age'), startYear: T('start_year') } }).replace('A{an}', T('An')).replace('a{an}', T('an'));
  out['code.chaptersResolve.decade_label'] = { file: C, key: 'decade_label', forms: { line: dl('lived'), now: dl('now') } };

  // ChaptersViews.jsx YearCard: the year head, the small line of the year you are in, and the new decade
  out['code.ChaptersViews.year_head'] = { file: C, key: 'year_head', forms: {
    head: run(s.yearHead, { y: { year: T('year'), el: T('el') }, an: tok('an') }),
    now: run(s.yearSmall, { y: { status: 'now', fn: T('fn') } }),
    new_decade: run(s.newDecade, { y: { newDecade: T('el') } }),
  } };

  // ChaptersPaper lock (the same words in EnergyChaptersPage)
  if (s.lockA !== s.lockB) throw new Error('the two lock lines of ChaptersViews.jsx differ');
  out['code.ChaptersViews.years_lock'] = { file: C, key: 'years_lock', forms: { '': run(s.lockB, { nowYear: { year: T('year'), el: T('el') }, an: tok('an'), L: { years: [{ year: T('last_year') }] } }) } };

  // manual.brings: the decade you are in, a decade to come, none
  out['code.chaptersResolve.brings'] = { file: C, key: 'brings', forms: {
    now: run(s.brings, { first: T('el'), brings: {}, decTense: () => 'now' }),
    coming: run(s.brings, { first: T('el'), brings: { startYear: T('year') }, decTense: () => 'coming' }),
    none: run(s.brings, { first: T('el'), brings: null, decTense: () => 'now' }),
  } };
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  console.log(JSON.stringify(patterns(path.resolve(process.argv[2] || '.')), null, 1));
}
