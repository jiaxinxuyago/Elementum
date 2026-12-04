# Phase 1A: the UI field census (second build, after the buddy check)

Made by script from the running build on port 5190, new design on. Scripts in `work/1a/scripts/`. The buddy check is `QA.md`. Section 11 answers its eleven corrections.

## 1. What was walked
- 151 runs, 7884 page snapshots used, 0 steps missed, 0 page errors.
- Six charts, each at Free, Seeker and Advisor: 1995-04-29 18:00 (reference), 1990-09-17 05:00, 1995-05-13 16:00 (balanced), 1995-05-05 with no hour, 1984-07-22 09:00 (clock 2026-07-07) and 1968-12-25 with no hour (clock 2027-03-15). The last two put every page that is not the Almanac on a second and third date.
- The Almanac on fifteen dates from 2026-01-15 to 2027-03-15, rewalked in full after the check: every reader to its end, the Advisor door pages, the year switch both ways.
- Compatibility with five second persons. The add-a-person flow with three birth dates, with and without a name. The welcome screen with motion on (20 states).
- Every disclosure on every page was opened at every tier (section 4).

## 2. Pages

140 page templates in `pages.json`: reading 95, flow 20, catalogue 11, utility 8, art 6. 3 of them are read from code only (`profile.recovery`, `upgrade.ceremony`, `app.error`). 4 more are in `obsolete_pages` (`legacy.manual`, `legacy.selfreport`, `legacy.energy.domains`, `almanac.year.old`).
Pages walked on fewer than two charts (their fields are `unproven`): `almanac.day.sits.days`.

## 3. Fields

3359 fields in `fields_raw.json` (1607 KB). A field is one source in one slot of a page template.
- By kind: text 2095, icon 622, image 336, mark 306.
- Text fields by class: LABEL 922, STATION 504, DERIVED 338, CODE-BUILT 282, CODE-DRAWN 28, UNPROVEN 21.
- Icon, image and mark fields: FIXED 762, VARIES 485, UNPROVEN 17.
- STATION fields with one proven source (`station`): 482, over 210 variable families. With more than one possible key (`station_candidates`): 22.
- 234 slots hold more than one source and were split into 647 fields (`part_of` names the slot). 38 fields are `unproven`. 42 fields are `from_code`.
- Marks: 306, of which 248 carry the measure or figure they draw (`measure`, `aria` or `driven_by`). 110 fields carry `driven_by`.
- Indexes: 10103 live station strings from 253 files, 12208 strings of `src/content`, 2105 slot templates.

How a text value is classed, in this order:
1. Vocabulary of an axis with no station name key (element, function and domain names): DERIVED, and `vocab` names the axis and the code list it comes from.
2. STATION: the string, a sentence, a piece of it or a station line inside it equals a live station unit, case and all. Id and tag keys are not matched (`edge.metric`, `edge.domains[]`, `door_note`, `function`, `ruling_domains`, `target_domains`, `dm_element` and snake-case ids). A string of one or two words matches only a name or label key. The field keeps one `station` source when one family alone explains every value in it. Otherwise it lists `station_candidates`. This proof is by coverage of the values. The script does not read the code line.
3. LABEL: one string in one slot instance on every chart, date, tier and input walked, over two charts or more. A slot that shifts by a row still counts when the fixed strings keep their order.
4. DERIVED: a number, percent, date, age, Chinese sign, a typed value, or a name made of chart vocabulary.
5. UNPROVEN: would be a label, seen on fewer than two charts.
6. CODE-BUILT: a frame was found in the source. `code` is the drawing line and is reliable. `frame` is a guess: confirm it by hand. CODE-DRAWN: only the drawing line was found.
Icons, images and marks: FIXED when every slot instance holds one value over two charts or more, VARIES otherwise, UNPROVEN under two charts. A composite figure is VARIES by rule, and `driven_by` says what drives it.

## 4. Disclosures: what each page opens on tap, and that it was opened

By a walker step on every run: the wheel switch, the five energy sheets, the share card, the name door and the seal door on `reading.catalogue`. Unroll and the four scenes on `guidance.hub`. The three tabs of every domain. Show every chapter in full. Every Codex entry. The Mentor consent, context row and conversation state. The year switch. Every step of add-a-person and its leave question. The upgrade sheet by hook. At Advisor, the workings door of the Day reading, the day condition and the Month reading, with the reader read to its end.

