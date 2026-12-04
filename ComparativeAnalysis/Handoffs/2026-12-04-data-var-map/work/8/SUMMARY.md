# Work 8: the static guard of the Schema tab (B2) and the pages nobody had walked (B8)

Date 2026-12-04, late evening UTC. Two files changed, both dev tooling: the new `Elementum_App/tools/qa-schema-static.mjs` and `Elementum_App/tools/qa-schema-sweep.mjs`. Nothing under `Elementum_App/src`, no source JSON, no `package.json`, no other tool. No git command that writes. The dev server on 5211 is stopped.

## The line for package.json

Add to the end of the `check` script of `Elementum_App/package.json`:

```
 && node tools/qa-schema-static.mjs
```

It needs no server, no browser and no network. It reads `Reading/Database/datamap/pages.json` and the files under `Elementum_App/src`. Run time on today's tree: 0.8 to 1.2 seconds. Its parser is espree, which eslint installs (the check runs eslint first).

## B2. What the guard checks

For each of the 135 pages, every piece of `signal.test`. A missing piece fails the test (exit 1), with one line a page:

| Test key | What must still be in the source |
|---|---|
| `hash` | the route is in FLOW of `src/App.jsx`. The list is worked out by running that one expression of the app's source, with DRAW_ON false as the new design has it. No copied list |
| `screen` | an element with the class `jscreen` carries `data-screen` with that name (the four names of DEPTH_SCREENS are read through its `.map`) |
| `reader` | a component gives its reader an id of that form. The reader is the component that draws `data-leaf` (LeafReader), and every component that hands its own id on to it (PagedReading, Leaves). Each id the map's regex stands for is tried, 75 in all |
| `visible`, `absent`, `text.sel`, `no_text.sel` | every class, id, tag with a class and attribute of the selector, also inside `:not()`. The attributes of one compound must sit together on one element, on that tag |
| `text.re`, `no_text.re`, `guide`, `tab`, `no_tab` | the words are a string or JSX text of the page's own file. If not there, a short string of another source file or of the station's JSON (then the run prints a line "note" and stays green) |
| the tab itself | the selectors and window names that `schemaPage.js` reads the page with (OFF, readerNow, guideNow, tabsNow, hashNow, snapshot), read out of `schemaPage.js` so the guard follows the tab |

For each of the 1,045 fields, the fixed part of its `sel` path as `stepCss` of `schemaPage.js` reads it on its looser second try: the tag, the first class of each step, and the stem of a class written with `{..}` or `#` when it has two letters or more. A missing piece is a warning (exit 0), listed one line a page. The later classes of a step can change with the chart, so they are counted and never warned about (`--verbose` lists them). A path written by hand as a selector (4 fields) is checked as a selector. A step named by its font holds no name. 5 fields have no path (4 read from code, 1 empty).

A class counts as found when a component still sets it: a whole token in a `className`, a `classList` call, a prop, property or variable whose name says class, or a variable the `className` reads. A css rule alone does not count. The line then says which css file still names the class. This is stricter than the brief's "or a css file", on purpose: without it the first bite test did not bite (the class was renamed in the component and its dead css rule kept the guard green).

Flags: `--blame` adds the file a missing class was last in, by `git log -S` (off by default, about one second more a class). `--verbose` lists the later classes not found and every piece that passed by a pattern.

## What it allows, and why

By pattern, never by page. The same table is at the top of the tool.

