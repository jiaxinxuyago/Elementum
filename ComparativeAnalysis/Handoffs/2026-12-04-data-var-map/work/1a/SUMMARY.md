# Phase 1A: the UI field census

Made by script from the running build on port 5190, new design on. Scripts in `work/1a/scripts/`. Raw snapshots in the scratchpad folder `1a-raw/all/`.

## 1. What was walked
- 120 runs, 5015 page snapshots, 0 steps missed, 0 page errors.
- Charts: the reference chart 1995-04-29 18:00, 1990-09-17 05:00, the balanced chart 1995-05-13 16:00, and 1995-05-05 with no hour. Each at Free, Seeker and Advisor.
- The Almanac on ten dates: today (2026-12-04) for all twelve chart and tier pairs, plus 2026-01-15, 2026-02-03, 2026-03-21, 2026-05-05, 2026-06-30, 2026-08-08, 2026-09-09, 2026-10-31 and 2027-02-20 (the clock is set in the browser). The year page also through its switch: the year before and the year after.
- Compatibility with five second persons: one that shapes the reference chart (1995-05-05 12:00), one that feeds it (1995-05-01), one of the same element (1995-04-30), one with no hour (1996-12-14), and 1988-02-14 for the balanced chart.
- Every card reader was read page by page with its Next button. Every domain was read on its three tabs.

## 2. Pages

125 page templates: art 5, catalogue 11, flow 20, reading 82, utility 7. The list with component, file, reach and tiers is `pages.json`.

## 3. Fields

2983 fields (one per distinct slot of a page template) in `fields_raw.json` (1356 KB).
- By kind of item: icon 597, image 319, mark 323, text 1744.
- Text fields by classification: LABEL 904, STATION 399, DERIVED 260, CODE-BUILT 167, CODE-DRAWN 14.
- Icon, image and mark fields: FIXED 811, VARIES 428 (the same on every chart walked, or changing).
- Distinct text values by classification: STATION 3170, DERIVED 1821, LABEL 1651, CODE-BUILT 1009, CODE-DRAWN 85.
- Station matches: 224 variable families, 216 with a station file and 8 that live only in `src/content` (named `code:<file>:<export>`). Family names follow the rulings: `<AXIS folder>.<key>`, and `<tpl file>.<AXIS word>:<field>` for a templated unit.
- The indexes: 10103 live station strings from 253 files, 12208 exported strings of `src/content`, 2105 slot templates, 174 source files.

How a text value is classified, in this order:
1. STATION: the string, one of its sentences, one of its own pieces, or a station line it contains is a live station unit or a built content string. A slot template is matched as a pattern. A string of three words or fewer that is the same on every chart is a LABEL, and the station family is kept as `station_hint`.
2. LABEL: the same string in at least nine of ten snapshots of the page that show the field, over two charts or more.
3. DERIVED: a number, percent, date, age, Chinese sign, or a name made only of chart vocabulary.
4. CODE-BUILT: not in the station, and its frame is found in the source (`frame` is the file and line).
5. CODE-DRAWN: only the line that draws the slot is found (`code`). The frame was not found. Counted as not classified below.
6. UNCLASSIFIED: no source found at all.

## 4. Disclosures: what each page opens on tap, and that it was opened

