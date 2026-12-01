# Writes REPORT.md from findings.json, scores.json and tweaks.json.   python3 report_build.py
import json, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
F = json.load(open(HERE + 'findings.json', encoding='utf8')); S = json.load(open(HERE + 'scores.json', encoding='utf8')); T = json.load(open(HERE + 'tweaks.json', encoding='utf8'))
by = {f['id']: f for f in F}
def cell(s): return str(s).replace('|', '/').replace('\n', ' ')
def pg(f): return f"{len(f['pages'])} pages" if len(f['pages']) > 5 else (', '.join(f['pages']) or 'see key')
C = collections.Counter(f['severity'] for f in F); m = S['section_mean']
R = []
R.append(f"""# Day Master section · Beta 1 content audit · report (2026-11-30, consolidated 2026-12-01)

Six sealed auditors read the section: five group auditors (six pages each, 30 pages, every Day Master in every condition) and one cross-reader over the 1,307 distinct units. They filed 328 findings. This report merges them with the lead's mechanical scan (18 findings) into **{C['MAJOR']} MAJOR, {C['MINOR']} MINOR and {C['TWEAK']} TWEAK**. Nothing in the content was changed and nothing was committed.

Files: `findings.json` (every consolidated finding, with the auditor ids merged into it), `scores.json`, `tweaks.json` (the {len(T)} verified replacements, machine-readable), and the six reports in `audit/`.

## 1 · Scores

| | Pages | A1 | A2 | A3 | A4 | A5 | **B** | C | D |
|---|---|---|---|---|---|---|---|---|---|
| **Day Master section, this audit** | {S['pages_scored']} | {m['A1']} | {m['A2']} | {m['A3']} | {m['A4']} | {m['A5']} | **{m['B']}** | {m['C']} | {m['D']} |
| Last score for the section | none | | | | | | none | | |

There is no earlier score: this is the first sealed audit of the section on its current text.

- **Mean B is {m['B']}** (4 is parity with The Pattern). {len(S['pages_below_4_on_B'])} of 30 pages are under 4 on B; the two at 4 are D006 and D016, both the Candle. No page reaches 4 on A1 except D024.
- **Accuracy is the weakest criterion (A1 {m['A1']})**, then compound readability (C {m['C']}). The reader as protagonist (A4 {m['A4']}) and voice (A5 {m['A5']}) are the strongest.
- The lowest pages: D014 (the Vine, Overfueled: B 2.5, A1 1.5), D009 and D018 (A1 2.0). All three are charts where the run tests and the element shares disagree.

| Group | Pages | A1 | A2 | A3 | A4 | A5 | B | C | D | MAJOR / MINOR / TWEAK filed |
|---|---|---|---|---|---|---|---|---|---|---|""")
names = {'group-GA': 'GA · Wood (甲 Oak, 乙 Vine)', 'group-GB': 'GB · Fire (丙 Sun, 丁 Candle)', 'group-GC': 'GC · Earth (戊 Mountain, 己 Field)', 'group-GD': 'GD · Metal (庚 Blade, 辛 Jewel)', 'group-GE': 'GE · Water (壬 Ocean, 癸 Rain)', 'cross': 'Cross-reader'}
AR = collections.Counter((r['src'], r['sev']) for r in json.load(open(HERE + 'audit_rows.json', encoding='utf8')))
for g, v in S['groups'].items():
    mm = v['mean']; f = {k: AR[(g, k)] for k in ('MAJOR', 'MINOR', 'TWEAK')}
    R.append(f"| {names[g]} | {v['pages'] or 'not scored'} | " + ' | '.join(str(mm.get(k, '')) for k in ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']) + f" | {f.get('MAJOR', 0)} / {f.get('MINOR', 0)} / {f.get('TWEAK', 0)} |")
R.append("\n| Mean B by condition | | Mean B by Day Master | |\n|---|---|---|---|")
conds = [(k.split(' · ')[1], v['mean']['B']) for k, v in S['by'].items() if k.startswith('condition')]; stems = [(k.split(' · ')[1], v['mean']['B']) for k, v in S['by'].items() if k.startswith('Day Master')]
R.append("| " + ' · '.join(f"{a} {b}" for a, b in conds) + " | | " + ' · '.join(f"{a} {b}" for a, b in sorted(stems, key=lambda x: '甲乙丙丁戊己庚辛壬癸'.index(x[0]))) + " | |")
R.append("\n**The cross-reader's scores** (1 to 5): true to the classical image · distinct from the other nine · the same person on every screen and band · Yin or Yang as the classics say.\n\n| Day Master | Image | Distinct | Same person | Yin / Yang | Verdict |\n|---|---|---|---|---|---|")
for d in S['cross_reader']['day_masters']: R.append(f"| {d['day_master']} | {d['true_to_classical_image']} | {d['distinct']} | {d['same_person']} | {d['yin_yang']} | {cell(d['verdict'])} |")
R.append("\n| Function | The same thing everywhere | Verdict |\n|---|---|---|")
for d in S['cross_reader']['functions']: R.append(f"| {d['function']} | {d['same_thing_everywhere']} | {cell(d['verdict'])} |")
R.append("""
## 2 · Three questions settled from the code (read only)

**1 · The fourth pillar on a no-hour page is the engine's, not the page builder's.** `calculateBaziChart` computes shares, strength tests and bonds from a null hour when `hourUnknown` is set, and still returns the hour pillar "for display" (`src/engine/calculator.js` lines 524 to 528, 566 and 651; ruling E3 A, 2026-10-22, BIZ_05 §7). Checked on D022 and D013 by running the engine both ways:
- **The shares do not count it.** D022: Water 9% with the hour unknown, 16% with the hour known; D013: Wood 45% against 49%.
- **The run tests do not count it.** The allies test returns `of: 2` on a no-hour chart (line 339, "two when the hour is unknown"). The words still say "three other signs", because "three" is fixed in `tpl_codex_tests · allies.pass` and `.fail` and `buildMergedModel` has no slot for the count.
- **The god pick does count it, and that is a bug.** `buildEnergyChart.js` line 59 calls `resolveElementFaces(El, stem, chart.pillars)` with the returned pillars, hour included. The ten-god weights for D022 and D013 are identical with the hour known and unknown. On D022 the Water energy leads with 偏印 (weight 2.4, from the unknown hour's 癸) where the three known pillars give 正印; on D013 Water is 0% "absent" and still carries a 正印 face from the hour branch. So on a no-hour chart the keywords, the edge and the K2 cell of an energy can come from a pillar the reader never gave. This confirms GA-010. (Finding DM-M12.)

**2a · Body at 0% "absent" for the reader's own element is intended engine design; the words on top of it are not.** `computeElementComposition` (`calculator.js` lines 166 to 195) sums the year, month and hour stems and the four branches; the day stem has no position weight (`POS_WEIGHTS`, line 150). `Operations/Development/DEV_01_Calculation_Engine.md` §3.2 says it in one line: "Day stem (the DM itself) is excluded from scoring." So the Body share is the core's element elsewhere in the chart, and at 0.5% or less `volumeOf` returns "absent" (`energyRoles.js` lines 22 to 30; tiers ruled R2, 2026-09-16). On D009, D012, D014 and D028 no other stem or branch carries the Day Master's element. No ruling covers what the page should say in that case: `in_you.Body.absent` ("You have none of it in your chart. You lean on others to steady you") was written as a general row. (Finding DM-M08.)

**2b · "3 of 7" gives Balanced or Underfueled by the Balanced guard, which is ruled.** A score of 3 or 4 maps to "moderate" (`calculator.js` line 354; ruling E2 A, 2026-10-22: "score 3 reads balanced"). `resolveBand` (`energyRoles.js` lines 32 to 50; owner R5, 2026-09-16, loosened 2026-09-17) keeps Balanced only when no non-core energy is dominant (40% or more). With one, a dominant feeder or peer makes the chart Overfueled and a dominant drainer or controller makes it Underfueled. D004 (Earth 50%, which Wood shapes) and D008 (Wood dominant, which shapes Earth) fall to Underfueled; D003 and the other 3-of-7 pages have no dominant energy and stay Balanced. The rule is intended. What is missing is a word of it on the Codex panel, whose score line reads the same on both. (Finding DM-M11.)

**3 · LM-02, the pair headline on the energy page cover.** `EnergyJourney.jsx` line 62 renders `<span>{r.head}</span>`. `JourneyStage.jsx` line 1025 passes `r={m.byEl[elScreen.el]}`, the journey model's row. No code sets `head` on that row: the only assignment is `journeyData.js` line 958, on the rows of `buildMergedModel`. Running the live resolvers on the golden chart gives `m.byEl.wood.head === undefined` and `merged.rows.wood.head === "Wood is shaped by the Blade"`. So the cover prints an empty span and then "· {caption}" (auditor GD saw the result on the page: "Earth is your Mind energy. · ore grows in the mountain"). Not looked at in a browser. (Finding DM-M19.)

## 3 · MAJOR · eight proposed owner rulings

Nothing here has been done. The 21 MAJOR findings fall under eight rulings; three more are engine or screen matters that need no ruling (section 4). Answer in codes; the first option is the recommendation.
""")
RUL = [
 ('DM-1', 'Below the rungs, the energy page ignores the amount', ['DM-M01', 'DM-M02', 'DM-M03', 'DM-M04', 'DM-M05', 'DM-M06', 'DM-M07'],
  'All six auditors named this as the main root cause. Ruling BR1 A made rung 5 agree with the amount. Everything under it is still keyed by pair or god alone: the remedy, the "in your chart" line, the function teaser, the edge and the state line in the middle band. So a reader is told "You have none of it" and, three rows down, that it "pours more in", "runs through your wealth" and needs releasing.',
  'Should every unit below the rungs either know the amount or say nothing about it?',
  ['**A (recommended).** Yes, as one rule, in two steps. Step 1, code only, before Beta 1: hide THE REMEDY on a thin or absent friction and THE EDGE on an absent energy, lead a thin edge as latent, drop absent energies from the ribbon\'s Release list, show no step line on a Balanced page. Step 2, words: move the "in your chart" line into the station and rewrite it (about 16 patterns); rewrite the 25 function teasers as manner, not amount; add the middle-band and Balanced bridges (about 14 lines in tpl_ladder); trim each step slot to one step. About 55 new or rewritten units, plus a trim pass.',
   '**B.** Step 1 only: the engine hides what contradicts. No rewriting; the teaser and the "in your chart" line stay as they are and are hidden on low amounts too.',
   '**C.** Full amount keying: two faces per pair for the teaser and a carry.present clause per pair and pole (about 115 units).']),
 ('DM-2', 'The reader\'s own element: 0% Body, and the condition told as an amount', ['DM-M08'],
  'The share leaves the Day Master stem out by design (section 2, 2a). The page then tells a Wood Day Master "You have none of it in your chart", and all 30 band paragraphs say "more Wood than a day uses" or "less Earth than the days ask" when the condition comes from season, root and allies. On 6 to 8 of 30 pages the two statements contradict each other.',
  'How should the page speak about the reader\'s own element?',
  ['**A (recommended).** Words only. The condition is always told as intake against spending, never as an amount of the element: one sentence changes in each of the 30 band paragraphs, plus the core "in your chart" line. `in_you.Body.absent` is rewritten to be true of a Day Master, and the Body share is labelled as what stands beside the Day Master. About 33 units; no engine change.',
   '**B.** The engine counts the Day Master stem in the shares. Every percentage on every chart moves, the golden files are re-blessed, and every section that reads the shares re-checks.',
   '**C.** Leave it.']),
 ('DM-3', 'Charts where the run and the shares disagree, and the rules the page does not tell', ['DM-M09', 'DM-M10', 'DM-M11'],
  'Four engine rules change what the page says and no line says why: the Balanced guard (3 of 7 is Balanced on one chart and Underfueled on another), the excess override (a dominant energy flips to Release on some surfaces and not on others), the uprooted root ("No Wood sits in the lower half" when it does), and the bonded ally. On charts flooded by Mind (D014: Water 84%) the type names a need that feeds the flood.',
  'Should the page tell the rule that decided, and should one source decide each energy\'s step?',
  ['**A (recommended).** Yes to both. Code: one source for the step, read by the pill, the ribbon, the screen 3 rows, the header and the "in your chart" line. Words: about 10 new lines in tpl_codex_tests and tpl_ladder (the guard\'s reason and its mirror, the uprooted root, the bonded ally, the season line by relation, two bridges for "feeds you, and there is too much of it"). The classical question (the need on an Overfueled, Mind-mode chart; whether a full three-branch frame changes the season test) goes to the engine owner as a separate review after Beta 1.',
   '**B.** A plus the engine change now: on an Overfueled, Mind-mode chart the need is the Action element, not Order (10 of the 50 types change their need, their Fuel and their "Start here").',
   '**C.** Words only, no code.']),
 ('DM-4', 'A reader with no birth hour', ['DM-M12'],
  'The engine reads three pillars for the shares and the tests, as ruled (E3 A). The words count "three other signs", and the god pick still reads the hour pillar (confirmed, section 2).',
  'Fix the god pick and the words for a no-hour chart?',
  ['**A (recommended).** Yes. Code: the god pick ignores the hour pillar when the hour is unknown (one call), and the allies line takes its count from the engine. Words: 3 lines (the two allies lines with a slot and a plain word for the other stems, and one line that the chart is read without a birth hour).',
   '**B.** Words only; the god pick is left for the engine owner.']),
 ('DM-5', 'The Yin layer is half built', ['DM-M13', 'DM-M14'],
  'Ruling CC1 A gave every Yin stem its own headline and story, and the auditors rate them the best work in the section. Below them the block shows the Yang twin: rung 1, the caption, many carry lines and remedy openers, and the 28 Yin turns are still in the older register.',
  'Finish the Yin layer?',
  ['**A (recommended).** Yes: every unit that names the core\'s object has a Yin face, or names neither. About 12 rung-1 overrides, 10 Yin captions (the caption needs a station home), a Yin relation and turn for 土_水 and 水_火, about 40 carry and remedy lines, and the 28 Yin turns rebuilt in the Yang shape. About 95 units.',
   '**B.** Neutralise instead: make the shared rows object-free ("a plant", "green growth") and drop the caption from Yin sheets. About 35 units; the 28 turns still need the rebuild.',
   '**C.** Leave it.']),
 ('DM-6', 'One person across the screens', ['DM-M15', 'DM-M16'],
  'The identity lines are one text for three conditions and the condition reading is one text for ten Day Masters. Seven band paragraphs deny the locked claims above them (the Underfueled Sun is written as the Candle), and about 10 of the 18 Overfueled and Underfueled gifts, costs and scenes deny a locked line or the band paragraph beside them.',
  'What rule keeps the Day Master the same person in every condition?',
  ['**A (recommended).** "A band changes the dose of the trait, never whether the trait shows", and "no line of the condition reading may state a behaviour a band paragraph of that condition denies". Rewrite the 7 band paragraphs named and about 10 condition lines so they hold for all ten; give the low Body rungs a stem override for 庚 and 辛. About 21 units. The locked lines stay.',
   '**B.** A, and the condition\'s gifts, costs and scenes get a set per element (90 lines), so "How am I running?" stops reading as one template.',
   '**C.** Leave it.']),
 ('DM-7', 'What "Body to grow" means', ['DM-M17'],
  'The ladder reads Body as standing on your own; the energy page\'s grow advice reads it as help from peers (比劫帮身). The same act, handing a task to someone, is the release step on one and the grow step on the other.',
  'Is Body self-reliance, or does it include the people beside you?',
  ['**A (recommended).** Self-reliance, with rest as its fuel. The same-element grow advice drops its hand-off lines (3 found, up to 5 cells).',
   '**B.** Body includes peers. `function_plain.Body`, `function_short.Body` and the Body rungs say so (about 8 lines), and the ladder\'s release step changes.']),
 ('DM-8', 'Locked and owner-ruled lines the auditors question', ['DM-M18'] + [f['id'] for f in F if f['id'].startswith('DM-L')],
  'Thirteen findings sit on lines that are locked or that the owner ruled word for word. They are listed in section 5, each with what the auditors propose. The one with the widest reach is the Balanced pair ("your five energies stay close to even", "Your chart is even."), which is false beside the percentages on the same card.',
  'For each row of section 5: keep, or change as proposed?',
  ['**A (recommended).** Change the factual ones: the Balanced pair (DM-M18), the Blade\'s edge line (DM-L01), the Vine\'s season (DM-L04), the two spellings (DM-L10), the colon (DM-L09), "heaviest in more of you" (DM-L11). Keep the rest as written and record the Vine\'s "luck" as an exemption.',
   '**B.** Keep every locked line; change only the Balanced pair and the spellings.',
   '**C.** Rule row by row.']),
]
for code, title, ids, why, q, opts in RUL:
    R.append(f"### {code} · {title}\n\n{why}\n\n**Question.** {q}\n\n" + '\n'.join(f"- {o}" for o in opts) + "\n\n**Findings under it.**\n")
    for i in ids:
        f = by[i]
        if i.startswith('DM-L'): continue
        R.append(f"- **{i}** ({cell(f['criterion'])}; {pg(f)}; filed by {', '.join(f['auditors'])}). {f['problem']}\n  - Example: {f['quote']}\n  - Fix and size: {f['fix']}")
    R.append('')
R.append("## 4 · (c) Engine and screen matters\n\nNo content edit fixes these. E1 to E5 are behind the rulings above; E6 to E9 need no owner ruling, only the coordinator or the engine owner.\n\n| # | What | Evidence | Where | Finding |\n|---|---|---|---|---|")
ENG = [
 ('E1', 'The god pick reads the hour pillar on a no-hour chart (bug)', 'Ten-god weights identical with the hour known and unknown on D022 and D013; D022 Water leads 偏印 from the unknown hour\'s 癸', '`buildEnergyChart.js` line 59 → `resolveElementFaces` / `getElementPolaritySplit`, given `chart.pillars`', 'DM-M12'),
 ('E2', 'The Body share leaves the Day Master stem out (intended, DEV_01 §3.2)', 'D009, D012, D014, D028: own element 0% "absent"', '`calculator.js` lines 150 and 166 to 195', 'DM-M08'),
 ('E3', 'The Balanced guard moves a middle score (intended, owner R5 and E2 A)', 'D004 and D008 are 3 of 7 and Underfueled; eight pages are 3 of 7 and Balanced', '`energyRoles.js` lines 32 to 50', 'DM-M11'),
 ('E4', 'Surfaces read the step from different sources when the excess override fires (owner R1)', 'D009 and D018: Grow on screen 3, Release on the pill and the ribbon, "Seek it" in the diag line', '`CONDITION_READING` rows and the diag line against `classifyEnergyRoles`', 'DM-M10'),
 ('E5', 'An uprooted root prints "No {Core} sits in the lower half"; a bonded stem counts as an ally unsaid; the allies count is a fixed "three"', 'D002 (卯 in the hour, clashed by 酉), D027 (辛 in 戌, clashed by 辰), D017 (甲 bonded with 己)', '`calculator.js` lines 322 to 345; `buildMergedModel` codex block', 'DM-M11, DM-M12'),
 ('E6', 'The "in your chart" line is written in the screen model', '12 patterns, on all 150 energy blocks', '`journeyData.js` lines 713 to 744', 'DM-M02'),
 ('E7', 'The energy page cover prints no pair headline', 'section 2, question 3', '`EnergyJourney.jsx` line 62; `JourneyStage.jsx` line 1025', 'DM-M19'),
 ('E8', 'Card 9 repeats card 8\'s last sentence', 'every Overfueled and Underfueled revelation', '`LadderViews.jsx`, the type card\'s "Start here"', 'DM-M20'),
 ('E9', '"Abundant" starts at the even share (20%), ruled R2', '"20% of your chart · abundant · You have more than enough."', '`energyRoles.js` line 22', 'DM-M21'),
 ('E10', 'Ruled text with no reader: the now line (20 clauses) and `tpl_rx_ribbon · clauses.start`', 'on no live screen', 'the sheet is a cover (`EJ_LIVE`)', 'DM-m901'),
 ('E11', 'The sheet caption has no station home', '10 lines in `src/content/cycles.js` (`CYCLE_IMAGE_LINES`), keyed by pair, no Yin form', 'needed for DM-5', 'DM-M13'),
 ('E12', 'For the engine owner, classical: the need on an Overfueled, Mind-mode chart; a full three-branch frame against the season test; the need for an Overfueled 辛 (穷通宝鉴 takes 壬 first)', 'D014, D018, D019', 'the type\'s need (`m.seek[0]`), `computeDMStrength`', 'DM-M09'),
]
for r in ENG: R.append('| ' + ' | '.join(cell(x) for x in r) + ' |')
R.append("\n## 5 · (b) Findings on locked or owner-ruled lines\n\nThe fix is the owner's in every row (ruling DM-8). None is in `tweaks.json`.\n\n| id | key | pages | quoted | what the auditors say | proposed | filed by |\n|---|---|---|---|---|---|---|")
f = by['DM-M18']; R.append(f"| DM-M18 (MAJOR) | `{cell(f['key'])}` | {pg(f)} | {cell(f['quote'])} | {cell(f['problem'])} | {cell(f['fix'])} | {', '.join(f['auditors'])} |")
for f in F:
    if f['id'].startswith('DM-L'): R.append(f"| {f['id']} | `{cell(f['key'])}` | {pg(f)} | {cell(f['quote'])} | {cell(f['problem'])} | {cell(f['fix'])} | {', '.join(f['auditors'])} |")
R.append("\nAlso ruled, and inside the MAJOR rulings rather than this list: the condition reading (Q1 to Q10, 2026-10-20; DM-6), the amount tiers (R2; E9), the Balanced guard (R5; E3), and the three \"What helps\" lines, whose punctuation is in the TWEAK list because the dash and semicolon law has no exemption.")
mi = [f for f in F if f['severity'] == 'MINOR' and not f['id'].startswith('DM-L')]
R.append(f"\n## 6 · MINOR · {len(mi)} local findings with rewrites, for one polish round\n\nMerged by unit. Where several auditors proposed different rewrites the first is shown and the others are in `findings.json` (`other_fixes`). Many of these units are also touched by a MAJOR ruling (the teasers by DM-1, the band paragraphs by DM-2 and DM-6, the Yin relation texts and turns by DM-5): rule those first, then polish what is left.\n\n| id | key | pages | quoted | what is wrong | rewrite | filed by |\n|---|---|---|---|---|---|---|")
for f in mi:
    key = f['key'] if len(f['key']) < 150 else f['key'][:140] + ' … (full list in findings.json)'
    R.append(f"| {f['id']} | `{cell(key)}` | {pg(f)} | {cell(f['quote'])[:300]} | {cell(f['problem'])}{' NOTE: ' + cell(f['note']) if f.get('note') else ''} | {cell(f['fix'])} | {', '.join(f['auditors'])} |")
R.append(f"\n## 7 · (a) TWEAK · {len(T)} exact replacements, verified against the station\n\nMachine-readable in `tweaks.json` as {{key, file, old, new}} (with the word-level changes and the auditor ids). For each one `tweaks_build.py` read the station text at the key now and checked: the quoted words are in it; the replacement passes the law patterns (a colon only in the ruled-colon fields); every slot is kept; the length stays within four words and inside the field's band; and the replacement changes only the words shown. None is landed. The station file is given; the code twin (`pairs.js`, `ladder.js`, `stemVariants.js`, `mergedReading.js`, `k2.js`) follows by the usual transcription.\n\n| id | key | pages | change (from → to) | why | filed by |\n|---|---|---|---|---|---|")
tid = {f['key']: f['id'] for f in F if f['severity'] == 'TWEAK'}
for t in T:
    ch = ' ; '.join(f"\"{c['from']}\" → \"{c['to']}\"" for c in t['changes'])
    R.append(f"| {tid[t['key']]} | `{t['key']}` | {len(by[tid[t['key']]]['pages'])} | {cell(ch)} | {cell(t.get('note', 'law or slip'))} | {', '.join(t['auditors'])} |")
dropped = json.load(open(HERE + 'tweaks_dropped.json', encoding='utf8')) if os.path.exists(HERE + 'tweaks_dropped.json') else []
R.append(f"""
**Dropped or downgraded by the lead's check.** The auditors filed 87 TWEAK rows on 54 units. {len(T)} replacements are verified above (a few are built from MINOR rows whose fix was exact). The rest:
- **Held for the owner, exact but locked (2):** "Travelers" in 戊's sign and "harbor" in 壬's sign (DM-L10).
- **Moved into a MAJOR (4):** the four TWEAKs on the "in your chart" line (GB-048 to GB-050, GC-018) are on text in code, not in the station, and that line is rebuilt under DM-1.
- **Downgraded to MINOR:** "usually" in three teasers (GA-049, GE-056, GE-057) is not on the hedge list; "results you can point to" (GA-047, GE-048), where two auditors and the cross-reader disagree; "finish" to "do" in `notice.Body.high` (GA-051), a word choice; `in_you.Body.abundant` as GC-046 wrote it ("even past"), superseded by the four-auditor form; the two "sometimes" in X-038 (庚 Balanced, 丁's Yin turn), where the frequency is the claim; and the two `reason` lines of the run tests (GB-060, X-040), where the auditors gave two different verbs and DM-3 rewrites the lines.
- **Chosen between variants:** for the Underfueled "What helps" line four auditors gave four wordings; "Intake is your engine, not a crutch." is the closest to the original. For the Balanced line the verified TWEAK only splits the sentence; four auditors also want "burn" and "equilibrium" gone ("What you take in and what you spend hold each other. Protect that balance."), which is a rewrite and is the owner's.
- The lead's own LM-07 (木_土 "tames"), downgraded on 30 November because the unit still carried a colon, is now a verified TWEAK with GA-039's text, which clears both.

## 8 · Systemic patterns

1. **The amount is ignored below the rungs. MAJOR (DM-1).** 23 remedy blocks on a thin or absent energy, 37 edge blocks on a thin or absent energy, 15 state lines saying "too little" or "too much" of "a fair amount", the "in your chart" line on all 150 blocks, about 40 teaser contradictions. Example, D014's Wood block in order: "You have none of it in your chart" · "more Wood than your chart can spend. The surplus is the friction" · "Borrow roots" · "With no outside line, you rarely stop."
2. **The page states two measures and does not relate them. MAJOR (DM-2, DM-3).** The condition comes from season, root and allies; the amounts come from shares. The band paragraphs tell the first as if it were the second. Example, D008: "There is less Earth in you than the days ask" beside "You have more than enough."
3. **The Yin layer stops at the story. MAJOR (DM-5).** Example, the Field: "Wood loosens the Field" over "roots hold the hillside"; the Vine: "You are a young tree under too much knife".
4. **Card 1 is the Overfueled person, and screen 3 is one text for ten people. MAJOR (DM-6).** Example: "You light up a gathering before you've said anything." against "you are quiet in a crowd"; "You say yes to the extra project." against "you say no to most openings".
5. **One frame printed many times on a page. Inside DM-1, MINOR elsewhere.** The edge frame (50 lines, up to five a page), the Balanced "in your chart" sentence (four a page), "rather than" in 14 of 25 teasers, "Borrow {{picture}}" three times on D014, one four-sentence skeleton under the 30 band paragraphs (all ten Overfueled ones open sentence 3 on "Because it keeps…").
6. **Too many steps, in seven verbs. Inside DM-1.** About thirty instructions on a Grow and Release page; Grow, Release, Keep, Seek, Ease off, Channel, Refill.
7. **One wound for four signs. Not MAJOR (the locked lines are the owner's).** 丙, 戊, 己 and, more lightly, 癸 each close on the giver nobody checks on; four Day Masters are introduced on card 1 with "before anyone asks".
8. **The laws. Not MAJOR.** 2 em dashes and 1 semicolon (the three "What helps" lines, on every page), 40 colons outside the ruled fields (21 cleared by verified TWEAKs, 10 in the code line, the rest in DM-m900 and DM-L09), 3 "tames", 3 "tend to", 2 "luck", 3 "you can" as a main verb. No italic, no banned word, no old function name, no forecast, dated event, named person, illness or sum of money in the section's own text.

## 9 · The best and the worst lines

**Best** (each named by at least one auditor as at or above The Pattern)
- `[STEM 乙 · yourNature_desc]` "People read your flexibility as softness, and you stopped correcting them a long time ago because it helps you." (GA)
- `[STEM 辛 · yourNature_desc]` "Your standard also follows you home and keeps running at night, and it tells you each time that the work is not quite done." (GD and the cross-reader)
- `[STEM_BAND 戊_open · yourNature_desc]` "On most days you look as solid as ever, and on some you feel like you are acting the part." (GC and the cross-reader: the model of an Underfueled paragraph, the same Mountain running short)
- `[PAIR 木_木 · story_yin]` "The Vine winds up the trunk of an old tree, and the borrowed height carries its leaves into open light." (the cross-reader: 藤萝系甲 itself, in 20 plain words)
- `[STEM_BAND 癸_open · yourNature_desc]` "You are rarely wrong about people and rarely pushy, and the bill is the times you spoke up a week late." (GE; the cross-reader would change only the cost noun)
- `[CONDITION overfueled · reading.scenes[2][1]]` "A friend asks for advice, and you hand over the whole plan. You find it hard when they take only half of it." (GA)
- `[TEMPLATED tpl_ladder · notice.Body.high]` "You finish alone what two people would finish faster." (GA)

**Worst**
- `[CONDITION balanced · reading.helps]` "Intake and burn hold each other; protect the equilibrium." Named weakest by four of the five group auditors: a semicolon, system nouns, nothing a person does, in the one slot that is for advice.
- `[code journeyData.js · diag]` "Your Water core is overfueled, and Metal pours more in. More fuel on a full fire is friction. Ease off Metal." (D021, Metal 0%.) Named weakest by four auditors.
- `[STEM_BAND 丙_open · yourNature_desc]` "You are the same sun on a closer setting, lighting one table instead of the whole street." It turns the Sun into the Candle (GB and the cross-reader).
- `[TEMPLATED tpl_ladder · bridge.low_release + try_bridged.Body.low_release]` on D014: "There is little here, and your chart runs easier with it small. Leave it that way. Let one contest go this week without stepping in." Said about the reader's own self, at 0%.
- `[PAIR 金_金 · carry.unrooted]` "Feed the self. Borrow ground and practice." (GD)
- `[PAIR 木_金 · mechanism.base]` "and so metal has its way with wood" (GA; fixed in the TWEAK list)

## 10 · For other sections

- **The function pages (K2).** The 50 `edge.lead` lines are one frame and are shown whatever the amount (DM-M04); the remedies shown here in part are that page's `function.advise_friction`. Several edges name health or money closely enough to check against the guardrails ("the savings that sit untouched until the bad month comes", "the pulse that stays slow while the day falls apart"; two gods share the "slow pulse" picture). A few edges are three undecoded images (`木_偏印` "the next you that slips in by a side door").
- **Domains.** The domain chips over an edge are shown on an energy the reader holds at 0%; the chip "Mind" is also a function name for a different element on the same page (D028).
- **Your Circle / compatibility.** "{{Bond}} is your closest match" and "Who completes your chart?" promise a ranking the 五合 pair alone does not give, with no reason shown; "even" sits one tile from "heaviest in".
- **The Codex and the birth chart.** "Sign" is the Day Master on the Day Master page and a stem in the run tests. No screen in this section tells a no-hour reader the chart is read on three pillars; if a chart view prints the fourth pillar (the engine returns it), it leans on an hour the reader did not give. One line on how a share is counted (the Day Master left out) belongs behind the tap on "How am I running?".
- **Your Almanac and Domains, if DM-1 rules the step words.** "Seek", "Ease off", "Channel" and "Refill" are likely shared with other sections' step lines.
- **The design session.** A Balanced album keeps the tile label "Start here" over "Keep all five as they are."; revelation card 1 carries about 80 words in eight lines, the longest card; the cover prints "energy. · caption" (a full stop, then a middle dot).
- **The station.** `tpl_type · mode.tames` and `mode.you_tame` still carry "tame" in the key name. `REA_16` §2c contradicts itself on `dm_mechanism` (one row says retired 2026-11-29, another says locked; the page shows it).

## 11 · Limits and what is not verified

- **The sample is 30 charts.** Counts of blocks and pages are counts on these pages, not rates across readers. Six auditors saw six pages each; no page was read by two group auditors, so page scores are one reader's judgement.
- **The scores are comparable to nothing yet.** There is no earlier score, and the mean B of 3.30 comes from five auditors whose group means run from 3.0 to 3.67.
- **Engine checks are read-only and narrow.** The no-hour god pick was confirmed on two charts by running the engine with the hour known and unknown. DM-M19 (the cover headline) is from code and a resolver run, not a browser. GD-015's uprooted root (D027) was checked by hand against the clash rule, not by a trace.
- **MINOR rewrites are the auditors' and are not checked** against budgets, the swap-gram law or the voice audit. Only the {len(T)} TWEAKs were machine-checked, and that check covers the laws and length, not sense: each was also read.
- **The 378 energy-page lines no sampled page shows** (`groups/raw-energy-lines.md`) were scanned for the laws by the cross-reader and read only in part.
- **The merge is by unit key.** Where auditors filed one problem under differently written keys, a duplicate may remain in the MINOR list.
""")
open(HERE + 'REPORT.md', 'w', encoding='utf8').write('\n'.join(R))
print(len('\n'.join(R)), 'chars')
