FAIL

# Phase 5, third look: the items of QA2.md on the tree as it now stands

Date 2026-12-04, 19:40 to 20:15 UTC. Checker: the second Phase 5 buddy. The tree: HEAD `e8e08e3` with the dev bar files on top. md5 `schemaPage.js` `096626378ce5`, `SchemaTab.jsx` `821773e5f215`, the sweep `843cd53aa4d1`, `App.jsx` `af6bb7762d97`, the slim copy `9432cd993a3c` (map `acde7dd0acbe`, 1,045 fields). No file moved while I checked. Dev server on 5200, scratch copies on 5210 and 5213, a preview on 5211. All stopped. 5199 and 5174 never touched.

## The result in one paragraph

Every item of QA2.md is done, and I saw each one done by its own test: B4, B5, the source edits, R3, R4, R5, notes 4 and 5, the three sweep items. Nothing reaches a reader. But the clean cure of B4 brought one new fault, and it is of the kind the bar names: the tab can stay on the page before. The tab now takes the route from `window.__screen`, which `App.jsx` sets in an effect some 50 to 120 ms after the page has changed, with no event. The tab wakes on a change of the page as early as 30 ms after it. When it wakes first it reads the old screen, and on a page whose test reads the route alone nothing wakes it again. It then shows the page before, with that page's rows, until something else changes. It happened once in my walk at 844 and on 4 of 62, 2 of 34 and 10 of 62 route changes when I looked for it. The hook is always right, so the sweep passes. Three lines in `SchemaTab.jsx` cure it. I tried them.

Counts: 1 blocker (new), 1 should-fix, 2 items of upkeep for the map's source (listed apart), 5 notes.

| | |
|---|---|
| B4, 28 addresses | 28 right. `#/app-draw` names `guidance.hub` alone, cold and in place |
| B5, chapter rows | 6 chart, tier and height pairs, 235 cards, 505 taps: 0 fault lines. 20 run-on cards, the chapter's reading listed and lit on all 20 |
| The first check's 17 stops | 17 right, from the source alone |
| The walk | 954 stops, 129 pages. At 844: 556 stops, 128 pages |
| Rows that differ from the source | 0 |
| The tab against the hook | 1 difference in 954 stops: the stale stop (B7) |
| The sweep's new bites | B4 undone 1 failed stop, B5 undone 2, a row with other words 10. Exit 1 each |
| The director's full sweep | PASS, 3,862 stops on 28 runs, exit 0. It cannot see B7 |
| Build without dev tools | no map file, no `DevBar-` in `sw.js`, `window.__screen` never set |
| eslint | 0 errors |

## Blocker

### B7. The tab can stay on the page before (new with the cure of B4)

What: `hashNow` in `schemaPage.js` returns `window.__screen`. `App.jsx:516` sets it in a `useEffect`, so after the new screen is in the DOM, and no event tells the tab. `useOnScreen` in `SchemaTab.jsx` wakes on a change of the DOM, on `hashchange` and on `journey-screen`, 30 to 250 ms later. I measured the variable set 44 to 119 ms after the route change. When the tab's pass runs before that, it reads the old screen. 20 pages have a test that reads the route, 15 of them the route alone (the ten first run steps, loading and Welcome, the profile, the birth chart, the Mentor, and with one more key the Codex and the three hour finder pages). For the page before, that test still holds, the answer does not change, and nothing wakes the tab again. The tab shows the page before with its rows until the page changes in some other way. Before this round the tab read the address, which the app sets in the same step as the screen, and `hashchange` woke it.

Evidence:
- The walk (`qa/analysis.r3.json`): chart B, Advisor, 844, the stop `firstrun.step4`. The screen is step 4, the hook says `firstrun.step4`, the tab draws `firstrun.step3` and its row "Day wheel: the day picked", at 1.2 s and still at 2.7 s. In round 2 the tab and the hook were equal at 2,407 of 2,407 stops.
- `qa/stale.r3.mjs`: route changes between such pages, the tab's DOM against the hook at 0.4 s, 1.2 s and 3 s. Chart B, Advisor: 4 of 62 changes stale, all 4 still stale at 3 s. No chart: 2 of 34. Chart E, Free, with motion on, as a browser has it by default: 10 of 62. Examples: the birth chart on screen and the tab on `profile`. The Codex on screen and the tab on `profile.chart`.
- `qa/nochart.r3.json` and `qa/robust.r3.json` met it too: the Codex on screen and the tab on `firstrun.welcome`. A route outside the map (`app-manual`) and the tab on `profile`.

Why the sweep passes: at every stop it asks the hook, which works the page out afresh at each call and is right. Its tab run reads the tab's DOM at eleven stops, none of them a change between two pages of this kind.

Correction, in `SchemaTab.jsx`, `useOnScreen`, after the line that adds the `journey-screen` listener, and one clear in the return (tried in a scratch copy on 5213, `qa5r3/fix/mkfix.mjs`: 0 of 62 stale with a chart, 0 of 34 with no chart, 0 of 62 with motion on, at 1.2 s and at 3 s):

