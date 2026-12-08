// B26 S5: write the code-held words of the S5 variables into two new station files, TEMPLATED/tpl_journey.json and
// TEMPLATED/tpl_hour_finder.json. node write-station.mjs <repo root> (the worktree).
// Every word is read from the app code through spec.mjs, never typed. Refuses to write over a file that holds other words.
import fs from 'node:fs';
import path from 'node:path';
import { unitsOf, FILLS, wordsOf, linesOf } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const ST = (n) => path.join(ROOT, `Reading/Database/templates/by_axis/json/TEMPLATED/${n}.json`);
const DATE = '2026-12-08';
const RULING = 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch S5 (work/21/PLAN.md). Read from the code by work/25/S5/scripts/write-station.mjs, never retyped.';
const LOCKED = 'The app still reads its code copy (the variable\'s source.also in Reading/Database/datamap/variables.json) until the B26 batch of its file switches the screen, so the words are read-only in the md until then.';
const HEAD = {
  tpl_journey: {
    $archetype: 'tpl_journey', axis: 'TEMPLATED', key: 'tpl_journey',
    canonical_name: 'The Reading tab: frames the app types in code',
    construct: 'Station-only words of the Reading tab that the app held only in code until B26 S5 (8 December 2026). words_sheet: the bodies of the word sheet (Core, the condition, Grow, Release, Seat, Gate, Decade, Star). body_mind_line: the Codex line of the Day Master reading. mech_title: the heading of an energy\'s mechanism page. across_chart: the lines of the across-your-chart box. next_chapters: the Life Chapters line of the next card. Fill-ins are {name} tokens, and the $provenance row of each key says what each one stands for.',
    candidate_note: `Copied from the app code by script, the words as the app holds them on ${DATE}. ${LOCKED} The batches: R7 (journeyData.js) and J1 (JourneyStage.jsx, RunSequence.jsx, V5Views.jsx).`,
    sources: [],
    status_note: 'LIVE',
  },
  tpl_hour_finder: {
    $archetype: 'tpl_hour_finder', axis: 'TEMPLATED', key: 'tpl_hour_finder',
    canonical_name: 'Finding your hour: the questions, the result note and the result frames',
    construct: 'Station-only words of the hour finder (ChartResonanceScreen.jsx), held only in code until B26 S5 (8 December 2026). rounds: the three questions in the order the app asks them, each with its four answers in the order shown. conf_note: how sure the result is (high, moderate, approximate). result: the runner chip and the add button. The tags of each answer, which score the twelve hours, stay in code as keys (owner Q35).',
    candidate_note: `Copied from the app code by script, the words as the app holds them on ${DATE}. ${LOCKED} The batch: J4 (ChartResonanceScreen.jsx).`,
    sources: [],
    status_note: 'LIVE',
  },
};
const NOTES = {
  words_sheet: 'Each form is the body of one word of the sheet, keyed as the code keys it: core, cat (Grow), fric (Release) in journeyData.js buildGlossary, seat, gate, decade, star in JourneyStage.jsx DEPTH_WORDS (shown with the depth sections). cond and cond_balanced are the body of the condition word: condGlossaryBody joins the definition line and the remedy clause with a space. cond is the clause of Overfueled (Channel) and Underfueled (Refill), cond_balanced the clause of Balanced. The labels of the words (Core, Grow, Release, Seat, Gate, Decade, Star) stay in code, fixed labels of the page.',
  body_mind_line: 'RunSequence.jsx draws the two names in bold (<b>).',
  mech_title: 'core: the core\'s own energy. other: any other energy.',
  across_chart: 'decade_one and decade_many: the live build. decade_one_aged and decade_many_aged: the same lines under DP2 (owner LCV2, 3 December 2026). returns_one and returns_many: one period of today, or more. period_day, period_month and period_year: the names the code joins into {periods}.',
  next_chapters: 'JourneyStage.jsx v5Next.chapters. V5Views.jsx:173 and DepthViews.jsx:135 draw the same words in JSX with the chapter name in bold, and add the decade after it.',
  rounds: 'One item a round, in the order asked: its question, then its answers in the order shown. Each answer in code carries tags that score the twelve hours. The tags stay in code.',
  conf_note: 'The form is the confidence the code works out from the margin between the two best hours (resolve).',
  result: 'runner: the chip of each of the next two hours. add: the button. Under DP2 {hour} is the clock window, on the live build the animal name.',
};
const units = unitsOf(ROOT);
const docs = new Map();
const where = {};
const text = new Map();
for (const u of units) {
  if (!text.has(u.file)) text.set(u.file, fs.readFileSync(path.join(ROOT, u.file), 'utf8'));
  const t = text.get(u.file);
  const lines = linesOf(t, u.src);
  if (!lines.length) throw new Error(`${u.variable} ${u.form}: its source piece is not in ${u.file}`);
  const more = [...(u.wrap ? linesOf(t, u.wrap.src) : []), ...(u.twin ? linesOf(t, u.twin.src) : [])];
  if ((u.wrap && !linesOf(t, u.wrap.src).length) || (u.twin && !linesOf(t, u.twin.src).length)) throw new Error(`${u.variable} ${u.form}: its wrap or twin piece is not in ${u.file}`);
  const words = wordsOf(u);
  if (!docs.has(u.station)) {
    if (fs.existsSync(ST(u.station))) throw new Error(`${u.station}.json exists: this script makes it new and never writes over it`);
    docs.set(u.station, { ...structuredClone(HEAD[u.station]), candidates: {}, $provenance: [] });
  }
  const doc = docs.get(u.station);
  const c = doc.candidates;
  if (u.path) {
    let o = (c[u.key] ||= []);
    for (let i = 0; i < u.path.length - 1; i++) { const k = u.path[i]; o[k] ??= typeof u.path[i + 1] === 'number' ? [] : {}; o = o[k]; }
    const last = u.path[u.path.length - 1];
    if (o[last] != null) throw new Error(`${u.key} ${u.form} twice`);
    o[last] = words;
  } else if (u.form == null) { if (c[u.key] != null) throw new Error(`${u.key} twice`); c[u.key] = words; }
  else { c[u.key] ||= {}; if (c[u.key][u.form] != null) throw new Error(`${u.key}.${u.form} twice`); c[u.key][u.form] = words; }
  const file = u.file.replace(/^Elementum_App\/src\//, '');
  if (!doc.sources.includes(`Elementum_App/src/${file}`)) doc.sources.push(`Elementum_App/src/${file}`);
  const w = (where[`${u.station}|${u.key}`] ||= { variable: u.variable, sites: new Map() });
  if (!w.sites.has(file)) w.sites.set(file, new Set());
  for (const n of [...lines, ...more]) w.sites.get(file).add(n);
}
for (const [st, doc] of docs) {
  for (const [k, w] of Object.entries(where)) {
    const [s, key] = k.split('|');
    if (s !== st) continue;
    doc.$provenance.push({
      field: key,
      variable: w.variable,
      adopted_from: `app code, the words as the app holds them on ${DATE}: ${[...w.sites].map(([f, l]) => `${f}:${[...l].sort((a, b) => a - b).join(', ')}`).join(' · ')}`,
      date: DATE,
      ruling: RULING,
      batch: 'B26 S5',
      fills: FILLS[key],
      note: NOTES[key],
    });
  }
  fs.writeFileSync(ST(st), JSON.stringify(doc, null, 2) + '\n');
  console.log(`${st}.json (new): ${Object.keys(doc.candidates).join(', ')}`);
}
console.log(`${units.length} units written`);