| Pattern | The code | Allowed when | Passes today |
|---|---|---|---|
| mapped | `alp-work w${n}` inside `[1, 2, 3].map`, `data-screen={name}` inside `DEPTH_SCREENS.map` | the slot's values are a list in the same file. The names are worked out and count as written | w1 w2 w3, four screens, three readers |
| prefix | `mg-fr t-${c.k}` | the fixed start is in a className and the rest of the name is a string the source gives to the name the value goes by (`{ k: 'who' }`) | t-who t-cond t-rx t-model in signals, 17 later classes in fields |
| slot | `dpp-page dpp-starpage ${b0.group}` | the selector names another class of the element, a className with it has an open slot, and the name is given to that slot's name (`group: 'years'`) | years in a signal, 7 later classes in fields |
| string | a class in a table or a prop under another name | a whole token of a string, and it holds a hyphen or a digit | none |
| tag | `<Use className="elmark">` | the class is on a component or set outside JSX, so the tag cannot be read. A class seen only on other plain tags is a miss | 4 field steps: svg.elmark, img.dmr-ground, svg.dpp-eyic, img.cfb-seal |
| value | `data-phase={phase}` | the attribute is set from a value on that element and the wanted value is a whole string of the file | the six steps of `div.cfb` |
| idslot | `id={`fn-${el}`}` | the fixed parts match, and a value the map names for a slot is a string or a key in the source | 31 reader ids |
| pieces | `{round + 1} of {ROUNDS.length}` | the regex matches no single string, each run of plain words is in the page's file or lies over the fixed words beside a value | `[123] of 3` |
| elsewhere | a label moved out of the page's file | a short string of another file or of the station matches | none |

What the patterns cost, said plainly: a class that passes by prefix or slot is not pinned to one element. A reworded part name passes with a note when some other label of the source still holds the word (test 15 below). The guard cannot see the order of elements, so a path whose names all exist and whose nesting changed stays green. The sweep is still the proof on a running app.

## The warnings it prints today

None. `SCHEMA STATIC PASS: 135 pages. Signals: 616 pieces read (371 classes, 74 tags with a class, 28 attributes, 20 routes, 15 screens, 75 reader ids, 29 texts, 4 window names), 0 missing on 0 pages. Fields: 1045, 7609 pieces read, 0 fields with a missing piece.` Exit 0.

Held against the last check's list (`work/5/qa/selectors.r2.json`, 16 paths that did not resolve on the running app and 3 with no selector):

- 11 "not met on these charts and tiers, or opens on a tap". Their names are all still set in the source. The app did not draw them for those charts. Nothing for a static test to warn about.
- 3 "a class that changes with the chart, written as fixed" (`mg-tests`, `fit-tail`). Both are later classes of their step, and both are still set (`RunSequence.jsx`:188, `paperFit.jsx`:137). The first class of each step is found.
- 2 selectors with brackets. Checked here as selectors: the dialog with its label and the inline style are in the source.
- 3 with no selector. Nothing to check. Counted as "no path".

10 later classes are not set as written, on two tiles of the Almanac hub (`ahb-month`, `ahb-year`). The class is built as `ahb-${period}` and the value is handed over as a plain argument, which the guard does not follow. The tab finds those fields by its looser try.

## Proof that it is honest and that it bites

All in a scratch copy (`scratchpad/t2`, made with tar since the container has no rsync, `node_modules` linked). Script and log: `work/8/qa/bites.sh`, `bites.log`. 18 cases.

| Case | Result |
|---|---|
| 1. `lc-board` renamed in `ChaptersViews.jsx`, css left | exit 1, four pages named (`guidance.chapters.board` on `visible`, three more on `absent`), and three field warnings |
| 2. `dmr-ground`, used by one field path only, renamed | exit 0, `warn reading.dm.condition  field "Page ground: stage painting"` |
| 3 to 10. a route, a journey screen, a reader id, the start of a reader id, the words of a text test, a tag, an attribute value, `data-leaf` of the reader | exit 1 each, the page or the tab's own function named |
| 11 to 14. names built from parts: the start `t-`, the value `who`, the start of `w${n}`, the value `years` | exit 1 each |
| 15. "The meetings" reworded | exit 0 with `note almanac.year.zodiac.meetings: /meeting/ is not in ... AlmanacYearB2.jsx, a label of src/content/almanac.js reads so` |
| 16. "N of 3" of the hour finder reworded | exit 1 |
| 17. a file that does not parse | exit 1, the file and the line named |
| 18. `--blame` | `[last in src/components/journey/ChaptersViews.jsx, commit b63c0d6 2026-12-03]` |

