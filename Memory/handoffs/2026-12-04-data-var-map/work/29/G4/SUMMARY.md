# B26 G4 summary: E2 and J4 (the engine tables of metrics and depth, Compatibility, Codex, profile, hour finder, chart card, onboarding, the friend forms)

Builder of G4 (second builder, the first stopped after reading), 9 December 2026. Worktree `scratchpad/wtG4`, six local commits on 6416a8e6, not pushed, nothing deployed. Ledger: `PROGRESS.md`. Scripts: `scripts/`. Proof 8 logs: `proof8/`. Scratch and builds: `scratchpad/G4/`.

Tools touched, and why (the brief asks it in the first lines):
- `Elementum_App/tools/build-reading-content.mjs`: the list EAGER only (one line and its comment). `engine/compatMetrics.js` is in the start-up load (App.jsx imports the engine barrel), and `OnboardingSteps.jsx` is a first screen. They read the early slice, so `code.compatMetrics.facts`, `.labels`, `.TIE_WORD` and `code.ProfileScreen.energy_current` join EAGER.
- `Elementum_App/tools/qa-data-var-map.mjs` (one line) and `axes.json` (count_source of TIE): the count test of the axis TIE read the word table TIE_WORD. It reads the key list TIE_KINDS (compatMetrics.js:79) now.
- `Elementum_App/tools/qa-schema-static.mjs` (4 lines): the text signal of the hour finder's rounds (/[123] of 3/) is now the station frame "{n} of {N}". A run of a signal's words may lie over the fixed words beside a fill-in of a station frame, as it may over the fixed words beside a value in code.
- Not touched: `vite.config.js`, the loader files, `qa-words-same.mjs`.

## Commits

| Commit | Small batch | What |
|---|---|---|
| 1c7ba67c | E2 | stars.js, chartDepth.js, compatMetrics.js, dayMetrics.js. J words NUM and nSeats |
| 87973315 | J4a | ChartResonanceScreen.jsx, ReadingPillarChartCard.jsx, `components/shared/fillParts.js` (new). New variable `code.ChartResonanceScreen.intro` |
| b8cb875e | J4b | CodexScreen.jsx. J words Yin and Yang |
| 35fd390e | J4c | ProfileScreen.jsx, OnboardingSteps.jsx, CompatFriendSteps.jsx, CompatFriendB1.jsx |
| 7824a72f | J4d | MetricBars.jsx (and its J words), CompatB1.jsx |
| 12b8b3c9 | gate | qa-schema-static.mjs (tools only, the builds of 7824a72f stand) |

## Where each variable lives

Live part, read through the loader (`readingContentLoader.js`): `code.stars.STARS`, `code.chartDepth.STRUCTURE_NAME`, `code.ChartResonanceScreen.HOURS`, `.ROUNDS`, `.confNote`, `.result_templates`, `.intro` (new), `tpl_hour_chip · pattern`, `code.CodexScreen.ENTRIES`, `.ref`, `code.MetricBars.stand_words`, `code.ProfileScreen.energy_current` (profile, both friend forms).

Live part, read through the early slice (`readingContentEager.js`, list EAGER): `code.compatMetrics.facts`, `.labels`, `.TIE_WORD` (compatMetrics.js), `code.ProfileScreen.energy_current` (OnboardingSteps.jsx).

