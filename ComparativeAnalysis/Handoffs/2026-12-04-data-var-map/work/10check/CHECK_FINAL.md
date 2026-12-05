PASS WITH NOTES

# Final check: batch 3, and batches 1 to 3 merged onto main (local commit `efd1186`, parent `4a9d39d`)

Checker, 5 December 2026. My own copies: `scratchpad/wtQ` at `efd1186` and `scratchpad/wtQ0` at `4a9d39d`. `wtM` was not touched. Evidence: `final/` beside this file. Raw captures are in `scratchpad/k12`.

No must fix. No should fix. Six notes.

## 1. Batch 3 on the dev server (design pass on)

### F1, the Codex's own Back

My walk: `final/doors.mjs`, Advisor, clock 5 Dec 2026. Each door is tapped, then only the in-app Back is pressed. 0 page errors.

| Door | main `4a9d39d` | merged `efd1186` |
|---|---|---|
| Birth chart, "What's a pillar?" | not a door | `app-pillars` |
| Day (inside the sits tile) | Guidance | `app-day` |
| Month | Guidance | `app-month` |
| Year (inside the energy tile) | Guidance | `app-year` |
| Compatibility (with a second chart seeded) | Guidance | `app-compat` |
| Guidance hub, Codex card | Guidance | Guidance |
| Guidance, Life Chapters | Guidance hub | Guidance, Life Chapters, page 13 of 13, where the reader left it |
| Guidance, Stars | Guidance hub | Guidance, Stars |
| Guidance, Blueprint | Guidance hub | Guidance, Blueprint |
| Your reading, Life Chapters | Guidance | `app-reading`, Life Chapters |
| Your reading, word sheet "Deeper in the Codex" | Guidance | `app-reading`, catalogue |
| Codex opened by its address | Guidance | Guidance |

Two hops (Codex from Day, Back, then the tab bar to Guidance, then the hub card, Back) end on Day and then Guidance, as they should.

Live build, both trees: Back goes to Guidance from every door the live layouts have (the Guidance tile, the word sheet, the address). `final/livedoors_L0.json` and `livedoors_L1.json`, `final/doors_*.json`.

### F6, the year page

The failures are made my own way. The dev server serves `yearResolve.js` and `AlmanacViews.jsx` through a route that adds a throw, switched on by a `localStorage` flag. Nothing in the tree changes. The injection was confirmed in the served module.

| Case | main | merged |
|---|---|---|
| Written year, nothing fails | the tiles | the tiles |
| Written year, reading throws | older layout with its readings | Back row alone (`main.al`, "ALMANAC · YEAR") |
| Written year, model throws | Back row alone | Back row alone |
| Written year, both throw | Back row alone | Back row alone |
| No reading: Seeker, 1 Mar 2027, year before | older layout, opened on this year | "The reading for the Fire Horse year is being written.", in the new layout |
| No reading: Free, 1 Mar 2028, this year | older layout | "The reading for the Earth Monkey year is being written." |
| No reading, model throws (2028) | — | the being-written page, the sign row without words. The line is still true |
| No reading, reading throws (2028) | — | Back row alone |

So "is being written" shows only when the year truly has no reading. The current-year model failing hides the year switch, so I could not open the 2027 "year before" with a failing model. That is the designed Back-row page, and the same as main for a failed model.

Evidence: `final/sryr_after.json`, `sryr_after3.json`, `sryr_before.json`, and screenshots `yr_*`.

### F9, the Self-Report screen with main's sale off

What each reader sees:
- **Free, Seeker without a report, a stored purchase intent:** main's card, "Self-Report is not offered right now. Your readings are complete without it." and "Back to Guidance". No Mentor words.
- **An owner (Advisor with a report):** the form and the report. I walked every button on the screen: no Mentor, consultant or provider word anywhere on the flow.
- **Checkout return** (`?selfreport=ok` with no entitlement): Today, as on main.

The batch's two `DP2` lines are not reachable while the sale is off. I read them by serving `pricing.js` with the sale turned on (`final/sale.mjs`):
- Under `DP2`: "A one-time calibration that tunes your readings to how your energy actually shows up in your life." and "Puts your readings in the context of your life.", with 0 Mentor words.
- In the "before" view: today's lines, with "your consultant" and "your AI Consultant".

## 2. The live site against main

- **Builds:** `4a9d39d` and `efd1186` without dev tools, both exit 0. With hashes taken out, 309 files are the same. `DevBar.js` and `pricing.js` are gone: the pricing constants moved into `index.js`, and `index.html` loses that chunk's modulepreload line. The rest are renamed imports plus the dead `DP2` branches (`final/live_bundle_compare.txt`). No dev bar name in any live file (DevBar, dataVarMap, `__schemaPage`, data-devbar, "Jump to Screen", `elm.dev.`, "DEV ONLY": 0 files after, 1 to 2 on main).
- **Screens:** each build served and captured alone, 390 x 844, same day, 190 screens, 277 texts:
  - 17 routes as Free, Seeker and Advisor with a Self-Report
  - birth chart and tap, profile five ways, upgrade sheet as Free and Seeker
  - the Mentor (owner, non-owner, the consent notice, after a send)
  - all 64 hour-finder answer sets and the chart after "Add this hour"
  - the year page on every tab at three dates for each tier
  - 14 cards each of Life Chapters and the Blueprint as Seeker and Advisor
  - the Codex doors and their Back, and the Self-Report owner
  - **Result: 190 of 190 pixel identical.** Texts: 276 of 277. The odd one, `r_advisor_app-daymaster`, is the below-the-fold text that differs between two captures of one build (shown in my first two checks). Its screenshot is identical. (`final/live_compare.txt`)
