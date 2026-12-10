FAIL

# Phase 5 buddy check: the dev bar's Schema tab

Date 2026-12-04. Checker: the Phase 5 buddy, who did not build it. Dev server on 5200 (previews of three builds on 5201 to 5203, a temp copy with the corrections on 5204). All stopped at the end. The slim copy did not change while I worked: `dataVarMap.generated.json` md5 `bb79c03efa8b`, map hash `c9a1438c73c2`, at every check from 12:52 to the end.

## The result in one paragraph

At a phone frame of 390 x 844 the tab is right. My own walk stood on 131 of the 135 pages, 2,477 stops, with charts and dates the builder's sweep did not use, and read the tab in the UI at every stop: no row differs from the source, the tab and the hook agree at every stop, and at 844 the page named is the page on screen at every stop. It fails on three things the builder's sweep cannot see. One: the address the app opens on. With no hash (every cold open) the Welcome screen is on screen and the tab says no page of the map. Two and three: a frame shorter than 844. The sweep walks one height. At 667 the Almanac month reading has a page the tab cannot name, and Life Chapters has pages where the chapter's own reading is on screen and the tab lists another template's 14 fields, none of them that reading. A laptop window under 884 px high gives a shorter frame, so the owner will meet this. Nothing reaches a reader of elementum.life: that part passes in full.

Counts: 3 blockers, 9 should-fix, 16 notes.

| | |
|---|---|
| Pages of the map | 135 |
| Pages my walk stood on | 131 (not: `profile.recovery`, `upgrade.ceremony`, `app.error` in the walk, `app.tabbar` which is a bar) |
| Pages right at every stop of the walk | 130 |
| Pages wrong | 1 named wrongly in the walk (`guidance.chapters.sections` at 667, where `guidance.chapters.chapter` loses its fields), 1 not named in the walk (`almanac.month.sits.open` at 667), 2 not named outside the walk (`firstrun.welcome` on a cold open, `profile.chart` by an older link) |
| Stops | 2,477. Right 2,460. Wrong 17, all at frame height 667 |
| Rows that differ from the source | 0 at 2,477 stops. 0 of 1,042 fields and 1,600 bindings through the picker |
| The tab against `__schemaPage()` | 0 differences at 2,477 stops |
| Selectors that resolve on their page | 1,015 of 1,042 (22 do not, 3 have no selector, 2 sit on a page nobody reaches) |
| Precache of the build without dev tools | HEAD 37 entries, 4,485.39 KiB. Now 36 entries, 4,459.42 KiB |
| Entry chunk of the build without dev tools | HEAD 1,750,585 bytes. Now 1,750,566 bytes |

## Blockers

### B1. The first screen of the app has no page in the tab

What: the tab reads the raw address (`schemaPage.js:101`, `hashNow`). The app reads it through `readHash()` (`App.jsx:315`): lower case, an older link lands on the page that replaced it (`ROUTE_ALIAS`), and an empty or unknown name is the Welcome screen. So on every cold open of the dev link, where the address has no hash, the Welcome screen is on screen and the tab says "No page of the map is on screen (route none)". The map holds that page: `firstrun.welcome`. It is the first thing the owner sees when the dev link opens.

Evidence (`qa/coldopen.mjs`, `qa/coldopen.json`, `qa/alias.mjs`, `qa/alias.json`, screenshot `qa/shots/coldopen-new.png`):

| Address | On screen | The tab |
|---|---|---|
| no hash, a new reader | Welcome | No page of the map is on screen (route none) |
| no hash, a reader with a chart, 1 s and 3.5 s after the load | Welcome | the same |
| `#/nowhere` | Welcome | No page of the map (route nowhere) |
| `#/chart-reveal` (an older link) | the birth chart | No page of the map (route chart-reveal). The map holds `profile.chart` |
| `#/app-decade`, `#/read-elemental`, `#/APP-TODAY` | catalogue, catalogue, Almanac hub | right, since those tests do not read the route |

The builder's sweep always sets the route with `__goto`, so it never stands on an address the app has to read.

Correction, in `schemaPage.js` line 101, in place of the one line (tried in a temp copy, `qa/fixcheck.mjs`: the cold open names `firstrun.welcome`, `#/nowhere` names `firstrun.welcome`, `#/chart-reveal` names `profile.chart`):

```js
// The route as the app reads it (App.jsx readHash): lower case, an older link lands on the page that replaced it,
// and an empty or unknown name is the welcome screen.
const OLD_LINK = { 'app-energymap': 'app-reading', 'read-elemental': 'app-reading', 'read-daymaster': 'app-reading', 'read-tengods': 'app-reading', 'read-forces': 'app-reading', 'read-chapters': 'app-reading', 'read-patterns': 'app-reading', 'read-seasonal': 'app-reading', 'read-locked': 'app-reading', 'chart-reveal': 'app-pillars', 'app-decade': 'app-reading' };
const hashNow = () => { const h = window.location.hash.replace(/^#\/?/, '').toLowerCase(); const r = OLD_LINK[h] || h; const flow = window.__screens; return r && (!flow || flow.includes(r)) ? r : 'welcome'; };
```

`window.__screens` is the app's own route list, set in dev (`App.jsx:469`). The list of older links is a copy of `ROUTE_ALIAS`. A cleaner way, if the director will touch `App.jsx`: set `window.__screen = screen` beside `__screens` and read that. Add one stop to the sweep that loads the address with no hash.

