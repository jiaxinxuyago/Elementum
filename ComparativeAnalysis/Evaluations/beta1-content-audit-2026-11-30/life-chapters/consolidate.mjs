// Life Chapters · Beta 1 content audit: consolidation (LEAD_BRIEF step 5).
//   node collect.mjs && node verify-tweaks.mjs && node consolidate.mjs   → findings.json, scores.json (adds the cuts), REPORT.md
// MAJORs are merged by hand below from the five reports (the auditor ids are kept). MINORs and TWEAKs are merged by
// station key. A TWEAK is kept only when verify-tweaks.mjs passed it; the others are downgraded to MINOR with the reason.
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const raw = JSON.parse(fs.readFileSync(HERE + 'findings-raw.json', 'utf8'));
const tw = JSON.parse(fs.readFileSync(HERE + 'tweaks-checked.json', 'utf8'));
const scores = JSON.parse(fs.readFileSync(HERE + 'scores.json', 'utf8'));
const mech = JSON.parse(fs.readFileSync(HERE + 'mechanical.json', 'utf8'));
const byId = Object.fromEntries(raw.map((r) => [r.id, r]));
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const keyOf = (k) => { const first = norm(k).split(/`|;/)[0].trim(); return /^(ENERGY|TEMPLATED)/.test(first) ? first : (/^tpl_/.test(first) ? 'TEMPLATED ' : 'ENERGY ') + first; };
const pagesOf = (ids) => [...new Set(ids.flatMap((i) => (byId[i].pages.match(/L\d{3}/g) || [])))].sort();

// ── the MAJORs: proposed owner rulings ──
const MAJOR = [
  { id: 'LC-B1', criterion: 'A1 tense and age (M9)', from: ['XR-001', 'XR-002', 'XR-003', 'G1-001', 'G2-001', 'G3-001', 'G4-001'],
    key: 'ENERGY * · decade.<dir>.now · chapter_domain.Career/Wealth/Love.* · favours.decade.* · TEMPLATED tpl_almanac · land.year.*.month/day/year',
    quote: '"with money to manage and a household that leans on it" (age 11, a decade of ages 3 to 12). "You stand straighter at work and among peers" (age 14). "once every bill has a name and a date" (age 12). "You leave a role or a team you have outgrown this year, by your choice or by theirs" (age 15). "You draw a partner or the household closer this year" (age 11).',
    problem: 'A reader under 16 gets a good under-16 chapter line and then adult text in every other part: the current decade, the Career, Wealth and Love domain lines, the favours chips and the Month- and Day-Gate landings. All 15 under-16 pages show it; their mean B is 2.60 and mean A1 2.20, against 3.37 and 3.59 for readers of 16 and over.',
    question: 'What does a reader under 16 see on Life Chapters?',
    options: ['A (recommended): the resolver hides Career, Wealth and Love lines and chips and the year landings for a reader under 16 now (code only, no new text), and the next writing batch adds 10 child "decade now" lines and 18 school-and-home landings (also used by Your Almanac).', 'B: Life Chapters is closed to readers under 16 (or under 18), with one plain line in its place. This is also a legal and product question: the audience is 18 to 35.', 'C: leave as it is.'] },
  { id: 'LC-B2', criterion: 'Prediction law, Pillar 3 (PL2), AM1, N1', from: ['XR-004', 'G1-002', 'G2-003', 'G3-002', 'G4-002'],
    key: 'TEMPLATED tpl_almanac · land.year.clash.month · clash.day · clash.year · clash.hour · bind.month · bind.year · frame.month · frame.day · frame.year',
    quote: '"You leave a role or a team you have outgrown this year, by your choice or by theirs, and take everything you learned there with you." "You change something at home this year, an address or the way the household runs". "You tie yourself to a workplace or a team this year, by contract or by loyalty, and its plans start to include you."',
    problem: 'The "You" spine of the humanized batch turned what a year brings to a gate into something the reader does in a named year, so five to nine base landing lines now state one dated event (leaving or losing a job, a house move, a signed contract). "By your choice or by theirs" forecasts a dismissal. All five auditors filed it; clash.day is on 53 of 111 pages and clash.month on 35. The `.late` twins do not have the fault. Your Almanac\'s Year page shows the same lines.',
    question: 'Rebuild the base landing lines so that they name a pressure and the reader\'s stance, never the event?',
    options: ['A (recommended): rebuild the nine base landings on the model of the `.late` set ("You meet a sharp change in your work or the part you play in the world this year, and let a settled place go one step at a time."). Nine lines, shared with Your Almanac.', 'B: rebuild only the two worst (clash.month, clash.day).', 'C: keep them.'] },
  { id: 'LC-B3', criterion: 'A1, a claim the chart cannot know (a partner)', from: ['XR-005', 'G2-002', 'G3-004', 'G4-004', 'G1-028'],
    key: 'ENERGY * · chapter.day.<dir>.lived and chapter.day.<dir>.now (15 of the 20 keys)',
    quote: '"A partner looked after you". "You and a partner kept the agreements you made". "A partner met you as an equal". "You live with duties, a partner with strong views and a household that runs to the clock." "A partner has been your sounding board".',
    problem: '"A partner" is the ruled word for the Day Gate (Q10), but in the past and present tense it is a statement that the reader has or had one. A single reader of 40, or a reader of 80 who never married, reads a false sentence about their own life. Four group auditors and the cross-reader filed it independently; G2 found one on 25 of 28 pages.',
    question: 'In lived and now Home Chapter lines, may the text state a partner as fact?',
    options: ['A (recommended): lived and now Day-Gate lines read the home and the people in it ("a partner or the people you live with", as the landing `land.year.bind.day` already does), and never make a partner the subject. Coming lines and the Love domain lines keep "a partner". About 15 units.', 'B: keep "a partner" as ruled (Q10) in every tense.'] },
  { id: 'LC-B4', criterion: 'AM1, N1, Pillar 3 (a result is not an energy), the last-sentence law', from: ['G1-004', 'G2-005', 'G3-003', 'G2-004', 'XR-022', 'G4-025'],
    key: 'ENERGY action · year.grow · year.grow.b · year.need · year.need.b · decade.grow.coming.a/b · decade.grow.late.* · chapter_domain.Wealth.grow; ENERGY expression · year.grow · year.grow.b; ENERGY body · year.core_under.b; ENERGY mind · year.grow · year.heavy · year.need.b',
    quote: '"your effort pays back promptly". "Each effort you make comes back to you as an offer, a payment or a plan that moves." "What you opened last year turns into steady gains as you keep more of each one." "You build the kind of security that lets you stop counting." "Your words and your work land where you aim them".',
    problem: 'The welcome lines, the Action ones most of all, say how the period pays off (payment, gains, security, respect). That is a forecast of a result, and a reader whose year did not pay reads it as flattery. In eight of the shared year lines the last sentence also has a thing as its subject (your thinking, a plan, each effort), against the ruled "You" spine. One line (`action · chapter_domain.Wealth.grow`) reads as investment advice with a promised return.',
    question: 'May a welcome (grow) line state what comes back to the reader?',
    options: ['A (recommended): a grow line says what the reader does with the energy and what it asks of them, and stops before the return (no "pays", "gains", "returns", "security" as a result). Rebuild about 16 units, and the gate checks the last sentence of year lines for a "you" subject. Shared with Your Almanac.', 'B: rebuild only the Action year lines (4) and the Wealth line.', 'C: keep them.'] },
  { id: 'LC-B5', criterion: 'Humanized test 1, the chapter-name ruling, F A and S3 A', from: ['G1-005', 'G2-006', 'G3-008', 'G4-003', 'XR-012', 'G3-010'],
    key: 'ENERGY <fn> · chapter_manual.grow and chapter_manual.release (9 of the 10 keys, all but ENERGY expression · chapter_manual.release)',
    quote: '"This chapter fills you with more of your own strength than a day uses up." "This chapter presses on you from outside." "This chapter rewards you for reaching." "This chapter wraps you in more thought and shelter than your chart can use."',
    problem: 'Nine of the ten WORKING WITH IT lines open with the chapter as the subject and the reader as its object, the form the chapter-name ruling fails, and none names its energy in the first sentence. The line is on every page with a current chapter. Four also repeat the domain line beside them, and the Body release manual tells the reader to spend the strength on hard work while the chapter line above names over-work as the cost.',
    question: 'Rebuild the nine manual lines with the reader as the subject?',
    options: ['A (recommended): rebuild the nine on the model of the one that passes ("You find your tongue and your appetite looser this chapter than your chart can use."): "you" as subject, the energy named, and what feeds or drains it, with no domain advice.', 'B: keep them; the label "Working with it" is taken to excuse the form.'] },
  { id: 'LC-B6', criterion: 'B (humanized tests 2, 4 and 6), A2', from: ['XR-008', 'G3-007', 'G4-005', 'G1-021', 'G1-022', 'G1-023', 'G1-024', 'G1-025', 'G1-026', 'G1-027'],
    key: 'TEMPLATED tpl_chapters · ground.* (all 20 keys)',
    quote: '"You put the Wood down and it comes back, because the Water underneath keeps feeding it." "You learned the shape of the Earth by heart, since the Earth below it pulled one way from top to bottom." "You had the Fire with work attached, because it spent its strength holding down the Metal below."',
    problem: 'Every UNDERNEATH line treats an element as an object the reader lifts, receives or puts down. None could be said to a friend or checked against a week, and with some elements filled in they read as a joke or as geography. They are the weakest prose on every page and appear two to four times a page. The open `.b` work sits on the same set: a ground or landing key appears more than once on 43 of 111 pages (37 pages a ground key, 6 a landing key), and the cross-reader counts 32 keys that need a `.b`, against the 56 on the open list.',
    question: 'Rebuild the ground lines before writing their `.b` variants?',
    options: ['A (recommended): rebuild the 20 ground lines on one rule (one clause on what the reader notices, one clause naming both elements and the locked relation word), and write the `.b` set in the same pass, sized at 32 keys: the 20 ground keys and the frame and punish landings, which are the only landings seen twice on a page.', 'B: write the 56 `.b` lines on the present model.', 'C: show the ground line only once a page (the current chapter and decade), with no new writing.'] },
  { id: 'LC-B7', criterion: 'C (compound readability)', from: ['XR-006', 'XR-007', 'XR-011', 'G1-006', 'G2-007', 'G2-008', 'G3-009'],
    key: 'ENERGY * · chapter_domain.* ("this chapter") · year.* ("a whole year", "a second year running") · decade.* ("you meet {el} as", "This decade" on a coming decade) · the release lines ("than your chart can use")',
    quote: '"this chapter" in 10 units on L013. "hands" 9 times on L077. "For a whole year you…" (17 of 17 first-year keys) and "For a second year running…" (15 of 17 `.b` keys). "than your chart can use" five times on L003. "This decade you face Fire as deadlines that stack up" on a decade 4 to 13 years away.',
    problem: 'Each line passes alone, but one composed page repeats the same tag, year frame, release clause and carry word many times. C is the lowest criterion in the section (mean 2.69). The first-sentence rule (F A, S3 A) and one carry family per function (POL A) produce it: writers met them with one frame per kind. Coming decades also open "This decade" in the present tense, the same words as the reader\'s current decade.',
    question: 'How is same-page repetition brought down?',
    options: ['A (recommended): one rewrite pass under a per-page gate (compose the 111 audit pages and refuse a third use of one carry noun or frame on a page): drop "this chapter" from the domain lines, vary the year openers, keep "This decade" for the current decade only, hold "meet {el} as" to one decade in four, and give each carry family four or five wordings. About 120 units; no meaning changes.', 'B: fix it in the layout instead, through the shorter page (N5 A), which shows fewer lines at once.', 'C: both, the layout first.'] },
  { id: 'LC-B8', criterion: 'A1 tense and age (M9)', from: ['G1-003', 'G2-010', 'G2-011', 'G3-013', 'G4-006', 'G4-007', 'G4-008', 'XR-018', 'G1-039', 'G1-040', 'G2-039', 'G3-014', 'G4-009'],
    key: 'ENERGY <fn> · decade.<dir>.lived.a (a lived decade that starts at 11 to 15) and decade.<dir>.early.a (a decade that runs to 18 or 19)',
    quote: '"the company of equals, colleagues and friends who matched your pace" (ages 11 to 20). "a boss or a set of rules that left you little say" (ages 11 to 20). "bills, offers and chances that all wanted a piece of your time" (ages 14 to 23). "When you were small" (a decade of ages 9 to 18).',
    problem: 'M9 gives the child line to a decade that starts at 10 or younger. A decade that starts at 11 to 15 takes the adult lived line and tells the reader about colleagues, a boss and bills in their school years, and a child line that opens "When you were small" covers a decade that runs to 18 or 19. Four auditors filed one side or the other.',
    question: 'What does a lived decade that starts at 11 to 15 read?',
    options: ['A (recommended): write a third lived form for decades that start at 11 to 15 (10 lines: school, friends, a first Saturday job at most), and take "When you were small" out of the three early lines that carry it.', 'B: reword the ten `lived.a` lines so that they fit any age from 11 (no colleagues, boss, bills or titles), with no new keys.', 'C: leave as it is.'] },
  { id: 'LC-B9', criterion: 'A2, humanized test 2', from: ['G3-005', 'G2-018', 'G2-040', 'G3-024', 'G3-031', 'G3-032'],
    key: 'ENERGY mind · chapter.day.grow.lived · year.grow · chapter.day.grow.coming · decade.grow.late.coming.b; ENERGY order · decade.grow.lived.b · chapter.day.grow.lived; TEMPLATED tpl_chapters · ground.matches.*',
    quote: '"you lived on Earth". "you rest under Fire". "You worked under Fire in these years". "you bring Fire, the energy of Mind, into a home". "bring Water to you this decade when they call by and stay for tea". "a home shaped by Fire".',
    problem: 'The element slot is filled into a phrase where the element\'s everyday meaning takes over, so the line reads as a joke or an alarm. The gate renders every unit with Metal and Earth only, so it never saw these. About 10 units on 17 pages of one group.',
    question: 'Add a gate rule that reads every unit with all five element names?',
    options: ['A (recommended): the gate refuses "on {el}", "under {el}", "the whole of the {el}", "bring {el}" and "shaped by {el}", and the ten units are reworded ("live with", "meet", "draw on", "take in"). Two are in the TWEAK list already.', 'B: fix the ten units and leave the gate.'] },
  { id: 'LC-B10', criterion: 'AM3, N3 A, M8', from: ['G3-006', 'G1-007', 'XR-023', 'G2-017', 'G4-013', 'G3-011'],
    key: 'ENERGY body · year.core_under; ENERGY body · chapter.*.release.* and decade.release.* (the amount clauses)',
    quote: '"a strength your chart runs short of". "pouring into a chart that already runs over with it". "though your chart already overflows with it". "for a chart already brimming with it".',
    problem: 'The Body year line for an Underfueled chart uses the lack wording N3 A removed ("runs short of"), so on several pages two energies read as scarce, which M8 keeps for one. The Body release lines state an amount ("overflows", "brimming", "runs over"). The gate applies AM3 to every function but Body, on purpose, since an Overfueled chart is by definition strong in its own element. One auditor reads the amounts as checkably wrong against a count of the chart\'s places, which is not how strength is judged (滴天髓 "衰旺": season and support, not a count).',
    question: 'Do the Body lines keep their amount words?',
    options: ['A (recommended): rewrite `body · year.core_under` with welcome words (N3 A, M8). The Body release lines keep an amount, held to one plain phrase ("more of your own energy than your chart needs"), since for Body the direction is the amount.', 'B: remove amount words from every Body line, as for the other four functions (about 12 units).', 'C: keep all as written.'] },
  { id: 'LC-B11', criterion: 'D2 (energy truth), POL A', from: ['XR-009', 'XR-010', 'XR-013', 'G1-032', 'G1-033', 'G4-024', 'G1-034', 'G4-029', 'G2-038', 'XR-014'],
    key: 'ENERGY expression/order/mind/body · chapter_domain.Career.release and 5 more ("one finished over several begun", 9 keys outside Action); 13 keys whose carry is "an hour alone" (Body, Expression, Order); 5 units with another function\'s carry',
    quote: '"you earn more trust by finishing one piece than by starting three" (Expression). "you earn more this chapter from one role done well than from several begun" (Action). "you work best this chapter with one commitment rather than several" (Order). "With an hour to yourself each morning" (Body). "after an hour of quiet each day" (Expression). "You kept an hour each evening for yourself" (Order).',
    problem: 'The five functions should read as five different forces. "One finished over several begun" serves all five, and the three Career release lines could swap labels unnoticed. The carry families of Body, Expression and Order all resolve to one act, an hour alone, often on a walk. Five units carry the reader with another function\'s family (saying no in an Order line, own pace in an Action line).',
    question: 'Tighten what each function owns?',
    options: ['A (recommended): "one finished over several" belongs to Action only; each carry family gets one act that only it owns (Body gives way to a person, Expression listens to a person, Order sets a pace or refuses a claim, Mind makes or mends a named thing); "hour", "walk" and "hands" are capped at one key in five. About 27 units, done in the same pass as LC-B7.', 'B: fix only the five units that use another function\'s carry.'] },
];

// ── MINOR and TWEAK, merged by key ──
const inMajor = new Set(MAJOR.flatMap((m) => m.from));
const under = (key, text) => /ground\./.test(key) ? 'LC-B6' : /land\.year\.(clash\.(month|day|year|hour)|bind\.(month|year)|frame\.(month|day|year))$/.test(key) ? 'LC-B2' : /chapter_manual/.test(key) ? 'LC-B5'
  : /(action · year\.(grow|need)|expression · year\.grow|body · year\.core_under\.b|chapter_domain\.Wealth\.grow)/.test(key) ? 'LC-B4' : /body · year\.core_under$/.test(key) ? 'LC-B10' : /chapter\.day\.\w+\.(lived|now)/.test(key) && /partner/i.test(text) ? 'LC-B3' : /decade\.\w+\.(lived|early)\.a$/.test(key) && /(age|small|school|11|12|13|14|15)/i.test(text) ? 'LC-B8' : '';
const okTweak = {}; for (const t of tw) if (t.ok && !okTweak[t.key]) okTweak[t.key] = t;
// the lead's own read of the passing TWEAKs: one is awkward and goes down to MINOR
const LEAD_DOWN = { 'ENERGY order · chapter_domain.Wealth.grow': 'the replacement reads "build on sums you count on", with "on" twice in five words' };
const findings = []; const dropped = [];
for (const m of MAJOR) findings.push({ id: m.id, severity: 'MAJOR', criterion: m.criterion, pages: pagesOf(m.from).join(', '), pageCount: pagesOf(m.from).length, key: m.key, quote: m.quote, problem: m.problem, fix: m.options[0], question: m.question, options: m.options, auditors: m.from });
let nt = 0;
for (const [key, t] of Object.entries(okTweak)) {
  const same = tw.filter((x) => x.key === key); const ids = same.map((x) => x.id);
  if (LEAD_DOWN[key]) { dropped.push({ ids, key, why: LEAD_DOWN[key], to: 'MINOR' }); continue; }
  findings.push({ id: `LC-T${String(++nt).padStart(2, '0')}`, severity: 'TWEAK', criterion: t.criterion, pages: pagesOf(ids).join(', '), pageCount: pagesOf(ids).length, key, quote: t.quote, problem: t.problem, old: t.old, fix: t.fix, auditors: ids, checked: 'quote verbatim in the station at this key; replacement passes the section gate (laws, budget, sentences, shared runs)', under: under(key, t.problem) });
}
const tweakKeys = new Set(findings.filter((f) => f.severity === 'TWEAK').map((f) => f.key));
const minors = {};
const addMinor = (key, r, note) => { (minors[key] ||= { rows: [], notes: [] }); minors[key].rows.push(r); if (note) minors[key].notes.push(note); };
for (const r of raw.filter((x) => x.severity === 'MINOR' && !inMajor.has(x.id))) addMinor(keyOf(r.key), r);
for (const t of tw) { if (tweakKeys.has(t.key)) continue; const why = LEAD_DOWN[t.key] || (t.ok ? '' : `filed as a TWEAK, downgraded: ${Array.isArray(t.checks.gate) ? 'the replacement fails the gate (' + t.checks.gate.map((g) => g.replace(/^.*?: /, '')).join('; ') + ')' : 'the check failed'}`);
  if (!LEAD_DOWN[t.key] && !dropped.some((d) => d.ids.includes(t.id))) dropped.push({ ids: [t.id], key: t.key, why, to: 'MINOR' });
  if (!inMajor.has(t.id)) addMinor(t.key, byId[t.id], why); else dropped[dropped.length - 1].to = 'MINOR, inside its MAJOR row'; }
const rank = (c) => (/A1|Prediction|AM1|Pillar|law|M5|M8|M9|N3|POL|hedge/i.test(c) ? 0 : /A2/.test(c) ? 1 : /D1|D2|A5|B\b|Humanized/i.test(c) ? 2 : 3);
const ml = Object.entries(minors).map(([key, v]) => { const ids = v.rows.map((r) => r.id); const first = v.rows[0];
  return { severity: 'MINOR', criterion: [...new Set(v.rows.map((r) => r.criterion))].join(' · '), pages: pagesOf(ids).join(', '), pageCount: pagesOf(ids).length, key, quote: first.quote, problem: first.problem, fix: first.fix, otherFixes: v.rows.slice(1).map((r) => ({ id: r.id, fix: r.fix })), auditors: ids, under: under(key, v.rows.map((r) => r.problem).join(' ')), note: [...new Set(v.notes)].join(' ') || undefined, alsoTweak: tweakKeys.has(key) || undefined }; })
  .sort((a, b) => rank(a.criterion) - rank(b.criterion) || b.auditors.length - a.auditors.length || b.pageCount - a.pageCount);
ml.forEach((m, i) => findings.push({ id: `LC-m${String(i + 1).padStart(2, '0')}`, ...m }));
fs.writeFileSync(HERE + 'findings.json', JSON.stringify(findings, null, 1));

// ── scores: the cuts ──
const M = mech.meta; const mean = (rows, k) => Math.round((rows.reduce((a, r) => a + r[k], 0) / rows.length) * 100) / 100;
const cut = (f) => { const o = {}; for (const p of scores.pages) (o[f(M[p.page])] ||= []).push(p); return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { pages: v.length, B: mean(v, 'B'), A1: mean(v, 'A1'), C: mean(v, 'C') }])); };
const adults = scores.pages.filter((p) => M[p.page].age >= 16);
scores.section.adults16plus = { pages: adults.length, mean: Object.fromEntries(['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D'].map((k) => [k, mean(adults, k)])), note: 'the like-for-like figure: the last audit had no page for a reader under 16' };
scores.cuts = { byAge: cut((m) => (m.age < 16 ? 'under 16' : m.age < 35 ? '16 to 34' : m.age < 48 ? '35 to 47' : m.age < 69 ? '48 to 68' : '69 to 80')), byCondition: cut((m) => m.condition), byHour: cut((m) => (m.hourUnknown ? 'hour unknown' : 'hour known')), byDayMaster: cut((m) => `${m.yang ? 'Yang' : 'Yin'} ${m.dmEl}`) };
scores.findings = { MAJOR: MAJOR.length, MINOR: ml.length, TWEAK: nt, rawFiled: raw.reduce((o, r) => ((o[r.severity] = (o[r.severity] || 0) + 1), o), {}) };
scores.repeatedLine = { pagesWithARepeatedKey: mech.repeats.pagesWithRepeat, ofPages: mech.repeats.pages, groundKeyPages: mech.repeats.byKind.ground.pages, landingKeyPages: mech.repeats.byKind['land.year'].pages, auditorsCounted: { G1: '11 of 28', G2: '15 of 28', G3: '9 of 28', G4: '8 of 27' }, crossReaderKeysNeedingB: 32, openListSize: 56 };
fs.writeFileSync(HERE + 'scores.json', JSON.stringify(scores, null, 1));
fs.writeFileSync(HERE + 'tweaks-dropped.json', JSON.stringify(dropped, null, 1));
console.log(scores.findings, 'adults B', scores.section.adults16plus.mean.B, 'dropped', dropped.length);