Dev only part, read through `readingContentDev.js`, inside functions only (no call at a module's top): `code.dayMetrics.STAGE_EN`, `.facts`, `.labels` (dayMetrics.js, whose only app reader is the day page of the design pass), `code.CompatB1.WHERE`, `.TIE`, `.measuresHead` (CompatB1.jsx). No mark was added or taken off: the marks of wave 1 stand. dayMetrics.js and CompatB1.jsx also read live units (TIE_WORD verb, stand_words, `tpl_type · circle`, `code.AlmanacViews.CODEX_NOTE`) through the same door, which joins the two parts.

Owner Q35: every key stays in code (the star ids, the eleven structure keys, TIE_KINDS, the branch of each hour, the Codex titles as members, WHERE as the members of THREAD_STAND, the relations of the tie, FORM), each named under `engine_keys`.

The J list words moved (by script, `scripts/g4words.mjs`, never retyped): NUM and nSeats (pair_measures.json facts.lasting, 8), the hour finder's opening page, count, result eyebrow and The {animal} Hour (tpl_hour_finder.json, 7), Yin and Yang of the Codex (codex.json ref.polarity, 2), the words around the measures of MetricBars (levels.json stand.frame, 4). The door label and the Clashes note at CompatB1.jsx:342 read the existing `code.AlmanacViews.CODEX_NOTE` units. pages.json: the hour finder's intro and question pages bind the new variable where the map held fixed labels.

Not early: no unit of mine but the four EAGER variables is read before the app core.

## Locks

20 locks off, each with its last code place: STARS, STRUCTURE_NAME, compat facts, labels, TIE_WORD, day STAGE_EN, facts, labels, HOURS, ROUNDS, confNote, result_templates, `tpl_hour_chip · pattern`, ENTRIES, ref, energy_current, stand_words, WHERE, TIE (CompatB1), measuresHead. Each word unlocked was searched in the whole of `src`: what is left is comments and other variables' tables. Kept: `code.AlmanacViews.CODEX_NOTE` (DepthViews.jsx:59, G5's file), `code.positions.GATES` (chartDepth.js:25 GATE_OF is a place of it, not a G4 variable). Lock check: 466 words before, 151 after.

## Proof