### B2. Almanac, month, "How it sits with you": a page the tab cannot name at a frame of 667

What: at 844 the advice line is glued to the first page of the month reading. At 667 it lands on a page of its own (page 2 of 3: "Advice. Use your Action at your usual pace."). The test of `almanac.month.sits.open` asks for the painting (`section.alp img.amb-art`), which is not on that page, so no test holds. The tab says "No page of the map is on screen (route app-month, reader almanac-month-sits-2026-11-07)", still so 2.7 s after the turn. The advice line is a field of `almanac.month.sits.open`.

Evidence: run `A:advisor:667`, stop "month sits card 2" (`qa/analysis.json`, list `wrong`). Seen again by hand: `qa/shots/h667-month-sits-card2.png`. It did not show on the other two charts at 667 (the advice fitted the first page).

Correction, in the source (`Reading/Database/datamap/pages.json`, Phase 2's data, then `node tools/build-data-var-map.mjs`): the test of `almanac.month.sits.open` becomes `"visible": "section.alp img.amb-art, section.alp .al-advice"`. The day reading glues its advice the same way, so give `almanac.day.sits.open` the same: `"visible": "section.alp .adb-flow, section.alp .al-advice"`. Tried in the temp copy: the page is named `almanac.month.sits.open` with its 7 fields, and a walk of the temp copy at 667 (205 stops) and at 844 (the regression line at the end of this file) shows no page named twice.

A guard worth adding in `findPageIds`: when a reader is on screen and no test holds, say "a page of this reader the map has no test for" and list the templates of that reader, so the tab never reads as if nothing were there.

### B3. Life Chapters at a frame of 667: the chapter's reading is on screen and is not in the tab

What: at 667 a chapter's own reading runs on to a page with no chapter head: the heading "The energy" with the chapter energy reading, and "Underneath" with the ground line. No head, no board, no decade, so the only test that holds is `guidance.chapters.sections`. Its 14 fields do not hold the three that are on the page ("Underneath heading of the chapter", "Chapter energy reading" which is `tpl_chapters · ENERGY · chapter` on FAMILY·GATE·DIRECTION × 40, "Chapter ground line"). They are fields of `guidance.chapters.chapter`, whose test needs `.lc-ehead`. The second block rule cannot bring it in, since it only lets a sibling's `absent` through, never a missing `visible` (`schemaPage.js:167`). Worse, the row "Working with it line - tpl_chapters · ENERGY · chapter_manual - FAMILY·DIRECTION × 10" shares its path with the two paragraphs, so a tap on it lights the chapter's reading and says "On the page now (2 places): Since your late teens you have lived with Metal". The owner reads the wrong variable and the wrong axis for the text on screen.

Evidence (`qa/chapters-lost.mjs`, `qa/chapters-lost.txt`, screenshot `qa/shots/h667-chapters-card5-tap.png`):

| Frame | Stops where the card holds "The energy" | The tab lists the variable | Stops with "Underneath" | The tab lists it |
|---|---|---|---|---|
| 844 (9 chart and tier pairs) | 32 | 32 | 28 | 28 |
| 667 (A:advisor, B:seeker, E:seeker) | 21 | 5 | 17 | 6 |

16 stops, for example `A:advisor:667` Life Chapters 5 of 19, and 3, 7, 20, 24 of 28 read in full. `B:seeker:667` 7 and 9 of 16. `E:seeker:667` 7 of 15.

Correction. The map's templates of the packed readers were censused at 844 only, so this is Phase 2's data and Phase 5's sweep together.
1. Source (`pages.json`, then the tool): add to `guidance.chapters.sections` the three fields that can run on to it, copied from `guidance.chapters.chapter` with their `vars`, `sel`, `from` and `locked_for`, each with the note "the chapter's reading run on to a page of its own, met at a frame of 667". Tried in the temp copy: the page then lists all three (`qa/fixcheck.json`). It leaves a smaller fault: the three paragraphs of a chapter share one path (`div.fit-b > p.elpos-domread.dp-text`) and the headings share `span.lc-sec`, so on a decade or board page the sections block can show "Underneath heading of the chapter" beside the decade's own heading row.
2. The clean cure is a mark of its own on each section of a chapter in `ChaptersViews.jsx` (a class on the heading and its paragraph: energy, ground, working), then paths that use it. That is app code behind the design switch, for the director to rule on.
3. The sweep walks 667 as well, and checks what is on the card (see S1).

## Should fix

### S1. The sweep cannot see a wrong page inside a reader, a second height, the address, or the tab itself

Read `tools/qa-schema-sweep.mjs` in full. It has no allow list and no skip that hides a failing page. It fails when it should on four of five breaks, tried in scratch copies with a stub after the hook's answer, one short run each (`nohour:free`, 27 stops. Every one exits 1 since a short run misses pages, so read the counts):

| Break | Result |
|---|---|
| as is | 18 pass, 0 fail |
| the finder names `guidance.hub` on the catalogue | 1 fail: "not reading.catalogue: got guidance.hub" |
| a page with fields shows no rows | 1 fail: "profile.chart: no rows" |
| a row with no count | 1 fail: "row without variable, axis or count" |
| two pages swapped inside a reader (`reading.dm.who` with `.core`, `guidance.stars.open` with `.guests`) | 18 pass, 0 fail. Not seen |

Its last line as is on my port: `SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 1 thin. 84 second blocks met. 1653 stops on 11 runs in 569s.` Exit 0. It passes while B1, B2 and B3 stand.

What it cannot see, and the correction for each:
- A card of a reader is checked against its family only (line 169: the id must start with `reading.energy.fn.` and so on). About 95 of the 135 pages are cards. Give each card its own mark. `qa/oracle.mjs` holds a working set of rules, one for every reader, each settled by looking at the card.
- One frame height (line 100, 390 x 844). Add 667 for Life Chapters, the domains, Stars, the Blueprint and the Almanac readers, with a check that the text on the card is listed (B3).
- The window is 390 wide, where the dev bar does not draw, so the tab is never opened. A crash in `SchemaTab.jsx` passes. Add one run at 1280 wide that clicks Schema and compares the tab's ids with the hook's (`qa/lib.mjs`, `readTab`).
- Every stop sets the route by `__goto`. Add a cold open (B1).
- A stop is tried three times over 1.45 s (line 156) and page errors and "steps the walk could not make" are printed and do not fail it (line 410). Fail on both.

### S2. With the error screen up, the tab leads with the page of the route

When the app's error screen is on screen ("A small adjustment. We couldn't place your birth data precisely") the tests that read the route alone still hold. On `app-profile` the tab shows `profile` with 5 rows and then `app.error`. On `chart-resonance`: `profile.hour.intro` then `app.error`. On `app-codex`: `codex.hub` then `app.error`. On routes whose test reads the page (catalogue, Almanac) it shows `app.error` alone, which is right. Reached with no chart and the loading screen forced (`qa/fixcheck-b4-error.mjs`, `qa/fixcheck-b4-error.json`). Rare for the owner, so not a blocker. Correction: `app.error` first in `SHEETS` (`schemaPage.js:128`). Tried: the tab shows `app.error` alone and names the page under it.

### S3. The filter counts on a singleton page count every field, not the rows shown

At 2,461 of 2,461 stops the counts equal the source for every field of the page. On the 11 pages that show singletons only they are not the count of what is shown. `compat.reveal` shows 3 rows and the chips read "All 19, Text 8, Metrics 4, Pictures 4, Derived 3, Flagged 11". Press "Flagged 11": "No field passes this filter." (`qa/shots/flt-flagged.png`, `qa/filters.mjs`). Correction in `SchemaTab.jsx:203`: skip a field when the page is cut to singletons and the field is not one (`singletonsOnly(p) && !every && !f.singleton`).

### S4. "Show every field" stays on for every page after it, and after any jump

`every` is one state of the Page view (`SchemaTab.jsx:152`) and a jump from the Flags or Axes view sets it (`:157`). After one jump, every catalogue and art page shows every field until the Schema tab is closed and opened again, in Follow mode too (`qa/check3.json`: after a jump, the catalogue shows 23 rows and the compatibility door 9). The owner asked for singletons on those pages. Correction: set `every` back to false when the page shown changes, and let a jump open every field for its own page only.

### S5. "not on screen" where the element is on screen: 11 paths

Of the 1,040 fields on a page my walk stood on, the element of 1,015 was found at one stop or more (961 by the tab's own reader on the rows it shows, 54 more by my reader on rows the tab hides by default). 22 were found at no stop (`qa/selectors.json`):
- 8 carry a class that changes with the chart, written as fixed. Seen in the DOM: `reading.catalogue` "Wheel centre: Day Master seal" is `button.center-seal.a-seal` and the button on screen is `button.center-seal.ms`, on every chart of the walk. The same path on `reading.sheet`. The others, by the classes the walk never saw: `reading.dm.run` two Codex test rows (`mg-tests`), `guidance.blueprint.pairings` "No hard bond line" (`dpp-note`), `guidance.chapters.gap` "Decade grow or release arrow" (`lc-dir.grow`), `guidance.domain.how` "Door to Life Chapters" (`fit-tail`) and "Closing note" (`dpp-note`). A path of this kind can also be found on one chart and not on the next: `reading.energy` "Function tile: role pill" is `span.role-pill.cat`, on the 1984 chart the pill is `span.role-pill.fric` and the row says "not on screen" beside the pill. Correction in the source: write the changing class as `{state}` so the reader makes it a prefix match.
- 1 path with a space: `guidance.blueprint.structure` "What protects it", `div.dpp-blueprint div.fit-b > div.dpp-item`. `stepCss` reads `dpp-blueprint div` as one class (`schemaPage.js:238`). My reader finds the element. Correction: split a step on spaces too.
- 2 paths with brackets are read as CSS with child steps (`schemaPage.js:252`), and a census path names ancestors, not parents: `guidance.mentor` "Conversation: your messages", `upgrade.sheet` "Resume card: the account email". Correction: turn ` > ` into a space there as well.
- 11 were not on the page on my charts or open on a tap (Codex rows of `reading.dm.run`, the raised wheel's pips, a year card's new decade line, and the like). Honest "not on screen".

### S6. A field in a sideways scroller: the row says it is on the page and the outline is drawn off the frame

`guidance.hub` "Blueprint scene: structure name in Chinese": "On the page now: 偏财格", outline at x 1592 in a 1280 window (`qa/shots/tap-16.png`). `bringIn` scrolls up and down only (`schemaPage.js:278`). Correction: scroll the sideways scroller too, or say "on the page, off to the side".

### S7. No legend

Nothing in the tab says what a chip means. The type chips (`text.vocab`, `text.template`, `metric`, `derived` and the rest) have no words at all. A flag chip's hover gives the flag id. `from Free`, the lock, `singleton` and `all shown` have a hover line, which a touch screen never shows. `(n to write)`, `, each year sign` and `no axis` are not explained. Correction: one closed fold at the foot of the Page view, "What the chips mean", with a line for each type, each flag, the tier and lock, singleton, all shown and the three tails. The words are in `00_BRIEF.md` section 4 and 4b.

### S8. "42 of 25 written" for a line written again each year sign

`writtenOf` (`SchemaTab.jsx:37`) prints `written of units`. For a variable with `per`, units is the need of one year sign and written counts every sign: `tpl_year · animal` reads "42 of 25 written", `tpl_year · tease` "4 of 120 written" (`qa/shots/look-4b-year-animal-open.png`). Correction: for a variable with `per`, print "42 written over the year signs, 25 due each sign".

### S9. The Axes view: a member of a long axis cannot be found, and "For example: none listed"

The box says "Search an axis, a name or a member". The slim copy holds four samples for an axis over thirty, so "丙午" finds nothing and JIAZI holds it (`qa/views.json`, search). 19 axes are over thirty. Correction: say so under the box ("a class over thirty is searched by its rule and four samples"), or have Phase 3 carry the members of the six calendar axes. And 20 axes have a rule and no sample: the line reads "the 24 cells of EVENT_KIND_GATE, and none. For example: none listed" (`SchemaTab.jsx:408`). Drop "For example" when there is no sample.

## Notes

1. Lag. Of 1,894 page changes in the walk, the read about 0.3 s after the last step (254 to 646 ms) still showed the page before at 179 and another answer, most often the two pages at once, at 67. At about 1.2 s all were right. A finer probe (`qa/check3.json`, lag): 22 changes, median 66 ms, worst 408 ms, none over 500 ms. No stale page at 1 s anywhere.
2. The observer. With the Chart tab: no observer made, no map request. With the Schema tab: one observer, alive in the Axes and Flags views too, gone when the tab closes. While 12 cards of Life Chapters turn: 21 calls, 0.4 ms in the callback, one pass of the finder 2.7 ms at the median and 9.3 ms at worst, no long task over 50 ms, tab open or closed (`qa/robust.json`).
3. The phone frame moves 25 px to the right when the Schema tab opens (the panel grows from 340 to 390 px, frame x 647 to 672). The DOM of the app is the same with the tab open or closed on 14 of 14 routes, design on and off (`qa/frame.json`). Pixels change on pages that paint by the window, since the frame moved.
4. The dev link's build precaches the `schemaPage` chunk (8,984 bytes) while the dev bar's chunk is ignored. Dev link only. `globIgnores: ['**/DevBar-*.js', '**/schemaPage-*.js']` would keep the two together.
5. The build without dev tools still emits the dev bar's chunk (51,077 bytes. 26,570 at HEAD). It names a map file that the prune takes out. Nothing loads it: 0 requests on 24 stops.
6. The Flags view reads "68 axes · 255 fields" under special families. The source flags 67 axes. The 68th is POLE, shown because two field bindings on it are flagged (`almanac.year.energy.close`, the closing line of each year sign). The builder's summary says 67. 11 flagged axes have no flagged field and no field at all, and read "No field of a page is bound to it", which is true.
7. The outline is not clipped to the phone frame: the stage painting (`tap-12.png`) and the cards beside the one in view (`tap-15.png`, `tap-17.png`) are outlined outside it.
8. "On the page now" for a picture with no text reads the nearest label and not the picture: the Almanac day tile's painting reads "Today. Water draws on your reserves" (`tap-27.png`). `holdsNow` looks for a label before the background picture (`schemaPage.js:270`).
9. With the design switch off the tab does not throw: 0 errors on 11 routes and 4 taps. It names `reading.catalogue`, `profile`, `profile.chart` and the Codex with the new design's fields, and says no page of the map on the Almanac, Guidance and compatibility routes. One line "the design switch is off, the map describes the new design" would be plain.
10. A link to an axis sets the search box to its id, so the link on POLE lists every axis with POLE in its id or members. The row is not opened. And after a jump, the Flags view comes back with its folds closed.
11. `__schemaPage()` gives no `secondFields`, which the builder's summary lists. The rows carry the same facts.
12. With my clock at 2027-03-10, "The year before" opens the older year page, which the map does not hold. The tab says no page of the map. That is the map of today meeting next year's content, not the tab.
13. With no chart and the loading screen forced, the app logs two console errors of its own (`identity.js:84`, `buildIdentity` reads a stem that is not there) and the error boundary catches them. Not the tab. With no chart the Today route draws an older page ("Your Readings") and the tab says no page of the map.
14. Text on a card that no path finds (`qa/uncovered.mjs`, chart A, Advisor). At 844: 30 of 119 reader cards hold a text that no path of the named pages finds and that is not one of their labels. I read the list (`qa/uncovered-844.json`): a star's name where the class changes (`span.dp-star.come` for a path written with another state), the word of a lift ("Leans with you"), the second paragraph of a month reading, the labels of the "Behind these measures" block where it sits on a measures page, small element names. The fields are in the map and the paths miss, which is S5 again and the census's to mend. No block is without a field at 844. At 667: 35 of 148 cards, and the only elements that 844 did not have are those of B2 and B3. So on this chart the two blockers are the whole loss at 667.
15. The director committed work files three times while I worked (12:52, 12:59, 13:00 UTC). The tree of `Elementum_App` is the same at each commit (`990a91ed3c32`), so the build of HEAD stands. Three of my early files (`qa/PROGRESS.md`, `qa/lib.mjs`, `qa/walk.mjs`) went into the 13:00 commit as they then were.
16. My dev server was stopped by the harness at its 30 minute limit at 13:22 UTC, in the middle of the second batch of walks. I started it again and ran the cut runs again from the start. The first batch (10 runs, 1,425 stops) ended before that and agrees with the second: 0 row differences, 0 differences between the tab and the hook.

## What passed, check by check

**1. Every page.** 16 record files, 15 chart, tier and height pairs, 2,477 stops. Charts 1995-05-13 16:00, 1978-11-03 22:00, 1984-03-08 11:00, 2001-07-20 with no hour, 1966-10-02 08:00 (a 丙午 year). Dates: today, 2026-08-17, 2027-03-10, 2027-06-20. The builder's five charts and its date were not used. At every stop the Schema tab was open in a 1280 wide window and read from its DOM: the page ids, each row's field, variable, tail, type chip, flag chips, tier, lock, singleton, all shown, the page's name, kind, tiers and field count. Compared with `pages.json`, `variables.json` and `axes.json` and with the hook. All 47 `(n to write)` bindings, all 12 `, each year sign` bindings, 227 of 235 `no axis`, 800 of 837 flagged bindings, 56 of 57 locks and 8 of 9 `all shown` were met in the walk and equal. The rest were read through the picker: 135 of 135 pages, 1,042 fields, 1,600 bindings, labels and fixed counts equal (`qa/allpages.json`). Every reader page by page with Next, the three tabs of all eight domains, the six sheets with the page under each named right (upgrade over the catalogue and over the hub, words, share, energy, sign-in, leave dialog, and the welcome back screen over the Almanac hub), the revelation, the eleven first run steps and loading, the Codex with the first entry open, closed, and another opened. `app.tabbar` was never offered. `app.error`, which the builder did not walk, is named right on a route whose test reads the page (S2 for the others).

**2. Second blocks.** `qa/second.txt`. At 844: 59 Life Chapters stops with two blocks (chapter with sections, board with sections, years with sections, gap with decade, chapter with decade, board with decade), 1 Almanac (week with behind). At 667: 5 (board with sections, years with sections). Every field a second block showed was on the page by my own reader (69 of 69). No domain, Stars or Blueprint page held two templates. The loss is B3, and it is on pages with one template named. A second look that does not lean on my rules (note 14): on chart A at 667 the only text that falls out of the tab, compared with 844, is that of B2 and B3.

**3. Catalogue and art pages.** 17 of 17 (`qa/check3.json`). 11 have singletons: the rows shown by default are the `singleton: true` fields of the source and no other, "Show every field" shows all, "Singletons only" brings them back. 6 have none (`firstrun.loading`, `firstrun.welcome`, the four Almanac catalogues): every field shown, with the line "No singleton on this page: every field is shown." S3 and S4 are the two faults here.

**4. Tap a row.** 40 rows on 20 pages (`qa/taps.json`, `qa/shots/tap-01.png` to `tap-40.png`). 12 screenshots looked at: 01, 03, 12, 14, 15, 16, 17, 22, 27, 30, 37, 39. 32 rows the checker finds on the page: the outline has the element's box in 32 and can be seen in 31 (the 32nd is S6), the text is the element's text in 28 and the nearest label in 4 (note 8). 8 rows the checker does not find: all say "not on screen". 2 of them through a path with a fixed class while the element is there (S5). The paths of the other 6 are found at other stops of the walk, and the one I looked at (`tap-22.png`, a year card on a page with no year card) is truly absent. The opened row's name, axis, forms, alternates, units, written, status and source equal `variables.json` on every binding of the 40.

**5. The Axes and Flags views.** `qa/views.json`. Axes: 133 of 133 rows equal the source through the DOM (display and count, name, kind, new axis tier, flags, status, field count, variable count, id, made of, members or rule and samples, basis, folder, each variable with its type and state, the list of fields). Search: 13 of 13 queries give what the slim copy holds, by id, display, name and member (S9 for a member of a long axis). Flags: 11 to write (open at first), 76 to home, 14 part only, special families 68 axes and 255 fields (note 6), count not proven 4, axis changed 10 axes and 119 variables, not in the station 86 variables: each equal to the source. 861 of 861 jumps land on the right page in the picker with the right row opened and in view. The picker: 135 pages in 10 groups, each group's count right, the source's order. Follow the screen turns back on after a pick and after a jump. The foot reads "265 obsolete rows".

**6. Nothing for readers.**
- (a) `git diff HEAD --stat -- Elementum_App/src`: `DevBar.jsx`, `devVariables.js` (deleted, now `dev/obsolete/`), `devtools.js`. New: `SchemaTab.jsx`, `schemaPage.js`, `dataVarMap.generated.json`, `obsolete/devVariables.js`. All under `src/components/dev/` or `devtools.js`. The hook in `devtools.js` sits inside `if (IS_DEV_TOOLS)` and is folded out of the build without dev tools (0 hits for `__schemaPage` in its entry chunk, 1 in the dev-tools build's).
- (b) Four builds into scratch folders. Without dev tools: no `dataVarMap.generated-*.json`, no `schemaPage` chunk, the dev bar's chunk not in `sw.js`. Precache 37 entries and 4,485.39 KiB at HEAD, 36 entries and 4,459.42 KiB now (the dev bar's chunk left it). Entry chunk 1,750,585 to 1,750,566 bytes. The list of emitted files is the same by name, 342 and 342. 15 chunk names changed hash: the dev bar's chunk by its content, the entry chunk because it exports 3 names fewer (what the old Schema view took from it), which renames its short identifiers, and the 13 chunks that import from it because the names they import changed (`BackBar`: `U as t, ct as n` became `B as t, at as n`, nothing else). Every identifier of four letters or more and every punctuation mark occurs the same number of times in the two entry chunks, bar 5 commas. Served on 5201 against HEAD's build on 5203, the same chart and clock: text and DOM equal on 10 of 10 routes, pixels equal on 9, the tenth (Guidance hub) settles after 2.5 s on both builds to the same picture (`qa/live.json`, `qa/guidance-shots.mjs`). No dev bar, `window.__schemaPage`, `__goto` and `__seedBirth` undefined, 0 requests for a dev file on 24 stops at 1280 and 390 wide, the service worker let run. Dev-tools build on 5202: 0 requests for the map with the Chart tab over three routes and 3 s, 1 when the Schema tab first opens, still 1 after Axes, Flags, Chart, Schema again, a route change and a call of the hook. The hook alone, tab never opened: 1.
- (c) Design switch off: note 9.
- The director's two lines in `vite.config.js` do what they say: `globIgnores` takes the dev bar's chunk out of both builds' precache and nothing else (the lists differ by that one name), and the prune removes the map file from the build without dev tools and leaves it in the dev-tools build (840,398 bytes, served as JSON).

**8. Robustness.** `qa/robust.json`. No chart: the tab opens and says no page of the map (B1 is that it should name the Welcome screen), the first run steps are named, no error from the tab. The map file aborted, a 404, a broken file, an empty object: the tab says "The map did not load: Failed to fetch. Run node tools/build-data-var-map.mjs in Elementum_App." (or "map 404", "Unexpected end of JSON input", "raw.pages is not iterable"), the hook rejects with the same words, the app keeps turning pages, and the map loads when the tab is closed and opened again. Console and page errors over everything I ran: 0 in the 2,477 stops and in the views, taps, check 3 and frame runs. 2 in the no chart run, the app's own (note 13). 4 "Failed to load resource" lines from my own blocking of the map file.

**9. Gates.** `npx eslint .`: 0 errors, 86 warnings, none in the dev files. The build without dev tools and the dev-tools build: both exit 0. Journey sweep on 5200: 17 of 17. Route sweep on 5200: 87 cells, every count 0. Schema sweep on 5200: PASS, the line under S1.

**10. Look and words.** Seven panel screenshots at 390 wide looked at (`qa/shots/look-*.png`: catalogue, function measures with a row open, Life Chapters, the year's animal page with a row open, Almanac day, the Axes view with JIAZI open, the Flags view with an axis open), and the panel in 12 tap screenshots. Readable, long ids wrap, `× 5` and `no axis` hold together, nothing cut off or on top of another thing. No italic, no em dash, no semicolon and no hedge in an interface string of `SchemaTab.jsx` or `schemaPage.js`. No legend (S7).

## The corrections, tried

A temp copy of the app in the scratch folder with B1, B2, B3 (part 1) and S2 applied, served on 5204. `qa/fixcheck.json` and `qa/fixcheck-b4-error.json` hold each case before and after. Regression walks of the temp copy: `A:advisor:667` over the five packed readers and `E:seeker:844` in full, 452 stops (scratch `qa5/w3`). No stop without a page where one was due, no page named twice, the month advice page named, and the only rows that differ from the source are the three added to `guidance.chapters.sections`. The pages of B3 keep the name `guidance.chapters.sections` and now list the chapter's reading.

## What I walked

`qa/walked.txt` holds the table below. Columns: state, stops (as a second block), stops judged wrong, charts, tiers, frame heights, fields whose element was found at best.

```
firstrun.loading                   right    7            ABE   afs 844      1 of 1
firstrun.step1                     right    7            ABE   afs 844      1 of 1
firstrun.step2                     right    7            ABE   afs 844      1 of 1
firstrun.step3                     right    7            ABE   afs 844      1 of 1
firstrun.step4                     right    7            ABE   afs 844      1 of 1
firstrun.step4a                    right    7            ABE   afs 844      1 of 1
firstrun.step5                     right    7            ABE   afs 844      2 of 2
firstrun.step6                     right    7            ABE   afs 844      
firstrun.step6a                    right    7            ABE   afs 844      
firstrun.step7                     right    7            ABE   afs 844      
firstrun.step7a                    right    7            ABE   afs 844      1 of 1
firstrun.welcome                   right    7            ABE   afs 844      2 of 2
revelation.naming                  right    7            ABE   afs 844      10 of 10
revelation.story.cond              right    7            ABE   afs 844      5 of 5
revelation.story.energy            right   35            ABE   afs 844      13 of 13
revelation.story.model             right    7            ABE   afs 844      10 of 10
revelation.story.rx                right    7            ABE   afs 844      7 of 7
revelation.story.who               right    7            ABE   afs 844      10 of 10
reading.catalogue                  right   30            ABCE  afs 844      22 of 23
reading.daymaster.claims           right    7            ABE   afs 844      7 of 7
reading.daymaster.edge             right    7            ABE   afs 844      5 of 5
reading.daymaster.five             right    7            ABE   afs 844      14 of 14
reading.daymaster.head             right    7            ABE   afs 844      9 of 9
reading.daymaster.run              right    7            ABE   afs 844      5 of 5
reading.daymaster.sign             right    7            ABE   afs 844      9 of 9
reading.daymaster.type             right    7            ABE   afs 844      11 of 11
reading.dm.condition               right   16            ABCE  afs 844      8 of 8
reading.dm.core                    right   16            ABCE  afs 844      12 of 12
reading.dm.energies                right   32            ABCE  afs 844      16 of 16
reading.dm.run                     right   16            ABCE  afs 844      12 of 17
reading.dm.who                     right   16            ABCE  afs 844      8 of 8
reading.energy                     right   35            ABE   afs 844      24 of 24
reading.energy.fn.keywords         right   70            ABE   afs 844      7 of 7
reading.energy.fn.measures         right   35            ABE   afs 844      11 of 11
reading.energy.fn.open             right   35            ABE   afs 844      8 of 8
reading.energy.fn.remedy           right   35            ABE   afs 844      11 of 11
reading.energy.fn.where            right   25            ABE   afs 844      8 of 8
reading.energy.own.hold            right   35            ABE   afs 844      8 of 8
reading.energy.own.nature          right   35            ABE   afs 844      11 of 11
reading.energy.own.why             right   35            ABE   afs 844      11 of 11
reading.share                      right    7            ABE   afs 844      13 of 13
reading.sheet                      right   35            ABE   afs 844      21 of 24
reading.wordsheet                  right    7            ABE   afs 844      5 of 5
guidance.blueprint.open            right   10            ABE   afs 667/844  4 of 4
guidance.blueprint.pairings        right    8            ABE   a   667/844  9 of 10
guidance.blueprint.runs            right    6            ABE   a   667/844  7 of 7
guidance.blueprint.season          right    8            ABE   a   667/844  12 of 12
guidance.blueprint.seen            right    5            ABE   a   667/844  6 of 6
guidance.blueprint.structure       right    6            ABE   a   667/844  7 of 8
guidance.blueprint.unseen          right    8            ABE   a   667/844  7 of 7
guidance.chapters.board            right   43            ABCE  afs 667/844  19 of 19
guidance.chapters.chapter          right   77            ABCE  afs 667/844  19 of 19
guidance.chapters.close            right   11            ABCE  afs 667/844  2 of 2
guidance.chapters.decade           right   72 (4)        ABCE  afs 667/844  32 of 33
guidance.chapters.gap              right    3            C     af  844      9 of 10
guidance.chapters.open             right   20            ABCE  afs 667/844  9 of 9
guidance.chapters.sections         WRONG   98 (60)   16  ABCE  as  667/844  14 of 14
guidance.chapters.years            right   49            ABCE  a   667/844  17 of 17
guidance.domain.decade             right   24            ABE   a   667/844  5 of 5
guidance.domain.how                right   46            ABE   afs 667/844  10 of 12
guidance.domain.locked             right   72            ABE   fs  667/844  10 of 10
guidance.domain.open               right  138            ABE   afs 667/844  13 of 13
guidance.domain.seats              right   43            ABE   afs 667/844  11 of 11
guidance.domain.year               right   19            ABE   a   667/844  5 of 5
guidance.domains                   right    7            ABE   afs 844      8 of 8
guidance.hub                       right   14            ABE   afs 844      8 of 8
guidance.mentor                    right    7            ABE   afs 844      1 of 3
guidance.stars.close               right    7            ABCE  fs  667/844  3 of 3
guidance.stars.guests              right  106            ABCE  afs 667/844  9 of 9
guidance.stars.open                right   12            ABCE  afs 667/844  3 of 3
guidance.stars.years               right   18            ABCE  a   667/844  5 of 5
codex.entry                        right   14            ABE   afs 844      4 of 4
codex.hub                          right   21            ABE   afs 844      4 of 4
almanac.day                        right    7            ABE   afs 844      11 of 11
almanac.day.cond.behind            right    7            ABCE  f   844      1 of 1
almanac.day.cond.measures          right   31            ABCE  afs 667/844  8 of 8
almanac.day.cond.open              right   19            ABCE  afs 667/844  5 of 5
almanac.day.cond.why.1             right    8            ABCE  a   667/844  3 of 3
almanac.day.cond.why.2             right    1            A     a   667      2 of 2
almanac.day.sits.behind            right   10 (1)        ABE   afs 667/844  2 of 2
almanac.day.sits.lands             right    7            ABE   as  667/844  8 of 8
almanac.day.sits.open              right   10            ABE   afs 667/844  9 of 9
almanac.day.sits.week              right    8            ABE   as  667/844  7 of 7
almanac.day.sits.work.energy       right    4            ABE   a   667/844  9 of 9
almanac.day.sits.work.five         right    4            ABE   a   667/844  4 of 4
almanac.day.sits.work.land         right    4            ABE   a   667/844  8 of 8
almanac.hub                        right    7            ABE   afs 844      18 of 18
almanac.month                      right    7            ABE   afs 844      13 of 13
almanac.month.lands.domains        right    9            ABE   as  667/844  7 of 7
almanac.month.lands.open           right   10            ABE   afs 667/844  7 of 7
almanac.month.sits.behind          right   10            ABE   afs 667/844  6 of 6
almanac.month.sits.open            right   10            ABE   afs 667/844  7 of 7
almanac.month.sits.work.energy     right    4            ABE   a   667/844  9 of 9
almanac.month.sits.work.five       right    4            ABE   a   667/844  6 of 6
almanac.month.sits.work.land       right    4            ABE   a   667/844  8 of 8
almanac.year                       right   17            ABE   afs 667/844  16 of 16
almanac.year.energy.close          right   17            ABE   afs 667/844  3 of 4
almanac.year.energy.open           right   17            ABE   afs 667/844  9 of 9
almanac.year.energy.portrait       right   51            ABE   afs 667/844  8 of 8
almanac.year.energy.reactions      right   42            ABE   afs 667/844  6 of 6
almanac.year.energy.signs          right  100            ABE   afs 667/844  13 of 13
almanac.year.measures.domain       right   59            ABE   as  667/844  9 of 9
almanac.year.measures.open         right   17            ABE   afs 667/844  12 of 12
almanac.year.zodiac.animal         right   50            ABDE  afs 667/844  5 of 5
almanac.year.zodiac.months         right   18            ABDE  a   667/844  10 of 10
almanac.year.zodiac.open           right   25            ABDE  afs 667/844  7 of 7
almanac.year.zodiac.stars          right   19            ABE   afs 667/844  6 of 6
almanac.year.zodiac.meetings       right    2            DE    a   844      4 of 4
almanac.year.zodiac.turns          right   19            ABDE  as  667/844  5 of 5
compat.add.current                 right    7            ABE   afs 844      9 of 9
compat.add.date                    right    7            ABE   afs 844      5 of 5
compat.add.gender                  right    7            ABE   afs 844      9 of 9
compat.add.hour                    right    7            ABE   afs 844      9 of 10
compat.add.hourwindow              right    7            ABE   afs 844      8 of 9
compat.add.leave                   right    7            ABE   afs 844      
compat.add.name                    right    7            ABE   afs 844      5 of 5
compat.door                        right   14            ABE   afs 844      9 of 9
compat.fit.open                    right    7            ABE   afs 844      9 of 9
compat.fit.reading                 right    7            ABE   afs 844      5 of 5
compat.meas.behind                 right    7            ABE   afs 844      3 of 5
compat.meas.measure                right   21            ABE   afs 844      8 of 8
compat.meas.open                   right    7            ABE   afs 844      6 of 6
compat.reveal                      right    7            ABE   afs 844      18 of 18
profile                            right    7            ABE   afs 844      4 of 5
profile.auth                       right    7            ABE   afs 844      0 of 1
profile.chart                      right   23            ABCE  afs 844      11 of 11
profile.hour.intro                 right    7            ABE   afs 844      
profile.hour.question              right   21            ABE   afs 844      2 of 2
profile.hour.result                right    7            ABE   afs 844      6 of 6
profile.recovery                   not reached (from code)
upgrade.ceremony                   not reached (from code)
upgrade.sheet                      right   14            ABE   afs 844      1 of 2
upgrade.welcome                    right    7            ABE   afs 844      3 of 3
app.error                          not reached (from code)
app.tabbar                         not reached (a bar, never a page)
```

## Files

Scripts in `work/5/qa/`: `lib.mjs` (the walker, the reader of the tab's DOM, the source's expectation), `walk.mjs`, `runwalks.sh`, `runwalks2.sh`, `runwalks2b.sh`, `oracle.mjs` (my own telling of the page on screen, written from the census description of each page and never from `signal.test`), `analyse.mjs`, `report.mjs`, `second.mjs`, `chapters-lost.mjs`, `selectors.mjs`, `filters.mjs`, `views.mjs`, `taps.mjs`, `check3.mjs`, `allpages.mjs`, `live.mjs`, `guidance-shots.mjs`, `pixdiff.mjs`, `robust.mjs`, `coldopen.mjs`, `alias.mjs`, `frame.mjs`, `fixcheck.mjs`, `fixcheck-b4.mjs`, `fixcheck-b4-error.mjs`, `peek.mjs`. Results beside them as `.json` and `.txt`. Screenshots in `work/5/qa/shots/`. The raw records of the walks (one line a stop, 20 MB) are in the scratch folder `qa5/w` and `qa5/w2`, with the four builds, the sweep copies and the temp copy. Ledger: `work/5/qa/PROGRESS.md`.

A word on the oracle, so its count is read for what it is. Where my rules and the tab disagreed I looked at the card (its text, a screenshot) and settled it. In 2,460 stops the tab was right and in some of those my first rule was wrong and was mended. In 17 the tab was wrong. So the oracle is a second opinion that was argued out, not a blind one.
