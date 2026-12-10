// frames.mjs <stack worktree> : the Almanac frames of G3 (J3) by values, which no builder's value proof covers.
// almanacWords.js of the stack is asked over the whole input space of each helper and held against the expression main's
// JSX typed at that place (copied here from main's source, the file and line beside each). Every piece list is joined,
// and for the lists the pieces themselves are compared with the text nodes the old JSX made.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const WT = path.resolve(process.argv[2]);
const W = await import(pathToFileURL(path.join(WT, 'Elementum_App/src/components/dashboard/almanac/almanacWords.js')).href);
const YS = await import(pathToFileURL(path.join(WT, 'Elementum_App/src/engine/almanac/yearSign.js')).href);
let n = 0, bad = 0; const eq = (what, a, b) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; if (bad <= 40) console.log(`  ✗ ${what}: main ${JSON.stringify(a)} | stack ${JSON.stringify(b)}`); } };
// an input no page can hand the helper (the engine gives levels 1 to 5, four cue states, and Behind is handed three keys): asked to show what a stray gives, counted apart
let strays = 0, strayDiff = 0; const strayLines = []; const stray = (what, a, b) => { strays++; if (JSON.stringify(a) !== JSON.stringify(b)) { strayDiff++; if (strayLines.length < 8) strayLines.push(`  stray ${what}: main ${JSON.stringify(a)} | stack ${JSON.stringify(b)}`); } };
const EL = ['Wood', 'Fire', 'Earth', 'Metal', 'Water']; const FN = ['Body', 'Mind', 'Expression', 'Action', 'Order'];
const DOM = ['Career', 'Wealth', 'Love', 'Family', 'Social', 'Health', 'Mind', 'Growth']; const DIR = ['quiet', 'open', 'tested', 'mixed'];
const OLD_CUE = { quiet: 'Quiet', open: 'Open', tested: 'Tested', mixed: 'Mixed' };                       // AlmanacViews.jsx:174 on main
for (const e of EL) { eq(`elWord ${e}`, e, W.elWord(e)); eq(`elWord ${e.toLowerCase()} (the word of a lower case key)`, e, W.elWord(e.toLowerCase())); }
for (const f of FN) eq(`fnWord ${f}`, f, W.fnWord(f));
for (const d of DOM) eq(`domainWord ${d}`, d, W.domainWord(d));
eq('CUE', OLD_CUE, { ...W.CUE });
// the energy row: AlmanacViews.jsx:279, 280 and 382, 383 on main. Old text nodes of <b>: e.el, then the string after it
for (const el of EL) for (const gel of EL) for (const ground of ['matches', 'feeds', 'drains']) {
  const e = { el, gel, ground };
  eq(`energyHead ${el}/${gel}/${ground}`, [el, ground === 'matches' ? `, over ${gel}` : ''].filter((s) => s !== ''), W.energyHead(e));
  eq(`energyUnder ${gel}`, [gel, ' underneath'], W.energyUnder(e));
}
for (const s of [-2, -1, 0, 1, 3]) eq(`energyDoes ${s}`, s > 0 ? 'you grow it' : s < 0 ? 'you release it' : 'you hold it even', W.energyDoes(s));
// the season line: AlmanacViews.jsx:391 and 483 on main. Old text nodes: the names, '. ', the sentence
for (const slots of [[], [{ el: 'Fire', state: 'met' }], [{ el: 'Fire', state: 'trace' }], [{ el: 'Fire', state: 'none' }], [{ el: 'Fire', state: 'none' }, { el: 'Water', state: 'met' }], [{ el: 'Wood', state: 'trace' }, { el: 'Earth', state: 'none' }], [{ el: 'Metal', state: 'none' }, { el: 'Earth', state: 'none' }]]) {
  const old = [slots.map((x) => x.el).join(' and '), '. ', slots.some((x) => x.state === 'met') ? 'This month brings it.' : slots.some((x) => x.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'];
  eq(`seasonMonthLine ${JSON.stringify(slots)} (the text)`, old.join(''), W.seasonMonthLine(slots).join(''));
  if (slots.length) eq(`seasonMonthLine ${JSON.stringify(slots)} (the text nodes)`, old, W.seasonMonthLine(slots));
}
// also touched and quiet: AlmanacViews.jsx:351, AlmanacMonthB1.jsx:141, AlmanacYearB2.jsx:315 on main
for (const names of [['Career'], ['Career', 'Love'], DOM]) { eq(`alsoTouched ${names}`, `Also touched: ${names.join(', ')}.`, W.alsoTouched(names)); eq(`quietParts ${names}`, `Quiet: ${names.join(', ')}.`, W.quietParts(names)); }
const WHO = { day: 'today', month: 'this month', year: 'this year' };                                    // AlmanacViews.jsx:330 on main
for (const h of ['day', 'month', 'year']) { eq(`whenWord ${h}`, WHO[h], W.whenWord(h)); eq(`allQuiet ${h}`, ['All eight parts of your life are quiet ', WHO[h], '.'], W.allQuiet(h)); }
eq('voidLine', 'A Void day: what starts today arrives late or light.', W.voidLine());                    // AlmanacViews.jsx:294, 403, AlmanacDayB1.jsx:251
// the condition head: AlmanacDayB1.jsx:311 and 371 on main
for (const [a, b] of [[3, 3], [5, 1], [4, 2]]) for (const [tl, ll] of [['Stamina', 'Focus'], ['Mood', 'Closeness']]) { const top = { level: a, label: tl }, low = { level: b, label: ll }; eq(`conditionHead ${a}/${b}`, top.level === low.level ? 'Even on every measure' : `${top.label} runs highest, ${low.label} lowest`, W.conditionHead(top, low)); }
// where the month lands: AlmanacMonthB1.jsx:44, 86 and 163 on main
const listJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
for (const lead of [[], ['Career'], ['Love', 'Mind'], ['Health', 'Wealth']]) { const old = lead.length ? `${listJoin(lead)} ${lead.length > 1 ? 'carry' : 'carries'} the most weight` : 'A quiet month in every part'; eq(`landHead ${lead}`, old, W.landHead(lead)); eq(`the tile label ${lead}`, `Where this month lands in your life. ${old}. Read each part`, `Where this month lands in your life. ${W.landHead(lead)}${W.landTail()}`); }
// the Advisor lock: AlmanacViews.jsx:557, AlmanacYearB2.jsx:140 on main
for (const y of ['the Fire Horse year', 'the Wood Snake year']) eq(`lockWholeYear ${y}`, `The whole of ${y}, with its turning points and its two signs, opens with Advisor.`, W.lockWholeYear(y));
// where a day measure stands: AlmanacDayB1.jsx:194 on main
const oldStand = (b) => (b.kind === 'style' ? (b.level < 3 ? `Leans ${b.ends[0]}` : b.level > 3 ? `Leans ${b.ends[1]}` : 'Between the two') : `${b.level} of 5`);
for (const kind of ['style', 'trait', undefined]) for (const level of [0, 1, 2, 3, 4, 5, 6, 2.5, undefined]) { const b = { kind, level, ends: ['inward', 'outward'] }; ([1, 2, 3, 4, 5].includes(level) ? eq : stray)(`stand ${kind} ${level}`, oldStand(b), W.standWord(b)); }
// the Codex door: AlmanacViews.jsx:331 and 369, 572, AlmanacDayB1.jsx:333, AlmanacYearB2.jsx:146 on main
const OLD_NOTE = { clashescombos: 'Clashes and combinations', voidbranch: 'Void days', fiveelements: 'The five elements', luckcycles: 'Decades and years' };
for (const k of ['clashescombos', 'voidbranch', 'fiveelements', 'luckcycles', 'tengods', 'energystates', undefined]) (['clashescombos', 'voidbranch', 'fiveelements', 'luckcycles'].includes(k) ? eq : stray)(`the note of Behind for ${k}`, OLD_NOTE[k] || 'How a chart is read', W.codexNote(k));
eq('the note of the day page door (tengods)', 'The ten gods', W.codexNote('tengods')); eq('codexDoorLabel', 'The terms, in the Codex', W.codexDoorLabel());
// the stroke's label: AlmanacViews.jsx:187, 346, AlmanacMonthB1.jsx:51, 135, AlmanacYearB2.jsx:53, 67 on main
for (const domain of DOM) for (const dir of [...DIR, 'zz']) for (const lvl of [0, 1, 2, 3]) { const r = { domain, dir, lvl }; const t = dir === 'zz' ? stray : eq; t(`cueLabel ${domain} ${dir} ${lvl}`, `${r.domain}: ${OLD_CUE[r.dir]}, weight ${r.lvl} of 3`, W.cueLabel(r)); t(`cueLabel bare ${dir} ${lvl}`, `${OLD_CUE[r.dir]}, weight ${r.lvl} of 3`, W.cueLabel(r, false)); }
eq('cueReadTail', '. Read it', W.cueReadTail());
// the year's name: yearResolve.js:73, 78, AlmanacYearB2.jsx:177, 344, 346 on main
const ANIMAL = { 子: 'Rat', 丑: 'Ox', 寅: 'Tiger', 卯: 'Rabbit', 辰: 'Dragon', 巳: 'Snake', 午: 'Horse', 未: 'Goat', 申: 'Monkey', 酉: 'Rooster', 戌: 'Dog', 亥: 'Pig' };   // yearSign.js:19 and AlmanacViews.jsx:302 on main
eq('YEAR_ANIMAL', ANIMAL, YS.YEAR_ANIMAL); eq('YEAR_ANIMAL_KEY', ANIMAL, YS.YEAR_ANIMAL_KEY);
for (const el of EL) for (const a of Object.values(ANIMAL)) { eq(`yearNameOf ${el} ${a}`, `The ${el} ${a} year`, W.yearNameOf(el, a)); eq(`yearNameParts ${el} ${a}`, `The ${el} ${a} year`, W.yearNameParts(el, a).join('')); eq(`yearUnwritten ${el} ${a}`, `The reading for the ${el} ${a} year is being written.`, W.yearUnwritten(el, a).join('')); }
for (const a of Object.values(ANIMAL)) eq(`theAnimal ${a}`, `The ${a}`, W.theAnimal(a));
// the relation row of the year page is a line of AlmanacYearB2.jsx itself (a JSX file node cannot load): the same call, made here
const { unit } = await import(pathToFileURL(path.join(WT, 'Elementum_App/src/content/readingContentLoader.js')).href);
for (const el of EL) for (const fn of FN) eq(`relationRow ${el} ${fn} (AlmanacYearB2.jsx:48, main :171, :216, :345)`, [el, ' is your ', fn], W.fillParts(unit('tpl_relation_row · pattern', 'one'), { El: W.elWord(el), Fn: W.fnWord(fn) }));
console.log(`${n} frames asked over inputs a page can hand them, ${bad} differ from the expression main typed`);
console.log(`${strays} stray inputs no page can hand them, ${strayDiff} give other words than main's expression (main prints the raw value, the stack prints nothing or keeps the fill-in). The first of them:`); for (const l of strayLines) console.log(l);
process.exit(bad ? 1 : 0);
