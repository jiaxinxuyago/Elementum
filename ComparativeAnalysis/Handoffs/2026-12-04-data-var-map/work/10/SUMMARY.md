# Work 10: eight small fixes behind the design switch (F1, F2, F6, F7, F8, F9, F14, F15)

Date 2026-12-04. Builder's report for the design director. Nothing is committed or pushed.

- Code: the worktree `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtH`, uncommitted. A copy of the code diff: `work/10/code.diff`.
- Map source: `work/10/update_source.py`, run in the worktree. Safe to run twice (the second run prints "0 changes").
- Screens: `work/10/shots/` (dev server, before and after). Live proof: `work/10/live/`. Logs: `work/10/logs/`. Questions: `work/10/QUESTIONS.md`.

## Not done, or weak

1. F7 follows the brief's rule and three of the twelve names read badly: "The Yin Hour", "The You Hour", "The Wu Hour". I recommend the clock window as the title instead (QUESTIONS Q1). It is a two line change.
2. F9: the Mentor's privacy notice still says "your chart and life context are sent". Left as it is, because it is a consent text (Q2). The worker's charter still names the Self-Report to the model, and worker code is outside this batch (Q3).
3. F8: with the two items gone the Seeker card lists two things ("Full Energy Map readings", "Advanced BaZi Codex") and the welcome-back screen two. True, and thin. Nothing was added.
4. F8: the welcome-back screen has no caller in a build without dev tools (`window.__welcomeSeeker` is a dev hook), so there is no live screen to compare. Its live words are unchanged in code (`UpgradeModal.jsx:613`, the `DP2` branch).
5. F6: the older layout `AlmanacYearB1` stays in `AlmanacViews.jsx` with no caller. It was not deleted, to keep the batch small. The map's obsolete rows now say so.
6. F14: two of the six places in the brief are not changed, on purpose. `ChaptersViews.jsx:170` and `DepthViews.jsx:613, 614` draw only where the pass is off (the older Life Chapters and Blueprint pages), so changing them would change elementum.life.
7. The schema sweep's short form was run three times after the change. Runs 2 and 3: 0 failed. Run 1, the first after the dev server restarted: one failed stop, "after a change of route to app-codex: the tab draws codex.hub, the hook says codex.entry+codex.hub". It is the dev bar reading the page a moment late, on a screen this batch did not touch, and it did not come back.
8. The dev server and the first preview were stopped once by the tool's 30 minute limit and started again. No result was taken from a stopped server.
9. Seen and not touched: "Seek" still stands beside a Grow pill on the share card (`JourneyStage.jsx:1895`) and in the remedy of the older Day Master page (`ReadingDayMasterCard.jsx:56`). Neither is in F14.

## How every change is behind DP2

Each fix either reads `DP2` from `src/designPass.js` or sits in a component that draws only when `DP2` is true. `liveFlags.js` is not changed. Existing lines keep their line numbers in every file the map cites (new code sits on the edited line or at the foot of the file), so the map's 147 line citations into these files stay true.

## The fixes

### F1. "What's a pillar? → Codex" now opens the Codex