```js
// The app sets window.__screen in an effect, after the page has changed and with no event: look for it.
let screenSeen = window.__screen; const watch = setInterval(() => { if (window.__screen !== screenSeen) { screenSeen = window.__screen; kick(); } }, 100);
// and in the return: clearInterval(watch);
```

The other way is in the app's one line: `useLayoutEffect` in place of `useEffect` sets the variable in the same commit as the DOM, so before any pass of the tab. That is app code, and I did not try it.

And a case for the sweep (S1 below).

## Should fix

### S1. The sweep reads the hook, so a tab that falls behind passes

Add to the tab run some twenty route changes between pages whose test reads the route (the first run steps, the profile, the birth chart, the Codex, the Mentor), with motion on, and hold the tab's `data-schema-page` against the hook 1.2 s after each. On today's tree that fails. `qa/stale.r3.mjs` is that test.

## Upkeep of the map's source (not the dev bar)

I held the screens outside the readings against my records of round 2, made before the other sessions' changes: 137 stops on 44 pages (`qa/upkeep.r3.mjs`, `qa/upkeep.r3.json`). No field stopped resolving, no class on any of those screens changed, and the only text that differs is written content and the minutes left. I read the other sessions' diffs of the first run steps, the add a person steps, the error card, the loading screen and the upgrade sheet: logic only, bar one label. So every page of the map still matches the app. Two small things in the source:

1. `upgrade.sheet`, the fixed labels. The founding card's button has a third reading now, "You are a Founding member", for a reader who holds the pass (`UpgradeModal.jsx`, commit `1c720bd`). The map lists the other two ("You have full access", "Become a Founding member"). Correction: add "You are a Founding member" to `fixed.labels` of `upgrade.sheet` in `pages.json`, then the generator.
2. `variables.json`: 15 variables list `share/ShareIdentityCard.jsx` in `reader`. That file was deleted (commit `06f6eaf`, three orphan share files). Correction: drop the entry from `reader` of those 15 (`ELEMENT_GOD.edge`, the three `ELEMENT_PAIR` ones, `STEM.inscription`, `STEM.dm_claims`, `STEM.shadows`, `STEM.ladder`, `tpl_cycle_line · relation_labels`, `tpl_ladder · element_heading`, `tpl_rx_ribbon · pattern`, the four `tpl_type` ones). The slim copy does not carry `reader`, so the tab shows nothing of it. The share card that is drawn (`reading.share`, in `JourneyStage`) is as the map has it: 13 of 13 fields found.

The error screen: its words are as the map has them. What changed is when it shows. A reader with no chart on a reading route is now sent to Welcome, so my old way to the error screen no longer reaches it and I did not stand on `app.error` this round.

## Notes

1. With no chart the app now sends `app-reading` and `app-pillars` to Welcome, and the tab follows it there (`qa/nochart.r3.json`). The two console errors of the app with no chart are gone: 0 errors in the no chart run.
2. Of the 17 stops, 9 hold the same words as in the first check. On the other 8 the words of Life Chapters were rewritten by another session since. All 17 are still run-on cards and all 17 list the chapter's reading.
3. The Flags view reads "68 axes · 256 fields" and the foot no longer has a mended line. Both now equal the source.
4. The one page error in `qa/stale-*.r3.json` is my own probe's (an observer set before the document was there), not the app's.
5. A folder `Elementum_App/undefined/` with two pictures (`flow1-open.png`, `flow1-closed.png`, 19:42 UTC) is in the tree, untracked. Not mine. I left it.

## Check by check

**1. B4, done.** `qa/address.r3.json`: 23 addresses opened cold and 5 set in place, 28 right. `#/app-draw`: `guidance.hub` alone, the route read as `app-guidance`, cold and in place (`qa/appdraw.r3.json`). `git diff HEAD -- Elementum_App/src/App.jsx`: 2 insertions, the comment and `useEffect(() => { if (IS_DEV && typeof window !== 'undefined') window.__screen = screen; }, [screen]);`. Nothing else. The cure brought B7.

**2. B5, done.** `qa/b3light.r3.mjs` on A Advisor 667, B Seeker 667, C Advisor 667, E Seeker 667, B Advisor 844, E Advisor 844: 235 cards, 505 taps, 0 fault lines (20 lines on 12 cards in round 2). The 20 run-on cards are named `guidance.chapters.sections`, list the chapter's reading, and "Chapter energy reading" lights it on all 20. In the walk no card carries a second block of Life Chapters any more: the 8 of round 2 on these runs were all the ghost rows.

**3. B2 and B3 from the source alone, done.** No `mend` in the dev files. `pages.json` holds the two tests with `.al-advice` and 17 fields on `guidance.chapters.sections`. `qa/fixcheck.r3.json`: the month reading 2 of 3 at 667 is `almanac.month.sits.open` with 7 fields, Life Chapters 5 of 19 lists the three fields. The cold open and the older links: right (`qa/coldopen.r3.json`). The three runs at 667 again: "The energy" listed at 21 of 21 stops, "Underneath" at 17 of 17, and the 17 stops by name 17 right (`qa/chapters-lost.r3.txt`).

