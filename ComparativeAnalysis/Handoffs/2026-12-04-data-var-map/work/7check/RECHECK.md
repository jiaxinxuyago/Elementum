PASS WITH NOTES

# Second check: the fixes for S2 (the static guard) and S4 (the sweep)

Checker: independent, 2026-12-05, early morning UTC. Read from `scratchpad/wtT` (main at `bb809f9` with two files changed, not committed). Every break was made in copies of my own: a worktree `scratchpad/wtR` from `origin/main` (`179b5cf`) with `work/8/qa/follow-up-S2-S4.patch` applied, and a plain copy of its `src`, `tools` and map for the renames. Both are removed. The patch file is the diff of wtT byte for byte, and the two tool files of my copy were identical to those of wtT. Nothing was committed, pushed, fetched or stashed. The dev server on 5212 is stopped. Logs: `scratchpad/chk7r/`.

Both findings are cured. No must fix. One small should fix (R1). The limits the builder names are real and stated fairly, and none has to hold this up.

## Gates (item 4)

| Gate | Result |
|---|---|
| `npm run check` on the patched copy | exit 0, 2 min 41 s (2 min 39 s before the fix). The tree is left as it was |
| The guard alone | exit 0, 1.2 s. `SCHEMA STATIC PASS: 135 pages. Signals: 724 pieces read ... 0 missing on 0 pages. 135 pages held against the code that draws them, 0 against the whole source.` |
| `npx eslint tools/qa-schema-static.mjs tools/qa-schema-sweep.mjs` | exit 0, no line printed |
| The short form at rest (`SCHEMA_RUNS=fixed,tab`, port 5212) | `22 pass, 0 fail, 112 missed, 0 unseen, 0 not walked ... Frame 844: 56 stops, 0 failed. Frame 667: 50 stops, 0 failed ... 106 stops on 2 runs in 116s` |

## S2. The static guard (items 1 and 2)

### My three renames now fail and name the pages

| Rename, in that one file | Exit | Pages named |
|---|---|---|
| `alp-work` in `AlmanacMonthB1.jsx` | 1 | `almanac.month.sits.work.energy`, `.five`, `.land`: "the code that draws this page does not set it (src/components/dashboard/almanac/AlmanacDayB1.jsx does)" |
| `adb` in `AlmanacDayB1.jsx` | 1 | `almanac.day`: "(... AlmanacMonthB1.jsx does)" |
| `dpp-page` in `DepthViews.jsx` | 1 | 14 pages: the seven Blueprint pages by `.dpp-page.dpp-bpopen` no longer set together, the three domain pages and the four Stars pages by the class |

On the count of the third: my first report said 17 pages. That number took in pages that name the class only under `absent`. 14 pages of `DepthViews.jsx` are told by it in their own test, and all 14 are named. The builder's 14 is right.

### Every class set in more than one file, one file at a time

A script of my own (`scratchpad/chk7r/trial.mjs`) took every class a signal's own selector names (`visible` and `text.sel`, outside `:not()`), kept those that more than one `.jsx` file or component `.js` file names, and renamed each in one file at a time: 29 names, 178 renames.

- 35 of the renames are in a file that holds a page told by the class. 34 give exit 1. 33 name every such page of the file.
- The two that do not are right. `al-behind` in `AlmanacDayB1.jsx` names `almanac.day.cond.behind` and leaves `almanac.day.sits.behind`, whose block `.al-card.al-behind` is drawn by `Behind` of `AlmanacViews.jsx`: the rename there names it (and the month page with it). `jscreen` in `V5Views.jsx` is a selector string in a `querySelector`. The element is set in `JourneyStage.jsx`, and the rename there names 16 pages.
- More than six of the 21 asked for, each exit 1 with its pages named: `mg-fr` in `LadderViews.jsx` (5 pages), `paper-ey` in `DepthViews.jsx` (7) and in `AlmanacDayB1.jsx` (1), `dpp-open` in `DepthViews.jsx` (2), `gh` in `GuidanceHub.jsx` (1), `mo-in` in `CodexScreen.jsx` (1), `al` in the day and in the month file (1 each), `adb-cat` (1 each), `al-card` in `AlmanacViews.jsx` (2), `al-list` in the day and in the month file (1 each), `dp-gaprow` in `ChaptersViews.jsx` (1), `help`, `test`, `come` and `years` in `DepthViews.jsx` (the Stars pages).
- Of the 21 names that look like a class, 59 renames: 30 exit 1 and 29 exit 0. I opened each quiet one. 28 are right: a selector string in `JourneyStage.jsx` (`.lc-dec`, `.lc-years`, `.dp-gaprow`, `.mg-sheetwrap`), an element of another page (`paper-ey` in eight files whose pages have no test on it, `mo-in` in the Mentor, `dpp-open` on the Life Chapters opening page, `al` and `al-list` of the older views in `AlmanacViews.jsx`, `mg-fr` of the older story in `MergedViews.jsx`). One is a miss: `dpp-page` in `paperFit.jsx`, the builder's limit 3.

### False alarms, looked for

| Edit, harmless to a reader | Result |
|---|---|
| Today's tree | exit 0, 0 missing, 135 of 135 pages tied |
| A helper the page draws moved to a new file and imported (`Bubble` of the Mentor) | exit 0, 135 tied |
| The element that carries the signal class moved into a wrapper component in a new file (`<main className="al ahb">` of the Almanac hub) | exit 0, 135 tied |
| The page's component wrapped in `React.memo` | exit 0, 135 tied |
| A file renamed, every import corrected, the map left (`AlmanacDayB1.jsx`) | exit 0, and `note 13 pages are tied to no file and component of the source, and are held against the whole source: almanac.day, ...` |
| The page's component moved to a new file, the old file re-exports it, the map left | exit 0, the same note for 1 page. With the map's `file` corrected: 135 tied, no note |
| A wrong component name in the map | exit 0, the same note |
| A file renamed and one import left broken (my slip, kept as a case) | exit 1, 11 pages: "the code that draws this page does not set it (AlmanacDayPage.jsx does)". Right to fail, since the app would not build. The line does not say that an import leads nowhere |