A wider trial (`work/8/qa/rename-trial.py`): each of the 107 classes the signals name was renamed in every JS file in turn. 99 gave exit 1 with the class named. The other 8 are t-who, t-cond, t-rx, t-model, t-energy, w1, w2, w3, which are never written whole, so the trial changed nothing. Cases 11 to 13 cover them. Of the 458 classes that only field paths use as a first class, 60 drawn at random were renamed: 60 warnings, exit 0 each.

False alarms, looked for: today's map against the source as it stood at 06:00, 14:00 and 19:00 UTC on 4 December (31 commits to `src` that day): no page and no field named. The one line was that `schemaPage.js` did not exist yet. Against the source of 2 December the same map names 90 pages, so the guard would have spoken on those days.

Two faults of my own first draft, found by the bite tests and cured: a prefix pattern that passed on a css rule alone, and a selector cutter that broke `[aria-label="Sign in"]` at its space.

## B8. Pages read from code: what a script can stand on

All six asked for are reached, and the profile and the Mentor with them. Each has a fixed case in `fixedCases` of the sweep, so the short form walks them.

| Page | How it is reached | Kind |
|---|---|---|
| `almanac.year.zodiac.meetings` | chart born 1966-06-15 10:00 (a 丙午 year), clock pinned to 2026-12-04 (the 丙午 year 2026 repeats the birth year), Advisor. Almanac, the year, the zodiac tile: card 4 of 7, part "The meetings". 4 of 4 fields found | dev hooks |
| `profile` | `__goto('app-profile')` | dev hooks |
| `profile.auth` | a tap on "Sign In / Create Account" on the profile. The sheet opens. No field is filled in, nothing is sent | a tap |
| `guidance.mentor` | `__goto('app-consultant')`, as it opens. Nothing is asked | dev hooks |
| `upgrade.welcome` | `__welcomeSeeker()`, over the Almanac hub | dev hook |
| `app.error` | no dev route and no hook. The ErrorBoundary of `App.jsx` is told it has an error through React's own tree in the dev build. Nothing is thrown, 0 page errors. The next change of route clears it, and the case checks that Your reading is named again | React's tree |
| `upgrade.ceremony` | no hook. `playCeremony()` of the upgrade context is called through React's tree. That is what the app calls once the server confirms a purchase. It only shows the screen | React's tree |
| `profile.recovery` | no hook. The recovery state of the auth provider is set through React's tree, as the PASSWORD_RECOVERY event sets it. The sheet shows its one field. Nothing is typed or sent | React's tree |

The three that go through React's tree are written to fall back: if the tree cannot be read one day, the page is listed "not walked" again with a note, and the sweep does not fail for it. What would make them sure, each one line behind the dev gate (app code, not mine to add): `window.__showError` beside the ErrorBoundary, `window.__playCeremony` beside `__welcomeSeeker` in `App.jsx`:874, and `window.__recovery` in `authContext.jsx`.

The short form, on port 5211: `QA_BASE=http://localhost:5211/ SCHEMA_RUNS=fixed,tab node --import <scratchpad>/pwpatch.mjs tools/qa-schema-sweep.mjs`

| | Before | After |
|---|---|---|
| stops | 97 | 106 |
| failed stops | 0 | 0 |
| pages pass | 14 | 22 |
| not walked (from code) | 7 | 0 |
| steps not made, page errors | 0, 0 | 0, 0 |

Last line after: `22 pass, 0 fail, 112 missed, 0 not walked (from code) ... Frame 844: 56 stops, 0 failed. Frame 667: 50 stops, 0 failed ... 106 stops on 2 runs in 116s.` Exit 1, as every short form (the pages it does not walk count as missed). Logs: `work/8/qa/sweep-short-before.log`, `sweep-short-after.log`. The probe I used to find the ways in: `work/8/qa/probe.mjs`.

## For the director

