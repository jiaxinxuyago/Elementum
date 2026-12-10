PASS

# Phase 1A, second buddy check: the rebuilt census

Checker's own data and the code, 2026-12-04. No blocker. The four blockers of the first check are closed where it counts: no page and no on-screen slot is missing from the rebuilt census. What is left is wrong or thin labelling on fields the census does hold. Phase 2 binds every field by opening its code, so each of those is a note. The notes are below as a list for the three page builders. They must be read before any page is bound, because about 110 fields carry a class or a source that the code contradicts.

## How this was checked

- The slot comparison of the first check rerun against the rebuilt `fields_raw.json` on all 1,058 of my snapshots, plus the Day Master rewalk and the Advisor door walk (`qa/compare.py`, result in the scratchpad `qa1a/compare2-all.txt`).
- A new walk of the fallback year page on 2027-02-20: three charts (the reference chart, my fifth chart, and a seventh, 1973-02-09 21:00), Seeker and Advisor, 76 pages read to the end (`qa/qwalk4.mjs`).
- Every single `station` source tested against the station files (`qa/stcheck2.py`, `qa/stcheck2.json`), then the doubtful families read by hand.
- A fresh sample of 40 fields, none from the first sample, each with its code line opened (`qa/sample40.json`).
- The label tests rerun (`qa/permcheck2.txt`, `qa/labelcheck2.txt`).
- Code read for the days page, the pages added from code, and every in-place door.

Counts recounted from the files: 140 pages (reading 95, flow 20, catalogue 11, utility 8, art 6) and 4 obsolete ids. 3,359 fields (text 2,095, icon 622, image 336, mark 306). STATION 504, LABEL 922, DERIVED 338, CODE-BUILT 282, CODE-DRAWN 28, UNPROVEN 21. FIXED 762, VARIES 485, UNPROVEN 17. 482 fields with `station`, 22 with `station_candidates`, 0 with `station_hint`. 151 runs, 7,884 snapshots, 0 missed, 0 errors in `walk_log.txt`. All match the builder's report.

## 1. The four blockers, the ten should-fix items, the eleven corrections

Blockers:

- B1, the pages an Advisor door adds: done. 8 templates, 168 fields. All 54 slots my own door walk met are covered. `walk_log.txt` now shows the added pages walked.
- B2, the Year ids: done. 414 fields on the 13 `almanac.year*` ids (609 before), 0 foreign fields left. The fallback is 5 templates with 220 fields. My own walk of it met 55 slots, all covered. `almanac.year.old` is in `obsolete_pages`.
- B3, data classed LABEL: partly. All 25 named fields are reclassed, the add-a-person flow shows 5 to 8 values where it showed 1, the welcome screen shows 10 plates. On my walks 0 of 389 testable label slots now break. 38 fields still hold calendar or input data under LABEL (note 3).
- B4, wrong station key by rule: partly. All 44 named fields are fixed (measure names now `FUNCTION_METRICS.bars`, element, function and domain names now DERIVED with `vocab`). The pattern matcher makes a new error of the same kind on 22 fields (note 1).

Should-fix:

- S1 FIXED on composite and split marks: done. 25 composite figures are VARIES with `driven_by`. Yin and yang, the pip states and the bead's inline style are one field each.
- S2 marks, icons: partly. 248 of 306 marks carry `measure` or `driven_by`. 39 of the 58 without are the reader's progress bar. Some `measure` values are wrong (note 6). The seven compatibility measure icons have ids.
- S3 station text classed as code: partly, 4 of 5. The classical quote is still not STATION (note 2).
- S4 `frame`: done as documentation. The field note says it is a guess. It is still wrong on 2 of 5 sampled.
- S5 mixed slots: done. 647 fields over 228 slots carry `part_of`. Side effect in note 5.
- S6 `upgrade.welcome`: done. Four lines and the button.
- S7 `profile.auth`: done. 32 fields, 22 from code.
- S8 `component` and `file`: done. 11 pages checked, all name the page's own component.
- S9 section packing: done. 30 Almanac pages carry `sections_by_tier`.
- S10 legacy ids: done. 0 legacy fields, 4 ids in `obsolete_pages`.

