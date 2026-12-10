PASS WITH NOTES

# Buddy check of the dev-link fixes (local commit `ab3f148`, F1 F2 F6 F7 F8 F9 F14 F15)

Checker, 5 December 2026. Started fresh on the worktrees `wtQ` (ab3f148) and `wtQ0` (2f3b115). Nothing in the repository was edited. My own scripts and raw captures: `logs/` here, and the full capture folders in the scratchpad (`k10/L`, `k10/D`, `k10/A`, `k10/S`).

No must fix. Two should fix. Eight notes.

## 1. The live site: unchanged

Read every hunk of the 13 source files.

- `App.jsx:780` hands `onOpenCodex` only when `DP2`. `ReadingPillarChartScreen` only passes it on. `ReadingPillarChartCard` draws the old plain line when the handler is absent. The card has one caller (`ReadingPillarChartScreen`), which has one caller (`App.jsx`, route `app-pillars`).
- `AIConsultantScreen`, `ChartResonanceScreen`, `UpgradeModal`, `ProfileScreen`, `consultantPayload`: every change is a `DP2 ? new : old` with the old branch the same text as before. In `consultantPayload.js` the spread keeps the keys in their old order where `DP2` is false (proved by the byte compare below).
- `AlmanacYearB2.jsx`: drawn only by `AlmanacYear` when `DP_DOOR && DP2` (`AlmanacViews.jsx:582`). Hook order is kept (the new `useMemo` sits before the early return).
- `BlueprintFigures.jsx` `SeekEase`: called from `BlueprintPaper` (only when `DP2`, `DepthViews.jsx:534`) and from the `cols && B.fig` branch of the older page, where `cols` is `bpCols`, null without `DP2` (`JourneyStage.jsx:586`).
- `ChaptersViews.jsx` `ChaptersPaper`: called only from `ChaptersPage` under `if (DP2)` (`DepthViews.jsx:344`).
- `SchemaTab.jsx`: dev bar only.

Proved by running:

- Two builds without dev tools, before (`wtQ0`) and after (`wtQ`), both exit 0. Bundle compare with hashes taken out: 326 files the same, 7 differ (`AIConsultantScreen`, `ChartResonanceScreen`, `ReadingPillarChartScreen`, `appCore`, `index`, `DevBar`, `sw.js`), all renamed variables and the dead `DP2` branches (`logs/live_bundle_compare.txt`).
- Screens at 390 x 844, each build served and captured alone: 17 routes as Free, Seeker and Advisor (with a Self-Report), the birth chart and its tap and back, the profile with five kinds of place, the upgrade sheet as Free and Seeker (top and scrolled), the Mentor (owner, non-owner, consent card, after a send), all 64 answer sets of the hour finder plus the chart after "Add this hour", the year page with the clock at 5 Dec 2026, 1 Mar 2027 and 1 Aug 2027 on every tab for every tier, and the first 14 cards of Life Chapters and the Blueprint as Seeker and Advisor. 183 screens, 277 texts.
  - Texts: 276 of 277 the same. The one that differs (`r_advisor_app-daymaster`) also differs between two captures of the same build: it is text below the fold caught at a different moment. Its screenshot is the same.
  - Pixels: every screen is identical between the builds in at least one pairing of the four captures (L0, L0b, L1, L1b). Captures of one build against itself differ by the same kind of anti-aliasing noise on 6 screens (`logs/compares.txt`, example `shots/live_noise_example_prof_picked_L0_vs_L1.png`).
- The Mentor's request body (whole body and context) byte for byte the same between the builds, for an owner of a Self-Report (10,115 bytes, sha256 9e658590abc45768) and a reader without one (9,430 bytes, sha256 29b8d039436058c9). Same day.
- The dev bar's "before" view, dev build before against dev build after: 133 screens, 229 texts. Texts all the same. Mentor bodies byte for byte the same. 6 pixel differences on Life Chapters cards, 41 pixels each, anti-aliasing. The "before" view text equals the live text on the touched screens except for the dev-only "DEV · RESET & START OVER" row, and the Mentor context in the before view equals the live one byte for byte.

## 2. Each fix on the dev build (design pass on)

