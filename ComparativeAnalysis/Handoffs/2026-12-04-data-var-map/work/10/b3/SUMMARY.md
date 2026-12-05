# Work 10 b3: F1, F9, F6 and the map source (batch 3)

Worktree: scratchpad/wtH. HEAD is still 308fa6d (batch 2, left alone). Batch 3 sits on top, uncommitted: `code.diff` (source only).
Nothing committed, pushed or deployed. The before tree (scratchpad/wtH0 at 308fa6d) was made for the proofs and removed.
Servers 5219, 5220, 5221 stopped. Builds in scratchpad/b3/builds.

## Not done

Nothing of the brief is open. Two things to know:
- F6: a failed model now shows the Back row alone, as the other Almanac pages and elementum.life do. That row draws no chevron
  (the page holds no icon sprite) and no year switch, the same as today's failed pages.
- F9: once main's 7e59561 (the sale turned off) is merged, a reader who does not own a Self-Report sees "not offered" instead of
  the purchase step, so these two lines show to no reader while the sale is off. The fix still holds for when it returns.

## F1, the Codex's Back

Code: `App.jsx`. A ref `codexFrom` records the screen the app opened the Codex from (in `setScreen`, under DP2 only), and the reading
section when a section door opened it (`openCodexAt(key, section)`). `codexBack` returns there, and sets the section again. A Codex
opened by its address, or after the reader left it, has nothing recorded and goes to Guidance as before. From the reveal it returns
to Your reading. `JourneyStage.jsx`: the Codex doors of Life Chapters, Stars and the Blueprint pass their section name, and the word
sheet's "Deeper in the Codex" passes the journey's screen (lines edited in place, so the map's citations hold). DP2 false: Back goes
to Guidance, as before.

Proof (`f1/doors_before.json`, `doors_after.json`, `devlink/doors_after_build.json`), Advisor, the in-app Back button only:

| door | before | after (dev server and dev link build) |
|---|---|---|
| birth chart, What's a pillar? | app-guidance | app-pillars |
| Day, the terms in the Codex | app-guidance | app-day |
| Month | app-guidance | app-month |
| Year | app-guidance | app-year |
| Compatibility (a seeded second chart) | app-guidance | app-compat |
| Guidance hub, the Codex card | app-guidance | app-guidance (it came from there) |
| Life Chapters | app-guidance, the hub | app-guidance, Life Chapters, on the page the reader left |
| Stars | app-guidance, the hub | app-guidance, Stars |
| the Blueprint | app-guidance, the hub | app-guidance, the Blueprint |
| Your reading, a word sheet | app-guidance | app-reading |
| the Codex opened by its address | app-guidance | app-guidance |

0 page errors. Live build: the same walk, before and after, every Back goes to Guidance as before (`live/doors_A.json`, `doors_B3.json`).

## F9, the Self-Report screen

Code: `SelfReportScreen.jsx`, the purchase step. Under DP2: "A one-time calibration that tunes your readings to how your energy
actually shows up in your life." and "Puts your readings in the context of your life." DP2 false: today's JSX, the same text nodes.
Merge with main's 7e59561: `git merge-file` clean, 0 conflicts (`SelfReportScreen.merged_with_7e59561.jsx.txt`). The sale is not touched.
Proof (`f9f6/F9_*`): before, Seeker and Free read "...and your Mentor..." and "Feeds directly into your Mentor...". After, the new
lines, and neither Mentor nor consultant appears on the screen.

## F6, the year page

Code: `AlmanacYearB2.jsx`, lines 88 and 101 edited in place. The year's reading returns null when the year has no reading and false
when reading it fails. "The reading for the <year> is being written." shows only for null. A failed reading or a failed model shows
`<main className="al"><Back label="Almanac · Year" /></main>`, the page the app shows today for a failed model (AlmanacViews.jsx:585,
AlmanacDayB1, AlmanacMonthB1).
Proof (`f9f6/f9f6_before.json`, `f9f6_after.json`). A failure is made on the dev server only, by serving the two modules with a throw:
- written year, model fails: before "is being written" (untrue), after the Back row alone
- written year, reading fails, and both fail: the same
- written year, nothing fails: the year's tiles, before and after
- no reading (clock 1 March 2027, the year before, Seeker and Advisor): "The reading for the Fire Horse year is being written.", before and after

## The map source

`work/10/update_source.py` extended (batch 3 in the same run), and it now takes the worktree as a required argument with no default
(it exits 1 with the usage line). Batch 3 changes notes only, no field or label: codex.hub and codex.entry (where Back goes),
profile.chart (Back returns there), almanac.year.unwritten signal (only for no reading, and what a failure shows), legacy.selfreport
(the two lines no longer name the Mentor). Proof (`logs/source.log`): on a copy of the source at 308fa6d, 2 changes then 0. On a copy
at 2f3b115 (before batch 1), 4 changes then 0. Both copies end byte for byte equal to wtH's. Then: map tool exit 0 (wrote 6),
twin tool exit 0, map tool "wrote 0, unchanged 1055", `--check` exit 0 ("553 generated files agree"). Logs map1, twins, map2, map3.

## The live build, unchanged

Touched screens (pillars, day, month, year, compat, guidance, codex, reading, self-report top and its foot line) as Free, Seeker and
Advisor, one build at a time: 30 of 30 pixel identical before against after, texts identical (`live/cmp_live_B2.txt`). A first after
run differed on the 10 Free screens by font edge noise, and differed the same way from a second run of the same build
(`live/cmp_live.txt`). The screens after the Codex's Back on live: all the same Guidance screen (one before run's capture was the noisy one).

## The dev link test, unchanged

The dev bar walk (b2's `devbar_walk.mjs`) on the batch 3 dev link build: all 17 keys equal to batch 2's walk. Jump to Screen 25 of 25,
Schema tab 136 pages, the map loads only on the tab, the before view works (`devlink/devbar_after_b3.json`).

## Gates on wtH

eslint exit 0 (90 warnings, as before). `npm run check` exit 0. Journey sweep 17 of 17. Schema sweep short form 22 pass, 0 fail (exit 1,
as always). Builds: live and dev link, before and after, all exit 0.

## Scripts here

`f1_doors.mjs` (every Codex door, then the in-app Back), `f9_f6.mjs` (the Self-Report lines, the year page with failures served in),
`live_touched.mjs`. They use `../lib.mjs` and `../cmp.py`.