**4. The should-fix items and notes.**
- R3 done. "Show every field" on the catalogue, on to the Almanac hub and the compatibility door, back: "Singletons only: 18 of 23 fields." A jump from the Flags view opens every field of its own page, and the page is back to singletons after another page was shown (`qa/sitems.r3.json`, `S4`).
- R4 done. The legend, 558 words, now has "At the head of a page" (the five kinds, the tiers, "from code, not walked") and "In the Axes view" (the kinds of an axis, the three "new" chips).
- R5 done. A found row then a row not on screen: 0 boxes left on the page (6 in round 2) (`qa/notes.r3.json`).
- Note 4 done. The lock card reads "This card holds a lock and no reading of its own." It is still named `almanac.month.lands.open` with its one row, Free, 667.
- Note 5 done. An empty object for a map: "The map did not load: the map file holds no pages, axes or variables."
- The rest of round 2 again on this tree, unchanged: the filter chips equal the rows shown at 146 of 146 states and 580 of 580 presses, S6, S8, S9, the axis link, the folds kept.

**5. The sweep, done, with S1 open.** Read: it takes the keys of `ROUTE_ALIAS` out of `src/App.jsx` and opens each cold, fails a second block that lists a row with no element on the card or a chapter row with no chapter heading, and holds each row's words in the tab against the hook. In a scratch copy served on 5210 (`qa5r3/brk/mkbreak.mjs`):

| Break | Run | Result |
|---|---|---|
| B4 undone (the route from the hash through the old copy of the links) | `fixed` | 1 failed stop: "the address #/app-draw ... guidance.hub and also firstrun.welcome". Exit 1 |
| B5 undone (the fallback back in `find()`) | `fixed` | 2 failed stops: "a second block lists \"Underneath heading of the chapter\" and the card holds no such section of a chapter". Exit 1 |
| the tab draws `x` for `×` in a row | `tab` | 10 failed stops: "row 1 reads ... in the tab and ... from the hook". Exit 1 |
| none | `fixed,tab` | 76 stops, 0 failed, 194 rows read in the tab |

The director's full sweep (`p5f-sweep.log`, complete at 20:07 UTC, I did not run it): `SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 2 second blocks met. Frame 844: 1676 stops, 0 failed. Frame 667: 1480 stops, 0 failed. Frame 600: 706 stops, 0 failed. 5 continuation cards. 194 rows read in the tab. 0 steps not made, 0 page errors. 3862 stops on 28 runs in 1448s.` Exit 0.

**6. The walk against the other sessions' changes.** Chart B at Advisor and chart E at Free on 2026-08-17, every area, at 844: 556 stops, 128 pages reached. With the three runs at 667: 954 stops, 129 pages. Every row the tab drew equals `pages.json`: 0 differences. The hook names the right page at every stop. The tab does at 953, and at 1 it is stale (B7). 0 console or page errors, 0 steps the walk could not make. The map's upkeep: the section above.

**7. Nothing for readers.** `git diff HEAD --stat -- Elementum_App/src`: `App.jsx` (2 insertions), `DevBar.jsx`, `devVariables.js` (deleted), `devtools.js`. Untracked: `SchemaTab.jsx`, `schemaPage.js`, `obsolete/`. Built without dev tools into a scratch folder: no `dataVarMap.generated-*.json`, no `schemaPage` chunk, 0 `DevBar-` in `sw.js`, 0 `__schemaPage` in the entry chunk, precache 36 entries and 4,463.85 KiB, entry chunk 1,753,405 bytes. The string `__screen` is in the entry chunk, once. The built expression: `(0,U.useEffect)(()=>{sz&&typeof window<"u"&&(window.__screen=e)},[e])`, and the guard is `var sz=!1`. So the effect is in the readers' build and runs on each change of screen, and its body can never set the variable. Served on 5211 with a chart on the device, at 1280 wide with the service worker let run and at 390 wide, 7 stops on 5 screens each (the cold open, four screens by the hash set in place, a tap on the tab bar, a tap on the catalogue): no dev bar, `window.__schemaPage`, `__goto` and `__screens` undefined, `window.__screen` undefined at every stop, 0 requests for a dev file, 0 errors (`qa/livebuild.r3.json`).

**8. Gates.** `npx eslint .`: 0 errors, 88 warnings, none in a dev file, the sweep or `App.jsx`.

## What I ran

In `work/5/qa/`, results with `.r3`: `.r3` copies of my round 2 scripts (`address`, `appdraw`, `coldopen`, `fixcheck`, `b3light`, `chapters-lost`, `selcompare`, `sitems`, `notes`, `lands667b`), the first check's `walk.mjs`, `analyse.mjs` and `robust.mjs`, and new: `nochart.r3.mjs`, `stale.r3.mjs`, `upkeep.r3.mjs`, `livebuild.r3.mjs`, `runwalks.r3.sh`. The walk records, the two scratch copies of the app, the build and the sweep logs are in the scratch folder `qa5r3`. Ledger: `work/5/qa/PROGRESS_R3.md`.

Nothing in the repo was changed outside `work/5/QA3.md` and `work/5/qa/`. No git command that writes was run. I started no full sweep.
