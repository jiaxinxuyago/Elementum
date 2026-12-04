# Phase 5: the dev bar's Schema tab, rebuilt on the data variable map

Date 2026-12-04. Builder: Phase 5. Dev server on port 5199 for the proofs, stopped at the end.

## What was built

All of it is dev tooling behind the dev bar. Files:

| File | What it is |
|---|---|
| `Elementum_App/src/components/dev/schemaPage.js` | The reader of the map, no React. `loadMap()` fetches the slim copy when the tab first opens. `findPageIds()` tells the page templates on screen from each page's `signal.test` and nothing else. `rowsOf()` and `bindingLine()` make the rows. `lightField()` outlines a field's element and reads the text it holds |
| `Elementum_App/src/components/dev/SchemaTab.jsx` | The tab: three views, Page, Axes, Flags |
| `Elementum_App/src/components/dev/DevBar.jsx` | The old Schema view and its helpers taken out (210 lines), the new tab mounted. The panel carries `data-devbar="panel"`. It is 340 px wide as before on the Chart tab and up to 390 px on the Schema tab |
| `Elementum_App/src/components/dev/obsolete/devVariables.js` | Retired, moved here with a first-line note. Its one importer was `DevBar.jsx`. Nothing imports it now |
| `Elementum_App/src/devtools.js` | One hook, `window.__schemaPage(opt)`, set only when the dev tools are on |
| `Elementum_App/tools/qa-schema-sweep.mjs` | The sweep |

### The page finder

- Built from `test` alone. Every key is read: `hash`, `screen`, `reader`, `visible`, `absent`, `text`, `no_text`, `guide`, `no_guide`, `tab`, `no_tab`.
- "On screen" leaves out an inactive journey screen (`.jscreen:not(.active)`), a card the reader has turned off (`[data-lf-off]`) and the dev bar itself. A text test on `body` does not read the dev bar's own words.
- The tab of a domain page is read from the DOM, seen or not.
- `app.tabbar` and any page with `overlay: true` is never offered.
- A sheet is the page. Nine templates open over another page: the upgrade sheet, the words sheet, the share card, the energy sheet, the sign-in sheet, the recovery sheet, the leave dialog, the purchase ceremony and the welcome back screen. When one is on screen it is shown as the page and the tab names the page under it ("A sheet is open. Under it: reading.catalogue"), with a tap to read that page. The page under it is found by its own test, with the sheet's element let through its `absent` list. The list of the nine is a constant in `schemaPage.js`, since the slim copy marks only the tab bar.
- A second block on the same page. The finder returns more than one template when a block's test fails only because it names a sibling block as absent. The templates of one reader overlap (the census listed on each the blocks it met there), so a second block is shown under its own head for the fields it adds: those found on the page now that no template before it lists. Without this rule the chapter page of Life Chapters listed 66 fields of three templates for a page whose own template holds 19.
- It runs while the tab is open on a throttled observer (at most four times a second, about 2 ms a pass), and on route and journey screen changes.

### The Schema tab

- Head: id, name, kind, tiers, the number of fields, the page note, "from code, not walked" where the census read the page from its component.
- A page picker by area (a select, ten groups, 135 pages) and "Follow the screen". Picking a page turns Follow off and the tab says which page is on screen.
- Rows in the form `[UI Field] - [Var] - [AXIS] × [Count]`, one line a binding, with `(n to write)`, `, each year sign` and `no axis`. A chip for the binding's own type, a solid chip for each of its own flags (new axis in red, special family in amber, not in station, count not proven), the tier it opens at, a lock mark with the tiers that meet it locked, `singleton`, `all shown`. A flagged field has an amber edge.
- Tap a row: the element lights up on the page by its `sel` (an outline that holds and fades over 2.8 s) and the row opens to the text the element holds now (80 characters), the field note, and for each variable: name, when, axis (a link to the Axes view), forms, alternates, units, written, status, source, flags, note, and the `sel`. When the selector finds nothing the row says "not on screen", and it says why when the page is not the one on screen or the field was read from code.
- `sel` is a census path, not CSS. The reader turns it into a selector: each step is an ancestor with a class, classes that vary by chart (`{el}`, `#`) become prefix matches, and an element with no class is told by its font size and weight.
- Filters with counts: All, Text, Metrics, Icons, Pictures, Derived, Flagged.
- A catalogue or art page shows its singletons only with "Show every field". With no singleton it shows every field and says so (ruling 36).
- Foot of a page: "Interface labels (n)" closed, and one line with the counts of fixed icons, pictures and marks.
- Axes view: a search box (id, name or member), one row an axis with `AXIS × count`, name, kind, the tier of a new axis, flags, status when not live, the number of fields and variables. Tap: id, made of, members (or the rule and four samples), basis, station folder, the variables homed there with their state, the fields that use it, each a jump to its page.
- Flags view: new axes with content to write (11, open at first), new axes in need of a name and a home (76), new axes that are a part only (14), then the special families (67 axes) with their fields. Each field row is a jump to its page in the picker with the row opened. After them: count not proven, axis changed, text not in the station.
- Foot of every view: the totals, and "265 obsolete rows, kept for reference in Reading/Database/datamap/obsolete.json".
- A metric or a derived value shows "worked out in code" where a text shows "n of m written".

### The hook

`window.__schemaPage()` returns a promise of `{ ids, second, secondFields?, under, sheet, at, rows, hash }`. It is a promise because the map loads on the first call. `rows` are the rows the tab shows for the ids (singletons only on a catalogue or art page). `__schemaPage({ probe: true })` adds `on` to each row: the number of elements its field's selector finds.

## What I decided

1. **The slim copy is fetched as a file, not imported as code.** The plan said a dynamic import. The service worker precaches every `js` chunk of the build (`vite.config.js`, `globPatterns: ['**/*.{js,css,html,svg}']`), the dev bar's chunk among them. A dynamic import would have put 840 kB into the precache of every reader of elementum.life. `import url from './dataVarMap.generated.json?url'` and `fetch` keep it a `.json` asset, loaded only when the Schema tab opens (or a test calls the hook), and outside the precache.
2. **The panel is up to 390 px wide on the Schema tab**, 340 px as before on the Chart tab (`clamp(340px, 100vw - 494px, 390px)`). Fonts, sizes and colours are the dev bar's own. No new colour, no italic.
3. **A second block shows only the fields it adds** (above).
4. **Sheets are a constant list** in `schemaPage.js` (above).
5. **Lighting never guesses.** A row whose page is not on screen is not lit. The outline is a box drawn over the page (class `devbar-hl`), never a style on the element. The page is scrolled only through its own scroller.
6. **No value resolver.** The only chart value shown is the text of the lit element.

## For the director