1. The map still flags the seven pages `from_code` (`pages.json`, the other builder's file). The sweep now prints them as "read from code, stood on by this sweep". The flag, and the wording "from code, not walked" in the tab's legend, can be changed in the source when wanted.
2. Three fields of those pages still have no path on the page: `profile.auth` 0 of 1, `upgrade.ceremony` 0 of 2 (their `sel` reads "(from code)"). Now that a script stands on the pages, a census of their fields can write real paths.
3. Found on the way, not fixed (not my file's fault, and not new): a first short run made while my rename trial loaded the machine walked 8 stops at the 667 frame where 50 are due, and reported no fault. A reader's card loop ends in silence when the Next button is not found in time. A count of cards held against a floor would catch it.
4. The full sweep was not run (24 minutes). The new cases are in the run `fixed`, which the full sweep includes.

## Gates

- `node tools/qa-schema-static.mjs`: exit 0 on the real tree, 0.8 to 1.2 s.
- `npx eslint tools/qa-schema-static.mjs tools/qa-schema-sweep.mjs`: clean, exit 0.

## Follow-up after the buddy check: findings S2 and S4

Date 2026-12-05, early morning UTC. Worked only in the fresh checkout `scratchpad/wtT` (main at `bb809f9`). Two files changed there and nowhere else: `Elementum_App/tools/qa-schema-static.mjs` and `Elementum_App/tools/qa-schema-sweep.mjs`. Nothing committed. The same change as a patch: `work/8/qa/follow-up-S2-S4.patch`. Nothing in `/home/user/elementum` was touched but these notes. The dev server on 5211 is stopped.

### What is not done

1. Fields are still held against the whole source. A field's path runs through the app's shell (`el-frame`), the reader around a page (`lf-bar`, `lf-prog`) and pieces a holder draws beside the page's component, so 101 of the 1,045 fields are not covered by the code of their own page. The total prints that number and `--verbose` lists them. A class of a field path renamed in one file while another file still sets it gives no warning.
2. Three pages are drawn inline by `JourneyStage` (`revelation.naming`, `reading.share`, `reading.wordsheet`). Their code is 824 of the 1,784 units of the source, so for them the new rule is close to the old one. The other 132 pages have between 51 and 526 units.
3. The guard does not pin a class to one element across a step of a selector. Renaming the default `paper dpp-page` in `paperFit.jsx` alone leaves the guard green, and the Blueprint part pages rely on that default for `.dpp-page .fit-top .paper-ey` (the Blueprint's own opening page still sets the class). That is the one quiet case of the trial below that is a real miss.
4. A class kept alive by a component that nothing draws still passes when that component is inside the page's code. No static test sees that.
5. The two smaller limits the checker wrote under S4 are as they were: a page that React's tree cannot reach is "not walked" and does not fail the sweep, and no floor holds the count of stops. Not asked for, not changed.
6. The full sweep (24 minutes) was not run. Run: the short form, and two full chart walks (`ref:free`, `b:advisor`).

### S2. A signal's own pieces are looked for in the code that draws the page

What changed in `qa-schema-static.mjs`:

- A file is cut into units, one for each name declared at its top level. A unit points to the units it names, in its own file or through an import (default, named, re-exported, or a whole file for `import()`).
- The map gives each page a `file` and a `component`. The code that draws the page is that unit, all it reaches (what it draws), all that reach it (what holds it), and what a holder wraps it in or hands to it: `<LeafReader><RunSequence Use={Use} /></LeafReader>`, the kit `DAY_KIT` that `AlmanacViews.jsx` hands to the day page, `<PhoneFrame>{rendered}</PhoneFrame>`.
- `visible`, `text.sel` and the reader id are looked for there. A class set only by other code fails with the line "the code that draws this page does not set it (that file does)". `absent`, `no_text` and a class inside `:not()` name other pages, so they keep the whole source.
- Three rules that came with it. Together: the classes of one compound (`.dpp-page.dpp-bpopen`) must share a className, or sit in one put together from parts. Not: for `.al-behind:not(.al-card)` the class must be set on some element that does not always carry the other. Default: a class that is only the default of a prop (`pageClass = 'paper dpp-page'`) counts for the callers that leave the prop out.
- A page whose file or component is not in the source falls back to the whole source and the run prints a line `note N pages are tied to no file and component ...` with their names. Today: 135 of 135 pages are tied, 0 fall back.

Proof, in the scratch copy `scratchpad/t3` made from wtT (`work/8/qa/bites.sh`, log `bites-after-S2.log`):

| Rename, in one file alone | Before | Now |
|---|---|---|
| `alp-work` in `AlmanacMonthB1.jsx` | exit 0 | exit 1: `almanac.month.sits.work.energy`, `.five`, `.land`, each "the code that draws this page does not set it (AlmanacDayB1.jsx does)" |
| `adb` in `AlmanacDayB1.jsx` | exit 0 | exit 1: `almanac.day`, "(AlmanacMonthB1.jsx does)" |
| `dpp-page` in `DepthViews.jsx` | exit 0 | exit 1, 14 pages: the three domain pages and the four Stars pages by the class, the seven Blueprint pages by `.dpp-page.dpp-bpopen` no longer set together |

The checker counted 17 pages for the third rename. The map has 14 pages of `DepthViews.jsx` told by `dpp-page`, and all 14 are named.

- Today's tree: `SCHEMA STATIC PASS ... 724 pieces read ... 0 missing on 0 pages. 135 pages held against the code that draws them, 0 against the whole source.` Exit 0.
- The 18 earlier bite cases give the same exits as before (16 exit 1, the field-only class and the reworded part name exit 0).
- A wider trial (`work/8/qa/rename-one-file-trial.py`, log beside it): every class-shaped name of a signal that is in more than one JS file, renamed in each of those files alone. 34 renames: 17 exit 1, 17 exit 0. Of the 17 quiet ones, 16 are right (no page of that file is told by the class there: `mo-in` in the Mentor's file, `paper-ey` in eight files whose pages have no test on it, `mg-fr` in the older story of `MergedViews.jsx`). One is the miss of item 3 above.
- Run time 1.2 to 1.5 s at rest (it was 0.8 to 1.2 s).

### S4. A page told by its route alone must show something of its own

What changed in `qa-schema-sweep.mjs`: 17 pages have a test that reads the route and nothing on the page (the ten first run steps, loading, Welcome, the Mentor, the Codex hub, the profile, the birth chart, the opening of the hour finder). At a stop on such a page the sweep now also asks for one of the page's fields found on the page, or one of its fixed labels read inside the phone frame. If neither is there the stop fails. If no field of the page is due at the tier of the run, or none has a path, and no label is read, the page is listed as "unseen" with the reason and counted apart from the passes (a new number in the last line and in `report.json`).

Proof:

| Run | Result |
|---|---|
| Short form on the untouched tree (`SCHEMA_RUNS=fixed,tab`, wtT on 5211) | `22 pass, 0 fail, 112 missed, 0 unseen, 0 not walked ... 106 stops on 2 runs`, Frame 844: 56, Frame 667: 50. The same stops as before. `guidance.mentor pass ... 33% of 3`, `profile pass ... 80% of 5` |
| `AIConsultantScreen` and `ProfileScreen` each made to return an empty div (in t3, served on 5211, `SCHEMA_RUNS=fixed`) | `FAIL ... guidance.mentor is told by its route alone and the page shows nothing of its own: none of its 2 fields is found, none of its 17 labels is read`, and the same for `profile` (4 fields, 34 labels). 2 fail |
| Two full chart walks on the untouched tree (`ref:free,b:advisor`) | 501 stops, 0 failed, 0 unseen. All 17 route-only pages pass with a field or a label of their own |

Logs: `work/8/qa/sweep-s4-untouched.log`, `sweep-s4-empty-screens.log`, `sweep-s4-two-chart-runs.log`.

A limit of the label rule: one label of the page read anywhere inside the phone frame is enough. A screen that drew nothing but one shared word would pass.

### Gates, from wtT/Elementum_App

- `npx eslint tools/qa-schema-static.mjs tools/qa-schema-sweep.mjs`: exit 0.
- `node tools/qa-schema-static.mjs`: exit 0, 1.2 to 1.5 s at rest.
- `npm run check`: exit 0 (2 min 44 s), the guard's line among its output.
- The sweep's short form: 106 stops, 0 failed, 0 not walked.
