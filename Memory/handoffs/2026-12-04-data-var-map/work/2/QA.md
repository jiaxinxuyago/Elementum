FAIL

# Phase 2 buddy check: the merged map

Date 2026-12-04. Checker of Phase 2. Nothing was changed outside `work/2/QA.md` and `work/2/qa/`. The scripts named here are in `work/2/qa/`. The ledger is `work/2/qa/PROGRESS.md`. The dev server on port 5198 is stopped.

The result in one paragraph. The content of the map is sound. No wrong variable, no wrong axis, no wrong count and no wrong live or obsolete status was found. No raw field is lost and no slot on the running build is without a field. It fails on tiers: 7 fields on 4 pages carry a `from` or a `locked_for` that the code and the build contradict (blockers B1 and B2). Both are applied by script in a minute. The larger piece of work is the page signals (should-fix S1): 68 of the 128 signals tested are wrong or ambiguous on the build. A tested working signal for every page is in `work/2/qa/signals_fix.json`.

Counts: 2 blockers (7 fields), 9 should-fix, 12 notes.

## How this was checked

- The files were loaded by script and recounted: 135 axes, 358 variables, 14 keys, 135 pages, 1,046 fields, 1,604 bindings, 265 obsolete rows, 3,359 trace rows. All match `SUMMARY.md`.
- A walker of my own (`qa/walk.mjs`, the census walker copied to port 5198 with a probe added) walked the build on four charts the census never used: 1976-03-08 10:00, 2003-07-19 23:00, 1962-10-30 02:00 and 1999-01-12 with no hour. Seven chart and tier runs, 23 captures, 1,985 snapshots, 128 of the 135 pages. `qa/sigextra.mjs` reached three more (the words sheet, the sign-in sheet, the meetings part of the year). Not reached: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`.
- `qa/compare.py` set every item of every snapshot against the census, the trace and the map.
- The code was read for the fields of the pages listed at the end, for every axis source, for 24 code tables, for the three engine measure files and for the readers of 16 obsolete rows.
- The station was recounted for every station variable (`qa/registry_units.py`, `qa/station_units.py`), and every station key was looked up in the map straight from the station files.

## Blockers

### B1. `guidance.mentor`: the tiers of the conversation are wrong

Evidence: `components/dashboard/AIConsultantScreen.jsx` has no tier test in the client. Any reader types and sends (the send button at line 302 is held back only by an empty box). The server answers a reader who is not an Advisor with the error `advisor required`, and lines 188 to 190 print `GUIDE.locked` ("Your Mentor opens with Advisor access.", `components/guidance/guideName.js`:20) as the Mentor's bubble. The map's own note on the second field says so. The page lists all three tiers and has no field at Free or Seeker.

Rows and corrections, in `datamap/pages.json`, page `guidance.mentor`:
- field `Conversation: your messages`: set `from` to `free` (it is `advisor`).
- field `Conversation: the Mentor's answers`: keep `from` `advisor`, set `locked_for` to `["free", "seeker"]` (it is `[]`).
- field `Mentor context (sent to the model, never drawn)`: no change.

### B2. Five fields whose `from` is under the lowest tier of their page

A page template lists the tiers that can meet it. A field on it cannot be seen from a lower tier. Evidence for each page: my walks met `guidance.chapters.sections` at Seeker and Advisor only, and `guidance.chapters.years` at Advisor only (`ChaptersViews.jsx`:186 and 281 draw the year cards for `adv` alone). The meetings sections are pushed to the Seeker list (`yearResolve.js`:57), and `qa/sigextra.mjs` drew the page at Advisor on a chart born in 1966.

Rows and corrections, in `datamap/pages.json`:
- `guidance.chapters.sections` · `Lock line of the years`: `from` `free` to `seeker`.
- `guidance.chapters.years` · `This decade favours: lean into and over`: `from` `seeker` to `advisor`.
- `guidance.chapters.years` · `This decade favours: part-of-life mark`: `from` `seeker` to `advisor`.
- `almanac.year.zodiac.meetings` · `Back row: year name`: `from` `free` to `seeker`.
- `almanac.year.zodiac.meetings` · `Page count and minutes`: `from` `free` to `seeker`.

The same blocks keep their lower `from` on the other pages they pack onto. Add to `validate.py`: the `from` of a field must be one of the `tiers` of its page.

## Should fix