Found by tapping every button (snapshots at Free, Seeker, Advisor):
- almanac.day.cond: al-door (opens in place) 0/0/12; al-door (sheet: upgrade.sheet) 7/11/0; button~13/400 (sheet: upgrade.sheet) 7/0/0
- almanac.day.cond.why: the workings door (adds page almanac.day.cond.why.1) 0/0/12; the workings door (adds page almanac.day.cond.why.2) 0/0/8
- almanac.day.sits: al-door (opens in place) 0/0/12; al-door (sheet: upgrade.sheet) 7/11/0; button~13/400 (sheet: upgrade.sheet) 7/11/0
- almanac.day.sits.work: the workings door (adds page almanac.day.sits.work.energy) 0/0/12; the workings door (adds page almanac.day.sits.work.five) 0/0/12; the workings door (adds page almanac.day.sits.work.land) 0/0/12
- almanac.month.lands: button~13/400 (sheet: upgrade.sheet) 7/0/0
- almanac.month.sits: al-door (opens in place) 0/0/12; al-door (sheet: upgrade.sheet) 7/11/0; button~13/400 (sheet: upgrade.sheet) 7/0/0
- almanac.month.sits.work: the workings door (adds page almanac.month.sits.work.energy) 0/0/12; the workings door (adds page almanac.month.sits.work.five) 0/0/12; the workings door (adds page almanac.month.sits.work.land) 0/0/12
- almanac.year: locked (sheet: upgrade.sheet) 14/0/0
- almanac.year.energy: line (sheet: upgrade.sheet) 5/0/0; yc-lockbtn (sheet: upgrade.sheet) 7/10/0
- almanac.year.measures: yc-lockbtn (sheet: upgrade.sheet) 7/0/0
- almanac.year.zodiac: yc-lockbtn (sheet: upgrade.sheet) 7/0/0
- codex.entry: button (the lock in a Code (sheet: upgrade.sheet) 20/0/0
- compat.fit: cmp-lockgo (sheet: upgrade.sheet) 9/0/0
- compat.meas: door (opens in place) 0/0/15; door (sheet: upgrade.sheet) 11/11/0
- guidance.blueprint: dpp-lockbtn (sheet: upgrade.sheet) 6/6/0
- guidance.chapters: dpp-lockbtn (sheet: upgrade.sheet) 12/12/0
- guidance.domain: dpp-lockbtn (sheet: upgrade.sheet) 48/24/0
- guidance.mentor: button~12/400 (opens in place) 6/6/6; button~14/500 (opens in place) 6/6/6
- guidance.stars: dpp-lockbtn (sheet: upgrade.sheet) 12/6/0
- profile: button~11/400/uc (sheet: profile.auth) 6/6/6; button~13/400 (sheet: upgrade.sheet) 4/4/6; the sign-in button (sheet: profile.auth) 3/6/3
- reading.catalogue: cat (sheet: reading.wordsheet) 6/6/6; cond (sheet: reading.wordsheet) 6/6/6; core (sheet: reading.wordsheet) 6/6/6; dp-newword (sheet: reading.wordsheet) 24/24/24; fric (sheet: reading.wordsheet) 6/6/6; mg-wshare (sheet: reading.share) 6/6/6
- reading.dm: mg-link (opens in place) 6/6/6
No tappable item other than a button, link or tab exists on the pages checked for pointer-cursor elements. The keyword chips of the function pages are not tappable in the new design.

## 5. Pages not reached by the walk

Read from code instead and marked `from_code: true`: the purchase ceremony (`upgrade.ceremony`), the signed-in rows of `profile`, the password recovery sheet (`profile.recovery`), the error screen (`app.error`), the Mentor conversation (two greeting sources and the input, on `guidance.mentor`), and the two views of `profile.auth` that need a server answer (confirm your email, check your email).
Not driven: the inner states of first run (place search results, the notification prompt), the share targets, and every purchase button.

## 6. Strings not classified

UNCLASSIFIED (no source found): 0 distinct. CODE-DRAWN (the drawing line is known, the frame is not): 75 distinct. The 20 most frequent:
252 × `Mara` (compat.add.name); 96 × `What is Mara’s gender?` (compat.add.gender); 54 × `Team` (reading.energy); 54 × `Reserved` (reading.energy); 54 × `Expressive` (reading.energy); 54 × `Multitasking` (reading.energy); 54 × `Flexible` (reading.energy); 54 × `Structured` (reading.energy); 54 × `Research` (reading.energy); 36 × `The mood` (almanac.year.energy.signs); 30 × `When was Mara born?` (compat.add.date); 20 × `Revolution` (almanac.year.energy.open); 18 × `Read Family` (guidance.domains); 18 × `Read Health` (guidance.domains); 18 × `Read Wealth` (guidance.domains); 18 × `Read Career` (guidance.domains); 18 × `Read Social` (guidance.domains); 18 × `Read Love` (guidance.domains); 18 × `Read Growth` (guidance.domains); 16 × `At home` (almanac.year.measures.domain).
`Mara` is the name the walker typed.

## 7. What looked broken or odd on the build (named, not fixed)

- No page error and no broken render in any run: no empty slot, no unfilled template, no missing picture path shown as text.
- FOR THE DIRECTOR TO RULE: the Year page falls back to the older layout (AlmanacYearB1, `main.al` with no `yc`) whenever the picked year has no reading. With the clock on 2027-02-20 or 2027-03-15 the switch's year before lands on it. It is drawn with the switch on, so it is filed as `almanac.year.fallback.*`. It looks like an app defect.
- The Mentor's consent page still names the Energy Manual ("I've read your chart and your Manual", and the context row "Full chart, Energy Manual"). The Energy Manual has no door in the new design.
- Two Day Master readings are live at once: the name on the catalogue opens the seven-section Day Master page (reading.daymaster), the seal opens the six-page reading (reading.dm). Their content overlaps.
- JourneyStage.jsx still holds three surfaces that no tap opens under the switch: the energy's domains section (elsec 'dom'), the keyword sheet (kwOpen) and the domain sheet (domSheet).
- The Codex, the Mentor, the profile, the upgrade sheet, the hour finder and the first-run steps are drawn with inline styles and the older voice (em dashes in the Codex and the hour finder). They carry no class names, so a selector for one of their slots is weak.

## 8. Self-check

- (a) Every page id in `pages.json` has walked snapshots or is marked `from_code`. Runs not finished: 0.
- (b) Four screenshots were read against the field list in the first build (almanac.year, reading.dm.run, compat.reveal, guidance.hub). A script check on 16 pages for three chart and tier pairs compared every visible text node, image, drawing and background picture with what the collector took: no difference. The checker's own slot comparison found nothing on screen without a field outside the blockers, which this build closes.
- (c) Page errors in all runs: 0. Steps missed: 0.
- Field names come from the class words through a glossary (`scripts/naming.py`). They are mechanical: the map builder should rename them. Classless screens (first run, Codex, Mentor, profile, upgrade sheet) are keyed by tag and type size, so read `labels` and `samples` there.

## 9. The Almanac ids are sections

A reader page of the Almanac holds one or more sections, and the sections pack onto pages by tier. The page id names the first section on the page. `sections_by_tier` in `pages.json` lists, for each Almanac page, the section headings seen on it at each tier. For the Day and Month readings:
- `almanac.day.cond.behind`: free: Behind these measures
- `almanac.day.cond.measures`: free: Drive, Mood, Stamina, Intimacy | seeker: Drive, Mood, Stamina, Intimacy | advisor: Instinct vs Intellect, Behind these measures, Drive, Mood
- `almanac.day.cond.open`: free: Friday # Dec · a Water day | seeker: Friday # Dec · a Water day | advisor: Friday # Dec · a Water day
- `almanac.day.cond.why.1`: advisor: What each measure was read fro
- `almanac.day.sits.behind`: free: Behind this reading | advisor: Behind this reading
- `almanac.day.sits.days`: advisor: Days to plan around · the next
- `almanac.day.sits.lands`: seeker: Friday # Dec · a Water day | advisor: Friday # Dec · a Water day
- `almanac.day.sits.open`: free: Friday # Dec · a Water day | seeker: Friday # Dec · a Water day | advisor: Friday # Dec · a Water day
- `almanac.day.sits.week`: seeker: Behind this reading, Friday # Dec · a Water day | advisor: Days to plan around · the next, Friday # Dec · a Water day
- `almanac.day.sits.work.energy`: advisor: Behind this reading, The energy today carries
- `almanac.day.sits.work.five`: advisor: Behind this reading, Your five energies today
- `almanac.day.sits.work.land`: advisor: Behind this reading, Where it landsevery # days
- `almanac.month.lands.domains`: seeker: Family, Career, Social, Mind | advisor: Family, Career, Social, Mind
- `almanac.month.lands.open`: free: # Nov to # Dec · an Earth mont | seeker: # Nov to # Dec · an Earth mont | advisor: # Nov to # Dec · an Earth mont
- `almanac.month.sits.behind`: free: Behind this reading | seeker: Behind this reading | advisor: Behind this reading, # Nov to # Dec · an Earth mont
- `almanac.month.sits.open`: free: Advice, # Nov to # Dec · an Earth mont | seeker: Advice, # Nov to # Dec · an Earth mont | advisor: Advice, # Nov to # Dec · an Earth mont
- `almanac.month.sits.work.energy`: advisor: Behind this reading, The energy the month carries
- `almanac.month.sits.work.five`: advisor: Behind this reading, Your five energies this month, What your birth season asks fo
- `almanac.month.sits.work.land`: advisor: Behind this reading, Where it landsonce a year

## 10. Files

`pages.json` (with `obsolete_pages`), `fields_raw.json`, `walk_log.txt`, `PROGRESS.md`, `QA.md` and `qa/` (the checker's), `raw/` (the first build's snapshots), `scripts/` (collector.js, lib.mjs, walk.mjs, extras.mjs, extras2.mjs, index-content.mjs, textindex.py, pageid.py, build2.py, fromcode.py, registry.py, naming.py, finalize2.py, summary2.py, jobs.txt, jobs2.txt, jobs3.txt. build.py, finalize.py and summary.py are the first build).

## 11. Changes after the buddy check

Totals before and after: pages 125 to 140 (plus 4 obsolete). Fields 2983 to 3359. Text classes before: STATION 399, LABEL 904, DERIVED 260, CODE-BUILT 167, CODE-DRAWN 14. After: LABEL 922, STATION 504, DERIVED 338, CODE-BUILT 282, CODE-DRAWN 28, UNPROVEN 21. FIXED 811 to 762, VARIES 428 to 485.

1. Door pages walked at Advisor on every chart and date, reader to its end: 8 templates (`almanac.day.cond.why.1`, `almanac.day.cond.why.2`, `almanac.day.sits.work.energy`, `almanac.day.sits.work.five`, `almanac.day.sits.work.land`, `almanac.month.sits.work.energy`, `almanac.month.sits.work.five`, `almanac.month.sits.work.land`), 139 snapshots, 168 fields.
2. The year ids hold only `main.al.yc` now: 13 pages, 414 fields (609 before). The fallback is 5 templates under `almanac.year.fallback.*` with 220 fields and a flag for the director. `almanac.year.old` is in `obsolete_pages`. The walker closes any open sheet before a snapshot, a locked tile's sheet is filed as `upgrade.sheet`, and a snapshot with a sheet over it is not used.
3. LABEL is tested per slot instance over six charts, three dates for every page outside the Almanac, three birth dates in add-a-person, and the welcome screen with motion on. LABEL 904 to 922. The B3 fields are now DERIVED with `vocab` (function, element and domain names), STATION, or CODE-BUILT. 38 fields are `unproven`.
4. Station matcher: case kept, id and tag keys skipped, short words only on name keys, axis vocabulary sent to its one source. `station_hint` is gone. 482 fields have one `station` source, 22 have `station_candidates`.
5. S3: the manifesto is `STEM.manifesto`, the classical quotes `ELEMENT_PAIR.mechanism`, the either-or names `FUNCTION_METRICS.bars` (the two ends joined by "or"), the pairing names `TG_PATTERN.name_en`. The circle names are CODE-BUILT, built from `STEM.archetype_name`.
6. State-split slots are one field (yin and yang, even and direction, the three pip states, the domain bar states). 110 fields carry `driven_by`. The collector reads the inline style of a mark. 38 fields seen on fewer than two charts are `unproven`.
7. 248 of 306 marks name their measure or figure (the sibling label where there is no aria). The compatibility measure icons are icons with ids: cm-chemistry, cm-comfort, cm-gives, cm-growth, cm-lasting, cm-leads, cm-trust.
8. 234 mixed slots became 647 fields, one for each source, each with `part_of`.
9. `upgrade.welcome` is taken after the sheet has filled. `profile.auth` holds create account, sign in and forgot your password from the walk, and the other views from code. From code: profile.auth 22, profile.recovery 9, app.error 3, guidance.mentor 3, upgrade.ceremony 3, profile 2.
10. `component` and `file` name the page's own component for every reader and catalogue (a table in `scripts/registry.py`, checked against the function definitions). 4 ids are in `obsolete_pages`.
11. Section 9 states that the Almanac ids are sections and lists them by tier. `pages.json` carries `sections_by_tier` on every Almanac page.
