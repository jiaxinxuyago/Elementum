FAIL

# Phase 1A buddy check: the UI field census

Checker's own walk on port 5193, new design on, 2026-12-04. Four blockers. The census is close: outside the four blockers no page slot was found on screen without a field. The blockers are rule errors, so each repeats, and each would put wrong rows in the map and the Schema tab.

## How this was checked

- Own collector and walker (`qa/qcollect.js`, `qa/qwalk.mjs`, `qa/qwalk2.mjs`, `qa/qwalk3.mjs`). The builder's scripts were read for selectors only and never rerun.
- Four full walks, 1,058 snapshots, 0 page errors: the reference chart 1995-04-29 18:00 at Advisor and at Free (today), a fifth chart 1984-07-22 09:00 at Seeker (clock 2026-07-07), a sixth chart 1968-12-25 with no hour at Advisor (clock 2027-03-15). Second persons 1992-11-08 14:00 and 1983-03-02 with no hour. Every reader read page by page, three domain tabs on four domains, every pill, every door.
- Three targeted walks: the Day Master page in full, the pages an Advisor door adds, the Year page by date and tier (`qa/probe-year.mjs`).
- Slot comparison of every area with the census (`qa/compare.py`, result `qa/compare-all.txt`), and of 28 page templates slot by slot (`qa/tmpl20.py`, `qa/tmpl.txt`).
- Code reading of `src/App.jsx` and every screen component for the page list.
- Own station finder over the 259 station files (`qa/stfind.py`, `qa/stcheck.py`, `qa/misclass.py`).
- Four screenshots read: the reading catalogue, the function measures page, the Year catalogue, the compatibility reveal.

Counts recounted from the files: 125 pages (reading 82, flow 20, catalogue 11, utility 7, art 5). 2,983 fields (text 1,744, icon 597, mark 323, image 319). Text classes STATION 399, LABEL 904, DERIVED 260, CODE-BUILT 167, CODE-DRAWN 14. FIXED 811, VARIES 428. All match SUMMARY.md. Every page id has fields and every field has a page.

## Blockers

### B1. Missed pages with data: the Advisor pages a door adds to the Day reading

- Evidence in code: `src/components/dashboard/almanac/AlmanacDayB1.jsx:288`. At Advisor the door "How today was read from your chart" adds three pages (`div.alp-work.w1` to `w3`, each a `Workings` block) to the reader. The same in the month reading and, as two pages, in the day's condition (`adb-why`, line 340).
- My walk (`qa/qwalk3.mjs`): the Day reading goes from "4 of 4" to "4 of 7" on the reference chart and from "5 of 5" to "5 of 8" on the fifth chart. The condition goes from 3 pages to 5. The month from 2 to 5.
- The census: no field under `almanac.day.sits.*` has `alp-work`, `al-five`, `al-land`, `al-fx` or `al-ripple` in its selector. Of the 28 slots on those three pages, about 20 have no field at the same slot and parent: the energy card (`div.al-fx > b` "Water, over Water", `div.al-fx > span` "Expression · you grow it", `span.al-ripple > svg.ink-ripples` "Loudness 2 of 5", `div.al-l > span.r` "every 12 days"), the land map on the four gates (`div.al-land`, `span.al-landgate` dots, "you · 31", the tie lines), and the five energies figure (`div.al-fivecell` shares, `span.al-fivedot` plus sign).
- Why it was missed: the builder's door probe takes one snapshot of the page it stands on after the tap and closes the door. It never walks pages the tap adds. `walk_log.txt` shows "almanac.day.sits pages 4" for every Advisor run.
- The month's three pages are in the census only by accident (2 of 31 snapshots, one date), so every class on them (LABEL, FIXED) rests on one or two charts. The condition's two pages were caught on 7 of 12 snapshots.

### B2. The thirteen Year ids hold three templates and an overlay

