FAIL

# Phase 5, second buddy check: the fixes of the dev bar's Schema tab

Date 2026-12-04, 17:45 to 18:50 UTC. Checker: the second Phase 5 buddy, who built nothing here. Dev server on 5200, scratch copies on 5210 and 5213, previews of two builds on 5211 and 5212. All stopped at the end. Port 5199 was never touched.

**The tree moved under the check.** I was given the tree as the builder left it at 14:26 UTC (call it T1). At 18:17:31 UTC `schemaPage.js`, `SchemaTab.jsx` and `tools/qa-schema-sweep.mjs` changed in the repo (the builder, back to cure the one fault the director's full sweep had found, line 13 of `work/5/PROGRESS.md`). Call that T2. No file moved after it. Each result below says which tree it stands on. md5 of the three files: T1 `91af488de0bc`, `0ba006c492cc`, `92672d34ad12`. T2 `71ae8a3f5439`, `7c4423129d83`, `7206cfd774ae`. The slim copy was `98818e31a22a` (map `a2d67a70e8a4`) at every check.

## The result in one paragraph

The three blockers of the first check are cured, and I proved it by running the first check's own scripts: all 17 of its wrong stops are right now, on the same card as then. Eight of the nine should-fix items are done and the ninth in part. Nothing reaches a reader of elementum.life. The gates hold. The sweep now bites: three breaks, three failures. It still fails on T2, the final tree, for two small faults that the sweep cannot see. One: the older link `#/app-draw` shows the Guidance hub and the tab leads with the Welcome page. Two: on the card of the decade the reader is in now, the tab adds rows of the chapter that are not on the card, at 844 as well, where the first check was clean. Each is one line of `schemaPage.js`, and I tried both lines in a scratch copy: they cure it and break nothing I walked. A third fault, a lock card with no page at 667 for a Free reader, stood on T1, was found by the director's full sweep, was cured in T2, and I confirmed the cure.

Counts: 2 blockers open on T2 (1 more cured between T1 and T2), 5 should-fix, 10 notes.

| | |
|---|---|
| The first check's 17 wrong stops | 17 right now, each on the same card as then (`qa/chapters-lost.r2.txt`) |
| Addresses opened cold or set in place | 28. Right 26. Wrong 2, both `#/app-draw` |
| My walks | 16 record files, 2,407 stops. T1: 6 runs, 1,206 stops. T2: 10 runs, 1,201 stops |
| At 844 | 1,853 stops, 130 pages reached, the page named first is right at every stop. 6 stops carry a chapter row that is not on the card (B5) |
| At 667 | 554 stops, 70 pages reached, a page named at every stop. 6 stops carry the same chapter rows (B5) |
| Pages of the map reached | 131 of 135 (not: `profile.recovery`, `upgrade.ceremony`, `app.tabbar` which is a bar, and `app.error`, which the error screen script reaches) |
| The tab against `__schemaPage()` | 0 differences at 2,407 stops |
| Rows that differ from the source | The three rows the dev bar adds to `guidance.chapters.sections` by its own mend, and no other (R1) |
| Paths that resolve on their page | 1,021 of 1,040 (the first check: 1,015). 16 do not, 3 have no path, 2 sit on a page nobody reaches |
| The sweep's bite | T1 and T2 alike: raw hash 4 failed stops, tests swapped 12, the 667 mend dropped 6. Exit 1 each |
| The full sweep | T1 (the director's run): FAIL, 2 failed stops at 667. T2 (the builder's log): PASS, 3,861 stops on 28 runs. My own short form on T2: 447 stops, 0 failed |
| Build without dev tools | T1 and T2 alike: no map file, no `DevBar-` in `sw.js`, entry chunk 1,750,566 bytes (HEAD 1,750,585), precache 36 entries, 4,459.42 KiB |
| Console and page errors | 0 in the walks and every tab script. 2 with no chart (the app's own). 4 lines from my own blocking of the map file |

## Blockers

### B4. The older link `#/app-draw`: the Guidance hub is on screen and the tab leads with the Welcome page (T1 and T2)

What: B1 was cured with a copy of the app's table of older links (`OLD_LINK` in `schemaPage.js`, a copy of `ROUTE_ALIAS` in `App.jsx:292`). The app's table has one more entry than the copy: `...(DRAW_ON ? {} : { 'app-draw': 'app-guidance' })`. With the new design on, `app-draw` is not a route of the app and lands on the Guidance hub. The tab reads it as an unknown name, so as `welcome`. The tab then shows `firstrun.welcome` with its 2 fields first and `guidance.hub` under it, as if two pages were on screen. This is the same fault as `#/chart-reveal` in B1, on the one address the copy left out. The first check's own correction left it out too.

Evidence: `qa/address.r2.mjs`, `qa/address.r2.json` (T1): 23 addresses opened cold and 5 set in place with the app running. All right but this one, cold and in place. On T2: `qa/appdraw.r2.json`, screenshot `qa/shots/r2-app-draw.png` (looked at: the hub on the phone, `firstrun.welcome` at the head of the tab).

Correction, `schemaPage.js` in `hashNow`, in place of the line that sets `r` and `flow` (tried in a scratch copy on 5213, `qa5r2/fix/mkfix.mjs`: `#/app-draw` then names `guidance.hub` alone, cold and in place):

```js
const flow = window.__screens; const r = OLD_LINK[h] || (h === 'app-draw' && Array.isArray(flow) && !flow.includes(h) ? 'app-guidance' : h);
```

The cleaner way stands as the first check wrote it: `App.jsx` sets `window.__screen = screen` beside `__screens` and the tab reads that. Then no copy can fall behind. And one case more in the sweep (R2).

### B5. On the card of the decade the reader is in, the tab lists rows of the chapter that are not on the card (T1 and T2, at 844 and at 667)

What: the cure of B3 added three fields of a chapter's reading to `guidance.chapters.sections` and taught the reader to tell the paragraphs of a chapter apart by the heading over them. The decade a reader lives in has an "Underneath" of its own, inside the decade block (`div.dp-dec.lc-dec > span.lc-sec`). On that card the tab adds a second block, "A second block on the same page · 2 of its 17 fields are here and not listed above", `guidance.chapters.sections`, with "Underneath heading of the chapter" and "Chapter ground line". Neither is on the card. A tap lights the decade's own heading and line, which the rows "Underneath heading of the decade" and "Decade ground line" just above already list. The row "Underneath heading of the chapter" carries a binding the card does not hold (`code.k2.K2_FUNCTIONS - FAMILY × 5`: the decade's heading reads "Underneath · Wood", with no function). At 844 it is the one row "Chapter ground line", inside a second block whose other rows are true.

Why: `find()` in `schemaPage.js` reads a path as a chain of the nearest classed ancestors, and when no element fits the chain it falls back to every element the path's classes find (`near.length ? near : els`). For a field told apart by its heading that fallback is the fault: the chapter's path then answers to the span inside the decade block.

How often: one card of the short reading and one of the reading in full, on 6 of the 7 chart, tier and height pairs I tapped through (`qa/b3light.r2.mjs`: 271 cards, 588 taps, 20 fault lines on 12 cards, all of this kind). In the walks: 12 of 321 Life Chapters stops, 6 at 844 (charts B, C and E at Advisor) and 6 at 667. The first check found 844 clean, so this is a regression of the fix. Screenshot `qa/shots/r2-b3peek-A-short-9.png` (looked at). The tab's own reader agrees with the builder's sweep here, since the sweep lets `guidance.chapters.sections` through on any card with a section heading.

Correction, `schemaPage.js` in `find()`, in place of `els = tellApart(field, near.length ? near : els);` (tried in the scratch copy on 5213: 0 fault lines on A Advisor 667, B Advisor 844 and B Seeker 667, where there were 4, 2 and 4. The run-on cards of B3 still list and light the chapter's reading, 5 and 6 of them):

```js
els = tellApart(field, toldApart(field) ? near : (near.length ? near : els));
```

### Cured between T1 and T2: a lock card with no page, Free, 667

On T1 the director's full sweep failed (scratch `p5-sweep.log`: `SCHEMA SWEEP FAIL ... Frame 844: 1668 stops, 0 failed. Frame 667: 1391 stops, 2 failed ... 3059 stops on 22 runs`, exit 1). The two stops: the month reading "Where it lands", card 2 of 2, for a Free reader at 667, where the lock line falls on a card of its own. I met it on my server with my own chart (`qa/lands667.r2.mjs`, chart E, screenshot `qa/shots/r2-lands667-E-free-month-lands-2.png`): the tab named no page and said, by the new guard, that a page of that reader is on screen with no test. The first check did not walk 667 at Free, so it never stood there.

On T2 the card is named `almanac.month.lands.open` with the notice "A card that continues this reading" and one row, the reader progress, which is the one field of that page on the card. Confirmed on charts A and E at Free, 667, in the walks and by `qa/lands667b.r2.mjs` (screenshot `qa/shots/r2-lands667b-E-free-month-lands-2.png`, looked at). The sweep judges such a card by its own eyes (a lock class, or labels only), and with the mend dropped it still fails the advice card of B2 ("the tab calls this card a continuation, the card holds almanac.month.sits.open"), so the new rule does not hide a page the map lacks.

## Should fix

### R1. The mend lives in the dev bar. Two edits of the source are due, and until then the tab differs from the source in three rows and five counts

B2 and B3 were cured in `schemaPage.js` (`mend()`), since the source is not the builder's to edit. The tab says so at its foot: "Mended by the dev bar until the source holds it: ...". What differs from `Reading/Database/datamap/pages.json` because of it:
- `guidance.chapters.sections` shows 17 fields for the source's 14. The three added rows equal the source's own fields of `guidance.chapters.chapter`, binding for binding, tier and lock too (`qa/sitems.r2.json`, `mended`). They are the only row differences in 2,407 stops.
- The Axes view counts one field more on FAMILY·GATE·DIRECTION, GROUND·DIRECTION and FAMILY, and three more on ELEMENT. The Flags view reads "68 axes · 256 fields" for the source's 255 (`qa/views.r2.json`).

I do not count this as a row that differs from the source in the sense of a fault: it is the first check's own correction, written out in the tab. It is the director's to close: the two `visible` tests and the three fields into `pages.json`, then `node tools/build-data-var-map.mjs`. `mend()` then does nothing, by its own guards. A file `work/6/patch_pages_667.py` appeared at 18:42 UTC. I did not read it or check it.

### R2. What the sweep still cannot see

The sweep bites (check 3 below). Three gaps stay:
- The address. Its fixed cases are four addresses. B4 passes it. Read the keys of `ROUTE_ALIAS` out of `App.jsx` and open each cold.
- A row that is not on the card. `judgeCard` lets `guidance.chapters.sections` through whenever a section heading is on the card, and never asks whether a chapter row it lists is there. B5 passes it. The sweep's own eyes already know a chapter heading from a decade's (`eyes`, `secs`): fail a card where a chapter row is listed and no chapter heading is on it. The hook's `on` count would do for every second block: a second block may list no row with `on` 0.
- The tab itself is held against the hook by the page ids and the number of rows drawn, at eleven stops. A row drawn with the wrong words would pass. My walk holds every row's words against the source at every stop, so today this is covered by hand only.

A short form (`SCHEMA_RUNS=...`) always exits 1, since the pages it does not walk count as missed. Read "failed" on its last line, never the exit code. A line in the head comment would save the next reader a wrong alarm.

### R3. S4 is done in part: "Show every field" stays on for the page it was pressed on

Another page now shows its singletons again, and a jump opens every field of its own page only. Both as asked. But the page itself keeps every field when the screen comes back to it: catalogue, press "Show every field", go to the Almanac hub and the compatibility door (singletons there, right), back to the catalogue: "Every field shown. 18 of 23 are singletons." And after a jump from the Flags view to a field of the catalogue, Follow the screen on the catalogue shows every field until "Singletons only" is pressed or the tab is closed (`qa/sitems.r2.json`, `S4`, the same on T2). Correction: set `everyFor` to null when the page shown changes.

### R4. The legend explains every chip of a row, and not the chips at the head of a page

It is there, closed by default, 367 words, in plain words: the row form, the three tails, the eight types (the map holds exactly these eight), the five flags (the map holds exactly these five), the tier, the lock, singleton, all shown. Not explained: the kind of a page (`catalogue`, `art`, `reading`, `flow`, `utility`), the tier chips beside it, "from code, not walked" (a hover line only, which a touch screen never shows), and in the Axes view the kind of an axis and "new · to write", "new · to home", "new · part only". Five lines would close it.

### R5. An outline of the row before stays up when the next row is not on screen

`lightField` returns before it clears the old boxes when a path finds nothing. Tap a row that is found, then at once one that is not: the second says "not on screen" and the first row's boxes are still on the page for up to 2.8 s (`qa/notes.r2.json`, 6 boxes left up. It is also in my first B3 screenshot, `qa/shots/r2-b3-A-short-5-working.png`). Correction: remove `.devbar-hl` at the start of `lightField`.

## Notes

1. Process. The code changed under the check at 18:17:31. The dev server reloaded the pages of two walks then running. I ran both again. The builds, the robustness run and the first batch of walks stand on T1. I built again, walked again (1,201 stops) and ran the should-fix scripts again on T2. The difference between T1 and T2 in the two app files is one branch of `findPageIds` (a reader on screen and no test holds) and one notice in `PageBlock`.
2. The four fields that my first count found less than the first check (three seat fields of `guidance.domain.how`, the void day line) were stops I had not stood on. I walked those two stops (chart A, the other four domains. Chart B, Free, 2026-08-17) and all four resolve.
3. The 16 paths that do not resolve, by my own look at the DOM (`qa/selectors.r2.json`, `qa/doors.r2.json`): 11 are not on the page on my charts and tiers or open on a tap. 2 are Codex test rows of `reading.dm.run` whose block (`mg-tests`) is on no card of the reading. 1, "Door to Life Chapters" of `guidance.domain.how`, sits on the last card of the domain, which the tab names `guidance.domain.seats` on my chart, and that template does not list it: the census's to mend. 2 are hand-written paths that need a state my walk does not reach (a message sent to the Mentor, a signed-in account).
4. The notice on a continuation card reads "This card holds a lock and no data field of its own" and then "Listed: the 1 of that page's 7 fields that are on this card". The reader progress is a data field. "no reading of its own" would be true.
5. With an empty object for a map the tab says "The map did not load: Cannot read properties of undefined (reading 'map')". True, and not plain. The other three failures read plainly.
6. Lag, again: 22 page changes, median 66 ms, worst 379 ms, none over 500 ms (`qa/check3.r2.json`). In the walks the read about 0.3 s after the last step still showed the page before, or another answer, at 97 of 1,796 changes. No stale page at 1.2 s anywhere.
7. The phone frame still moves when the Schema tab opens (the first check's note 3), so the pixels of the frame differ on 4 of 6 routes. Left as it is by the builder, on the director's word.
8. One comment line the task added to the head of `DevBar.jsx` holds an em dash after the word "Schema", in the style of the lines around it. No interface string of `SchemaTab.jsx` or `schemaPage.js` holds one.
9. The repo's journey and route sweeps wrote their reports under `Elementum_App/tools/qa-output/`, which git ignores. I ran the schema sweep from scratch copies of the tool, so its report in the repo is the builder's.
10. With no chart the app still logs two console errors of its own on a reading route (`identity.js:84`). Not the tab. The first check's note 13.

## Check by check

**1. The blockers of the first check.**
- B1 (T1, and `#/app-draw` again on T2). `qa/coldopen.r2.mjs`, `qa/alias.r2.mjs`, `qa/fixcheck.r2.mjs`, `qa/address.r2.mjs`. No hash for a new reader: `firstrun.welcome`. No hash for a reader with a chart, at 1 s and at 3.5 s: `firstrun.welcome`. `#/nowhere`: `firstrun.welcome`. `#/chart-reveal`: `profile.chart`. `#/app-decade`, `#/read-elemental`: `reading.catalogue`. `#/APP-TODAY`: `almanac.hub`. Every other key of the app's table of older links: right. `#/app-draw`: wrong (B4).
- B2 (T1). At 390 x 667, chart A, Advisor, today: the month reading "How it sits with you" 2 of 3, the advice alone on its page, is named `almanac.month.sits.open` with its 7 fields. In the walks every stop inside an Almanac reader has a page: 663 of 663, 218 of them at 667.
- B3 (T1). Where a chapter's reading runs on to a card with no head, the tab lists it: "The energy" at 21 of 21 stops at 667, "Underneath" at 17 of 17, "Working with it" at 6 of 6 (the first check: 5 of 21 and 6 of 17). By tap, on every Life Chapters card of 7 chart and height pairs: where a chapter section is on the card its row lights that paragraph and no other, where it is not the row says "not on screen". No tap lit the wrong paragraph of a chapter, and no row now says the outline may be another field's. Screenshots looked at: `qa/shots/r2-b3peek-A-short-5.png` and `r2-b3peek-A-full-7.png` (run-on cards, "Working with it line" says not on screen, no box), `r2-b3peek-A-short-8.png` ("Working with it line" lights the paragraph under "Working with it"), `r2-b3-A-full-3-energy.png` ("Chapter energy reading" lights the paragraph under "The energy"). What is left is B5.
- The 17 stops. I ran the first check's three runs at 667 again (`walk.mjs`, A Advisor, B Seeker, E Seeker) and looked each stop up by name: 17 of 17 right, the card the same as then in all 17 (`qa/chapters-lost.r2.txt`). The first check's analyser still prints 16 of them as "the tab shows guidance.chapters.sections, the checker sees guidance.chapters.chapter". That is its old rule. The first check's own correction keeps that name and lists the chapter's fields, which is what the tab now does.

**2. No regression at 844.** Eleven record files at 844 with charts and dates the builder's sweep does not use (B 1978-11-03, E 1984-03-08, C 2001-07-20 with no hour, D 1966-10-02, and A, which the sweep now uses for its fixed cases only), every tier, 1,853 stops, the tab read in the UI at each. 130 pages reached at 844. The page named first is the page on screen at every stop. Sheets name the page under them. 0 differences between the tab and the hook. The only rows that differ from the source are the mended three (R1). 0 console or page errors, 0 steps the walk could not make. The one regression is the row of B5, at 6 stops.

**3. The sweep (S1).** Read in full, T1 and T2. It opens cold (no hash for a new reader and for a reader with a chart, three more addresses, no `__goto`). It walks 844, 667 and, on T2, 600. It tells each reader card by its own eyes (`tellCard`: classes, headings, the part guide, the chosen tab), and fails when the tab names a page whose block is not on the card or leads with another block. It opens the tab at 1280 wide. Page errors and steps not made fail it. Proof, in a scratch copy of the app served on 5210 (`qa5r2/brk/mkbreak.mjs`, the repo file never touched), on T1 and again on T2 with the same counts:

| Break | Run | Result |
|---|---|---|
| `hashNow` reads the raw hash again | `fixed` | 4 failed stops (no hash twice, `#/nowhere`, `#/chart-reveal`), exit 1 |
| the tests of two pages swapped, in four readers (`reading.dm.who` and `.core`, `almanac.day.cond.open` and `.measures`, `guidance.blueprint.structure` and `.runs`, `reading.energy.fn.keywords` and `.measures`) | `ref:advisor:667` | 12 failed stops, every one of the four pairs seen, exit 1 |
| `mend()` dropped | `fixed` | 6 failed stops at 667 (the month advice card, five run-on cards of Life Chapters), exit 1 |
| none, the tool against the real tree on 5200 (T2) | `fixed,tab,ref:advisor:667,ref:free:667,bal:free:667` | 447 stops, 0 failed, 2 continuation cards. Exit 1 only for the 48 pages a short form does not walk |

The full sweep's last line on T2, from the builder's log `work/5/sweep-final.log` (I did not run the full form myself): `SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 38 second blocks met. Frame 844: 1668 stops, 0 failed. Frame 667: 1488 stops, 0 failed. Frame 600: 705 stops, 0 failed. 5 continuation cards. 0 steps not made, 0 page errors. 3861 stops on 28 runs in 1092s.` It passes while B4 and B5 stand (R2).

**4. S1 to S9.**
- S1 done. See check 3 and R2.
- S2 done. With the error screen up the tab shows `app.error` alone on five routes, and names the page under it where a route has one (`profile`, `profile.hour.intro`, `codex.hub`) (`qa/fixcheck-b4-error.r2.json`).
- S3 done. Through the picker on all 135 pages and on the 11 singleton pages with every field shown: the seven chips equal the rows shown at 146 of 146 states. 580 presses of a chip with a count: the list held that many bindings each time, never "No field passes this filter". `compat.reveal` reads All 3 and Flagged 0 with singletons, All 19 and Flagged 11 with every field.
- S4 in part. See R3.
- S5 done for the reader. 1,021 of 1,040 fields resolve (1,015 before). Of the 11 paths named: the seal of the wheel on the catalogue and on the sheet, "No hard bond line", "Closing note", "Decade grow or release arrow" on the gap page and the role pill now resolve by the looser second try, and the row says "Found by a looser path: a class of the map's path changes with the chart". "What protects it" resolves (the path with a space). Still not: the 2 Codex test rows and "Door to Life Chapters" (note 3), and the 2 hand-written paths, whose state I could not reach. Stop by stop against the first check's records (1,917 stops with the same card): every path found then and not now is a paragraph or heading of Life Chapters that the old reader lit by the shared path (`qa/selcompare.r2.json`).
- S6 done. On the Guidance hub every one of the 8 fields: the box is inside the phone frame, the scroller is brought round, and of "4 places" only the two in view are boxed (`qa/shots/r2-s6-hub-sideways.png`, looked at).
- S7 done for a row. See R4.
- S8 done. `tpl_year · animal` reads "42 written over the year signs, 25 due each sign", `tpl_year · lived.animal` "13 written over the year signs, 25 due each sign". The same words in the Axes view for the ten such variables.
- S9 done. Under the box: "A class of more than thirty members is searched by its rule and its samples only (29 classes): the full lists are in Reading/Database/datamap/axes.json." "丙午" still finds nothing, as that line says. "甲子" finds JIAZI. All 133 axes opened: none prints "For example" with nothing after it. The 17 with a rule and no sample print the rule alone.

The 16 notes. Applied and seen working: 6 (the fold says "67 axes are flagged in the source. 1 more is here because a field binding on it is flagged: POLE."), 7 (the outline is cut to the frame), 8 (a painting reads its file, `hero_water_yin.png`, on 9 picture rows of the Almanac), 9 (with the design switch off the Page view says so, on three routes), 10 (a link to an axis shows that axis alone, opened, with "show every axis". The folds of the Flags view and its open axis are kept), 11 (`__schemaPage()` returns `secondFields`, `orphan`, `mended`, and on T2 `continued` and `lock`). In part: 14 (the chained reading and the looser try find six paths more). Left, with a reason: 1 and 2 (no correction was named), 3 (the director's word), 4 and 5 (`vite.config.js` is not the builder's. Still so: the dev link's build precaches the `schemaPage` chunk, the build without dev tools emits the dev bar's chunk and nothing loads it). Nothing to do: 12, 13, 15, 16.

**5. Nothing for readers.** `git diff HEAD --stat -- Elementum_App/src`: `DevBar.jsx`, `devVariables.js` (deleted), `devtools.js`. Untracked: `SchemaTab.jsx`, `schemaPage.js`, `obsolete/`. All under `src/components/dev/` or `src/devtools.js`. Built into scratch folders, T1 at 18:15 and T2 at 18:46, the same numbers both times:
- Without dev tools: no `dataVarMap.generated-*.json`, no `schemaPage` chunk, 0 `DevBar-` in `sw.js`, 0 `__schemaPage` in the entry chunk, entry chunk 1,750,566 bytes against 1,750,585 at HEAD, precache 36 entries and 4,459.42 KiB. Served on 5211, with a chart on the device, at 1280 wide with the service worker let run and at 390 wide: the cold open, the catalogue, the Almanac hub, the Guidance hub, the profile, a tap from the catalogue to a reading page and one more. No dev bar, `window.__schemaPage`, `__goto` and `__seedBirth` undefined, 0 requests for a dev file on 14 stops, 0 errors (`qa/live.r2.json`, `qa/live-1817.r2.json`).
- With `VITE_DEVTOOLS=1`: the map file is there (840,815 bytes). Served on 5212: 0 requests for it with the Chart tab over three routes and 2.5 s more, 1 when the Schema tab first opens, still 1 after Axes, Flags, Chart, Schema again, a route change and a call of the hook. The hook alone, the tab never opened: 1.

**6. Robustness (T1, `qa/robust.r2.json`).** No chart: the tab opens on `firstrun.welcome`, names the first run steps, and after the loading screen shows `app.error` on ten routes. A route outside the map (`app-manual`, `app-selfreport`): "No page of the map is on screen", 12 of 12 stops. The map aborted, a 404, a broken file, an empty object: the tab says the map did not load and why, the hook rejects with the same words, the app keeps turning pages, and the map loads when the tab is closed and opened again. One observer while the tab is open, none after. Errors over everything I ran: 0 in 2,407 stops, the tap scripts, the views, the picker runs and both builds served. 2 console errors with no chart, the app's own (note 10). 4 "Failed to load resource" lines from my own blocking of the map file.

**7. Words and look (T1, the same strings checked again on T2).** Five panel screenshots at 390 x 844, each looked at: `qa/shots/r2-look-1-catalogue.png`, `r2-look-2-reader-page.png` (a row open), `r2-look-3-legend.png`, `r2-look-4-axes-search.png` (the search "gate", 8 of 133), `r2-look-5-flags.png`. Readable, long ids wrap, nothing cut off or on top of another thing. No italic, no em dash, no semicolon and no hedge in an interface string of `SchemaTab.jsx` or `schemaPage.js`, the new notice of T2 among them.

**8. Gates (T2).** `npx eslint .`: 0 errors, 86 warnings, none in a dev file or the sweep. Journey sweep on 5200: 17 of 17. Route sweep on 5200: 87 cells, every count 0.

## What I ran

Scripts in `work/5/qa/`, results beside them with `.r2`. The first check's, read and run again: `walk.mjs`, `analyse.mjs` (with `oracle.mjs`), `check3.mjs`, `robust.mjs`, `views.mjs`, and as `.r2` copies with their output named apart `coldopen`, `alias`, `fixcheck`, `fixcheck-b4-error`, `selectors`. Mine: `runwalks.r2.sh`, `runwalks2.r2.sh`, `address.r2.mjs`, `appdraw.r2.mjs`, `b3light.r2.mjs` (every Life Chapters card, each chapter row tapped and held against the card), `b3peek.r2.mjs`, `chapters-lost.r2.mjs` (the 17 stops by name), `selcompare.r2.mjs`, `lands667.r2.mjs`, `lands667b.r2.mjs`, `sitems.r2.mjs` (S3, S4, S6 to S9, the mended rows), `notes.r2.mjs`, `doors.r2.mjs`, `live.r2.mjs`. Screenshots `work/5/qa/shots/r2-*.png`, 25 of them, 15 looked at. The walk records (16 files), the two scratch copies of the app with the breaks and the corrections, the four builds and the sweep logs are in the scratch folder `qa5r2`. Ledger: `work/5/qa/PROGRESS_R2.md`.

Nothing in the repo was changed outside `work/5/QA2.md` and `work/5/qa/`. No git command that writes was run.