- F1: holds, except the on-screen Back (should fix 1). The line is `role="button"`, `tabindex=0`, pointer. Tap and Enter both open `#/app-codex` at "What is BaZi?" (four pillars, two characters per pillar, the reader's own pillars). Browser back returns to `#/app-pillars`. The card draws in one place only.
- F2: holds. "Not set" for an empty string, `null` and a missing key. "Lisbon" typed shows as typed. A picked place shows its name. The notice "Location not confirmed. Using standard solar time." shows as before, and not for a picked place.
- F6: holds (`logs/probe2_out.json` for 2027-02-10 and 2028-03-01). Seeker and Advisor at 1 Mar 2027 (year before, Fire Horse lived), at 1 Aug 2027 (before and after), and Free, Seeker and Advisor at 1 Mar 2028 (this year, Earth Monkey, and the year before, Fire Goat lived): `main.al.yc`, the picked tab lit, the year's painting, dates, name, sign row and "The reading for the {Element} {Animal} year is being written." naming the year on that tab. Free is sent to the upgrade sheet on a locked tab, as before. Before the change these opened `main.al` (the older layout) on this year. No page errors. `shots/F6_year_before_vs_after_390.png`.
- F7: holds. All 64 answer sets: 10 different hours, title is the clock window, 0 animal names in the text, the chips or any `aria-label`, `title` or `alt`. "Add this hour" lands on the birth chart, which shows `HOUR 辛 巳` and no animal. The title draws lining figures ("1–3am" reads as figures). The chips (EB Garamond 11.5 px) read as figures too and stay on one line at 390 and 375. `shots/F7_hour_after_top_before_bottom_390.png`.
- F8: holds. Under `DP2` the words "Manual", "Draw" and "Elemental" remain on: `EnergyManualScreen` (route `app-manual`), `ElementalDrawScreen` (`app-draw`, redirected to Guidance when the Draw is off), the older `GuidanceScreen`, and code comments. None has a door in the new design. `app-manual` still opens by its address (note 4). The upgrade sheet, the welcome-back screen and the Mentor greeting and context row name neither. `shots/F8_sheet_before_vs_after_390.png`, `shots/F8_F9_welcome_mentor_before_vs_after_390.png`.
- F9: holds for the Mentor. Owner and non-owner now send the same context (sha256 bd2e353ebbb119a2...), keys `selfReport` and `authoredVoice.composedReport` gone, no "PERSONAL TEXT", no "self report" anywhere in it. The body is still `{context, messages}`, and `workers/llm/index.js:213` reads `context` as a plain string, `tools/qa-llm-worker.mjs` sends the same shape, and it passes inside `npm run check`. No string on the Mentor screen claims a Self-Report. One screen elsewhere still does (should fix 2).
- F14: holds where ruled. Life Chapters (Seeker, Advisor) and the Blueprint (Advisor) read GROW and RELEASE, the row stays on one line at 375. `Seek` remains in source at `ChaptersViews.jsx:170`, `DepthViews.jsx:613-614` (both only with the pass off: proved), `JourneyStage.jsx:1895` (the "tiles" share card, drawn only when `SC_LIVE` is false; the share card under `DP2` is "naming" and reads RELEASE GROW), `ReadingDayMasterCard.jsx:56` (no "Seek" in the text of `app-daymaster` under `DP2`, which shows the reading). `shots/F14_blueprint_before_vs_after_390.png`, `_375.png`.
- F15: holds. The folds read 11, 76, 14, "67 axes · 221 fields", "4 fields", "10 axes · 120 variables", "88 variables" = `totals.flags` in `dataVarMap.generated.json` = REA_03 sheet Flags rows 1 to 6. `shots/F15_flags_dev.png`.

## 3. The look

Dev build before against after, design pass on, 390 x 844 (197 screens) and 375 x 667 (88 screens): every difference is on a touched screen and its text difference is a ruled word (birth chart tap, "Not set", sheet lists, welcome list, Mentor greeting and row, hour title and chips, year line, Grow and Release). The 17 routes show no other change (only the Mentor screen differs). No italic in the new code. `shots/after_375x667_touched.png`.

## 4. Words

Every new or changed string: "Not set", "The reading for the {Element} {Animal} year is being written.", the clock window title, "also resonant · {branch} {window}", "Full readings and the Codex", "I've read your chart. I know what the chart says. Tell me what's actually on your mind.", "✓ Full chart", "Grow", "Release", and the two dev-bar lines of F15. Plain English, no em dash (the clock windows use an en dash), no semicolon, no italic, no hedge, none of the banned words, no animal names the reader. True, with note 3.

## 5. The map source

`update_source.py` run on a copy of the before tree: 4 files written, each byte for byte the commit's. Run again: "0 changes". Run on a copy of the after tree: "0 changes". `npm run check` runs `build-data-var-map.mjs --check` and `qa-data-var-map.mjs`, both pass. The new page `almanac.year.unwritten` matches what the walk shows, including Free reaching it in 2028. I did not run the map's writing tools (not needed: the check passes and the source script is idempotent).

## 6. Gates on wtQ

- `npm run check`: exit 0 (`logs/check.log`). Lint 0 errors.
- Journey sweep on 5216: 17 of 17 (`logs/journey.log`).
- Schema sweep short form on 5216: 22 pass, 0 fail, 112 missed, 1 not walked. Frames 844 and 667: 0 failed (`logs/schema.log`). One run, at rest.
- Builds: live before, live after, dev before, dev after, all exit 0.

## Findings

### Should fix

1. F1, the Codex's own Back does not return to the birth chart. After the tap, the Codex's on-screen "Back" goes to `#/app-guidance` (`App.jsx:729`, `CodexScreen onBack={goto('app-guidance')}`). Only the browser's back returns to `#/app-pillars`. A reader in the installed app on iPhone has no browser back. Evidence: `logs/probe_out.json` (script `logs/probe.mjs`): `codex_back_button: "Back"`, `codex_back_hash: "#/app-guidance"`, `codex_history_back_hash: "#/app-pillars"`. Every other Codex door on the design pass (Blueprint, Stars, Life Chapters) works the same way, so the fix belongs to the Codex route (go back to where the reader came from), behind `DP2`.
2. F9, the Self-Report screen still says the Mentor reads it. Under `DP2`, `SelfReportScreen.jsx:300` "A one-time calibration that tunes your readings, and your Mentor, ..." and `:315` "Feeds directly into your Mentor and contextualizes your readings." are now untrue: the Mentor gets nothing from it. The screen has no door in the new design, but it still opens from its address, and `App.jsx:389` and `:420` send a reader there after a Self-Report purchase intent or checkout return. It still sells the add-on for $6.99. Evidence: `logs/texts_dev_after_390.json` key `r_seeker_app-selfreport`. Either gate those two lines behind `DP2` or take the screen and the purchase redirect off the design pass (owner Q11: "removed from the scope for now").

### Notes

1. The Mentor consent card still says "your chart and life context are sent" under `DP2`. It promises more than is sent. Left by the director's ruling (Q2 B). Listed here only so it is not lost at the release.
2. F6: `YearUnwritten` is also drawn when the year model fails (`m` null) for a year whose reading is written, and then the line "is being written" is untrue, and the sign row is a dot with no words. Before, this case fell to the older layout. Rare (a thrown model), but the line could say less in that case.
3. F15, dev bar only: "88 variables carry the flag in the source. Listed below: the 86 that a field of a page draws with the flag on its binding." One of the 86 (`tpl_type · circle`, builder's Q5) does not carry the flag in the source, so the 86 are not all among the 88.
4. `app-manual` (Energy Manual) and `app-selfreport` still open by address on the design pass, with "Energy Manual", "Generate my Manual" and the Self-Report sale. No door leads there (except the purchase redirect of should fix 2). Out of the F8 ruling, which named three screens.
5. Map citations, small: the map says the key `selfReport` is at `consultantPayload.js:139` (it opens at 135, 139 is `updated`) and `composedReport` at 162 (the key is at 160, 162 is the `composeSelfReport` call). The F1 note cites `ReadingPillarChartCard.jsx:118`, which is the comment; the line is 120 to 122. The map's cited-line check only catches a line past the end of a file, so these pass.
6. `update_source.py` writes into `scratchpad/wtH` when run with no argument (its default root). `wtH` is now another builder's worktree for batch 2. Pass the root every time, or change the default.
7. The schema sweep marks `profile.hour.intro`, `profile.hour.question`, `profile.hour.result` and `upgrade.sheet` as missed in the short form, so the new F7 and F8 field paths are proved by `qa-schema-static` and the builder's probes, not by the sweep. Same as before this batch.
8. Thin lists, as the builder said: the Seeker card and the welcome-back screen now list two items each. True.

## What I did not get to

- The route sweep (not in the gates asked for).
- The full schema sweep (only the short form).
- Running the map's writing tools in order (only `--check`, inside `npm run check`).
- A screen reader pass on the new birth-chart button (checked role, tabindex, Enter key and the aria labels of the hour flow only).
- The hour finder at 375 x 667 (measured instead: the widest chip pair is about 296 px against 339 px of room).