### S1. The page signals: 68 of 128 tested are wrong or ambiguous. Apply `qa/signals_fix.json` before Phase 5

Test of the map's own signals, all keys together (route, journey screen, reader id, selector), on every snapshot of the first batch (`qa/signal_test.py`, full list in `qa/signal_test.txt`):
- 36 are exact: they hold on every snapshot of their page and on no other page.
- 24 hold, with a `screen` key the test could not read. The Almanac and compatibility views (`cat`, `sits`, `cond`, `lands`, `door`, `fit`, `meas`, `reveal`) are React state with no mark in the DOM or on `window`. Phase 5 cannot read them either.
- 40 also hold on other pages.
- 28 miss their own page.
- 7 had no snapshot.

What is wrong, by cause:
1. `route: "app-guidance"` on the 26 pages of Domains, Life Chapters, Stars and the Blueprint. The same journey screens open under `#/app-reading` (through `__journeyGo`, which is how a walker and the dev bar reach them) and under `#/app-guidance` (through the hub. Tested in `qa/sigextra.mjs`: the hash stays `#/app-guidance`). The route cannot be a test for these pages. Use the reader id.
2. No reader id on the 14 year pages, and one selector for all of them (`main.al.yc`). The year readers do have an id: `data-leaf` is `almanac-year-{before|now|after}-{energy|zodiac|measures}`. Inside a reader the parts differ only by the active word of the part guide (`.alp-guide .on`, or `.alp-guide b` when the guide has one part).
3. One selector for many pages: the six revelation pages (`div.rvl-overlay`), six Blueprint pages (`div.dpp-blueprint > .dpp-page`), four domain pages (`div.dpp-domain > .dpp-page`), `reading.energy.fn.remedy` and `.where` (`section.fnp-remedy`).
4. A selector that is a parent class of its siblings: `section.fnp-page` (the open page) holds on all five function pages, `section.enp-page` on all three energy pages, `div.dmp-inked` on the sign card, `div.dmp-doors` on the type card.
5. A selector that is a sentence and not CSS, on 7 pages: `guidance.chapters.board`, `guidance.chapters.gap`, `guidance.mentor`, `almanac.day.cond.why.1`, `almanac.day.cond.why.2`, `almanac.day.sits.week`, `almanac.month.sits.behind`. Six more are sentences that happen to parse and never match: `guidance.chapters.chapter`, `.close`, `.sections`, `guidance.domain.locked`, `guidance.stars.close`, `codex.entry`.
6. `reading.dm.energies` is two pages (`section.dmr-p5` and `section.dmr-p6`). The signal names the first only and misses half its snapshots.
7. `reading.catalogue` also holds under the share card and the energy sheet. `guidance.hub` holds under the upgrade sheet. `compat.add.current` holds under the leave dialog. The journey screen stays `catalogue` through the whole revelation (hash `#/reveal`), so a signal of the catalogue must name the overlays it is not.
8. `codex.hub` and `codex.entry` are one screen. The Codex opens with its first entry open (`CodexScreen.jsx`:134). Only `[data-codex] .mo-in` tells that an entry is open.
9. Text-only signals: `profile.hour.intro` reads "Chart Resonance", which is no test against the other two steps of the hour finder.

The fix. `qa/signals_fix.json` holds one working signal for each of the 135 pages, as data: `{id, test}` with the keys `hash`, `screen`, `reader`, `visible`, `absent`, `text`, `no_text`, `guide`, `no_guide`, `tab`, `no_tab`. The meaning of each key is at the top of `qa/build_signals_fix.py`, which writes the file. `qa/preds.js` reads that same file inside the page, so what was tested is what is written.