Corrections: 1 done. 2 done. 3 partly (38 fields left). 4 partly (22 fields left). 5 partly (4 of 5). 6 done, with the limit that "unproven" counts charts and not dates. 7 partly (248 of 306). 8 done. 9 done, less one button (note 9). 10 done. 11 done.

## 2. Slot comparison

- Every area I walked: no on-screen slot without a field. The only lines my comparison prints are state classes (`i.on`, `button.on`) and my own walker's leftovers.
- The eight door pages: covered. Three slot and parent pairs differ in how a classless parent is named, none is a missing slot.
- The Year pages: no upgrade sheet string, no `yr-mantra`, no `main.al` field left. `span.yr-hex` on `almanac.year.energy.signs` is that page's own.
- The fallback pages: covered. 11 census fields I did not meet are wrappers and marks seen on few snapshots.
- Pages from code: `upgrade.ceremony` (seal by STEM, flood colour by ELEMENT, one line) and `profile.recovery` (9 strings) agree with the code. `app.error` lacks one button (note 9).
- Fields not on screen: none found.

## 3. The fresh sample of 40

- STATION 14: 13 have the true source. 1 is wrong: `codex.entry > p` "Generating: Wood feeds Fire..." is code text (`CodexScreen.jsx:59`), given `ELEMENT_PAIR.head_yin`.
- LABEL 8: 8 are labels.
- DERIVED 5: 5 right.
- CODE-BUILT 5: class right on 5. The `code` line is wrong on 2, `frame` wrong on 2.
- CODE-DRAWN 1: it is station text (`reading.dm.energies > i.dmr-chip` "Overprepared", `STEM/<stem>.json#shadows[].phrase`).
- VARIES 6 and FIXED 1: all right. `driven_by` is right on the 2 that carry it.

## 4. The four items the builder calls not done or partial

1. One `station` source proven by one family, the code line not read. It can put a wrong row in the map only if a page builder copies `station` without opening the code. 22 fields are wrong today (note 1). Phase 2's method closes it. Note. One limit: 342 fields give `src/App.jsx:191` as their code line and 56 give none (note 4), so "open the code line" fails there and the builder must read the page's component.
2. 58 marks with no measure name. 39 are progress bars, the rest are wrappers or children of a named mark. No slot is missing. Phase 2 names every measure from the code. Note.
3. 17 inline icons with a hash and no sprite id. All are fixed drawings: three share logos, the first run back arrows, two picker overlays, a brush stroke, the Google mark. None is chosen by an axis. Note.
4. `almanac.day.sits.days` seen on one chart. Its fields are complete against the code (section 5). Note.

None leaves a page or a slot out of the census.

## 5. `almanac.day.sits.days`

It is a real section and not a page of its own by design. `AlmanacDayB1.jsx:282`: at Advisor the Day reading holds a section with the key `ahead`, eyebrow "Days to plan around · the next five weeks", a list `div.al-list > button.al-li` of up to six loud days (`almanacResolve.js:158`), each with a date, an element dot and that day's headline. A tap opens that day. The section has no page start, so it sits under "Your week" (`almanac.day.sits.week`) when it fits and takes a page of its own when it does not. That happened once, on the balanced chart. At Seeker the same place shows one lock line, which the census holds. Nothing on it is left out: the date, the dot image, the dot icon and the headline are all on both ids. Phase 2 should bind it once, as a section of the Day reading at Advisor, and fold `almanac.day.sits.days` into the rows of `almanac.day.sits.week`.

## Notes for Phase 2 (read first)