1. Values. `scripts/e2values.mjs`: every export of the four engine files and their outputs (starsOf, arrivingStars over decades and 12 years, structureOf v1 and v2, branchBonds, dayMetrics on 2,400 days, compatMetrics with and without hours) over 400 invented charts: 303,762 leaves, 0 differ, the dump byte for byte the base's. JSX: `scripts/jsxproof.mjs`, a vite SSR server of each tree, renderToString (the separators between text nodes kept, so a line printed as other pieces differs), stubs for the contexts and first states set from outside, the same for both trees: 313 screen states (hour finder intro, rounds, all 64 results, the chart card, the Codex every entry open on 24 charts and two tiers, the profile, the onboarding step and both friend forms on each current, MetricBars and MeasureDeep at every level and pole, CompatB1 every view and tier on 12 pairs), live and dev: 313 of 313 byte for byte the base, both designs. Five words planted in the content files turn 94 renders red in each design.
4. Engine goldens pass in `npm run check`. `npm run datamap:engine -- --quick` exit 0. `workers/push/almanacCopy.js` sha1 7edf06b0, the base's. Mentor payload: G1's resolvers in proof 8, byte for byte main's.
6. Gates on 7824a72f (and npm run check again on 12b8b3c9): the four map steps (the third writes 0), content check, md check, lock check, eslint 0 errors 91 warnings, `npm run check` exit 0 and the tree clean after it, both builds exit 0 with the strict `sizes`, 0 DevBar, data-devbar, dataVarMap in the live dist. The recount's two warnings are the base's (G3's cites in almanacWords.js).
7. `live-words-in-main.mjs` with `scripts/live-words-explained-g4.json` (wave 1's list and one entry: "{first} or {second}", the join of MetricBars.jsx:66): exit 0. 7,429 units ship: 7,145 strings, 72 templates, 212 on the list, 0 dev only, 0 not held.
8. `proof3-on.sh` (`proof8/`): G1 exports 72 of 72, G1 resolvers live and dev byte for byte, G2 values, keys and wide runs 0 differ, G3 values 0 differ, the Almanac with the dev part withheld 0 of 9,225 of the live design differ. jproof says FAIL by its own rule, as expected: besides G3's 18 it finds G1's 5 and G4's 21 new units. My own runs with the part withheld: E2 differs only in dayMetrics (47,832 leaves of the day rows, dev only, as it must), the JSX of the live design 193 of 193 equal and only CompatB1's 120 renders differ (dev only page).

Content file: 8,733 to 8,754 units (all 21 added are live words of main's live code, 0 changed, 0 removed), 284 variables. The dev part is wave 1's to the byte.

## Sizes (`sizes`, live build, wave 1 `dist_w3_live` against `dist_g4_live`)

| | wave 1 | G4 |
|---|---|---|
| start-up load, raw / gzip | 808.14 / 243.05 KB | 811.19 / 243.91 KB (the early slice) |
| cold open, whole, gzip | 870.54 KB | 871.67 KB |
| app core's part, gzip | 627.48 KB | 627.77 KB |
| old `content` chunk, raw | 537.48 KB | 537.48 KB (none of G4's files is in that chunk) |
| `reading-content` chunk, raw | 1,038.19 KB | 1,039.08 KB |

Dev build: start-up 812.01 KB raw, app core's part 781.34 KB gzip (wave 1 781.08). Builds kept: `scratchpad/G4/dist_g4_live` (335 files, sha1 04cbebb3b2abd74f6309f7cd8fefdd844a365cde: one new chunk, fillParts), `dist_g4_dev` (340 files, sha1 afdbd4726d6bba2ce70386545e53e936391c13f2).

Console miss lines of a dev build: 0 (the E2 run with the kit's loud doors, and the JSX run in dev mode. The base gives 0 too).

## Rebase and screens (9 December, after wave 1 landed as 13384e5e)

Rebased onto origin/main 75c51161 (6416a8e6 to main outside the notes: empty diff). New head a93590a3, commits 87dfaad6 E2, 807d8498 J4a, 620dc8d1 J4b, 09ff15d8 J4c, 0fd3fa78 J4d, a93590a3 tools. Both builds again after the rebase: `diff -r` against `dist_g4_live` and `dist_g4_dev` empty.

Walks with the tool of wtG4 (part 7, capture logic 6), c08, three tiers, every route, `--par 2`, through `capture-slot.sh` (`scratchpad/G4/walk.sh`). Side A is the gate walk of wave 1 (`scratchpad/W1/gate/B_live`, `B_dev`, from `dist_w3_*`, main's builds). Compare with no control, `--lines all` (`scratchpad/G4/walk/cmp_live.txt`, `cmp_dev.txt`). Both captures pass `check`.

- Live: 1,632 screens in both, 1,631 the same, 1 differs, 0 only in one run. The one: `c08|seeker|app-pillars|button:Read your four pillars as your Life Chapters ›#0`. A read the hint screen ("Tap to go on"), B the chapter page after it. Walked again on both sides (c08 seeker app-pillars, shots none, `rewalk.sh`): 3 of 3 the same, both read the hint. The walk's timing, not a word.
- Dev: 2,616 screens in both, 2,616 the same, 0 only in one run.
- Pixels, read by work/28/MERGE.md: live 126 screenshots differ (main against wave 1 on the same walks: 88), the largest 0.60% bar the screen above (17.95%, another page in the frame). Dev 206 (main against wave 1: 159), the largest 0.53%. Scattered over the heavy reading pages. The boxes on G4's routes that repeat (the Codex column, the compat-reveal measures tile, the friend form's year wheel) sit in the same place on main against wave 1, where those files did not change: noise. No screen over 1% but the one above.
- Planted break: intro.title of the hour finder "Discover your birth hour" to "Discover your true hour" in a scratch tree (removed, never committed), live build, c08 free, route chart-resonance, against the head's live build: 1 of 3 screens differs, named `c08|free|chart-resonance|` with the two words (`cmp_plant.txt`).

## Not done, or weak

- The hour chip is split before its last sentence by rule (the link), and the door headline of CompatB1 after its second word: a station edit that changes the sentence count or the word count moves the break.
- Minor notes in `work/CLEANUP.md` (G4 lines).