Pass 1 opened every tab and every reader page, and tapped every button on the reference chart (three tiers) and on every Advisor run. Pass 2 (after the coordinator's note) tapped every remaining button on the other six chart and tier pairs, and every lock on all twelve. Navigation to a page the walk visits anyway is not listed.

Opened by a walker step on every run:
- reading.catalogue: the wheel switch (Dominance, Relations). The five energy dots open reading.sheet. The share button opens reading.share. The name opens reading.daymaster. The seal opens reading.dm.
- guidance.hub: Unroll, then each of the four scenes. guidance.domain.open: the three tabs (By position, By decade, By year). guidance.chapters.open: Show every chapter in full.
- codex.hub: every entry, one at a time (codex.entry). guidance.mentor: the consent, the context row, the conversation state.
- almanac.year: the year switch, both ways. compat.add: every step with and without a name, and the leave question. upgrade.sheet: by the hook, plain and with a feature name.

Found by tapping (page | button | what it does | snapshots by tier):
- almanac.day.cond | button.al-door | opens in place | free 0 seeker 0 advisor 4
- almanac.day.cond | button.al-door | sheet upgrade.sheet | free 4 seeker 4 advisor 0
- almanac.day.cond | button~13/400 | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- almanac.day.sits | button.al-door | opens in place | free 0 seeker 0 advisor 4
- almanac.day.sits | button.al-door | sheet upgrade.sheet | free 4 seeker 4 advisor 0
- almanac.day.sits | button~13/400 | sheet upgrade.sheet | free 5 seeker 5 advisor 0
- almanac.month.lands | button~13/400 | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- almanac.month.sits | button.al-door | opens in place | free 0 seeker 0 advisor 4
- almanac.month.sits | button.al-door | sheet upgrade.sheet | free 4 seeker 4 advisor 0
- almanac.month.sits | button~13/400 | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- almanac.year | button.locked | sheet upgrade.sheet | free 8 seeker 0 advisor 0
- almanac.year.energy | button.yc-lockbtn | sheet upgrade.sheet | free 5 seeker 5 advisor 0
- almanac.year.energy | button.yc-lockbtn.line | sheet upgrade.sheet | free 4 seeker 0 advisor 0
- almanac.year.measures | button.yc-lockbtn | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- almanac.year.zodiac | button.yc-lockbtn | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- codex.entry | button (the lock in a Codex entry) | sheet upgrade.sheet | free 20 seeker 0 advisor 0
- compat.fit | button.cmp-lockgo | sheet upgrade.sheet | free 5 seeker 0 advisor 0
- compat.meas | button.cmp-row.door | opens in place | free 0 seeker 0 advisor 11
- compat.meas | button.cmp-row.door | sheet upgrade.sheet | free 7 seeker 7 advisor 0
- guidance.blueprint | button.el-domsheet-cta.dpp-lockbtn | sheet upgrade.sheet | free 4 seeker 4 advisor 0
- guidance.chapters | button.el-domsheet-cta.dpp-lockbtn | sheet upgrade.sheet | free 8 seeker 8 advisor 0
- guidance.domain | button.el-domsheet-cta.dpp-lockbtn | sheet upgrade.sheet | free 32 seeker 16 advisor 0
- guidance.mentor | button~12/400 | opens in place | free 4 seeker 4 advisor 4
- guidance.mentor | button~14/500 | opens in place | free 4 seeker 4 advisor 4
- guidance.stars | button.el-domsheet-cta.dpp-lockbtn | sheet upgrade.sheet | free 8 seeker 4 advisor 0
- profile | button~11/400/uc | sheet profile.auth | free 4 seeker 4 advisor 4
- profile | button~13/400 | sheet upgrade.sheet | free 4 seeker 4 advisor 6
- reading.catalogue | button.role-pill.cat | sheet reading.wordsheet | free 4 seeker 4 advisor 4
- reading.catalogue | button.role-pill.cond | sheet reading.wordsheet | free 4 seeker 4 advisor 4
- reading.catalogue | button.role-pill.core | sheet reading.wordsheet | free 4 seeker 4 advisor 4
- reading.catalogue | button.role-pill.core.dp-newword | sheet reading.wordsheet | free 16 seeker 16 advisor 16
- reading.catalogue | button.role-pill.fric | sheet reading.wordsheet | free 4 seeker 4 advisor 4
- reading.catalogue | button.sharebtn.iconly.mg-wshare | sheet reading.share | free 4 seeker 4 advisor 4
- reading.dm | button.mg-link | opens in place | free 4 seeker 4 advisor 4

No tappable item other than a button, link or tab was found: a check for pointer-cursor elements on the catalogue, the energy tiles, the keyword pages, the Codex, the birth chart and the Almanac hub found only the reader's own page-turn area. The keyword chips of the function pages are not tappable in the new design.

## 5. Pages not reached, and why

- The purchase ceremony (UpgradeModal, state `ceremony`): plays only after a paid purchase. No dev hook. The returning welcome (`upgrade.welcome`) was reached by its hook.
- PasswordRecoveryModal: opens only from a password reset email.
- The signed-in profile and the Mentor's live conversation: need an account. The Mentor page shows "Sign in (Profile tab) to consult" after the consent.
- The error screen (ErrorBoundary): needs a crash.
- The share card's targets (Instagram, TikTok, X, save, copy) and every purchase button inside the upgrade sheet: not tapped on purpose.
- First run: each step was captured as it opens for a seeded chart. Its inner states (the place search results, the notification prompt) were not driven.
- Three things the journey stage still draws but that no door of the new design opens: the energy's domains section (`legacy.energy.domains`, walked by hook), the keyword sheet and the domain sheet (word sheets `kwOpen` and `domSheet` in JourneyStage.jsx, never shown). `legacy.manual` and `legacy.selfreport` open by route only and were walked once per tier on the reference chart.

## 6. Strings not classified

UNCLASSIFIED (no source found): 0 distinct. CODE-DRAWN (drawn by a known line, frame not found): 63 distinct. The 20 most frequent of both:
- 72 × `Mara` (compat.add.name)
- 24 × `What is Mara’s gender?` (compat.add.gender)
- 15 × `Oceans & Rains` (reading.catalogue)
- 15 × `Vines` (reading.catalogue)
- 15 × `Oaks` (reading.catalogue)
- 15 × `Oaks & Vines` (reading.catalogue)
- 15 × `Suns` (reading.catalogue)
- 15 × `Suns & Candles` (reading.catalogue)
- 15 × `Blades` (reading.catalogue)
- 12 × `Team or Solo` (reading.energy.fn.measures)
- 12 × `Reserved or Expressive` (reading.energy.fn.measures)
- 12 × `Focused or Multitasking` (reading.energy.fn.measures)
- 12 × `Flexible or Structured` (reading.energy.fn.measures)
- 12 × `Instinct or Research` (reading.energy.fn.measures)
- 12 × `When was Mara born?` (compat.add.date)
- 9 × `「木性溫暖，火伏其中」` (reading.energy.own.why)
- 9 × `「剛勝柔，故金勝木」` (reading.energy.own.why)
- 6 × `「方以類聚，物以群分」` (reading.energy.own.why)
- 6 × `「專勝散，故木勝土」` (reading.energy.own.why)
- 6 × `「因水潤而能生」` (reading.energy.own.why)
`Mara` is the name the walker typed into the add-a-person step. The plural circle names, the either-or measure names and the classical quotes are built or held in code. The script found the line that draws them, not the table they come from.

## 7. What looked broken or odd on the build (named, not fixed)

- No page error and no broken render in any run: no empty slot, no unfilled template, no missing picture path shown as text.
- The Mentor's consent page still names the Energy Manual ("I've read your chart and your Manual", and the context row "Full chart, Energy Manual"). The Energy Manual has no door in the new design.
- Two Day Master readings are live at once: the name on the catalogue opens the seven-section Day Master page (reading.daymaster), the seal opens the six-page reading (reading.dm). Their content overlaps.
- JourneyStage.jsx still holds three surfaces that no tap opens under the switch: the energy's domains section (elsec 'dom'), the keyword sheet (kwOpen) and the domain sheet (domSheet).
- The Codex, the Mentor, the profile, the upgrade sheet, the hour finder and the first-run steps are drawn with inline styles and the older voice (em dashes in the Codex and the hour finder). They carry no class names, so a selector for one of their slots is weak.

## 8. Self-check

- (a) Every page id in `pages.json` has at least one walked snapshot (125 of 125).
- (b) Four screenshots were read against the field list (almanac.year, reading.dm.run, compat.reveal, guidance.hub): no visible item missing. A script check on 16 pages for three chart and tier pairs (48 pages) compared every visible text node, image, drawing and background picture the browser holds with what the collector took: no difference.
- (c) Page errors in all runs: 0. Steps missed: 0. Runs not finished: 0.
- State classes on a slot (a domain bar that is open, tested, mixed or quiet. A lift arrow up or down) are folded into one field. The states show in `samples` and `evidence`.
- Field names are made from the page's own class words through a glossary (`scripts/naming.py`). They are plain but mechanical, and the map builder should rename the ones that read badly. Classless screens (first run, Codex, Mentor, profile, upgrade sheet) are keyed by tag and type size (`button~13/400`), so several of their slots share one field. Read `labels` and `samples` there.
- The collector takes a text block as the nearest block element. A term and its line in one block are also tried piece by piece (`station_part` under 1 means only part of the block is station text).

## 9. Files

The raw snapshots, one file per chart and tier, are in `raw/` (gzip, JSON lines). `pages.json`, `fields_raw.json`, `walk_log.txt`, `PROGRESS.md`, `scripts/` (collector.js, lib.mjs, walk.mjs, extras.mjs, index-content.mjs, textindex.py, pageid.py, build.py, registry.py, naming.py, finalize.py, summary.py, jobs.txt, jobs2.txt).