1. Wrong `station` on 22 fields. Do not copy. The true sources:
   - The period headline, 9 fields: `almanac.day > div.al-hero > h1`, `almanac.month > div.al-hero > h1`, `almanac.hub > b.ahb-head` (two fields), `almanac.day.sits.week > button.al-li > span` (two), `almanac.day.sits.days > button.al-li > span`, `almanac.month.sits.behind > div.al-li > span` (two). Given `ELEMENT_PAIR.head` or `head_yin`. True: `headline()` in `components/dashboard/almanac/almanacResolve.js` (used at line 136), two units of `TEMPLATED/tpl_almanac.json` joined by ", and": `head.energy.<function>.<state>` and `head.land.<kind>.<gate>` (also `head.mark.*`, `head.turned`). The same slot has a second row that already says `tpl_almanac.TEMPLATED:head` and a third marked CODE-BUILT. Fold the three into one.
   - The relation caption, 6 fields: `span.rm-cap > em` "Water feeds you" on `reading.energy`, `reading.energy.own.nature`, `reading.sheet`. Given `ELEMENT_PAIR.head`. True: `EnergyJourney.jsx:209`, the element name and the relation label of `TEMPLATED/tpl_cycle_line.json#relation_labels`. Fold with the DERIVED row of the same slot ("You feed Fire").
   - "Also touched: Growth. Quiet: Wealth, Love.", 3 fields: `almanac.day.sits.lands > p.al-also`, `almanac.month.lands.domains > p.amb-rest`, `almanac.year.fallback.page > p.al-also`. Given `tpl_year.title.domain`. True: code frames at `AlmanacViews.jsx:348`, `AlmanacMonthB1.jsx:141`, `AlmanacYearB2.jsx:315`, filled with DOMAIN names.
   - `reading.energy.fn.measures > span.ej-mask` "How much a rival sharpens you", one of its rows. Given `tpl_almanac.TEMPLATED:head`. True: `FUNCTION_METRICS/<Function>.json#bars[].ask` (`MetricBars.jsx:59` and `69`).
   - `codex.entry`, 2 fields: "Generating: Wood feeds Fire..." is the code table in `CodexScreen.jsx:59`. "Active in your chart: The Magistrate, The Twin." is a code frame at `CodexScreen.jsx:79` filled with persona names. Every Codex string is code text (flag NOT_IN_STATION).
   - `profile.hour.question > button` "Warmth". Given `FUNCTION_METRICS.bars`. True: an answer option, `ChartResonanceScreen.jsx:53`.
   The rule behind all of these: a station head such as "Water feeds {the archetype}" is matched as a pattern and its slot swallows the rest of the line. Treat any `ELEMENT_PAIR.head` outside the energy pages and the Day Master pages as suspect.
2. Station text that is not marked STATION:
   - `reading.energy.own.why > p.el-classic` (DERIVED, 14 quotes): `ELEMENT_PAIR/<a>_<b>.json#mechanism.classic`, drawn at `FunctionReading.jsx:131` inside corner quotes.
   - `i.dmr-chip` on `reading.dm.energies` (CODE-DRAWN, "Overprepared"): `STEM/<stem>.json#shadows[].phrase`, `RunSequence.jsx:70`.
   - `span.ink-ends > span` on `reading.energy`, `reading.energy.fn.measures`, `revelation.story.energy` (CODE-DRAWN, "Team", "Reserved"): `FUNCTION_METRICS/<Function>.json#bars[].ends`.
   - The hexagram names (CODE-DRAWN, "Revolution", "Fellowship", "Approach") on `almanac.year.energy.open`, `almanac.year.energy.signs`, `almanac.year.fallback.yr-sec`: the `hexname.<n>` units of `TEMPLATED/tpl_year.json`.
   - The section titles "The mood" and "At home" (CODE-DRAWN) on `almanac.year.energy.signs`, `almanac.year.measures.domain`, `almanac.year.fallback.yr-sec`: the `title.*` units of `tpl_year.json`.
   - `div.lc-fav > span` "dabbling" on `guidance.chapters.decade` and `.sections`: a `favours` unit of `tpl_chapters.json`.
   A one or two word station phrase is never matched by the new matcher. Expect more of these wherever a CODE-DRAWN or CODE-BUILT field shows a short phrase from a content table.