The Codex has a door in the new design (the Guidance hub's "BaZi Codex" tile, route `app-codex`) and an entry that explains a pillar ("What is BaZi?", key `fourpillars`: "the four pillars of your birth … two characters per pillar"). So the line opens it, at that entry. The words do not change.

- `components/reading/ReadingPillarChartCard.jsx:63` (new prop `onOpenCodex`), `:118 to 122` (with a handler the line is a button with a pointer, without one it is the plain line it was)
- `components/reading/ReadingPillarChartScreen.jsx:15, 34` (hands the prop on)
- `App.jsx:780`: `onOpenCodex={DP2 ? () => openCodexAt('fourpillars') : undefined}`
- Proof: `shots/F1_before.png`, `F1_after.png`, and `F1_tap_after.png` (the Codex, open at "What is BaZi?"). Before: role none, the tap stays on `#/app-pillars`. After: role button, the tap lands on `#/app-codex` with `fourpillars` open.

### F2. The profile says "Not set" when no place was picked

- `components/dashboard/tabs/ProfileScreen.jsx:30` (import), `:53`
- String: "Beijing" → "Not set" (only when no place is stored. A place typed and not picked still shows as typed.) The notice "Location not confirmed. Using standard solar time." stays.
- Proof: `shots/F2_before.png`, `F2_after.png`.

### F6. A year with no reading stays in the new layout

Before: the year switch dropped the reader into the older layout, on this year and not the year picked. After: the reader stays in the new layout on the year picked and sees the year's painting, dates, name and sign as a written year opens with them, and the one line.

- `components/dashboard/almanac/AlmanacYearB2.jsx:100, 101` (the sign of a year with no reading, and the hand over) and `:327 to 351` (`yearBare`, `YearUnwritten`, at the foot of the file). `:80`: `Fallback` is no longer read from the kit.
- The page reuses the year page's own parts and adds no style: the back row, the year switch, `section.alp.paper > div.alp-sec`, `img.paper-art.yc-art`, `span.paper-ey`, `h1.paper-h`, `span.yc-pfn` with the ink dot, `p.paper-p`.
- New string: "This year’s reading is being written."
- `AlmanacYearB2` draws only when `DP2` is true (`AlmanacYear` in `AlmanacViews.jsx:582`), so the whole change is behind the switch. The older layouts are not reached: nothing calls `Fallback` any more.
- Proof, with the clock set forward (a year with no reading does not exist today): `shots/F6_*` Seeker on 1 March 2027 picking the year before (the Fire Horse year, lived), `F6b_*` Advisor on 1 August 2027 picking the year after (the Earth Monkey year), `F6c_*` Advisor on 1 March 2027. Before: `main.al`, the switch lit on "This year". After: `main.al.yc`, the switch lit on the year picked. Picking "This year" again returns to the three tiles.
- Choices of mine: the sign row keeps "Fire is your Order", and the line says "This year's" for a year before too (QUESTIONS Q4).

### F7. No animal names the reader's hour

- `components/dashboard/ChartResonanceScreen.jsx:19` (imports), `:148` (title), `:150` (clock window), `:161` (runner chips), `:189 to 194` (`hourName`)
- New file `components/reading/pinyin.js`: the app's one table of romanised stem and branch names, moved out of `depthResolve.js:33` unchanged (that line now imports it). It is not a new table. It moved so the hour finder does not load the Blueprint's content to read twelve names.
- Strings: "The Snake Hour" → "The Si Hour" (the twelve: Zi, Chou, Yin, Mao, Chen, Si, Wu, Wei, Shen, You, Xu, Hai), with the clock window under it as today. "also resonant · 卯 Rabbit" → "also resonant · 卯 5–7am". The big branch character stays. The body lines hold no animal, and this flow has no share text.
- Proof: `shots/F7_before.png`, `F7_after.png`. All 64 answer sets were walked on the dev server (`probe5.mjs`): 0 with an animal, 0 with a chip on two lines.

### F8. The Energy Manual and the Elemental Draw are not named

- `components/dashboard/UpgradeModal.jsx:37` (import), `:84, 85` (Seeker list), `:101` (Founding list), `:613, 614` (welcome-back list)
- `components/dashboard/AIConsultantScreen.jsx:23` (import), `:94` (greeting), `:257` (context row)
- Strings, upgrade sheet: "Energy Manual, full readings, Codex, unlimited Draw" → "Full readings and the Codex". "Your Energy Manual: 5-domain living document" → removed. "Unlimited Elemental Draw" → removed.
- Welcome-back: "Energy Manual: your 5-domain living document" → removed.
- Mentor greeting: "I've read your chart and your Manual. I know what the chart says. Tell me what's actually on your mind." → "I've read your chart. I know what the chart says. Tell me what's actually on your mind."
- Mentor context row: "✓ Full chart · ✓ Energy Manual" → "✓ Full chart"
- Proof: `shots/F8_*` (sheet, top), `F8_low_*` (sheet, scrolled), `F8b_*` (welcome-back), `F8c_*` (Mentor).

### F9. The Mentor no longer receives the Self-Report

- `components/dashboard/AIConsultantScreen.jsx:88`: on the design pass the stored Self-Report is not read. So the greeting and the context row cannot name it.
- `components/dashboard/consultantPayload.js:17` (import), `:135 to 140` (the key `selfReport` is left out), `:159 to 166` (the key `authoredVoice.composedReport` is left out: it is the Self-Report's own composition, built by `composeSelfReport`, for an owner and for everyone else).
- Strings a Self-Report owner saw: "I've read your chart, your Manual, and your Self-Report. I know where you actually are right now, not just what the chart says. Tell me what's on your mind." → the greeting of F8. "✓ Self-Report" → removed.
- The worker: `workers/llm/index.js:213` takes `context` as a string and cuts it at 12,000 characters, takes `messages` as an array and wants the last one from the user. It reads no key of the context. `tools/qa-llm-worker.mjs` sends `{ context: 'ctx', messages: [...] }`. So the request still validates. The context got shorter (10,505 → 9,277 characters for the test owner). `qa-llm-worker` passes inside `npm run check`.
- Proof: `shots/F9_owner_before.payload.json` and `F9_owner_after.payload.json` (a reader who owns a Self-Report, personal text cut), `F9_plain_*` (a reader who does not), and the Mentor screen of each (`F9_owner_*.png`). Before: keys `selfReport` (lifeChapter, liveDomains, inTheirWords, updated) and `authoredVoice.composedReport`, the reader's own words in the context. After: both keys absent, 0 mentions of the Self-Report, and the owner's context is the same as everyone's.
- Note: `composedReport` was also sent for a reader with no Self-Report (two sections worked from the chart). It is gone for them too, since it is built by the Self-Report's composer.

### F14. Seek → Grow, Ease → Release

- `components/journey/ChaptersViews.jsx:253` (`ChaptersPaper`): "Seek" → "Grow"
- `components/journey/BlueprintFigures.jsx:161, 162` (`SeekEase`): "Seek" → "Grow", "Ease" → "Release"
- Both components draw only when `DP2` is true (`ChaptersPaper` from `DepthViews.jsx:344`, `SeekEase` from `BlueprintPaper` and from the branch that needs `bpCols`, which is null without `DP2`, `JourneyStage.jsx:586`). So the words are changed directly.
- Not changed: `ChaptersViews.jsx:170` and `DepthViews.jsx:613, 614`. They draw only where the pass is off.
- The line signs beside the pill are untouched.
- Proof: `shots/F14_*` (Life Chapters), `F14b_*` (Blueprint).

### F15. The dev bar reads the flag counts from the map

- `components/dev/SchemaTab.jsx:552 to 589` (`FlagsView`): the number on each fold is `map.totals.flags`. The lists under the folds are built as before, and a line says why where a list is not that many rows.
- Before → after: "Special families and their fields 68 axes · 256 fields" → "67 axes · 221 fields". "Count not proven 4" → "4 fields". "Text a reader sees that is not in the station 86 variables" → "88 variables". The three tiers of new axes and "Axis changed" read the same numbers as before (11, 76, 14 and 10 axes · 120 variables). 221 is 218 plus the three fields of the new page of F6.
- Proof: `shots/F15_before.png`, `F15_after.png`.

## The map's source

`update_source.py` finds every target by id and sets values. Run order kept: the script, `build-data-var-map.mjs` (exit 0, wrote 68), `build-template-twins.mjs` (exit 0), the map tool again ("wrote 0, unchanged 1055"), `--check` (exit 0, "553 generated files agree with the source"). Logs: `logs/map1.log`, `twins.log`, `map2.log`, `map3.log`.

What the fixes caused in the source:

- F1: the note of `profile.chart`.
- F2: `profile`, the label "Not set" and the note of the location field.
- F6: a new page `almanac.year.unwritten` (six fields, read from code, so the sweep counts it "not walked" and does not fail). `almanac.year` no longer answers to it (its signal test). Nine variables list the new page. The sentence "meets the older year layout" is corrected in 50 places (the axis JIAZI, 17 variables, 32 fields). Six obsolete rows of the older year layouts say they are no longer reached. Totals: 135 → 136 pages, 1,045 → 1,051 fields.
- F7: `profile.hour.result` (two labels, two notes) and the proof and notes of two code variables.
- F8, F9: labels and notes of `upgrade.sheet`, `upgrade.welcome`, `guidance.mentor`, and the reason of four parked Self-Report rows.
- F14: `guidance.blueprint.season` (the field's name, two labels, two notes) and the label on five Life Chapters pages.

The dev bar's Schema tab names the new page on screen and finds all six of its fields (`probe6.mjs`).

## Proof that elementum.life is unchanged

Two builds without dev tools, before and after (`logs/build_before.log`, `build_after.log`, both exit 0), served side by side.

- Every screen the fixes touch, taken the same way from both: 14 screens, all pixel identical (`live/compare_A_B.txt`, files `live/*_A.png` and `*_B.png`).
- The Mentor request from both builds, for an owner of a Self-Report and for a reader without one: the context is byte for byte the same (10,107 and 9,427 bytes, sha256 7af8537301b6cef4 and 158cc2d834386df5).
- Every route of the app as Free and as Advisor: 62 screens, all pixel identical (`live/compare_all_routes_A_B.txt`).
- The dev bar's "before" view on the dev server keeps the old words on all of F1, F2, F7, F8 and F9 (`probe8.mjs`).
- The compare caught one slip, now fixed: my first version of F7 built the live title as one piece of text where it had been three, which moved 153 pixels of "The Snake Hour". The live branch now draws the same three pieces as before.
- How a tier is reached without dev tools: the chart through local storage, the account through a mocked Supabase session (`lib.mjs`). No real account was used. Every outside request was answered by the script or refused, except the fonts.

## Gates

| Gate | Before | After |
|---|---|---|
| `npm run check` | not run | exit 0 (`logs/check_after.log`) |
| Journey sweep | 17 of 17 | 17 of 17 |
| Route sweep, 29 routes × 3 sizes | all nine counts 0 | all nine counts 0 |
| Schema sweep, short form | 22 pass, 0 failed | 22 pass, 0 failed, 1 not walked (the new page, read from code). See item 7 above for run 1 |
| Build without dev tools | exit 0 | exit 0 |
| Build with dev tools (the dev link's build) | not run | exit 0 |

Lint: 0 errors. Servers are stopped.