- **The dev bar's chunk is precached for readers, and it grew.** That was so before this task (26.57 kB). It is now 51.07 kB, so the precache of elementum.life grows by 23.9 KiB. To stop it: one line in `vite.config.js`, `globIgnores: ['**/DevBar-*.js']` under `workbox` (not my file).
- The production build now carries `assets/dataVarMap.generated-<hash>.json` (840 kB, 123 kB gzip). No reader's page asks for it.
- `npm run check` was not run by me: Phase 3 is changing it. `npx eslint .` is 0 errors (86 warnings, none in my files).
- The third sweep run was cut by a page reload at 12:33 UTC, when a git command of the director's rewrote `DevBar.jsx` and `devtools.js` under the dev server. The sweep now loads and seeds again when a page loses its dev hooks, and says so under Notes.

## Proofs

| Gate | Result |
|---|---|
| `npx eslint .` | 0 errors (86 warnings, all older, none in the files of this phase) |
| `npm run build` | passes |
| Schema sweep, `QA_BASE=http://localhost:5199/ node --import $S/pwpatch.mjs tools/qa-schema-sweep.mjs` | SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 1 thin. 84 second blocks met. 1653 stops on 11 runs in 569s. |
| Journey sweep on 5199 | 17 of 17 steps passed |
| Route sweep on 5199 | clean: sweepError 0, fatal 0, blank 0, pageErrors 0, consoleMsgs 0, failedRequests 0, hClip 0, vClip 0, brokenImages 0 |

### Bundle sizes, before and after (`vite build`)