3. LABEL that is data, 38 fields. Each was seen on one date or one input:
   - The fallback year pages, 21 fields: `div.yr-switch b` "Fire Horse", "Earth Monkey", `button > b` "Fire Goat", `div.al-herorow > div.e` "4 Feb 2027 to 3 Feb 2028", `h1` "The Fire Goat year" on all five ids, and `div.al-li > span` "An Earth year begins". True: the year's sign and dates, `AlmanacViews.jsx:519` to `546`.
   - "The whole of the Fire Goat year, with its turning points and its two signs, opens with Advisor.", 3 fields on `almanac.year.energy.reactions`, `.measures.open`, `.zodiac.stars`: a code frame with the year name, `AlmanacYearB2.jsx:140`.
   - "2026, a Fire year: what it brings you, and each year to 2031." on `guidance.chapters.board` and `.sections`: code frame, `ChaptersViews.jsx:187` and `278`. The lived year numbers `span.lc-yc` ("2025") on four chapters ids: derived.
   - `profile.hour.result`, 8 fields: the found hour's branch sign "巳", "The Snake Hour", "9–11am", the confidence line (three versions), the runners "also resonant · 丑 Ox", the button. True: `ChartResonanceScreen.jsx:135` to `165`. The hour is one of twelve branches.
4. The `code` line. 342 fields give `src/App.jsx:191`, the frame wrapper (first run, Codex, Mentor, profile, the hour finder, the upgrade sheet, and the classless parts of the Almanac catalogues). 56 give none. For these, open the `file` of the page in `pages.json` and find the string. Several other code lines name a shared component and not the caller: `AlmanacViews.jsx:61` (the `T` unit), `AlmanacDayB1.jsx:164` (the page packer), `InkMarks.jsx`, `V5Reader.jsx`. Trace back to the page's component.
5. The word "Mind". It is both a function and a domain, so the builder split it off: 32 fields on 24 pages read `FAMILY or DOMAIN name "Mind"`. Fold each into its sibling row: FAMILY in a function slot (`span.fnlab`, `button.v5-askdot > small`, `div.al-words > span`), DOMAIN in a domain slot (`span.amb-barlab`, `span.yc-barlab`, `span.dp-scrollname`).
6. Marks. `measure` was filled from the nearest label and is wrong where the label is not the measure: `div.dp-life` reads "Weight" (it is the life line, the reader's age on the four chapters), `svg.wm-zones` reads "Action", `span.mg-dbar` on `revelation.story.model` reads "Expression", every `div.lf-prog` reads the page title (it is the reader's progress bar, not data). `driven_by` is one sentence for a class of marks and is wrong on two: `span.ink-count` on `almanac.hub` and `almanac.year.zodiac.months` is the year of the current decade, k of 10 (`AlmanacHubB1.jsx:69`, `AlmanacYearB2.jsx:267`), and `div.al-signs` on `almanac.year.zodiac.months` is the months, not the week.
7. The period's relation sign. `span.sg > svg` on `almanac.day.sits.week`, `almanac.year.zodiac.months` and `almanac.year.fallback.page` is recorded as a mark with a hash. It is an icon chosen by the sign kind: `Sign` at `AlmanacViews.jsx:51`, id `sign-<kind>` in `src/icons/readingIcons.js`, kinds from `signOf` at line 49. The Void row icon on `almanac.day.sits.open` (`div.al-row > svg`) is `sign-void`.
8. The fallback year pages. The five ids are card shapes, not sections. `almanac.year.fallback.yr-sec` is one shape that carries about 25 sections (How this year feels, What you are made of, the animal, the stars, the turning points), each from a different `tpl_year` unit. Bind by section title. The director must first rule whether this page is live or a defect of the year switch from February 2027.
9. `app.error` lacks its button "Adjust birth data →" (`ErrorBoundary.jsx:63`). Add it as a label.
10. Almanac ids are sections. Use `sections_by_tier`. Fold `almanac.day.sits.days` as said in section 5. "Behind this reading" is the same section whether it has its own page or not.
11. 38 fields are `unproven` (seen on one chart): 11 on `almanac.day.sits.days`, 8 on `guidance.chapters.gap`. The fallback pages were seen on two charts and one date, so their FIXED and LABEL are no better than unproven.
12. One slot, several rows. 228 slots are split into 647 rows by source (`part_of`). Fold rows of one slot that bind to the same variable.

Server on 5193 stopped. Nothing changed but this file and `work/1a/qa/`.