No false alarm. The message is clear in every case.

### R1. A page that loses its tie goes back to the old rule with exit 0. Should fix, small

- What: when the map's `file` or `component` no longer matches the source, the page is held against the whole source again, which is the weakness S2 named. The run prints one `note` line and stays green.
- Where: `tools/qa-schema-static.mjs`, the line `if (untied.length) console.log('note ...')` near the end, and `reachOf` (a page is untied when `mod.tops` holds none of the names).
- Run: the three rows above with a note. After the rename of `AlmanacDayB1.jsx` the last line reads `122 pages held against the code that draws them, 13 against the whole source`, exit 0.
- Why it matters: a file is renamed more often than a class. B6 of this same backlog corrected a stale `file` on eight pages by hand. Each rename now returns its pages to the old rule, and one line among the 250 of `npm run check` says so.
- A cure: count an untied page as a failure (the map's `file` is wrong, and the cure is one line of `pages.json`), or at the least print it as a `warn` line with the others.

### The limits the builder names (item 2)

| Limit | Real | Stated fairly | Can it wait |
|---|---|---|---|
| 1. Field paths are held against the whole source | Yes. `paper-ey` renamed in `AlmanacMonthB1.jsx` alone (three fields of month pages name it): exit 0, no warning. The total prints "101 fields the page's own code does not cover" | Yes | Yes. A field piece only ever warned, and the sweep's count of fields found covers it on a running app |
| 2. Three pages drawn inline by `JourneyStage` have very wide code | Yes. My copy of the guard with a print added gives 824 units for `revelation.naming`, `reading.share` and `reading.wordsheet`. The other pages: 51 at the least, 205 in the middle, 526 at the most | Yes | Yes. Their classes are set in `JourneyStage.jsx` itself, and a rename there still fails |
| 3. The default `paper dpp-page` of `paperFit.jsx` renamed alone stays green | Yes. Line 156 alone changed: exit 0, 0 missing. Six pages lean on that default and nothing else: the Blueprint part pages `pairings`, `runs`, `season`, `seen`, `structure`, `unseen` (`.dpp-page .fit-top .paper-ey`). Every other caller of `FitPages` hands over its own `pageClass` | Yes. The summary calls it the one real miss, and it is the one I found | Yes, with a backlog row. It is one line of one file. The short form of the sweep does not walk those six pages, so until it is cured only the full sweep sees it |
| 4. A class kept alive by a component nothing draws | Narrower than stated, and better. A function that nothing names now fails, in another file and in the page's own file: `lc-board` left only in an unused `NeverDrawn` gives exit 1, "the code that draws this page does not set it". What still passes is a component that the page's code names and never draws | Yes | Yes. No static test sees it |

Limit 5 of the summary (a page React's tree cannot reach is "not walked", and no floor on the stops) is as before and was not asked for.

## S4. The sweep (item 3)

Four route-only pages made to return an empty `div` in my copy, then `SCHEMA_RUNS=fixed`:

| Page | Result |
|---|---|
| `guidance.mentor` | `FAIL fixed-code:advisor guidance.mentor, as it opens: guidance.mentor is told by its route alone and the page shows nothing of its own: none of its 2 fields is found, none of its 17 labels is read` |
| `profile` | `FAIL fixed-code:advisor profile: ... none of its 4 fields is found, none of its 34 labels is read` |
| `firstrun.welcome` (one of the two more) | `FAIL` at three stops (the address with no hash for a new reader and for a reader with a chart, and `#/nowhere`): `none of its 2 fields is found, none of its 11 labels is read` |
| `profile.chart` (the other) | `FAIL fixed-address:advisor the address #/chart-reveal ... none of its 11 fields is found, none of its 13 labels is read` |

Last line of that run: `17 pass, 4 fail ... Frame 844: 24 stops, 6 failed`. The same four pages on the untouched tree pass with fields found: `firstrun.welcome 100% of 2`, `guidance.mentor 33% of 3`, `profile 80% of 5`, `profile.chart 91% of 11`.

The other 13 route-only pages are not in the short form. I did not walk them. The builder's two full chart walks stand for them and I did not repeat those.

## Notes

- N1. The first of my two short runs on the untouched tree showed `Frame 844: 56 stops, 1 failed`: `tab:advisor after a change of route to app-codex: the tab draws codex.hub, the hook says codex.entry+codex.hub`. At that moment my rename trial was running 256 node processes one after another on the same machine. The second run, at rest, is the clean one above. The line comes from the tab run (`qa-schema-sweep.mjs:796`), which this patch does not touch. So the tab run can report one false failure on a loaded machine. It is not new and not from this fix.
- N2. The label rule of S4 is as the builder says: one fixed label of the page read anywhere in the phone frame passes the stop. A Mentor screen that drew its heading and nothing under it passes. An empty screen does not.
- N3. `unseen` is no part of the exit, like `not walked`. No page is unseen today: every one of the 17 has a field with a path or a label.
- N4. When an import leads nowhere the guard fails the pages that lose their code, and the line names the class and not the import.

## What I did not get to

- The 13 route-only pages outside the short form, and any full chart walk.
- The builder's 18 earlier bite cases again. I ran my own renames and edits.
- The three rules that came with the fix (together, not, default) one by one. I met "together" and "not" working in the renames of `dpp-page` and `al-behind`, and "default" only through limit 3.
