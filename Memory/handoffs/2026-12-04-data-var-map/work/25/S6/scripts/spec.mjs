// B26 S6: the words of the 14 variables, read from the app code (codeRead.mjs), never typed.
// spec(root) -> { files: { <station file under by_axis/json>: { key: value } }, prov: [{ file, field, variable, places, fills, note }], members }
import fs from 'node:fs';
import path from 'node:path';
import { codeRead } from './codeRead.mjs';

export const AXIS_JSON = 'Reading/Database/templates/by_axis/json';
export const F = {
  codex: '00_NAMED/CODEX_ENTRY/codex.json',
  stars: '00_NAMED/STAR/stars.json',
  stages: '00_NAMED/LIFE_STAGE/life_stages.json',
  day: '00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json',
  pair: '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json',
  thread: '00_NAMED/THREAD_STAND/thread_stands.json',
  lift: '00_NAMED/LIFT/lifts.json',
  tie: '00_NAMED/TIE/ties.json',
  level: '00_NAMED/LEVEL/levels.json',
};
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: ${JSON.stringify(a)} is not ${JSON.stringify(b)}`); };

export function spec(root) {
  const cr = codeRead(root);
  const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
  const members = (id) => axes.find((a) => a.id === id).members.map(String);
  const files = {}; const prov = [];
  const put = (file, key, value, variable, places, fills = {}, note = '') => { (files[file] ||= {})[key] = value; prov.push({ file, field: key, variable, places, fills, note }); };
  const at = (file, n) => `${file}:${cr.line(n)}`;

  // ---------------- the Codex (CodexScreen.jsx, AlmanacViews.jsx)
  const CX = 'components/dashboard/CodexScreen.jsx';
  const ENTRIES = cr.decl(CX, 'ENTRIES');
  const prop = (obj, k) => obj.properties.find((p) => p.key && (p.key.name === k || p.key.value === k));
  const entries = {}; const refs = {}; const keyToTitle = {}; const refPlaces = [];
  for (const o of ENTRIES.elements) {
    const v = cr.value(o);
    keyToTitle[v.key] = v.title;
    eq(v.body.length, 2, `${v.key} body`);
    entries[v.title] = { title: v.title, hanzi: v.hanzi, def: v.def, body: v.body };
    const fn = prop(o, 'ref').value;
    // the top-level template literals of the ref function
    const tpls = cr.find(CX, (n) => n.type === 'TemplateLiteral' && n.start >= fn.start && n.end <= fn.end);
    // inside a callback of its own (the counts of The Five Elements) a template is glue, not the line
    const inner = cr.find(CX, (n) => n.type === 'ArrowFunctionExpression' && n !== fn && n.start >= fn.start && n.end <= fn.end);
    const top = tpls.filter((t) => !tpls.some((u) => u !== t && u.start <= t.start && u.end >= t.end) && !inner.some((a) => a.start <= t.start && a.end >= t.end));
    if (!top.length) continue; // the Void entry: no line
    eq(top.length, 1, `${v.key} ref templates`);
    const t = top[0]; refPlaces.push(at(CX, t));
    const POL = "dm.polarity === 'yin' ? 'Yin' : 'Yang'";
    const S = {
      fourpillars: () => cr.render(t, Object.fromEntries(['year', 'month', 'day', 'hour'].flatMap((g) => [[`p.${g}.stem`, `{${g}_stem}`], [`p.${g}.branch`, `{${g}_branch}`]]))),
      daymaster: () => ({ band: cr.render(t, { 'dm.stem': '{stem}', [POL]: '{polarity}', 'dm.element': '{element}', "band ? `, ${band}` : ''": { path: [0], slots: { band: '{band}' } } }), no_band: cr.render(t, { 'dm.stem': '{stem}', [POL]: '{polarity}', 'dm.element': '{element}', "band ? `, ${band}` : ''": { path: [1] } }) }),
      fiveelements: () => ({ dominant: cr.render(t, { counts: '{counts}', "dom ? ` — ${dom} dominant.` : '.'": { path: [0], slots: { dom: '{dominant}' } } }), no_dominant: cr.render(t, { counts: '{counts}', "dom ? ` — ${dom} dominant.` : '.'": { path: [1] } }) }),
      tengods: () => cr.render(t, { "names.join(', ')": '{names}' }),
      luckcycles: () => cr.render(t, { 'd.element': '{element}', 'd.startAge': '{start}', 'd.endAge': '{end}' }),
      clashescombos: () => ({ many: cr.render(t, { n: '{number}', "n === 1 ? 'pattern' : 'patterns'": { path: [1] } }), one: cr.render(t, { n: '{number}', "n === 1 ? 'pattern' : 'patterns'": { path: [0] } }) }),
      yinyang: () => cr.render(t, { [POL]: '{polarity}', 'dm.element': '{element}' }),
    }[v.key];
    if (!S) throw new Error(`no rule for the ref of ${v.key}`);
    refs[v.title] = S();
  }
  eq(Object.keys(entries), members('CODEX_ENTRY'), 'codex entries in the order of the axis');
  put(F.codex, 'entries', entries, 'code.CodexScreen.ENTRIES', [at(CX, ENTRIES)], {}, 'title, hanzi (the sign), def (the definition) and body (two paragraphs) of each entry, as ENTRIES holds them. The entry key (fourpillars and the rest) and the tier stay in code.');
  put(F.codex, 'ref', refs, 'code.CodexScreen.ref', refPlaces,
    { year_stem: 'the stem of the year pillar', year_branch: 'its branch', month_stem: 'the stem of the month pillar', month_branch: 'its branch', day_stem: 'the stem of the day pillar', day_branch: 'its branch', hour_stem: 'the stem of the hour pillar', hour_branch: 'its branch', stem: 'the Day Master stem', polarity: 'Yin or Yang, as the code spells it', element: 'the element (of the Day Master, or of the current chapter)', band: 'the strength band, underscores as spaces', counts: 'each element and its count, joined by " · " in the order Metal, Wood, Water, Fire, Earth', dominant: 'the dominant element', names: 'the persona names on the year, month and hour stems, joined by ", "', start: 'the first age of the current chapter', end: 'its last age', number: 'the count of patterns between branches' },
    'A member with a choice holds one form for each: Day Master band and no_band (a chart with no band), The Five Elements dominant and no_dominant, Clashes & Combinations many and one (one pattern). Void & Empty Branch has no line (ref returns null). The code also returns no line when the chart lacks the part it reads.');
  const CN = 'components/dashboard/almanac/AlmanacViews.jsx';
  const cnNode = cr.decl(CN, 'CODEX_NOTE'); const cn = cr.value(cnNode);
  const notes = {};
  for (const t of members('CODEX_ENTRY')) { const k = Object.keys(keyToTitle).find((x) => keyToTitle[x] === t); if (k in cn) notes[t] = cn[k]; }
  eq(Object.keys(notes).length, Object.keys(cn).length, 'every CODEX_NOTE key is a Codex entry');
  put(F.codex, 'almanac_note', notes, 'code.AlmanacViews.CODEX_NOTE', [at(CN, cnNode)], {}, 'Keyed by the Codex entry (CODEX_NOTE keys it by the entry key: clashescombos, voidbranch, fiveelements, luckcycles).');

  // ---------------- the stars (engine/depth/stars.js, depthResolve.js)
  const SJ = 'engine/depth/stars.js'; const DR = 'components/reading/depthResolve.js';
  const starsN = cr.decl(SJ, 'STARS'); const dayN = cr.decl(SJ, 'DAY_PILLAR_STARS'); const nameN = cr.decl(DR, 'STAR_NAME'); const glossN = cr.decl(DR, 'STAR_GLOSS');
  const byId = {};
  for (const s of [...cr.value(starsN), ...cr.value(dayN)]) byId[s.id] = { en: s.en, zh: s.zh };
  for (const [id, [en, zh]] of Object.entries(cr.value(nameN))) byId[id] = { en, zh };
  const glossV = cr.value(glossN);
  const names = {}; const gloss = {};
  for (const m of members('STAR')) { if (!byId[m]) throw new Error(`no name for star ${m}`); names[m] = byId[m]; gloss[m] = glossV[m]; if (typeof gloss[m] !== 'string') throw new Error(`no gloss for ${m}`); }
  eq(Object.keys(byId).sort(), members('STAR').sort(), 'stars');
  eq(Object.keys(glossV).sort(), members('STAR').sort(), 'star glosses');
  put(F.stars, 'gloss', gloss, 'code.depthResolve.STAR_GLOSS', [at(DR, glossN)]);
  put(F.stars, 'name', names, 'code.stars.STARS', [at(SJ, starsN), at(SJ, dayN), at(DR, nameN)], {}, 'en and zh of each star: STARS (17), DAY_PILLAR_STARS (kuigang) and STAR_NAME in depthResolve.js (kongwang, the Void). The engine keeps its ids, kind, base and tables (Q35).');

  // ---------------- the life stages (engine/dayMetrics.js)
  const DM = 'engine/dayMetrics.js';
  const stageN = cr.decl(DM, 'STAGE_EN'); const stageV = cr.value(stageN);
  eq(Object.keys(stageV), members('LIFE_STAGE'), 'stages in the order of the axis');
  put(F.stages, 'name_en', stageV, 'code.dayMetrics.STAGE_EN', [at(DM, stageN)], {}, 'The twelve stage keys stay in the engine (STAGES, STAGE_V, Q35). The station holds the English words.');

  // ---------------- the day measures (engine/dayMetrics.js)
  const daySeat = cr.value(cr.decl(DM, 'SEAT'));
  const TIE_EXPR = "TIE_WORD[t.kinds.find((k) => ['clash', 'bind'].includes(k)) || t.kinds[0]]";
  const dTie = cr.pick(cr.decl(DM, 'tieFact'), ['body', 0]);
  const dTieOf = (seat) => cr.render(dTie, { [TIE_EXPR]: '{tie}', 'SEAT[seat]': daySeat[seat] });
  const isTie = (n, seat) => n.type === 'CallExpression' && n.callee.name === 'tieFact' && n.arguments[0].value === seat;
  const lift = cr.decl(DM, 'liftFact'); const god = cr.decl(DM, 'godFact');
  const godS = { 'GOD_EN[god] || god': '{god_en}', god: '{god}' };
  const godText = cr.render(god, godS);
  const stageS = { dmEl: '{element}', 'STAGE_EN[stage]': '{stage_en}', stage: '{stage}' };
  const pairS = { stem: '{stem}', dm: '{dm}' };
  const A = (name) => cr.decl(DM, name);
  const drive = A('driveFacts'); const mood = A('moodFacts'); const stam = A('staminaFacts'); const close = A('closeFacts'); const mind = A('mindFacts');
  const R = (n, p, s = {}) => cr.render(cr.pick(n, p), s);
  const id = (n, name) => { if (n.type !== 'Identifier' || n.name !== name) throw new Error(`expected ${name}, found ${cr.src(n)}`); return n; };
  const must = (ok, what) => { if (!ok) throw new Error(what); };
  id(drive.elements[1], 'liftFact'); id(mood.elements[0], 'godFact'); must(isTie(mood.elements[1], 'day') && isTie(mood.elements[2], 'month'), 'mood ties');
  must(isTie(cr.pick(stam, [0, 0, 0]), 'day') && isTie(cr.pick(stam, [0, 0, 1]), 'month'), 'stamina ties');
  must(isTie(cr.pick(close, [0, 0]), 'day'), 'closeness tie'); id(close.elements[4], 'godFact');
  const godIn = { godFact: { node: god, slots: godS } };
  const dayFacts = {
    drive: { stage: R(drive, [0], stageS), lift_grows: R(lift, [0]), lift_weighs: R(lift, [1, 0]), lift_even: R(lift, [1, 1]), day_clash: R(drive, [2, 0]), void: R(drive, [3, 0]) },
    mood: { god: godText, tie_day: dTieOf('day'), tie_month: dTieOf('month'), stem_pairs: R(mood, [3, 0], pairS), stem_clashes: R(mood, [3, 1, 0], pairS), noble: R(mood, [4, 0]) },
    stamina: { tie_day: dTieOf('day'), tie_month: dTieOf('month'), day_calm: R(stam, [0, 1]),
      god_rests: R(stam, [1], { ...godIn, "bodyGod > 0 ? 'rests' : bodyGod < 0 ? 'draws on' : 'leaves alone'": { path: [0] }, 'ctx.condition': '{condition}' }),
      god_draws: R(stam, [1], { ...godIn, "bodyGod > 0 ? 'rests' : bodyGod < 0 ? 'draws on' : 'leaves alone'": { path: [1, 0] }, 'ctx.condition': '{condition}' }),
      god_leaves: R(stam, [1], { ...godIn, "bodyGod > 0 ? 'rests' : bodyGod < 0 ? 'draws on' : 'leaves alone'": { path: [1, 1] }, 'ctx.condition': '{condition}' }),
      stage: R(stam, [2], stageS), virtue: R(stam, [3, 0]) },
    closeness: { tie_day: dTieOf('day'), day_alone: R(close, [0, 1]), stem_pairs: R(close, [1, 0], pairS), peach: R(close, [2, 0]), phoenix: R(close, [3, 0]), god: godText },
    mind: { god_measured: R(mind, [0], { ...godIn, "MIND_SIDE[god] > 0 ? 'measured' : 'quick'": { path: [0] } }), god_quick: R(mind, [0], { ...godIn, "MIND_SIDE[god] > 0 ? 'measured' : 'quick'": { path: [1] } }),
      under_measured: R(mind, [1, 0]), under_quick: R(mind, [1, 1, 0]), under_mixed: R(mind, [1, 1, 1]), lean_measured: R(mind, [2, 0]), lean_quick: R(mind, [2, 1, 0]), scholar: R(mind, [3, 0]) },
  };
  eq(Object.keys(dayFacts), members('DAY_MEASURE'), 'day measures');
  const dayPlaces = [at(DM, cr.decl(DM, 'liftFact')), at(DM, god), at(DM, cr.decl(DM, 'tieFact')), at(DM, drive), at(DM, mood), at(DM, stam), at(DM, close), at(DM, mind)];
  put(F.day, 'facts', dayFacts, 'code.dayMetrics.facts', dayPlaces,
    { element: 'the Day Master element', stage_en: 'the English word of the stage (code.dayMetrics.STAGE_EN, LIFE_STAGE in life_stages.json)', stage: 'the stage in Chinese', god_en: 'the god of the day stem in the app\'s own name, lower-cased "the" (GOD_EN from FUNCTION_METRICS), or the Chinese name', god: 'the god in Chinese', tie: 'the verb of the tie (code.compatMetrics.TIE_WORD, the verb form in ties.json)', stem: 'the day\'s stem', dm: 'the Day Master stem', condition: 'the band the chart runs at (Overfueled, Balanced, Underfueled)' },
    'Frames, not the sentences: the engine fills them. tieFact (dayMetrics.js) is the frame of tie_day and tie_month, with SEAT[seat] read into it (Day, Month). godFact is the frame of god and the head of god_rests, god_draws, god_leaves, god_measured and god_quick. The engine keeps which frames a day shows and their order.');
  const dayBars = cr.pick(cr.find(DM, (n) => n.type === 'Property' && n.key.name === 'bars' && n.value.type === 'ArrayExpression')[0].value, []);
  const dayLabels = {};
  for (const e of dayBars.elements) {
    if (e.type === 'CallExpression') dayLabels[e.arguments[0].value] = { label: e.arguments[1].value };
    else { const v = cr.value(e); dayLabels[v.key] = { label: v.label, ...(v.ends ? { ends: v.ends } : {}) }; }
  }
  eq(Object.keys(dayLabels), members('DAY_MEASURE'), 'day labels');
  put(F.day, 'labels', dayLabels, 'code.dayMetrics.labels', [at(DM, dayBars)], {}, 'label of each measure, and the two ends of the one thread (mind). The keys (drive, closeness, mind) stay in the engine.');

  // ---------------- the pair measures (engine/compatMetrics.js)
  const CM = 'engine/compatMetrics.js';
  const pairSeat = cr.value(cr.decl(CM, 'SEAT'));
  const pTie = cr.pick(cr.decl(CM, 'tieFact'), ['body', 0]);
  const pTieOf = (seat) => cr.render(pTie, { [TIE_EXPR]: '{tie}', 'SEAT[seat]': pairSeat[seat] });
  const B = (name) => cr.decl(CM, name);
  const ease = B('easeFacts'); const team = B('teamFacts'); const spark = B('sparkFacts'); const pclose = B('closeFacts'); const stay = B('stayFacts'); const lead = B('leadFacts');
  must(isTie(ease.elements[1], 'year') && isTie(team.elements[1], 'month') && isTie(cr.pick(pclose, [0, 0]), 'day'), 'pair ties');
  const pairBars = cr.find(CM, (n) => n.type === 'VariableDeclarator' && n.id.name === 'bars')[0].init;
  const givesFacts = prop(pairBars.elements[5], 'facts').value;
  eq(cr.value(prop(pairBars.elements[5], 'key').value), 'gives', 'the gives bar');
  const NUM = { 'NUM[joins]': '{Number}', 'NUM[clashes]': '{Number}', nSeats: '{seats}' };
  const pairFacts = {
    chemistry: { stems_pair: R(spark, [0, 0], { 'U.day.stem': '{your_stem}', 'O.day.stem': '{their_stem}' }), element_checks: R(spark, [0, 1, 0]), polarity_opposite: R(spark, [1, 1]), peach: R(spark, [2, 0]), same_sign: R(spark, [3, 0]) },
    comfort: { same_element: R(ease, [0, 0]), element_feeds: R(ease, [0, 1, 0]), element_checks: R(ease, [0, 1, 1]), tie_year: pTieOf('year'), same_polarity: R(ease, [2, 0]) },
    trust: { tie_day: pTieOf('day'), day_alone: R(pclose, [0, 1]), stems_pair: R(pclose, [1, 0]), carries: R(pclose, [2, 0]) },
    growth: { carries: R(team, [0, 0]), carries_some: R(team, [0, 1, 0]), carries_little: R(team, [0, 1, 1]), tie_month: pTieOf('month'), element_feeds: R(team, [2, 0]) },
    lasting: {
      joins_one: R(stay, [0, 0], { ...NUM, "joins === 1 ? 'joins' : 'join'": { path: [0] } }), joins_many: R(stay, [0, 0], { ...NUM, "joins === 1 ? 'joins' : 'join'": { path: [1] } }),
      clashes_one: R(stay, [0, 1, 0], { ...NUM, "clashes === 1 ? 'clashes' : 'clash'": { path: [0] } }), clashes_many: R(stay, [0, 1, 0], { ...NUM, "clashes === 1 ? 'clashes' : 'clash'": { path: [1] } }),
      seats_alone: R(stay, [0, 1, 1]), more_even_both: R(stay, [1, 0]), more_even_one: R(stay, [1, 1, 0]), lean_same: R(stay, [1, 1, 1]) },
    gives: { even: R(givesFacts, [0, 0]), you_carry: R(givesFacts, [0, 1, 0]), they_carry: R(givesFacts, [0, 1, 1]) },
    leads: { you_check: R(lead, [0, 0]), they_check: R(lead, [0, 1, 0]), fuel: R(lead, [1], { fuelU: '{your_share}', fuelO: '{their_share}' }), you_yang: R(lead, [2, 1, 0]), they_yang: R(lead, [2, 1, 1]) },
  };
  eq(Object.keys(pairFacts).sort(), members('PAIR_MEASURE').sort(), 'pair measures');
  const pairFactsOrdered = Object.fromEntries(members('PAIR_MEASURE').map((m) => [m, pairFacts[m]]));
  put(F.pair, 'facts', pairFactsOrdered, 'code.compatMetrics.facts', [at(CM, cr.decl(CM, 'tieFact')), at(CM, ease), at(CM, team), at(CM, spark), at(CM, pclose), at(CM, stay), at(CM, givesFacts), at(CM, lead)],
    { tie: 'the word of the tie (code.compatMetrics.TIE_WORD, the word form in ties.json)', your_stem: 'your Day stem', their_stem: 'their Day stem', Number: 'the count of seats, as a word with a capital (NUM: One to Four)', seats: 'the seats read, as a word (three, or four with both hours)', your_share: 'the share of your own element and its feeder in your chart, a whole number', their_share: 'the same in theirs' },
    'Frames, not the sentences: the engine fills them. tieFact (compatMetrics.js) is the frame of tie_year, tie_month and tie_day, with SEAT[seat] read into it (Year, Month, Day). The engine keeps which frames a pair shows and their order.');
  const pairLabels = {};
  for (const e of pairBars.elements) {
    if (e.type === 'CallExpression') pairLabels[e.arguments[0].value] = { label: e.arguments[1].value };
    else { const k = cr.value(prop(e, 'key').value); pairLabels[k] = { label: cr.value(prop(e, 'label').value), ends: cr.value(prop(e, 'ends').value) }; }
  }
  eq(Object.keys(pairLabels).sort(), members('PAIR_MEASURE').sort(), 'pair labels');
  put(F.pair, 'labels', Object.fromEntries(members('PAIR_MEASURE').map((m) => [m, pairLabels[m]])), 'code.compatMetrics.labels', [at(CM, pairBars)], {}, 'label of each measure, and the two ends of each thread (gives, leads). The keys stay in the engine.');

  // ---------------- a thread stand, the lift, the ties, the level
  const CB = 'components/dashboard/tabs/CompatB1.jsx';
  const whereN = cr.decl(CB, 'WHERE'); const whereV = cr.value(whereN);
  const where = {}; members('THREAD_STAND').forEach((m, i) => { eq(whereV[i + 1], m, 'WHERE'); where[m] = whereV[i + 1]; });
  put(F.thread, 'where', where, 'code.CompatB1.WHERE', [at(CB, whereN)], {}, 'WHERE[1] to WHERE[5], by the level of a thread. The code falls back to Even for a level it does not hold.');
  const AR = 'components/dashboard/almanac/almanacResolve.js'; const CH = 'components/reading/chaptersResolve.js';
  const liftN = cr.decl(AR, 'LIFT_WORD'); const liftV = cr.value(liftN); eq(cr.value(cr.decl(CH, 'LIFT_WORD')), liftV, 'the two LIFT_WORD copies');
  const word = {}; members('LIFT').forEach((m, i) => { eq(liftV[i], m, 'LIFT_WORD'); word[m] = liftV[i]; });
  put(F.lift, 'word', word, 'code.almanacResolve.LIFT_WORD', [at(AR, liftN), at(CH, cr.decl(CH, 'LIFT_WORD'))], {}, 'LIFT_WORD[0] to LIFT_WORD[4], by the step of the lift (liftOf in engine/almanac/index.js).');
  const tw = cr.decl(CM, 'TIE_WORD'); const tv = cr.decl(DM, 'TIE_WORD');
  const tieW = cr.value(tw); const tieV = cr.value(tv);
  eq(Object.keys(tieW), members('TIE'), 'TIE_WORD'); eq(Object.keys(tieV), members('TIE'), 'the verbs');
  put(F.tie, 'tie', Object.fromEntries(members('TIE').map((m) => [m, { word: tieW[m], verb: tieV[m] }])), 'code.compatMetrics.TIE_WORD', [at(CM, tw), at(DM, tv)], {}, 'word: compatMetrics.js TIE_WORD (Your Year branches bind). verb: dayMetrics.js TIE_WORD (Today\'s branch binds your Day branch). The tie keys stay in the engine (branchTie).');
  const MB = 'components/journey/MetricBars.jsx';
  const standN = cr.find(MB, (n) => n.type === 'ConditionalExpression' && cr.src(n).startsWith("b.kind === 'style' ? (b.level < 3 ? `Leans"));
  eq(standN.length, 1, 'the stand line of MetricBars');
  const st = standN[0];
  const stand = {};
  for (const m of members('LEVEL')) {
    const n = Number(m);
    stand[m] = { trait: cr.render(cr.pick(st, [1]), { 'b.level': m }), style: n < 3 ? cr.render(cr.pick(st, [0, 0]), { 'b.ends[0]': '{end}' }) : n > 3 ? cr.render(cr.pick(st, [0, 1, 0]), { 'b.ends[1]': '{end}' }) : cr.render(cr.pick(st, [0, 1, 1])) };
  }
  put(F.level, 'stand', stand, 'code.MetricBars.stand_words', [at(MB, st)], { end: 'the end of the thread it leans to: ends[0] below 3, ends[1] above 3 (labels in day_measures.json and pair_measures.json)' },
    'trait: a level measure, the level of 5. style: a thread, by its level (1 and 2 lean to the first end, 4 and 5 to the second, 3 is between). CompatB1.jsx says a thread with WHERE instead (thread_stands.json).');
  return { files, prov, members, cr };
}