Test of the working signals (`qa/preds_test.py`, a second batch of walks: five chart and tier runs, 13 captures, 1,144 snapshots):
- 127 pages had a snapshot. On 125 the working signal holds on every snapshot of the page and on no snapshot of any other page.
- The two that are not exact are `codex.hub` and `codex.entry`, which are one screen (cause 8). The file gives `codex.hub` the route and `codex.entry` the route with an open entry. Both hold as the Codex opens.
- `qa/sigextra.mjs` tested four more by hand: `reading.wordsheet`, `profile.auth`, `upgrade.sheet` over the catalogue and `almanac.year.zodiac.meetings`. Each holds on its own stop and no other page signal holds there.
- Not tested, since no walk reaches them: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`. Their rows repeat the map's text signals.
- `app.tabbar` is a bar on every tabbed page and not a page. Its signal holds wherever the bar shows. The finder should not offer it as the page on screen.

Three things Phase 5 must know:
- "On screen" must leave out an inactive journey screen (`.jscreen:not(.active)`) and a card the reader has turned off (`[data-lf-off]`). Every page of a reader is in the DOM at once.
- The readers of Life Chapters, Domains, Stars, the Blueprint and the Almanac pack blocks onto pages by the height of the screen. A block (a decade, the board, the year cards) can land on a page beside another. The page templates of the map follow the census order of precedence (gap, then chapter head, board, decade, years, sections), and `signals_fix.json` writes that order as `absent` lists. The finder should be ready to show the fields of a second block on the same page.
- The chosen tab of a domain page (`.dpp-tab.on`) sits on the opening page, which is turned off on later pages. Read it from the DOM, seen or not.

Correction by script: for each row of `signals_fix.json`, write `test` into the page's `signal` (a new key `test` beside `how`), set `route` to null on the 26 Guidance journey pages, and set `reader` on the 14 year pages to `almanac-year-{which}-energy`, `-zodiac` or `-measures`.

### S2. Two variables mix forms and alternates (ruling A)

Counted from the station keys (`qa/station_keys_by_var.json`):
- `tpl_chapters · ENERGY · decade`: the map has `forms` 14, `alternates` 1. The keys are nine moments (coming, early, early.now, late.coming, late.lived, late.now, lived, now, teen) and the a and b versions of five of them (teen has a only). Correction: `forms` 9, `alternates` 2, `units` 130 as counted, `form_axis` TENSE, with the note it already has.
- `tpl_chapters · TEMPLATED · land`: the map has `forms` 1, `alternates` 1 and 60 units over a count of 24. The keys are three moments (base 24, early 18, late 12) and b versions (8 base, 4 late). Correction: `forms` 3, `form_axis` TENSE, `alternates` 2, `units` 60 as counted.

The counts and the units are right. Only the two numbers a planner reads as lines for each archetype are wrong.

### S3. Five compound classes are not flagged as new

The test of `NEW_AXIS` is no folder under `by_axis/json/` and no name in REA_01. My grep finds all 96 flagged axes clean (no folder, no name). It also finds five live compounds with no folder of their own and no name in REA_01, and no flag: `ELEMENT_GOD_DIRECTION` × 100, `ELEMENT_PAIR_CARRY_STATE` × 115, `GOD_DOMAIN_PERIOD_SIDE` × 60, `GOD_POSITION_DOMAIN` × 160, `TG_PAIRING_DOMAIN` × 18. The builder took "its content sits inside the folder of a coarser class" (`station_folder` ELEMENT_GOD, ELEMENT_PAIR, GOD, POSITION, TG_PATTERN) as "exists". The owner asked to be told of every class that must be created, and these five are the grain the content is truly written at (the 1,300 units of `ELEMENT_GOD.fn_reading` among them). Correction: either flag the five `NEW_AXIS` with `new_axis_tier: to_home`, or add a short list to `FLAGS.md` section 2, "Classes held inside the folder of a coarser class", with the five and their folders. `FUNCTION_MEASURE` × 15 is the same case with a folder of another name (`FUNCTION_METRICS`), which REA_01 does not list.

### S4. `PERIOD_SIDE`: the basis is not true of this app

`axes.json` says a period "whose element the chart grows is helping, and any other is heavy" (`basis` and `count_source`, after ruling 20). The code has the other default. `domainsResolve.js`:74 to 79 returns heavy for an energy to release and for the core of a chart that is not Underfueled, and helping for every other energy, one held even or absent included. `almanacResolve.js`:102 with `engine/almanac/index.js`:225 gives helping whenever the sign is zero or above. Correction: `basis`: "喜忌 of a passing period: heavy when its element is one the chart releases, helping otherwise. Two sides." The count stands.

The two code homes also disagree on one case: the own element of a Balanced chart is heavy for a decade (`domainsResolve.js`:77) and helping for a day, a month or a year (`index.js`:225, sign 0). Add it to `FOUND_ON_THE_WAY.md` under defects a reader can meet. For the director: ruling 20 carries the same sentence.

### S5. `code.journeyData.EL_HZ` names a table its pages do not read

Its two pages draw the element's character from their own copies: `EnergyJourney.jsx`:25 `HAN` (the energy tile, line 225) and `RunSequence.jsx`:52 `HAN` (line 144). Correction (ruling 48): `source.also`: `["components/journey/EnergyJourney.jsx:25 HAN", "components/journey/RunSequence.jsx:52 HAN"]`, and one row in `FOUND_ON_THE_WAY.md` under text typed twice or more.

### S6. `locked_for` names tiers the page does not list, on 239 fields of 25 pages

Example: every field of the six Advisor-only Blueprint pages has `locked_for: ["free", "seeker"]`, and the pages list `["advisor"]`. The lock a Free reader meets is on another page (`guidance.blueprint.open`). It is a fair reading of "a lock in its place", and the dev bar will show a lock mark on a page that tier never opens. Correction: keep the values and add one line to `02_PHASE2.md` and to the dev bar's legend: "locked_for may name a tier that meets the lock on the opening page of the reading". Or strip from `locked_for` the tiers a page does not list. The director's call.

One more of the same family: `codex.hub` and `codex.entry` · `Entry explanation` has `from: free` and `locked_for: ["free"]` together. Both are true (three of the eight entries are Free, five are Seeker's: `CodexScreen.jsx`:31 to 116). Say so in the note, or the pair reads as an error.

### S7. `almanac.year.energy.signs`: a `when` text names the wrong tier

Fields `World’s sign: part heading` and `World’s sign: part paragraph`: the `when` of `tpl_year · lived.title.world` and of `tpl_year · lived.world` says "(Seeker and Advisor)". `AlmanacYearB2.jsx`:199 pushes the world's sign for `adv` only, in any year. A Seeker in the year before gets no sign section at all (line 205 needs `y.teaseAdvisor` or the own figure, and the own sign is never read for a lived year, `yearResolve.js`:66). Correction: change "(Seeker and Advisor)" to "(Advisor)" in both. `from` and `locked_for` are right.

### S8. Six fields whose type is the type of none of their variables

`guidance.domain.open` · `Measures: Weight cue` (derived, bound to a metric). `almanac.year.zodiac.months` · `Decade heading: year of the decade` (derived, bound to a metric). `compat.add.current`, `compat.add.date`, `compat.add.gender`, `compat.add.hour` · the question line with the name set in (text.template, bound to `derived.reader_input` alone). Correction: for the two derived fields set `type` to `metric`, or bind a derived fact. For the four question lines the sentence is an interface line with one slot: either move it to `fixed.labels` with the slot named, or add the code sentence as a `text.template` variable (`code.CompatFriendB1.question`, TEMPLATED × 1, `CompatFriendB1.jsx`:203). Add the rule to `validate.py`.

### S9. `validate.py` skips or tests weakly

It does what section 4 of `02_PHASE2.md` lists, with these gaps. Each was run strictly in `qa/own_validate.py`.
1. Units: any `notes` that is not empty excuses `units` that differ from `count × forms × alternates`. 47 variables differ. All carry a reason, and two of the reasons hide a wrong `forms` (S2). Test for a key such as `units_reason`, and fail when `units` is above the product and `forms` is 1.
2. No test that a compound's count is the product of its parts less the cells cut. Run strictly: all hold but `STRUCTURE_STATE` and `PERIOD_LEAD`, which are counted by the engine and say so.
3. No test of a field's tier: `from` inside the page's `tiers` (B2), `locked_for` under `from`, a page with no field at its lowest tier (B1).
4. No test that a field's type is the type of one of its variables (S8).
5. No test that two pages do not share one signal. Five groups do, 32 pages (S1). The "signal form" test passes a sentence in `selector`.
6. No test that a `fixed` trace row lands in a list that holds anything. Run: all do.
7. `NEW_AXIS` is taken from the builder's own `new_axis_check` and not from a grep of the station and REA_01. Run by grep: S3.
8. A flag on an axis is carried to variables and fields (tested). That a variable on a computed, calendar or pair axis carries `SPECIAL_FAMILY` is not tested. Run: all do.
9. No test that the pages are in the order of the census. Run: they are.
10. No test that `lives_in` of an obsolete row exists. Run: 264 of 265 do. `image.persona_painting` names a folder that is not there, and its own row says "0 of 10 files exist".

## Notes

N1. Count shown against units to write. On these variables the count of the axis is above the members that can ever be written, and nothing else is keyed by the rest: `tpl_codex_tests · root` and `· allies` (TEST_RESULT × 3, 2 units), `tpl_depth · TEMPLATED · rescue` (FAMILY × 5, four functions), `tpl_almanac · STAR · day` (STAR_DAY × 8, 5 units, already listed as not settled), `code.AlmanacViews.CODEX_NOTE` (CODEX_ENTRY × 8, 4). `code.almanac.BOND_KIND` runs the other way (EVENT_KIND × 6, 8 words). Ruling 45 as written does not reach them. The units are right, so the scale is right. The display `[AXIS] × [Count]` overstates the first four.

N2. Eight obsolete rows have the status `written_no_page` and hold no text: `ELEMENT_GOD.k2_card`, `POSITION.life_chapter`, `STEM.who`, `STEM.energy_faces`, the two of `tpl_pattern_conclusion`, the two of `tpl_presence_frames`. They carry no `NO_DOOR`, which is right. The status word is wrong for them. A status `held_empty` would say it.

N3. `tpl_year · lived.animal` is `live` with 13 written of 25 units. The other 12 are `written_unreachable`. It passes the validator through that key. Fine under ruling 26, and worth a line in the document so that 13 of 25 does not read as a gap.

N4. `FLAGS.md` and `FOUND_ON_THE_WAY.md` are true and plain. 12 rows of the second were opened at their code line and all 12 hold. 10 rows of sections 2, 4, 5 and 6 of the first were set against the map and hold. The claim "Mind and Order are never even" was checked in `calculator.js`:397 to 401: the two elements a Balanced chart grows are its officer and its resource. Missing from the flags: S3. Missing from the found list: S4 and S5.

N5. The three rows the merge retired are right. `REMEDY.defline`: `DEFLINE` is read at `journeyData.js`:273 and `JourneyStage.jsx`:842, by condition only. `GOD.keyword`: `KEYWORD` reaches the model at `journeyData.js`:395 and 461, and no component of the new design reads `.keyword`. Its one reader is the older domains section (`JourneyStage.jsx`:1461 on), opened only by `openSec('dom')` at lines 1067 and 1129, both in the branch taken when the switch is off. `image.library_tile`: `elementArt` is read at `AlmanacViews.jsx`:626 and 643 inside `AlmanacHubOld`, by the older Day, Month and Year pages, and as a fallback under the energy hero (`JourneyStage.jsx`:187 and 189), which never shows since all ten heroes are on disk.

N6. The page `almanac.year.zodiac.meetings`, which the builder read from code, exists on the build: a reader born in 1966 gets the part "The meetings" between the animal and the turning points.

N7. A slot the builder said no walked chart had: `guidance.blueprint.structure` · `What protects it`. My walk met it ("what protects it · Alchemist decade 2077 to 2086"). The field is bound as the code reads.

N8. The 239 singletons and the 9 `all_shown` fields were not checked one by one.

N9. The 50 units of `FUNCTION_METRICS.bars` are 15 names, 15 ask lines, 10 persona names and 10 thread ends. The station holds 75 strings with the keys and the Chinese god names. The note should name the four parts.

N10. Fixed labels that change with state and not with the chart are rightly in `fixed`: the year switch words, the page hint, the lock button words, the part guide. 46 such slots changed across my charts and none is chart data.

N11. Ruling 9 against `MEASURES.day_line`: 15 bands with 2 alternates, 30 units. The ruling does not ask for alternates. The total of CBR-1 A (150) only holds with them, so it stands. Worth one line in `FLAGS.md` section 6.

N12. `PAIRING_RULE` × 9 and `BAND` × 3 are alias rows of `TG_PAIRING` and `CONDITION` with no variable. Harmless. The dev bar should not list them as classes.

## The rulings, 1 to 53

Obeyed unless a finding is named.
1. Obeyed. `GOD_POSITION` × 70. The seven seat fields are `written_no_page` with `NO_DOOR`.
2. Obeyed. `CONDITION` × 3 and `REMEDY` × 2, both on the folder CONDITION.
3. Obeyed. `FAMILY` × 5 named Function, five members, every alias listed.
4. Obeyed. `ELEMENT_PAIR` × 25. The four yin keys are sparse overrides on the same axis. `image.scroll_strip` on `STEM_ELEMENT` × 50, 50 files on disk.
5. Not obeyed on two variables: S2.
6. Obeyed. `ENERGY_STATE` × 7, read from `engine/almanac/index.js`:153.
7. Obeyed. `JIAZI` 60, `ANIMAL` 12, `YEAR_REACTION` 14, `WORLD_YEAR` 9, `HEXAGRAM` 64, `TRIGRAM` 8, each recounted from the engine.
8. Obeyed. Four pair classes, all special. `COMPAT_ART` × 11, 11 files.
9. Obeyed. `LEVEL` 5, `THREAD_STAND` 5, `LEVEL_BAND` 3, the four band axes 75, 15, 21 and 9. See N11.
10. Obeyed as replaced by 27. `STEM_MONTH` × 120 (`SEASON_TABLE` is 10 by 12).
11. Obeyed. The sampled rows hold (N5 and the list at the end).
12. Obeyed. All 85 text variables with a code source carry `NOT_IN_STATION`.
13. Obeyed. `STEM_BAND_PATTERN` is obsolete with `AXIS_CHANGED`.
14. Obeyed. `GOD.decade_lines` is live on `guidance.domain.decade`.
15. Obeyed. 14 keys. `STEM.door_note` is a key, `POSITION.domains` a variable.
16. Obeyed. One Mentor context field with 13 bindings. The four tables with no importer are obsolete.
17. Obeyed. `in_you` 25, `nature_pair` 20, `condition` 3 with 3 forms, `tpl_compat · pairs` 15 with 3 forms.
18. Obeyed on the sample. No live variable was found without a reader on a switch-on page.
19. Replaced by 24.
20. Obeyed in shape. The wording is not true of the code: S4.
21. Obeyed. `tpl_relation_row · pattern` has its twin. `tpl_hour_chip · pattern` names its twin in the note and has no `twin` key in `source`. Add the key.
22. Obeyed. The Self-Report rows say the Mentor still receives it.
23. Obeyed. Every set named by a variable, a form or an outcome is in `axes.json`.
24. Obeyed. The five fallback ids and `almanac.year.old` are `old_design_only`. The flag note of `JIAZI` gives the dates.
25. Obeyed. The fields on live pages are bound (the year lock line, the years lock, the lived years, the fields of `profile.hour.result`). The 21 on the fallback pages went with ruling 24.
26. Obeyed. 12 variables carry `per: JIAZI`, their units are the need of one sign (92 for a sign in progress, 92 for its lived form), the compound ids are aliases.
27. Obeyed. `STRUCTURE_STATE` × 87. 116 notes in the station, 86 read.
28. Obeyed. `DIRECTION` × 2, `ELEMENT_GOD_DIRECTION` × 100.
29. Obeyed. 96 new axes: 10 to write, 72 to home, 14 part only. Recounted. See S3 for five that are not counted.
30. Obeyed. Two planned portraits, 34 units each.
31. Obeyed. One code variable alone on each of BRANCH, ANIMAL and YEAR_REACTION, two on EVENT_KIND.
32. Obeyed. The two hexagram metrics.
33. Obeyed. The three seat names have a code source and a station twin.
34. Obeyed. The page exists on the build (N6). Its tiers: B2.
35. Obeyed. Text written once sits on `TEMPLATED` × 1 with forms.
36. Not tested. It is a rule of the dev bar.
37. Obeyed. `per_due_next` is on every per variable.
38. Obeyed. 44 rows. Two more to add: S4 and S5.
39. Obeyed. `code.EnergyJourney.RelationMark` on FAMILY × 5. `ELEMENT_GOD.adj_chips` is dormant.
40. Obeyed. `PAIR_RELATION` holds the tie of two Day Masters only.
41. Obeyed. Seven metrics on `CHART` × 1, none left on TEMPLATED.
42. Obeyed. 91 page notes, 9 `all_shown` fields.
43. Obeyed. 147 singletons on reading pages. Not checked one by one (N8).
44. Obeyed. `head.energy` and `head.lead`, and the other five splits.
45. Obeyed where it reaches. N1 lists what it does not reach.
46. Obeyed. `PAIR` × 1 with the ring number and the tie.
47. Obeyed. `DOMAIN_STATE` × 4 from `index.js`:230.
48. Obeyed on 19 variables. Not on `code.journeyData.EL_HZ`: S5.
49. Obeyed. `MEASURES.day_ask` and `MEASURES.pair_ask` are planned with no page.
50. Obeyed. The Codex has 8 entries by 5 parts, counted in `CodexScreen.jsx`.
51. Obeyed. Nine dormant variables, none on a page.
52. Obeyed. `metric.lift.step` on `TIME_SPAN` × 5.
53. Obeyed. Five push lines carry `surface: push`.

## What was sampled

Fields against the build, by script: every snapshot of 128 pages on four fresh charts. Result: 6 slots on screen that the census never saw, all six the age line of `guidance.chapters.open` under a class the census did not meet (`.lc-ages.many`, `.lc-age.r`), and the map binds that line already. 46 slots traced to `fixed` whose value changed, none of them chart data (N10). 10 fields seen under their `from` tier, all ten a second field sharing the selector (a lock line or a teaser in the same slot). No page was seen at a tier the map does not list.

Fields against the code, every field: `reading.energy` (24), `reading.energy.fn.measures` (11), `reading.energy.fn.remedy` (11), `reading.energy.fn.where` (8), `reading.energy.own.hold` (8), `reading.energy.own.why` (11), `almanac.day.cond.measures` (8), `compat.meas.measure` (8), `almanac.year.energy.signs` (13), `almanac.year.zodiac.meetings` (4), `guidance.mentor` (3), `codex.entry` and `codex.hub` (4 each). Five or more fields: `reading.catalogue` (identity, type line, chart asks, read line, circle tile), `guidance.chapters.open` (the age line), `guidance.chapters.sections` and `.years` (years and lock), `guidance.blueprint.structure` (rule, state, rescue), the six `guidance.domain` pages (tabs, lock, empty line), `almanac.year.energy.reactions` (lock lines), `compat.fit.reading` (reading and teaser), the three `profile.hour` pages (steps), `reading.sheet` (cycle line and strip). The task asked for the code of 12 pages in full and 5 fields on 18 more. The code reading covered 13 pages in full and 17 in part. "In full" means each field was read at the component that draws it. The content table behind it was followed to the station key for the measures, the remedy, the mechanism, the tile headline, the three words and the teaser, and taken from the builder's note for the plain names (element, function, part of life). For the other pages the check was the walk by script and not a reading of the code.

Axes: all 135 `count_source` entries opened (`qa/axes_src.py`: 125 name a file and a line and the name is on that line, 2 point a few lines off the name, 8 say no constant). Members recounted by importing the constants and by reading the key sets of the content tables (`qa/axes_count.mjs`, `qa/axes_count2.mjs`). `functionMetrics.js`, `dayMetrics.js` and `compatMetrics.js` read for the outcomes of the metrics: all 26 metrics hold. All 96 `NEW_AXIS` checked by grep.

Variables: `written` recounted for all 45 registry variables and all 149 templated unit families from the station. Every difference is explained by a note or by `written_unreachable`. 24 code tables counted (`qa/code_tables.mjs`). 13 picture families counted on disk.

Completeness: 3,359 of 3,359 raw fields traced once. 266 base variables, 13 base keys, 253 base obsolete rows, 88 proposed variables, 87 registry ids and 13 keys of the inventory: none vanished. 2,377 station keys and 1,091 ore keys read straight from the station: each has a variable, a key or an obsolete row.

Obsolete: `lives_in` of all 265. Readers by grep for 16: the three of N5, `GOD.definition_line`, `GOD.pole_catalyst`, `CONDITION.cond_tail`, `STEM.pinyin_display`, `tpl_share_coreline · pattern`, `tpl_type · five`, `ELEMENT_GOD.k2_functional`, `ELEMENT_GOD.k2_domain_readings`, `tpl_cycle_line · image_lines`, `image.persona_painting`, `icon.dom-rel`, `icon.ic-channel`, `icon.ic-fuel`. All hold. The task asked for 30: the other 14 were checked for `lives_in` only.

## Scripts, in `work/2/qa/`

`walk.mjs`, `lib.mjs`, `collector.js`, `pageid_census.py` (the census walker and its page ids, copied, with the probe added), `runwalks.sh`, `runsig.sh`, `sigextra.mjs`, `compare.py`, `signal_test.py`, `build_signals_fix.py`, `signals_fix.json`, `preds.js`, `preds_test.py`, `sigdump.py`, `own_validate.py`, `complete.py`, `station_units.py`, `registry_units.py`, `axes_src.py`, `axes_count.mjs`, `axes_count2.mjs`, `code_tables.mjs`, `q.py`, `showpage.py`. Raw captures are in the scratchpad (`qa-raw`, `sig-raw`) and are not kept in the repo.
