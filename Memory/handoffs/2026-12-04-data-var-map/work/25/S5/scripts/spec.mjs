// B26 S5: where each new station unit is read from in the app code.
// unitsOf(root) gives every unit. A unit names its code file and `src`, an exact piece of that file (or `pick`, a
// regex whose first group is the piece, so a long body is read from the file and never typed here). `subs` are exact
// replacements applied in order: a fill-in ${expr} or {expr} becomes {name}, a choice the code makes between typed
// phrases becomes the one this form holds. What is left, its outer quote marks taken off, is the unit. `wrap` puts
// the result inside an outer piece of the same file, at the place `at` (the condition body of the word sheet is the
// definition line, a space, then the remedy clause). `twin` names a second piece that must also be in the file and
// give the same words (the Refill clause has the same shape as the Channel clause).
import fs from 'node:fs';
import path from 'node:path';

export const JD = 'Elementum_App/src/components/journey/journeyData.js';
export const JS = 'Elementum_App/src/components/journey/JourneyStage.jsx';
export const RS = 'Elementum_App/src/components/journey/RunSequence.jsx';
export const V5 = 'Elementum_App/src/components/journey/V5Views.jsx';
export const CR = 'Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx';

const LIT = "('(?:[^'\\\\\\n]|\\\\.)*')"; // a single-quoted literal
const ages = "${dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1')}";
const periods = "{hits.map(([, l]) => l).join(', ').replace(/, ([^,]*)$/, ' and $1')}";
const returns = `${periods} {hits.length > 1 ? 'carry' : 'carries'} {name}. Open your Almanac.`;
const chapter = "${depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name.replace(/^The /, '') || ''}";
const condWrap = { src: '`${DEFLINE[cond]} ${remedy}`', subs: [['${DEFLINE[cond]}', '{defline}']], at: '${remedy}' };