- **Mentor request body, byte for byte the same:**
  - Owner of a Self-Report: 11,285 bytes, sha256 4afebc5b2a5888e4.
  - Reader without one: 10,505 bytes, sha256 41ff6e9ca6c36abe. It is shorter than in my earlier checks because main's `7e59561` emptied the "Add a Self-Report" hint. Same in both builds.

## 3. The owner's dev link test

My dev bar walk (`final/dbw.mjs`) on `VITE_DEVTOOLS=1` builds under `vite preview`, main and then merged, each served alone. Both show:
- the panel with 97 buttons
- Jump to Screen 25 of 26 (`app-daymaster` lands on `app-reading` by the app's redirect, on both)
- six journey doors and four device frames
- the map fetched only when the Schema tab opens
- the Schema tab naming the page on show for 7 routes, Axes, and Flags with 7 folds
- the "before" view both ways
- 0 errors

Only two keys differ, and both are ruled (`final/dbw_dev0.json`, `dbw_dev1.json`):
- **Flags (F15):** "67 axes · 221 fields", "4 fields" and "88 variables", which equal `totals.flags` of the merged map. Main has "68 · 256", "4" and "86".
- **The Mentor notice (F17):** "your chart and your messages" under `DP2`. The before view keeps "life context" on both.

Dev builds: 327 files the same. The ones that differ are the touched chunks, `DevBar.js` (F15), the map JSON and `sw.js` (`final/dev_bundle_compare.txt`).

## 4. Files that main and the batches both changed

- **`App.jsx`:** both intents hold.
  - Main added `DayMasterChangeNote` (import line 33, render line 866). It is there.
  - B23's `DEVTOOLS_BUILD` guards only the DevBar import, its render and `__screen`.
  - F1's `codexFrom` is set only inside `setScreen` under `DP2`, and `codexBack` falls back to Guidance with `DP2` false. That matches the live walk.
- **`SelfReportScreen.jsx`:** both hold. Main's `NotOffered` branch comes first, so the sale stays off for every non-owner. The batch's `DP2` words live only inside `PurchaseGate`. Proved by the sale-on test above.
- **`UpgradeModal.jsx`:** both hold. `export const ARCHETYPE_NAMES` (main, used by `DayMasterChangeNote.jsx:10,17`) is kept, beside the F8 `DP2` lists.
- **`AIConsultantScreen.jsx`:** both hold. Main changed `guideName.js`, not this file, emptying `selfReportHint` and `selfReportOff` while the sale is off. The live branch still reads `GUIDE.*`, so it picks that up (the shorter live body above is identical in both builds). The `DP2` branches do not use those fields.

## 5. The map source

- `update_source.py` on a copy of `4a9d39d`'s source: "4 changes", then "0 changes".
- `pages`, `variables`, `obsolete`, `axes` and `_recount` then equal the commit byte for byte. Only `_generated.json` differs, and it is written by the map tool, not by this script.
- The script now refuses to run without a root (line 31).
- `npm run check`: exit 0. `build-data-var-map.mjs --check`: exit 0, "916 generated files agree with the source".

## 6. Gates on my copy of `efd1186`

- eslint: 0 errors, 91 warnings, the same 91 as main.
- `npm run check`: exit 0.
- Journey sweep: 17 of 17.
- Schema sweep, short form: 22 pass, 0 fail, frames 844 and 667 0 failed.
- Builds: live and dev link, main and merged, all exit 0.

## Notes

1. **F1, stale return by address.** If the Codex is opened from Day, and the reader then types another address and then the Codex's address, Back returns to Day and not to Guidance: hash changes bypass `setScreen` (`App.jsx:524`), so `codexFrom` keeps the old value. An installed app has no address bar, so no reader can do this.
2. **F1 returns to the screen, not always to the page.** From Day, Month, Year and Compatibility, Back lands on the screen's top (its tiles), not inside the tile reading where the door sat. The Guidance sections return to the page the reader left. The ruling's words ("the screen it was opened from") are met.
3. **F6, a failed year.** The page is the Back row alone, with no year switch and no chevron icon, so the reader cannot pick another year from it. On main a failed reading fell to the older layout, which still showed a reading. This is the ruled outcome and matches main's own failed pages.
4. **F9's purchase-step lines are not reachable** while main's sale is off. They were proved with the sale turned on in a served module, not on any reachable screen.
5. **A reader with a tab open across the deploy:** `pricing-*.js` (and `DevBar-*.js`) no longer exist after it. Old code still in an open tab that lazy-loads a chunk importing the old `pricing` file would fail to load it. This holds for every deploy that renames chunks. The service worker (`skipWaiting`, `cleanupOutdatedCaches`) replaces the precache on the next visit.
6. **Dev hook code (`DevHelpers`, `__goto`) still ships, dead, in the live `index.js`.** Outside B23's words, as noted in `CHECK_B2.md`.

## Not done

- The live screens at 375 x 667.
- A real installed-app walk across a deploy.
- The route sweep and the full schema sweep.