- The Year route draws three templates with the switch on (`qa/probe-year.mjs`): `AlmanacYearB2` (`main.al.yc`, the three tiles), `AlmanacYearB1` as its fallback when the picked year has no reading (`AlmanacYearB2.jsx:101`. On 2027-02-20 at Seeker and Advisor both "The year before" and "The year after" land on it: `main.al`, "The Fire Goat year", 19 reader pages), and `AlmanacYearOld` on a date before 3 February 2026.
- The builder's own raw data: 58 snapshots of the fallback and 12 of the old page are filed under `almanac.year`, `almanac.year.energy`, `.zodiac` and `.measures` (the tile tap found no tile, so the same page was saved three times). 128 Free snapshots were taken with the upgrade sheet still open over the page.
- Result in `fields_raw.json`: of the 609 fields on the 13 `almanac.year*` pages, about 232 belong to the fallback or old page (Seeker only, seen on 22 snapshots or fewer: `p.yr-mantra`, `span.yr-hex`, "How this year feels", "1 of 19 · 5 min"), and 90 are upgrade sheet strings ("Unlock", "$9 once", "Seeker for life: every full reading, forever") on 10 pages. `almanac.year.energy.open`, `.zodiac.open` and `.measures.open` carry 65 foreign fields each. `pages.json` names `AlmanacViews.jsx` and "S, Hero, Lock" as their component for that reason.
- The fallback year page is itself a missed page with data: a line to keep, the hexagram, the year's two signs, where the year lands. It has no id of its own. A reader meets it from 4 February 2027 through the year switch.

### B3. Data classed as LABEL, by rule

The LABEL rule (the same string on nine of ten snapshots over two charts) fails in four ways. Each drops chart or calendar data into the interface strings.

1. A set that every chart shows, in slots the chart decides. My fifth and sixth charts change the string in the same slot on 47 of 115 multi-valued LABEL slots (`qa/permcheck.txt`). The clear data cases, 25 fields on 11 pages (`qa/label_data.json`):
   - `reading.catalogue`: `button.node.n-{el} > span.fnlab` (the function of each wheel node), `span.mg-rv.{role}` (its relation), `button.v5-askdot > small` (the function under each energy dot), `span.pip.{dir} > i.wm-verb` (Grow or Release). Reference chart "Mind, Action, Body, Expression, Order". Fifth chart "Expression, Body, Action, Mind, Order".
   - `reading.share`: `span.sn-cell` (element names in dominance order), `em` (function names). `revelation.naming`: `span.rvl-dot > span`.
   - `almanac.month`, `almanac.month.lands.open`, `almanac.year`, `almanac.year.measures.open`: `span.amb-barlab` and `span.yc-barlab` (which domain sits on which bar) and the state word `em` (Open, Tested, Quiet, Mixed). `almanac.month.lands.domains > small`.
   - `guidance.domains`: `span.dp-scrollname`, `span.dp-scrollgo` (the order of the eight scrolls). `profile.chart`: `span.pos-dom` (the domains each seat rules).
   The same component is classed STATION on `reading.sheet` (`span.fnlab`) and LABEL on `reading.catalogue`.
2. A string that varies by the date only, on pages walked on one date. Example: `guidance.chapters.decade` lock box "2026, a Fire year: what it brings you, and each year to 2031." is a code frame with three slots (`ChaptersViews.jsx:187`). `almanac.hub > span.ahb-ey` "This year · a Fire year".
3. A flow walked with one input. In `compat.add.current`, `.gender`, `.hour`, `.hourwindow`: `div.cfb-seat.them > b` "The Jewel" is the added person's archetype name (`CompatFriendB1.jsx:122`, STEM × 10), `small` "1 Jan 1991" is their date, `img.cfb-seal` is their seal (FIXED), `img.cfb-art` is FIXED on one painting.
4. Motion turned off. `firstrun.welcome` rotates ten plates (`WelcomeScreen.jsx:19`, one image and one name for each Day Master). With reduced motion the walker saw the first only: image FIXED, "The Oak" LABEL.

### B4. A wrong station key that repeats by rule

- The matcher takes any live station string that equals the text, without regard to case or to what the string is, and lists the family with the most hits first. Short vocabulary words therefore get a family they do not come from.
- 44 STATION fields (`qa/stcheck.py`, `qa/stcheck.json`):
  - 30 fields with `ELEMENT_GOD.edge` first. The ten function measure names ("Responsibility", "Intuition", "Warmth") match the lower-case id in `edge.metric`. Their source is `FUNCTION_METRICS/<Function>.json#bars[].label`. The domain names ("Career", "Family") match the tag list `edge.domains[]`. Pages: `almanac.day`, `almanac.hub`, `almanac.month`, `almanac.year` and its three opens, `reading.energy`, `reading.energy.fn.measures`, `revelation.story.energy`, `almanac.day.sits.lands`, `reading.energy.fn.where`.
  - 11 fields with `STEM.door_note` first for an element name ("Wood", "Earth"): `guidance.chapters.open` (six fields), `reading.dm.core`, `reading.energy`, `almanac.month.sits.behind`. The back row "WOOD · THE FUNCTION" on `reading.energy.fn.measures` carries the same wrong key.
  - 3 fields with `FUNCTION_METRICS.function` first for a function name ("Body", "Action"): `reading.sheet` twice, `guidance.chapters.years`.