export function unitsOf(root) {
  const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
  const U = [];
  const add = (u) => U.push(u);
  // ---- code.journeyData.words_sheet -> tpl_journey candidates.words_sheet
  const ws = { variable: 'code.journeyData.words_sheet', station: 'tpl_journey', key: 'words_sheet' };
  add({ ...ws, form: 'core', file: JD, pick: `const W_CORE = ${LIT};`, subs: [] });
  add({ ...ws, form: 'cond', file: JD, src: '`So ${APPR_LINE.Channel.verb.toLowerCase()} it: ${APPR_LINE.Channel.tail}`', subs: [['${APPR_LINE.Channel.verb.toLowerCase()}', '{remedy}'], ['${APPR_LINE.Channel.tail}', '{tail}']], wrap: condWrap,
    twin: { src: '`So ${APPR_LINE.Refill.verb.toLowerCase()} it: ${APPR_LINE.Refill.tail}`', subs: [['${APPR_LINE.Refill.verb.toLowerCase()}', '{remedy}'], ['${APPR_LINE.Refill.tail}', '{tail}']] } });
  add({ ...ws, form: 'cond_balanced', file: JD, src: '`Nothing to force; ${FOLD_VERDICT.Balanced}`', subs: [['${FOLD_VERDICT.Balanced}', '{balanced_line}']], wrap: condWrap });
  add({ ...ws, form: 'cat', file: JD, pick: `const W_CAT = ${LIT};`, subs: [] });
  add({ ...ws, form: 'fric', file: JD, pick: `const W_FRIC = ${LIT};`, subs: [] });
  for (const [k, label] of [['seat', 'Seat'], ['gate', 'Gate'], ['decade', 'Decade'], ['star', 'Star']]) {
    add({ ...ws, form: k, file: JS, pick: `  ${k}: \\{ label: '${label}', tint: 't-core', pill: 'core', icon: null, body: ${LIT} \\},`, subs: [] });
  }
  // ---- code.RunSequence.body_mind_line -> tpl_journey candidates.body_mind_line
  add({ variable: 'code.RunSequence.body_mind_line', station: 'tpl_journey', key: 'body_mind_line', form: null, file: RS, src: 'For you, Body is <b>{g.body}</b> and Mind is <b>{g.mind}</b>.', subs: [['<b>{g.body}</b>', '{body}'], ['<b>{g.mind}</b>', '{mind}']], jsx: true });
  // ---- code.journeyData.mechTitle -> tpl_journey candidates.mech_title
  const mt = { variable: 'code.journeyData.mechTitle', station: 'tpl_journey', key: 'mech_title', file: JD };
  add({ ...mt, form: 'core', src: "r.isCore ? 'The energy that is you' : ", subs: [["r.isCore ? '", ''], ["' : ", '']] });
  add({ ...mt, form: 'other', src: '`Why ${r.name} is your ${fnLabel}`', subs: [['${r.name}', '{element}'], ['${fnLabel}', '{function}']] });
  // ---- code.V5Views.AcrossChart -> tpl_journey candidates.across_chart
  const ac = { variable: 'code.V5Views.AcrossChart', station: 'tpl_journey', key: 'across_chart', file: V5 };
  add({ ...ac, form: 'decade_one', src: '`Your decade from ${dec[0].startAge} carries ${name}.`', subs: [['${dec[0].startAge}', '{age}'], ['${name}', '{element}']] });
  add({ ...ac, form: 'decade_many', src: `\`Your decades from ${ages} carry \${name}.\``, subs: [[ages, '{ages}'], ['${name}', '{element}']] });
  add({ ...ac, form: 'decade_one_aged', src: '`Your ten years from age ${dec[0].startAge} carry ${name}.`', subs: [['${dec[0].startAge}', '{age}'], ['${name}', '{element}']] });
  add({ ...ac, form: 'decade_many_aged', src: `\`Your decades from ages ${ages} carry \${name}.\``, subs: [[ages, '{ages}'], ['${name}', '{element}']] });
  add({ ...ac, form: 'returns_one', src: returns, subs: [[periods, '{periods}'], ["{hits.length > 1 ? 'carry' : 'carries'}", 'carries'], ['{name}', '{element}']], jsx: true });
  add({ ...ac, form: 'returns_many', src: returns, subs: [[periods, '{periods}'], ["{hits.length > 1 ? 'carry' : 'carries'}", 'carry'], ['{name}', '{element}']], jsx: true });
  for (const [k, t] of [['day', 'day'], ['month', 'month'], ['year', 'year']]) {
    add({ ...ac, form: `period_${k}`, pick: `(\\['${k}', ${LIT}, t\\.${t}\\])`, subs: [[`['${k}', '`, ''], [`', t.${t}]`, '']] });
  }
  // ---- code.JourneyStage.v5Next -> tpl_journey candidates.next_chapters
  add({ variable: 'code.JourneyStage.v5Next', station: 'tpl_journey', key: 'next_chapters', form: null, file: JS, src: `\`You are in your ${chapter}\``, subs: [[chapter, '{chapter}']] });

  // ---- code.ChartResonanceScreen.ROUNDS -> tpl_hour_finder candidates.rounds (3 questions, 4 answers each)
  // The ROUNDS table is read from the file: each q: literal is a question, each t: literal an answer. The tags stay
  // in code (they score the hours, keys of the engine, owner Q35).
  const cr = read(CR);
  const m = /const ROUNDS = \[\n([\s\S]*?)\n\];/.exec(cr);
  if (!m) throw new Error('ROUNDS is not in ChartResonanceScreen.jsx');
  let r = -1; let a = 0;
  for (const line of m[1].split('\n')) {
    const q = new RegExp(`^  \\{ q: ${LIT}, opts: \\[$`).exec(line);
    const t = new RegExp(`^    \\{ t: ${LIT}, tags: \\[`).exec(line);
    const rv = { variable: 'code.ChartResonanceScreen.ROUNDS', station: 'tpl_hour_finder', key: 'rounds', file: CR };
    if (q) { r++; a = 0; add({ ...rv, form: `${r + 1}.question`, path: [r, 'question'], src: line.trim(), subs: [['{ q: ', ''], [', opts: [', '']] }); }
    else if (t) { add({ ...rv, form: `${r + 1}.answers.${a + 1}`, path: [r, 'answers', a], src: `{ t: ${t[1]}, tags: [`, subs: [['{ t: ', ''], [', tags: [', '']] }); a++; }
  }
  // ---- code.ChartResonanceScreen.confNote -> tpl_hour_finder candidates.conf_note
  for (const k of ['high', 'moderate', 'approximate']) {
    add({ variable: 'code.ChartResonanceScreen.confNote', station: 'tpl_hour_finder', key: 'conf_note', form: k, file: CR, pick: `\\n    (${k}: ${LIT},)\\n`, subs: [[`${k}: `, ''], ["',", "'"]] });
  }
  // ---- code.ChartResonanceScreen.result_templates -> tpl_hour_finder candidates.result
  const rt = { variable: 'code.ChartResonanceScreen.result_templates', station: 'tpl_hour_finder', key: 'result', file: CR, jsx: true };
  add({ ...rt, form: 'runner', src: 'also resonant · {h.br} {DP2 ? h.win : h.animal}', subs: [['{h.br}', '{branch}'], ['{DP2 ? h.win : h.animal}', '{hour}']] });
  add({ ...rt, form: 'add', src: "Add this hour to my chart {result.confidence !== 'high' ? '(~)' : ''} →", subs: [["{result.confidence !== 'high' ? '(~)' : ''}", '{mark}']] });

  // resolve the picks into exact pieces
  for (const u of U) {
    if (!u.pick) continue;
    const x = new RegExp(u.pick).exec(read(u.file));
    if (!x) throw new Error(`${u.variable} ${u.form}: its pattern is not in ${u.file}`);
    u.src = x[1];
  }
  return U;
}