| | Before | After |
|---|---|---|
| Entry chunk `index-*.js` | 1,750,585 bytes (527.42 kB gzip) | 1,750,566 bytes (527.28 kB gzip) |
| Dev bar chunk `DevBar-*.js` | 26.57 kB (8.52 kB gzip) | 51.07 kB (15.58 kB gzip) |
| The slim copy | none | `assets/dataVarMap.generated-*.json`, 840.36 kB (122.82 kB gzip), its own file, fetched when the Schema tab opens |
| Service worker precache | 37 entries, 4485.39 KiB | 37 entries, 4509.30 KiB (the dev bar chunk's growth. The slim copy is not in it) |

The entry chunk did not grow: it is 19 bytes smaller with the hook in.

### Screenshots

`work/5/shots/`, 390x844 at deviceScaleFactor 2, the panel's column cut from a 1280 wide window (the dev bar hides under 720 px, `App.jsx`): `1-catalogue.png`, `2-function-measures.png` (a row opened and lit), `3-almanac-day.png`, `4-year-reading.png`, `5-axes.png`, `6-flags.png`. Two wide ones show the outline on the page: `2-function-measures.wide.png`, `4-year-reading.wide.png`. Made by `work/5/shots.mjs`. I read each one. Fixed on the way: `× 5` and `no axis` no longer break in two, the tier and singleton chips share the binding's line, a metric says "worked out in code", and the outline no longer vanishes under reduced motion.

## The sweep, page by page

The sweep walks two charts in full at three tiers (1995-04-29 18:00 and 1990-09-17 05:00), two charts with no birth hour for Life Chapters, the Day Master reading, the birth chart, Stars and the day's measures, and one chart born in a 丙午 year for the meetings part of the year. 11 runs, 1,653 stops, 569 s with four runs at once. The full log is `work/5/sweep-final.log` and the report `work/5/sweep-final.report.json`.

Columns: state, stops (in brackets: of which as a second block on a page), charts, tiers, the share of the template's fields whose element was found on the page at best.

```
firstrun.loading                   pass          6        b,ref      f,s,a  100% of 1
firstrun.step1                     pass          6        b,ref      f,s,a  100% of 1
firstrun.step2                     pass          6        b,ref      f,s,a  100% of 1
firstrun.step3                     pass          6        b,ref      f,s,a  100% of 1
firstrun.step4                     pass          6        b,ref      f,s,a  100% of 1
firstrun.step4a                    pass          6        b,ref      f,s,a  100% of 1
firstrun.step5                     pass          6        b,ref      f,s,a  50% of 2
firstrun.step6                     pass          6        b,ref      f,s,a  no field
firstrun.step6a                    pass          6        b,ref      f,s,a  no field
firstrun.step7                     pass          6        b,ref      f,s,a  no field
firstrun.step7a                    pass          6        b,ref      f,s,a  100% of 1
firstrun.welcome                   pass          6        b,ref      f,s,a  100% of 2
revelation.naming                  pass          6        b,ref      f,s,a  100% of 10
revelation.story.cond              pass          6        b,ref      f,s,a  100% of 5
revelation.story.energy            pass         30        b,ref      f,s,a  100% of 13
revelation.story.model             pass          6        b,ref      f,s,a  100% of 10
revelation.story.rx                pass          6        b,ref      f,s,a  100% of 7
revelation.story.who               pass          6        b,ref      f,s,a  100% of 10
reading.catalogue                  pass         16        b,nohour2,nohour,ref f,s,a  89% of 23
reading.daymaster.claims           pass          6        b,ref      f,s,a  100% of 7
reading.daymaster.edge             pass          6        b,ref      f,s,a  100% of 5
reading.daymaster.five             pass          6        b,ref      f,s,a  100% of 14
reading.daymaster.head             pass          6        b,ref      f,s,a  100% of 9
reading.daymaster.run              pass          6        b,ref      f,s,a  100% of 5
reading.daymaster.sign             pass          6        b,ref      f,s,a  100% of 9
reading.daymaster.type             pass          6        b,ref      f,s,a  91% of 11
reading.dm.condition               pass         10        b,nohour2,nohour,ref f,s,a  100% of 8
reading.dm.core                    pass         10        b,nohour2,nohour,ref f,s,a  100% of 12
reading.dm.energies                pass         20        b,nohour2,nohour,ref f,s,a  94% of 16
reading.dm.run                     pass         10        b,nohour2,nohour,ref f,s,a  71% of 17
reading.dm.who                     pass         10        b,nohour2,nohour,ref f,s,a  100% of 8
reading.energy                     pass         30        b,ref      f,s,a  100% of 24
reading.energy.fn.keywords         pass         60        b,ref      f,s,a  100% of 7
reading.energy.fn.measures         pass         30        b,ref      f,s,a  100% of 11
reading.energy.fn.open             pass         30        b,ref      f,s,a  100% of 8
reading.energy.fn.remedy           pass         30        b,ref      f,s,a  100% of 11
reading.energy.fn.where            pass         12        b,ref      f,s,a  100% of 8
reading.energy.own.hold            pass         30        b,ref      f,s,a  100% of 8
reading.energy.own.nature          pass         30        b,ref      f,s,a  82% of 11
reading.energy.own.why             pass         30        b,ref      f,s,a  100% of 11
reading.share                      pass          6        b,ref      f,s,a  100% of 13
reading.sheet                      pass         30        b,ref      f,s,a  88% of 24
reading.wordsheet                  pass          6        b,ref      f,s,a  60% of 5
guidance.blueprint.open            pass          6        b,ref      f,s,a  100% of 4
guidance.blueprint.pairings        pass          3        b,ref      a      90% of 10
guidance.blueprint.runs            pass          2        b,ref      a      100% of 7
guidance.blueprint.season          pass          2        b,ref      a      100% of 12
guidance.blueprint.seen            pass          2        b,ref      a      100% of 6
guidance.blueprint.structure       pass          2        b,ref      a      88% of 8
guidance.blueprint.unseen          pass          3        b,ref      a      100% of 7
guidance.chapters.board            pass         34        b,nohour2,nohour,ref f,s,a  74% of 19
guidance.chapters.chapter          pass         61        b,nohour2,nohour,ref f,s,a  89% of 19
guidance.chapters.close            pass          8        b,nohour2,nohour,ref f,s,a  100% of 2
guidance.chapters.decade           pass         62 (24)   b,nohour2,nohour,ref f,s,a  100% of 33
guidance.chapters.gap              pass          7        nohour2,nohour f,s,a  90% of 10
guidance.chapters.open             pass         17        b,nohour2,nohour,ref f,s,a  100% of 9
guidance.chapters.sections         pass         72 (58)   b,nohour2,nohour,ref s,a    100% of 14
guidance.chapters.years            pass         40        b,nohour2,nohour,ref a      88% of 17
guidance.domain.decade             pass         10        b,ref      a      100% of 5
guidance.domain.how                pass         24        b,ref      f,s,a  92% of 12
guidance.domain.locked             pass         40        b,ref      f,s    100% of 10
guidance.domain.open               pass         72        b,ref      f,s,a  100% of 13
guidance.domain.seats              pass         17        b,ref      s,a    91% of 11
guidance.domain.year               pass          9        b,ref      a      100% of 5
guidance.domains                   pass          6        b,ref      f,s,a  100% of 8
guidance.hub                       pass         12        b,ref      f,s,a  100% of 8
guidance.mentor                    pass          6        b,ref      f,s,a  33% of 3  (from code)
guidance.stars.close               pass          6        b,nohour,ref f,s    100% of 3
guidance.stars.guests              pass         83        b,nohour2,nohour,ref f,s,a  89% of 9
guidance.stars.open                pass         10        b,nohour2,nohour,ref f,s,a  100% of 3
guidance.stars.years               pass         13        b,nohour2,nohour,ref a      100% of 5
codex.entry                        pass         12        b,ref      f,s,a  100% of 4
codex.hub                          pass         12        b,ref      f,s,a  100% of 4
almanac.day                        pass          6        b,ref      f,s,a  100% of 11
almanac.day.cond.behind            pass          3        b,nohour,ref f      100% of 1  (thin: not on two charts and each of its tiers)
almanac.day.cond.measures          pass         17        b,nohour2,nohour,ref f,s,a  88% of 8
almanac.day.cond.open              pass         10        b,nohour2,nohour,ref f,s,a  100% of 5
almanac.day.cond.why.1             pass          4        b,nohour2,nohour,ref a      100% of 3
almanac.day.cond.why.2             pass          3        nohour2,nohour,ref a      100% of 2
almanac.day.sits.behind            pass          6 (2)    b,ref      f,s,a  100% of 2
almanac.day.sits.lands             pass          4        b,ref      s,a    100% of 8
almanac.day.sits.open              pass          6        b,ref      f,s,a  89% of 9
almanac.day.sits.week              pass          4        b,ref      s,a    100% of 7
almanac.day.sits.work.energy       pass          2        b,ref      a      100% of 9
almanac.day.sits.work.five         pass          2        b,ref      a      100% of 4
almanac.day.sits.work.land         pass          2        b,ref      a      100% of 8
almanac.hub                        pass          6        b,ref      f,s,a  100% of 18
almanac.month                      pass          6        b,ref      f,s,a  100% of 13
almanac.month.lands.domains        pass          4        b,ref      s,a    100% of 7
almanac.month.lands.open           pass          6        b,ref      f,s,a  100% of 7
almanac.month.sits.behind          pass          6        b,ref      f,s,a  33% of 6
almanac.month.sits.open            pass          6        b,ref      f,s,a  100% of 7
almanac.month.sits.work.energy     pass          2        b,ref      a      100% of 9
almanac.month.sits.work.five       pass          2        b,ref      a      83% of 6
almanac.month.sits.work.land       pass          2        b,ref      a      88% of 8
almanac.year                       pass         10        b,ref      f,s,a  100% of 16
almanac.year.energy.close          pass         10        b,ref      f,s,a  75% of 4
almanac.year.energy.open           pass         10        b,ref      f,s,a  100% of 9
almanac.year.energy.portrait       pass         30        b,ref      f,s,a  75% of 8
almanac.year.energy.reactions      pass         24        b,ref      f,s,a  83% of 6
almanac.year.energy.signs          pass         50        b,ref      f,s,a  100% of 13
almanac.year.measures.domain       pass         36        b,ref      s,a    100% of 9
almanac.year.measures.open         pass         10        b,ref      f,s,a  83% of 12
almanac.year.zodiac.animal         pass         22        b,meet,ref f,s,a  100% of 5
almanac.year.zodiac.months         pass          6        b,meet,ref a      70% of 10
almanac.year.zodiac.open           pass         11        b,meet,ref f,s,a  100% of 7
almanac.year.zodiac.stars          pass         12        b,ref      f,s,a  83% of 6
almanac.year.zodiac.meetings       pass          1        meet       a      100% of 4  (from code)
almanac.year.zodiac.turns          pass          9        b,meet,ref s,a    100% of 5
compat.add.current                 pass          6        b,ref      f,s,a  100% of 9
compat.add.date                    pass          6        b,ref      f,s,a  100% of 5
compat.add.gender                  pass          6        b,ref      f,s,a  100% of 9
compat.add.hour                    pass          6        b,ref      f,s,a  90% of 10
compat.add.hourwindow              pass          6        b,ref      f,s,a  89% of 9
compat.add.leave                   pass          6        b,ref      f,s,a  no field
compat.add.name                    pass          6        b,ref      f,s,a  100% of 5
compat.door                        pass         12        b,ref      f,s,a  100% of 9
compat.fit.open                    pass          6        b,ref      f,s,a  100% of 9
compat.fit.reading                 pass          6        b,ref      f,s,a  100% of 5
compat.meas.behind                 pass          6        b,ref      f,s,a  60% of 5
compat.meas.measure                pass         18        b,ref      f,s,a  75% of 8
compat.meas.open                   pass          6        b,ref      f,s,a  100% of 6
compat.reveal                      pass          6        b,ref      f,s,a  100% of 18
profile                            pass          6        b,ref      f,s,a  80% of 5  (from code)
profile.auth                       pass          6        b,ref      f,s,a  0% of 1  (from code)
profile.chart                      pass         10        b,nohour2,nohour,ref f,s,a  100% of 11
profile.hour.intro                 pass          6        b,ref      f,s,a  no field
profile.hour.question              pass         18        b,ref      f,s,a  100% of 2
profile.hour.result                pass          6        b,ref      f,s,a  100% of 6
profile.recovery                   not walked    0                          no field  (from code)
upgrade.ceremony                   not walked    0                          - of 2  (from code)
upgrade.sheet                      pass         12        b,ref      f,s,a  50% of 2
upgrade.welcome                    pass          6        b,ref      f,s,a  100% of 3
app.error                          not walked    0                          no field  (from code)
app.tabbar                         bar           0                          no field
```

### Pages that could not be reached or told apart

- **Not walked, 3** (`from_code`, no script reaches them): `profile.recovery` (opens from a password reset email), `upgrade.ceremony` (plays once after a purchase), `app.error` (shown when a page crashes). Their tests are the map's text signals, untested.
- **Read from code and still tested, 4**: the sweep can stand on `guidance.mentor`, `profile`, `profile.auth` and `almanac.year.zodiac.meetings` (the 1966 chart). Each is named right.
- **One screen, two templates**: `codex.hub` and `codex.entry` (ruling 61). The Codex opens with its first entry open, so both hold and the tab shows both blocks. Not a failure.
- **Thin, 1**: `almanac.day.cond.behind` is a page of its own for Free only on these charts. Seeker and Advisor meet its one field on the measures page, where the measures template already lists it.
- **No page was left that the signal cannot tell apart.** No allow list exists in the sweep. No data attribute was added to app code.
- `app.tabbar` was never offered as the page in 1,653 stops.
- Selectors that find nothing on a page that is on screen are mostly fields a tap opens or a chart does not have (the Codex rows of the Day Master reading, the relation labels of the wheel). A few census paths carry a class that varies by chart as if it were fixed (`span.lc-dir.grow`), so that row says "not on screen" for a reader whose arrow is a release arrow. Pages under 80% at best (13): `firstrun.step5` 50% (the city matches show after typing), `reading.dm.run` 71%, `reading.wordsheet` 60%, `guidance.chapters.board` 74%, `guidance.mentor` 33% and `profile.auth` 0% (read from code, no path), `almanac.month.sits.behind` 33%, `almanac.year.energy.close` 75%, `almanac.year.energy.portrait` 75%, `almanac.year.zodiac.months` 70%, `compat.meas.behind` 60%, `compat.meas.measure` 75%, `upgrade.sheet` 50%. This is a count for the director, not a gate of the sweep.

## Round 2: after the buddy check (work/5/QA.md, FAIL: 3 blockers, 9 should-fix, 16 notes)

Everything above this line is the first round as it was reported. What changed since is here. Where the two differ (the hook's shape, the sweep's runs and totals, the bundle sizes), this section is the true one. Files touched: `schemaPage.js`, `SchemaTab.jsx`, `tools/qa-schema-sweep.mjs`. Nothing else.

### The sweep is part of the fix

`tools/qa-schema-sweep.mjs` now:
- runs fixed cases every time: the address with no hash for a new reader and for a reader with a chart, `#/nowhere`, `#/chart-reveal`, `#/APP-TODAY` (no `__goto`), then the month reading and Life Chapters at a frame of 390 x 667 on a pinned date (2026-12-04, the chart 1995-05-13 16:00, Advisor)
- walks three frame heights: everything at 844 as before, and the readers that pack blocks by the height of the screen again at 667 and at 600 (Life Chapters short and in full, four domains with their tabs, Stars, the Blueprint, the six Almanac readers with their workings, the two compatibility readers), on four charts at 667 (Free, Seeker and Advisor) and three at 600 (Free and Seeker, and one Advisor)
- judges a card that the tab calls a continuation (below) by its own eyes, and fails any other card with no page
- tells each reader card by its own eyes (the classes and headings on the card, never `signal.test`, the rules of `work/5/qa/oracle.mjs`): the tab's first page must be the card's first block, and the tab may name no page whose block is not on the card
- checks that a card of Life Chapters that holds "The energy", a chapter's "Underneath" or "Working with it" has a row with that variable
- opens the tab itself in a 1280 wide window and holds the pages and the number of fields it draws against the hook, then opens the Axes and Flags views and taps a row
- fails on a page error and on a step the walk could not make

Proof that it sees the faults, same six runs before and after the fix (`fixed, tab, bal:advisor:667, ref:advisor, b:seeker:667, nohour:free`, 735 stops):

| | Last line |
|---|---|
| The finder before the fix (`work/5/sweep-before-fix.log`) | `SCHEMA SWEEP FAIL: 135 pages. 126 pass, 4 fail, 0 missed, 4 not walked (from code), 1 a bar and never a page. 51 thin. 23 second blocks met. Frame 844: 362 stops, 4 failed. Frame 667: 373 stops, 17 failed. 0 steps not made, 0 page errors. 735 stops on 6 runs in 332s.` |
| After (`work/5/sweep-after-fix-same-runs.log`) | `SCHEMA SWEEP PASS: 135 pages. 130 pass, 0 fail, 0 missed, 4 not walked (from code), 1 a bar and never a page. 52 thin. 8 second blocks met. Frame 844: 362 stops, 0 failed. Frame 667: 373 stops, 0 failed. 0 steps not made, 0 page errors. 735 stops on 6 runs in 332s.` |

The 21 failed stops before the fix are the checker's: 4 for B1 (no hash twice, `#/nowhere`, `#/chart-reveal`), 2 for B2 (month reading 2 of 3), 15 for B3 (Life Chapters 5 of 19, and 3, 7, 20, 24 in full, on the pinned run and on the live one. The 1990 chart at Seeker 7, 11, 18). No other stop failed, so the sweep's own telling of a card agreed with the unfixed tab everywhere else.

Two pages swapped inside a reader now fail. A scratch copy of the sweep with a stub after the hook's answer (`reading.dm.who` with `.core`, `guidance.stars.open` with `.guests`), one short run of 27 stops: 10 failed stops ("the tab names reading.dm.core, the card holds reading.dm.who"). The sweep as it is, same run: 0 failed.

The full sweep on the fixed code, 28 runs (`work/5/sweep-final.log`, `work/5/sweep-final.report.json`), its last line:

`SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 38 second blocks met. Frame 844: 1668 stops, 0 failed. Frame 667: 1488 stops, 0 failed. Frame 600: 705 stops, 0 failed. 5 continuation cards. 0 steps not made, 0 page errors. 3861 stops on 28 runs in 1092s.`

### A card that continues a reading (found by the director's full run, 18:00 UTC)

The first full run of the new sweep failed on one card, twice: for a Free reader at 667 the month's "Where it lands" reading puts its lock on a card of its own (at 844 the lock shares the card with the six bars). No test names that card and it holds no data field.

Fixed as a class, in `findPageIds`: when a reader is on screen and no test of the map holds, the card continues that reader's reading. The tab names the reader's opening template, heads it "A card that continues this reading", says "This card holds a lock and no data field of its own" (or, with no lock on the card, that no test names it), and lists only the fields of that page that are on the card, which may be none. `__schemaPage()` returns the page id with `continued: true` and `lock`.

The sweep passes such a card only when its own eyes see a lock on it or nothing but interface labels, the page named is the reader's opening template, and every row listed is on the card. A card with no page and a block the sweep knows, or with text that is no label and no lock, fails.

Where the shape was looked for: every reader that packs by height (the day's two readings and their workings, the month's two, the year's three, Life Chapters short and in full, four domains with their tabs, Stars, the Blueprint, the two compatibility readers), at Free, Seeker and Advisor at 667 on three charts and a fourth at Advisor, and at Free and Seeker at 600 on two charts with one more at Advisor. 2,193 stops at the two short frames. The cards met, all the same card:

- `ref:free:667 almanac.month.lands card 2 (almanac-month-lands-2026-11-07): almanac.month.lands.open, holds a lock (al-lock), 1 rows`
- `b:free:667 almanac.month.lands card 2 (almanac-month-lands-2026-11-07): almanac.month.lands.open, holds a lock (al-lock), 1 rows`
- `bal:free:667 almanac.month.lands card 2 (almanac-month-lands-2026-11-07): almanac.month.lands.open, holds a lock (al-lock), 1 rows`
- `ref:free:600 almanac.month.lands card 2 (almanac-month-lands-2026-11-07): almanac.month.lands.open, holds a lock (al-lock), 1 rows`
- `b:free:600 almanac.month.lands card 2 (almanac-month-lands-2026-11-07): almanac.month.lands.open, holds a lock (al-lock), 1 rows`

No other reader has a card with no page at 667 or 600: not the day's readings, the month's "How it sits", the year's three, Life Chapters, a domain, Stars, the Blueprint or compatibility. The one row listed on the card is the reader's progress bar.

### The blockers

- **B1, fixed.** `hashNow` reads the route as `App.jsx` `readHash()` does (lower case, the older links, an empty or unknown name is the Welcome screen), the checker's code. Checked: the five addresses are fixed cases of the sweep, and the tab opened cold names `firstrun.welcome`.
- **B2, fixed in my own file, due in the source.** The checker's correction is a change of `pages.json` (the test of `almanac.month.sits.open` and of `almanac.day.sits.open` also holds where the advice line is). The source is not mine to edit, so `schemaPage.js` mends its own copy of the map when it loads (`mend()`), skips the mend when the source already carries it, and the tab's foot says what was mended. Checked: month reading 2 of 3 at 667 is named `almanac.month.sits.open`. A reader card that no test names is now named by its reading (see "A card that continues a reading").
- **B3, fixed in my own file, due in the source.** The same `mend()` adds the three fields of a chapter's reading to `guidance.chapters.sections` (the checker's part 1). The wrong light is cured without app code: the reader tells the paragraphs of a chapter apart by the heading over them ("The energy", "Underneath", "Working with it"), and a path is now read as the census wrote it, a chain of the nearest classed ancestors, so a paragraph inside a decade block no longer answers to a chapter's path. Checked at 667, Life Chapters 5 of 19: "Working with it line" says "not on screen", "Chapter energy reading" lights the reading, "Underneath heading of the chapter" lights "Underneath · Fire, Expression". The checker's part 2 (a class of its own in `ChaptersViews.jsx`) is app code and stays with the director.

**For the director: two edits of `Reading/Database/datamap/pages.json` are due** (then `node tools/build-data-var-map.mjs`): the two `visible` tests, and the three fields on `guidance.chapters.sections`. When they are in, `mend()` does nothing and can be deleted.

### The should-fix items

- **S1, done.** See "The sweep is part of the fix". Each of its five points is in: card by card, 667, the tab at 1280, the cold open, page errors and steps not made fail.
- **S2, done.** `app.error` leads the sheets. Not walked by the sweep (no script reaches the error screen without breaking the chart). The checker tried this same change.
- **S3, done.** The filter counts are the counts of the rows shown (catalogue: All 24 with singletons only, All 33 with every field).
- **S4, done.** "Show every field" belongs to one page. Another page shows its singletons again, and a jump opens every field of its own page only.
- **S5, done for what is mine.** A path with a space is split. A hand-written selector with brackets is tried again with ancestor steps. A path whose class changes with the chart is tried a second time with the first class of each step only, and the row then says "Found by a looser path". The 8 paths themselves are the source's to mend (`{state}`).
- **S6, done.** The lighter scrolls a sideways scroller too. An element that stays outside the phone frame gets no outline and the row says so.
- **S7, done.** A closed fold at the foot of the Page view, "What the chips mean": the row form, the three tails, the eight types, the five flags, the tier, the lock, singleton, all shown.
- **S8, done.** A variable with `per` reads "42 written over the year signs, 25 due each sign".
- **S9, done.** Under the search box: a class of more than thirty members is searched by its rule and its samples only, with the count of such classes and the path of the full lists. "For example" is dropped when there is no sample. The reader takes `members`, `samples` and `rule` in every spelling the slim copy has had.

### The notes

1. Lag: no correction named. The sweep's three tries span the worst lag measured.
2. The observer: no correction named.
3. The frame moves 25 px when the Schema tab opens: left as it is, the director approved the look and the wider panel.
4. `schemaPage` chunk in the dev link's precache: `vite.config.js` is not mine. One more entry in `globIgnores` (`'**/schemaPage-*.js'`) would do it.
5. The build without dev tools emits the dev bar's chunk: so it did before this task. Nothing loads it.
6. Done: the fold says how many axes are flagged in the source and names those that are there by a flagged field (POLE).
7. Done: the outline is cut to the phone frame, and a card beside the one in view gets none.
8. Done: a picture with no text reads its own label, then its picture, never the label of a box around it.
9. Done: with the design switch off the Page view says the map describes the new design.
10. Done: a link to an axis shows that axis alone, opened, with "show every axis" beside it. The folds of the Flags view and its open axis are kept across a jump.
11. Done: `__schemaPage()` returns `secondFields`, and `orphan` and `mended`.
12. The older year page on a later clock: the map's, not the tab's. The sweep notes it and does not fail on it.
13. The app's own console errors with no chart: not the tab.
14. Text on a card that no path finds: the paths are the census's. The chained reading of a path and the looser second try find more of them (see the last column of the table).
15. 16. The checker's own log: nothing to do.

### The gates, round 2

| Gate | Result |
|---|---|
| Schema sweep, all runs, frames 844, 667 and 600 | `SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 38 second blocks met. Frame 844: 1668 stops, 0 failed. Frame 667: 1488 stops, 0 failed. Frame 600: 705 stops, 0 failed. 5 continuation cards. 0 steps not made, 0 page errors. 3861 stops on 28 runs in 1092s.` |
| Journey sweep on 5199 | 17 of 17 steps passed |
| Route sweep on 5199 | clean: every count 0 |
| `npx eslint .` | 0 errors (86 warnings, older, none in these files) |
| `npm run build` | passes. Entry chunk 1,750,566 bytes as before, the dev bar's chunk 62.02 kB (19.12 kB gzip), precache 36 entries and 4,459.42 KiB (the director's `globIgnores` keeps the dev bar's chunk out) |

The dev server on 5199 is stopped. The six screenshots in `work/5/shots/` were taken again after the fixes.

### The sweep, page by page, round 2

Columns: state, stops (in brackets: as a second block), charts, tiers, frame heights, the share of the template's fields found on the page at best.

```
firstrun.loading                   pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step1                     pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step2                     pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step3                     pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step4                     pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step4a                    pass          6        b,ref      f,s,a  844      100% of 1
firstrun.step5                     pass          6        b,ref      f,s,a  844      50% of 2
firstrun.step6                     pass          6        b,ref      f,s,a  844      no field
firstrun.step6a                    pass          6        b,ref      f,s,a  844      no field
firstrun.step7                     pass          6        b,ref      f,s,a  844      no field
firstrun.step7a                    pass          6        b,ref      f,s,a  844      100% of 1
firstrun.welcome                   pass          9        b,ref      f,s,a  844      100% of 2
revelation.naming                  pass          6        b,ref      f,s,a  844      100% of 10
revelation.story.cond              pass          6        b,ref      f,s,a  844      100% of 5
revelation.story.energy            pass         30        b,ref      f,s,a  844      100% of 13
revelation.story.model             pass          6        b,ref      f,s,a  844      100% of 10
revelation.story.rx                pass          6        b,ref      f,s,a  844      100% of 7
revelation.story.who               pass          6        b,ref      f,s,a  844      100% of 10
reading.catalogue                  pass         16        b,nohour2,nohour,ref f,s,a  844      89% of 23
reading.daymaster.claims           pass          6        b,ref      f,s,a  844      100% of 7
reading.daymaster.edge             pass          6        b,ref      f,s,a  844      100% of 5
reading.daymaster.five             pass          6        b,ref      f,s,a  844      100% of 14
reading.daymaster.head             pass          6        b,ref      f,s,a  844      100% of 9
reading.daymaster.run              pass          6        b,ref      f,s,a  844      100% of 5
reading.daymaster.sign             pass          6        b,ref      f,s,a  844      100% of 9
reading.daymaster.type             pass          6        b,ref      f,s,a  844      91% of 11
reading.dm.condition               pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 8
reading.dm.core                    pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 12
reading.dm.energies                pass         50        b,bal,nohour2,nohour,ref f,s,a  600/667/844 94% of 16
reading.dm.run                     pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 71% of 17
reading.dm.who                     pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 8
reading.energy                     pass         30        b,ref      f,s,a  844      100% of 24
reading.energy.fn.keywords         pass         90        b,bal,nohour,ref f,s,a  600/667/844 100% of 7
reading.energy.fn.measures         pass         45        b,bal,nohour,ref f,s,a  600/667/844 100% of 11
reading.energy.fn.open             pass         45        b,bal,nohour,ref f,s,a  600/667/844 100% of 8
reading.energy.fn.remedy           pass         45        b,bal,nohour,ref f,s,a  600/667/844 100% of 11
reading.energy.fn.where            pass         21        b,bal,ref  f,s,a  600/667/844 100% of 8
reading.energy.own.hold            pass         45        b,bal,nohour,ref f,s,a  600/667/844 100% of 8
reading.energy.own.nature          pass         45        b,bal,nohour,ref f,s,a  600/667/844 91% of 11
reading.energy.own.why             pass         45        b,bal,nohour,ref f,s,a  600/667/844 100% of 11
reading.share                      pass          6        b,ref      f,s,a  844      100% of 13
reading.sheet                      pass         30        b,ref      f,s,a  844      88% of 24
reading.wordsheet                  pass          6        b,ref      f,s,a  844      80% of 5
guidance.blueprint.open            pass         21        b,bal,nohour,ref f,s,a  600/667/844 100% of 4
guidance.blueprint.pairings        pass         16        b,bal,nohour,ref a      600/667/844 100% of 10
guidance.blueprint.runs            pass         13        b,bal,nohour,ref a      600/667/844 100% of 7
guidance.blueprint.season          pass         12        b,bal,nohour,ref a      600/667/844 100% of 12
guidance.blueprint.seen            pass         12        b,bal,nohour,ref a      600/667/844 100% of 6
guidance.blueprint.structure       pass         12        b,bal,nohour,ref a      600/667/844 100% of 8
guidance.blueprint.unseen          pass         13        b,bal,nohour,ref a      600/667/844 100% of 7
guidance.chapters.board            pass         93        b,bal,nohour2,nohour,ref f,s,a  600/667/844 68% of 19
guidance.chapters.chapter          pass        167        b,bal,nohour2,nohour,ref f,s,a  600/667/844 79% of 19
guidance.chapters.close            pass         21        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 2
guidance.chapters.decade           pass        164        b,bal,nohour2,nohour,ref f,s,a  600/667/844 48% of 33
guidance.chapters.gap              pass          9        nohour2,nohour f,s,a  667/844  90% of 10
guidance.chapters.open             pass         44        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 9
guidance.chapters.sections         pass        169 (36)   b,bal,nohour2,nohour,ref s,a    600/667/844 100% of 14
guidance.chapters.years            pass        112        b,bal,nohour2,nohour,ref a      600/667/844 94% of 17
guidance.domain.decade             pass         39        b,bal,nohour,ref a      600/667/844 100% of 5
guidance.domain.how                pass         84        b,bal,nohour,ref f,s,a  600/667/844 100% of 12
guidance.domain.locked             pass        140        b,bal,ref  f,s    600/667/844 100% of 10
guidance.domain.open               pass        252        b,bal,nohour,ref f,s,a  600/667/844 100% of 13
guidance.domain.seats              pass        126        b,bal,nohour,ref f,s,a  600/667/844 100% of 11
guidance.domain.year               pass         32        b,bal,nohour,ref a      600/667/844 100% of 5
guidance.domains                   pass          6        b,ref      f,s,a  844      100% of 8
guidance.hub                       pass         12        b,ref      f,s,a  844      100% of 8
guidance.mentor                    pass          6        b,ref      f,s,a  844      33% of 3  (from code)
guidance.stars.close               pass         17        b,bal,nohour,ref f,s,a  600/667/844 100% of 3
guidance.stars.guests              pass        216        b,bal,nohour2,nohour,ref f,s,a  600/667/844 89% of 9
guidance.stars.open                pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 3
guidance.stars.years               pass         37        b,bal,nohour2,nohour,ref a      600/667/844 100% of 5
codex.entry                        pass         12        b,ref      f,s,a  844      100% of 4
codex.hub                          pass         12        b,ref      f,s,a  844      100% of 4
almanac.day                        pass          6        b,ref      f,s,a  844      100% of 11
almanac.day.cond.behind            pass         11        b,bal,nohour,ref f,s,a  600/667/844 100% of 1
almanac.day.cond.measures          pass         47        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 8
almanac.day.cond.open              pass         25        b,bal,nohour2,nohour,ref f,s,a  600/667/844 100% of 5
almanac.day.cond.why.1             pass          9        b,bal,nohour2,nohour,ref a      600/667/844 100% of 3
almanac.day.cond.why.2             pass         10        b,bal,nohour2,nohour,ref a      600/667/844 100% of 2
almanac.day.sits.behind            pass         21 (2)    b,bal,nohour,ref f,s,a  600/667/844 100% of 2
almanac.day.sits.lands             pass         14        b,bal,nohour,ref s,a    600/667/844 100% of 8
almanac.day.sits.open              pass         21        b,bal,nohour,ref f,s,a  600/667/844 89% of 9
almanac.day.sits.week              pass         19        b,bal,nohour,ref s,a    600/667/844 100% of 7
almanac.day.sits.work.energy       pass          7        b,bal,nohour,ref a      600/667/844 100% of 9
almanac.day.sits.work.five         pass          7        b,bal,nohour,ref a      600/667/844 100% of 4
almanac.day.sits.work.land         pass          7        b,bal,nohour,ref a      600/667/844 100% of 8
almanac.hub                        pass          7        b,ref      f,s,a  844      100% of 18
almanac.month                      pass          6        b,ref      f,s,a  844      100% of 13
almanac.month.lands.domains        pass         21        b,bal,nohour,ref s,a    600/667/844 100% of 7
almanac.month.lands.open           pass         26        b,bal,nohour,ref f,s,a  600/667/844 100% of 7
almanac.month.sits.behind          pass         23        b,bal,nohour,ref f,s,a  600/667/844 100% of 6
almanac.month.sits.open            pass         35        b,bal,nohour,ref f,s,a  600/667/844 100% of 7
almanac.month.sits.work.energy     pass          7        b,bal,nohour,ref a      600/667/844 100% of 9
almanac.month.sits.work.five       pass          7        b,bal,nohour,ref a      600/667/844 100% of 6
almanac.month.sits.work.land       pass          7        b,bal,nohour,ref a      600/667/844 100% of 8
almanac.year                       pass         25        b,bal,nohour,ref f,s,a  600/667/844 100% of 16
almanac.year.energy.close          pass         25        b,bal,nohour,ref f,s,a  600/667/844 75% of 4
almanac.year.energy.open           pass         25        b,bal,nohour,ref f,s,a  600/667/844 100% of 9
almanac.year.energy.portrait       pass         75        b,bal,nohour,ref f,s,a  600/667/844 75% of 8
almanac.year.energy.reactions      pass         59        b,bal,nohour,ref f,s,a  600/667/844 83% of 6
almanac.year.energy.signs          pass        119        b,bal,nohour,ref f,s,a  600/667/844 100% of 13
almanac.year.measures.domain       pass         75        b,bal,nohour,ref s,a    600/667/844 100% of 9
almanac.year.measures.open         pass         25        b,bal,nohour,ref f,s,a  600/667/844 83% of 12
almanac.year.zodiac.animal         pass         52        b,bal,meet,nohour,ref f,s,a  600/667/844 100% of 5
almanac.year.zodiac.months         pass         16        b,bal,meet,nohour,ref a      600/667/844 70% of 10
almanac.year.zodiac.open           pass         26        b,bal,meet,nohour,ref f,s,a  600/667/844 100% of 7
almanac.year.zodiac.stars          pass         24        b,bal,nohour,ref f,s,a  600/667/844 83% of 6
almanac.year.zodiac.meetings       pass          1        meet       a      844      100% of 4  (from code)
almanac.year.zodiac.turns          pass         19        b,bal,meet,nohour,ref s,a    600/667/844 100% of 5
compat.add.current                 pass          6        b,ref      f,s,a  844      100% of 9
compat.add.date                    pass          6        b,ref      f,s,a  844      100% of 5
compat.add.gender                  pass          6        b,ref      f,s,a  844      100% of 9
compat.add.hour                    pass          6        b,ref      f,s,a  844      90% of 10
compat.add.hourwindow              pass          6        b,ref      f,s,a  844      89% of 9
compat.add.leave                   pass          6        b,ref      f,s,a  844      no field
compat.add.name                    pass          6        b,ref      f,s,a  844      100% of 5
compat.door                        pass         27        b,bal,nohour,ref f,s,a  600/667/844 100% of 9
compat.fit.open                    pass         21        b,bal,nohour,ref f,s,a  600/667/844 100% of 9
compat.fit.reading                 pass         21        b,bal,nohour,ref f,s,a  600/667/844 100% of 5
compat.meas.behind                 pass         21        b,bal,nohour,ref f,s,a  600/667/844 60% of 5
compat.meas.measure                pass         63        b,bal,nohour,ref f,s,a  600/667/844 88% of 8
compat.meas.open                   pass         21        b,bal,nohour,ref f,s,a  600/667/844 100% of 6
compat.reveal                      pass         21        b,bal,nohour,ref f,s,a  600/667/844 100% of 18
profile                            pass          6        b,ref      f,s,a  844      80% of 5  (from code)
profile.auth                       pass          6        b,ref      f,s,a  844      0% of 1  (from code)
profile.chart                      pass         11        b,nohour2,nohour,ref f,s,a  844      100% of 11
profile.hour.intro                 pass          6        b,ref      f,s,a  844      no field
profile.hour.question              pass         18        b,ref      f,s,a  844      100% of 2
profile.hour.result                pass          6        b,ref      f,s,a  844      100% of 6
profile.recovery                   not walked    0                                   no field  (from code)
upgrade.ceremony                   not walked    0                                   - of 2  (from code)
upgrade.sheet                      pass         12        b,ref      f,s,a  844      50% of 2
upgrade.welcome                    pass          6        b,ref      f,s,a  844      100% of 3
app.error                          not walked    0                                   no field  (from code)
app.tabbar                         bar           0                                   no field
```

## Round 3: after the second check (work/5/QA2.md, FAIL: 2 blockers, 5 should-fix, 10 notes)

This section is the true one where it differs from the two before it. Two things changed under this round, by the director: the source now carries both edits of round 2 (`pages.json`: the advice line in the tests of `almanac.month.sits.open` and `almanac.day.sits.open`, the three run-on fields on `guidance.chapters.sections`, 1,045 fields, slim copy `acde7dd0acbe`), and the director approved one effect in `App.jsx`.

Files touched this round: `src/App.jsx` (one effect), `src/components/dev/schemaPage.js`, `SchemaTab.jsx`, `DevBar.jsx` (one comment line), `tools/qa-schema-sweep.mjs`.

### The sweep first, then the fixes

The sweep was extended before any fix, and run against the code as it stood (the same five runs before and after: `fixed, tab, ref:advisor, bal:advisor:667, b:seeker:667`, 719 stops):

| | Last line |
|---|---|
| Before this round's fixes (`work/5/sweep-before-round3.log`) | `SCHEMA SWEEP FAIL: 135 pages. 126 pass, 2 fail, 2 missed, 4 not walked (from code), 1 a bar and never a page. 52 thin. 8 second blocks met. Frame 844: 346 stops, 3 failed. Frame 667: 373 stops, 6 failed. Frame 600: 0 stops, 0 failed. 0 continuation cards. 194 rows read in the tab. 0 steps not made, 0 page errors. 719 stops on 5 runs` |
| After (`work/5/sweep-after-round3-same-runs.log`) | `SCHEMA SWEEP FAIL: 135 pages. 128 pass, 0 fail, 2 missed, 4 not walked (from code), 1 a bar and never a page. 53 thin. 0 second blocks met. Frame 844: 346 stops, 0 failed. Frame 667: 373 stops, 0 failed. Frame 600: 0 stops, 0 failed. 0 continuation cards. 194 rows read in the tab. 0 steps not made, 0 page errors. 719 stops on 5 runs in 330s.` (a short form: the word FAIL is for the 2 pages it does not walk. Read "failed") |

The 9 failed stops before: 1 for B4 (`the address #/app-draw, a reader with a chart: guidance.hub and also firstrun.welcome`) and 8 for B5 (`a second block lists "Underneath heading of the chapter" and the card holds no such section of a chapter`, and the same for "Chapter ground line", on the 1995-04-29 chart at 844 short and in full, and on two charts at 667).

The full sweep on the fixed code, 28 runs, frames 844, 667 and 600 (`work/5/sweep-final.log`, `work/5/sweep-final.report.json`), its last line:

`SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 2 second blocks met. Frame 844: 1676 stops, 0 failed. Frame 667: 1486 stops, 0 failed. Frame 600: 706 stops, 0 failed. 5 continuation cards. 194 rows read in the tab. 0 steps not made, 0 page errors. 3868 stops on 28 runs in 1096s.`

The 5 continuation cards are the same card as in round 2 (the lock of `almanac.month.lands` for a Free reader, at 667 on three charts and at 600 on two). Second blocks fell from 38 to 2: the others were the chapter rows of B5 and the three fields the source now lists on the sections page.

### Each item of QA2.md

- **B4, fixed the clean way.** `App.jsx` has one effect beside the dev helper, `useEffect(() => { if (IS_DEV && typeof window !== 'undefined') window.__screen = screen; }, [screen]);`. `schemaPage.js` reads `window.__screen`. Its copy of the alias table is gone. For the one frame before the effect has run it reads the hash: a name of the app's own route list, or the Welcome screen. `git diff -- src/App.jsx` shows that effect and its comment line, nothing else. In the tab, `#/app-draw` opened cold names `guidance.hub` alone.
- **B5, fixed.** The checker's line in `find()`: a field told apart by its heading answers to its own chain of ancestors only. Proof: the checker's own `qa/b3light.r2.mjs`, run from a scratch copy on 5199 so its result files are not written over: A Advisor 667 (47 cards, 95 taps), B Advisor 844 (34, 63), B Seeker 667 (36, 97), A Advisor 844 (32, 55): 0 fault lines on each, where the checker had 4, 2 and 4. The run-on cards are still named and lit: 5 on A at 667, 6 on B Seeker at 667.
- **The lock card.** Cured before this round. Nothing to do. The notice's words changed (note 4).
- **R1, closed.** The source holds both edits, so `mend()` is deleted with everything that reported it (`mended` in the hook, the foot line, the run-on list). B2 and B3 pass from the source alone: the fixed cases of the sweep (the month reading and Life Chapters at 667 on the pinned date) have 0 failed stops, and the b3light runs above list and light the chapter's reading on every run-on card.
- **R2, done.** The sweep reads the keys of `ROUTE_ALIAS` out of `src/App.jsx` (12 today, `app-draw` among them) and opens each cold. A second block may list no row whose element is not on the card: by the hook's count, and for a chapter's reading by the sweep's own eyes (a chapter's heading, not a decade's). At the tab stops each row's words in the tab are held against the hook's, row for row (the count is on the last line: "rows read in the tab"). The head comment says a short form always exits 1 and to read "failed".
- **R3, done.** "Show every field" ends when the page shown changes or Follow is turned on or off. Catalogue, every field, away and back: singletons. A jump opens its page in full, and Follow after it shows singletons.
- **R4, done.** Five more lines in the legend: the kinds of a page, the tier chips at its head, "from code, not walked", the kinds of an axis, the three tiers of a new axis.
- **R5, done.** `lightField` clears the old outline before anything else. A found row then a row not on screen: 1 box, then 0.
- Note 1 (the tree moved under the check): nothing to do. This round's changes are in ledger line 15.
- Note 2: nothing to do.
- Note 3 (16 paths that do not resolve): the census's and the source's. None is the reader's.
- Note 4, done: "This card holds a lock and no reading of its own."
- Note 5, done: an empty object reads "The map did not load: the map file holds no pages, axes or variables."
- Note 6 (lag): no correction named.
- Note 7 (the frame moves 25 px): left, on the director's word.
- Note 8, done: the one comment line of this task in `DevBar.jsx` with a dash is plain now.
- Note 9: nothing to do. This round's sweep report in the repo's ignored folder is mine.
- Note 10: the app's own errors with no chart. Not the tab.

One thing the fix of the tab's word check taught: the row's words are marked by attributes on the elements that were already there (`data-schema-line` on the line, `data-w` on its three parts). A wrapper would have changed the DOM the checker's reader walks.

### The gates, round 3 (port 5199, server stopped)

| Gate | Result |
|---|---|
| Schema sweep, all runs, frames 844, 667 and 600 | `SCHEMA SWEEP PASS: 135 pages. 131 pass, 0 fail, 0 missed, 3 not walked (from code), 1 a bar and never a page. 0 thin. 2 second blocks met. Frame 844: 1676 stops, 0 failed. Frame 667: 1486 stops, 0 failed. Frame 600: 706 stops, 0 failed. 5 continuation cards. 194 rows read in the tab. 0 steps not made, 0 page errors. 3868 stops on 28 runs in 1096s.` |
| The sweep against the code before this round | fails on B4 (1 stop) and on B5 (8 stops), see the table above |
| Journey sweep | 17 of 17 steps passed |
| Route sweep | clean: every count 0 |
| `npx eslint .` | 0 errors (86 warnings, older) |
| `npm run check` | exit 0 |
| `npm run build -- --outDir <scratch>` | passes |

The entry chunk of the build without dev tools is **1,752,051 bytes**. HEAD's number of this morning (1,750,585) no longer holds for today's tree: other sessions pushed app code since (`chaptersResolve.js`, `depthResolve.js`, `almanacResolve.js`, `chartDepth.js`). Built from the same tree with `App.jsx` as at HEAD the entry chunk is 1,751,981 bytes, so the effect costs 70 bytes.

**The effect is in the built entry chunk of a build without dev tools**: `grep` finds `__screen` once, as `rz&&typeof window<"u"&&(window.__screen=e)`. It is guarded by `IS_DEV` and never runs there, the same as `window.__goto` and `window.__screens` beside it, which are in that chunk too. `IS_DEV` is not folded away at build time (it reads `import.meta.env` through `?.`), so "dead code" here means code that does not run, not code that is not shipped. `__schemaPage` is not in that chunk (0 hits). Precache of that build: 36 entries, 4,468.61 KiB. The dev bar's chunk is 63.05 kB and stays out of it.

The six screenshots in `work/5/shots/` are those of round 2. The look changed this round only inside the legend fold (five lines) and in the words of one notice.

