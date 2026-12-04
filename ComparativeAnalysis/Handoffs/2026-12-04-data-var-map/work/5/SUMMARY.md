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