// what each fill-in stands for, by station key (written into the station's $provenance)
export const FILLS = {
  words_sheet: { defline: 'the definition line of the condition (CONDITION.defline, journeyData.js DEFLINE)', remedy: 'the remedy verb in small letters (REMEDY.term: channel or refill, APPR_LINE[].verb)', tail: 'the tail of the remedy (CONDITION.appr_tail, APPR_LINE[].tail)', balanced_line: 'the closing line of Balanced (CONDITION.fold_verdict, FOLD_VERDICT.Balanced)' },
  body_mind_line: { body: 'the name of the core element (the Body)', mind: 'the name of the element that feeds the core (the Mind)' },
  mech_title: { element: 'the element name of the energy', function: 'the function name of the energy (K2_FUNCTIONS[].label)' },
  across_chart: { age: 'the start age of the one decade that carries the energy', ages: 'the start ages of the decades that carry it, joined by ", " and the last by " and "', element: 'the element name', periods: 'the names of the periods of today that carry it (period_day, period_month, period_year), joined by ", " and the last by " and "' },
  next_chapters: { chapter: 'the name of the chapter the reader is in, less a leading "The " (code.positions.GATES)' },
  rounds: {},
  conf_note: {},
  result: { branch: 'the branch character of a runner hour', hour: 'the clock window of that hour under DP2, its animal name on the live build', mark: '"(~)" unless the outcome is high, else nothing' },
};

export function wordsOfPiece(src, subs, label) {
  let s = src;
  for (const [a, b] of subs) {
    if (!s.includes(a)) throw new Error(`${label}: "${a}" is not in its source piece`);
    s = s.split(a).join(b);
  }
  if (/^([`'"]).*\1$/s.test(s)) s = s.slice(1, -1);
  if (/\$\{|`|\\/.test(s)) throw new Error(`${label}: code left in "${s}"`);
  return s;
}
export function wordsOf(u) {
  const label = `${u.variable} ${u.form}`;
  let s = wordsOfPiece(u.src, u.subs, label);
  if (u.twin && wordsOfPiece(u.twin.src, u.twin.subs, label) !== s) throw new Error(`${label}: its twin piece gives other words`);
  if (u.wrap) {
    if (!u.wrap.src.includes(u.wrap.at)) throw new Error(`${label}: the wrap has no ${u.wrap.at}`);
    s = wordsOfPiece(u.wrap.src.split(u.wrap.at).join('\u0000'), u.wrap.subs, label).split('\u0000').join(s);
  }
  return s;
}
// the lines of the file where the source piece is found (1-based); [] when it is not there
export function linesOf(text, piece) {
  const out = []; let i = text.indexOf(piece);
  while (i >= 0) { out.push(text.slice(0, i).split('\n').length); i = text.indexOf(piece, i + 1); }
  return out;
}