- In my sample of 25 STATION fields, 3 have a wrong first key, all by this rule: the back row "YOUR DOMAINS · CAREER" on `guidance.domain.year` (a code frame, `JourneyStage.jsx:1612`), the three words on `almanac.year`, the element names on `guidance.chapters.open`.
- `station_hint` on 98 LABEL fields is the same kind of coincidence ("Release" gives `tpl_year.hexname.40`, "You" gives `GOD.family_brief`, "Early" gives `tpl_year.hexname.46`). It must never be read as a source.

## Should fix

- S1. FIXED is "not seen to change", and three kinds of mark escape it.
  - Composite figures whose label never changes: the dominance wheel on `reading.catalogue` and `reading.sheet` (`div.wheel.mg-wheel.wm`, node size and seat follow each element's share), the life line `div.dp-life` (four pages), the dominance bar `span.mg-dbar` (`revelation.story.energy`, `.model`), the bead count `span.ink-count` (three pages), the four blueprint gate figures `div.bpf.bpf-gates`, `div.al-signs`, `div.al-five`, `div.al-land`. All FIXED, all driven by the chart.
  - A value held in an inline style: `reading.energy.fn.measures > span.ink-thread > svg.ink-bead` is FIXED with one hash. The bead's place is `style="left: calc(...)"` (`InkMarks.jsx:78`). On `reading.energy` the same thread is VARIES with 14 values.
  - A slot split by its state class into fields that are each FIXED: `svg.taichi.yang` and `svg.taichi.yin` (four pages, one POLARITY mark), `span.ink-lift.even` beside `span.ink-lift.{dir}` (one LIFT mark), `span.pip.who.wm-balanced`, `wm-catalyst`, `wm-friction`. SUMMARY.md section 8 says state classes are folded. They are not.
  - A field seen on one chart: `guidance.chapters.decade > div.sec-art.band` FIXED "chapter_late.png" (my fifth chart shows `chapter_home.png`), `almanac.year` second bead field FIXED "Leans with you" (seen once).
- S2. Marks, icons and images on my pages. 170 of 323 marks carry an aria label that names the measure ("Mood: level 4 of 5", "Career: Open, weight 2 of 3", "Who gives: Them, a little"). Good. These do not name it: both marks on `reading.energy.fn.measures` (the level is a hash, the measure name is the sibling `span.ej-mhead > b`), `reading.dm.core > span.ink-level`, the year lift arrows in `guidance.chapters.*` (`span.lc-yc`). The seven compatibility measure icons (`span.ink-lab > svg.cm-ico`, drawn by `compatMeasureIcons.jsx`) are recorded as marks with the row's aria and have no icon id. 20 icons carry a hash where a sprite id is missing. Image path patterns are right on every page checked (`/concept-arts/stems/{stem}.png`, `/concept-arts/stems/proc/{stem}-{el}.png`, `/concept-arts/dots/dotf-{el}.png`, `/concept-arts/pairs/strip_{stem}_{el}.png`, `/concept-arts/sections/compat_{el}_{el}.png`, `/concept-arts/sections/year_{el}.png`). A pattern with `{el}` and the class FIXED means "chosen by ELEMENT, the same set on every chart". The map builder must read the pattern, not the class.
- S3. Station text classed as code text.
  - `reading.daymaster.head > p.dmp-mani` (CODE-BUILT, frame `archetypeSource.js:151`) is `STEM/<stem>.json#manifesto` with the dot changed.
  - `reading.energy.own.why > p.el-classic` (CODE-DRAWN, 12 quotes) is `ELEMENT_PAIR/<a>_<b>.json#mechanism.classic` inside corner quotes.
  - The five either-or measure names ("Team or Solo", in `reading.energy.fn.measures > span.ej-mhead > b`) are `FUNCTION_METRICS/<Function>.json#bars[].ends` joined by "or" (`MetricBars.jsx:65`).
  - The pairing names in `guidance.blueprint.pairings > span.dpp-meta` ("Pressure feeds the Sage · 杀印相生") are `TG_PATTERN/<key>.json#name_en` and its Chinese name.
  - The circle names ("Oceans & Rains") are built from `STEM.archetype_name` (`CompatCircle.jsx:24`).
- S4. The `frame` of a CODE-BUILT field is a guess. In my 15 samples the class is right for 14 (one is S3), the `code` line is right for all, and `frame` is wrong for 5 (`year.js:723` for the back row "Fire Horse year · The energy", `ReadingPillarChartCard.jsx:89` for `button.mg-next`, `GuidanceHub.jsx:50` for the upgrade sheet title, `content/almanac.js:395` for "How your Body measures", `content/depth.js:102` for "Release Metal, Earth and Fire. Grow Water and Wood.").
- S5. 171 text fields hold more than one class in one slot (`mix`). The class shown is the largest share. Example: `reading.wordsheet > p.wp-body` is CODE-BUILT with seven code strings and three station families. The map builder must split these, one variable for each source.
- S6. `upgrade.welcome` is incomplete. The sheet fills over two seconds. Missing: "Full Energy Map readings", "Life Chapters: your decade-by-decade arc" and the button "See what's waiting for you →". The tick and the first line are classed DERIVED.
- S7. `profile.auth` holds the sign-up form only. `AuthModal.jsx` has four more views: sign in, confirm your email, forgot your password, check your email, and the checkout wording.
- S8. `pages.json` names a child component and its file as the page's own on at least 15 pages: all `almanac.year*` (the page is `AlmanacYearB2.jsx`), `almanac.month.sits.*` (`AlmanacMonthB1.jsx`), `reading.energy.own.nature` and `.why`, `reading.energy.fn.remedy` and `.where` (`FunctionReading.jsx`), `guidance.blueprint.*` (`DepthViews.jsx`).
- S9. The Almanac ids name the first section on a page, and sections pack onto pages by tier. "Behind this reading" is its own page at Free and Advisor and sits under `almanac.day.sits.week` at Seeker, so `tiers` on `almanac.day.sits.behind` and `almanac.day.cond.behind` reads "free, advisor". The template is the section.
- S10. The three `legacy.*` ids (49 fields) are not pages of the new design. They belong in the obsolete section.

## Task 1. Pages

- My list from the code agrees with `pages.json` on every route and reader, apart from B1, B2 and the pages below. No wrong `kind` found. `reading.wordsheet` reads better as utility. `codex.entry` is the open state of `codex.hub`, not a second page.
- The "not reached" list, judged:
  - The purchase ceremony (`CeremonyScreen`, `UpgradeModal.jsx:483`): not reachable without an account and a server answer. It holds data the map needs: the seal image by STEM × 10 (`SealMedallion`), the flood colour by ELEMENT × 5, one line "Your reading has been unsealed." Add it from the code as `upgrade.ceremony`.
  - The signed-in profile: not reachable. One derived field, "Signed in as {email}", and a sign out button (`ProfileScreen.jsx:247`). Add both to `profile`.
  - The Mentor's conversation: not reachable. No archetype data. The reply text comes from the model. List the input and the two greeting lines as labels.
  - PasswordRecoveryModal and the error screen: labels only. List from code.
  - First run inner states (place search, notification prompt): user input and labels. Acceptable.
  - The keyword sheet, the domain sheet and the dot card in `JourneyStage.jsx`: confirmed closed under the switch (their only callers sit in the branch the switch turns off).

## Task 2. Fields

- Slot comparison on every area and on 28 templates (catalogue, energy tiles, own and function pages, Day Master, run pages, domain open, chapters open, stars open, two blueprint pages, the four Almanac catalogues, compatibility reveal and reading, the birth chart, the upgrade sheet, a first run step, the naming, the share card, the Codex).
- On screen with no field: only B1 (20 slots), S6 (3 strings) and S7.
- Fields not on screen: B2 (about 322 fields) and the legacy pages. Nothing else.

## Task 3. Classification, 60 samples (`qa/sample60.json`)

- STATION 25: 22 confirmed in the station file and key by my own search. 3 wrong first key (B4). Two more are code frames with one station slot ("Your type · The Vine · Order mode", "Year Gate · Early Chapter").
- CODE-BUILT 15: 14 confirmed. 1 is station text (S3). Frame wrong on 5 (S4).
- LABEL 10: 9 never varied on my fifth and sixth charts, other dates and tiers. 1 is data (the year line in B3 point 2). Over all 389 LABEL slots my walk could test, no single-valued label changed, apart from tier wording.
- DERIVED 10: 9 confirmed. 1 is a label (`upgrade.welcome`, S6).

## Task 4. The 63 strings and the 167 CODE-BUILT fields

- Acceptable for the map with a code source for each, after S3 is applied. The 63 are: the typed name "Mara" (user input), 12 classical quotes (station), 5 either-or names (station), pairing names (station), circle names (built from station names), "Water underneath", "Quiet: Wealth, Love" and "2026 · a Virtuoso year" (code frames, sources `AlmanacViews.jsx:276`, `AlmanacMonthB1.jsx:141`, `DepthViews.jsx:250`).
- The 167 are real code text: the five lift words (`chaptersResolve.js:30`), the star names (`engine/depth/stars.js`), the structure names (`engine/depth/chartDepth.js:36`), the measure fact lines (`engine/dayMetrics.js`, `engine/compatMetrics.js`), the chapter and domain meta lines. Each needs the NOT_IN_STATION flag. Take the source from `code` and confirm it by hand. Do not copy `frame`.

## Task 5. Marks, icons, images

See S1 and S2. Icon ids are sprite ids and right on all pages checked. Image patterns are right. FIXED and VARIES cannot be trusted for composite figures, style-held values, state-split slots and fields seen on one chart.

## Notes

- SUMMARY.md section 7 is right about the two live Day Master readings and the Mentor's wording.
- The Year page falling back to the older layout from February 2027 looks like an app defect. It is named here and not fixed.
- My own walker left the welcome sheet open over later pages and stopped the Day Master page at 5 of 7 on its first pass. Both were mine, filtered or rewalked, and do not touch a finding.

## Corrections the builder must apply

1. Walk the pages a door adds. After every in-place door at Advisor, read the reader to its end: the Day reading (3 pages), the day's condition (2), the month (3), on every chart and date. Give them ids (`almanac.day.sits.work.*`, `almanac.day.cond.why`, `almanac.month.sits.work.*`).
2. Split the Year ids. Keep only `main.al.yc` snapshots under `almanac.year*`. File the fallback as its own pages (`almanac.year.fallback.*`), flag it for the director, and send the pre-February-2026 page to the obsolete list. Close the upgrade sheet before any snapshot and drop the 90 sheet fields from the year pages.
3. Fix the LABEL rule. A label is one string in one slot instance on every chart, date, tier and input. Test per slot instance, add at least one more date to every non-Almanac page, enter three different birth dates in the add-a-person flow, and run the welcome screen with motion on. Reclass the fields in B3.
4. Fix the station matcher. No match without regard to case. No match on id or tag fields (`edge.metric`, `edge.domains[]`, `dm_element`, `door_note`, `function`, `ruling_domains`, `target_domains`). Vocabulary words of an axis (element, function, domain, gate, measure names) take their one true source. Drop `station_hint`. Rebuild the 44 fields in B4.
5. Reclass S3 as STATION with the keys given.
6. Merge state-split slots into one field (yin and yang, even and direction, the three pip states). Mark composite figures VARIES with what drives them. Read inline style for the bead. Mark any field seen on fewer than two charts as "unproven", not FIXED or LABEL.
7. Name the measure on every mark (take the sibling label where there is no aria). Record the seven compatibility measure icons as icons with ids.
8. Carry `mix` into separate fields.
9. Complete `upgrade.welcome` and `profile.auth`. Add from code: `upgrade.ceremony`, the signed-in rows of `profile`, the recovery sheet, the error screen, the Mentor conversation.
10. Correct `component` and `file` in `pages.json` to the page's own component. Move the three legacy ids to the obsolete list.
11. State in SUMMARY.md that the Almanac ids are sections, and list which section sits on which page at each tier.

Files of this check: `work/1a/qa/` (scripts and result lists). Raw walks: scratchpad `qa1a/`. Server on 5193 stopped.
