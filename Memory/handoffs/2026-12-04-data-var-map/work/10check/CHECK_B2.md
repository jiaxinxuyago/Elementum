PASS WITH NOTES

# Buddy check of the dev-link fixes, batch 2 (local commit `308fa6d`, F17 and B23)

Checker, 5 December 2026. My own copies: `scratchpad/wtQ` at `308fa6d` (after) and `scratchpad/wtQ0` at `ab3f148` (before). `wtH` was read, never touched. Evidence: `b2/` beside this file (raw captures in `scratchpad/k11`).

No must fix. No should fix. Five notes.

The change is two files. `App.jsx`: a build-time `DEVTOOLS_BUILD` (`import.meta.env.DEV || VITE_DEVTOOLS === '1'`, the same test as `IS_DEV_TOOLS` in `devtools.js`). `DevBar` is a lazy import only when it is true, and the render and the `window.__screen` effect check it too. `AIConsultantScreen.jsx`: one string, `your chart and ${DP2 ? 'your messages' : 'life context'} are sent ...`.

## 1. The live build

- Builds without dev tools, before and after: both exit 0. With chunk hashes taken out, 310 files are the same, `DevBar.js` is gone, and 22 differ by renamed imports, plus the F17 string and the dropped dev bar lines in `index.js` (`b2/live_bundle_compare.txt`).
- Screens and texts, each build served alone, 390 x 844: 17 routes as Free, Seeker and Advisor (with a Self-Report), the birth chart and its tap, the profile with five kinds of place, the upgrade sheet as Free and Seeker, the Mentor (owner, non-owner, the consent notice, after a send), and the year page on every tab at three dates for each tier. 98 screens, 125 texts.
  - Texts: 124 of 125 the same. The odd one is `r_advisor_app-daymaster`, text below the fold that also changes between two captures of one build (seen in the first check).
  - Pixels: every screen is identical in at least one of two captures. The 5 that differed in the first capture are the same anti-aliasing spots as in the first check (profile, year-tab label). 4 of the 5 are identical on recapture, and the fifth was identical in the first capture (`b2/live_compare_L0_L1.txt`, `b2/live_compare_L0_L1b.txt`).
  - The Mentor notice is pixel identical with today's words: "your chart and life context are sent ..." (`b2/live_mentor_notice_after.png`).
- The Mentor request is byte for byte the same between the builds. Owner: 11,285 bytes, sha256 4afebc5b2a5888e4. Non-owner: 10,577 bytes, sha256 1046ef2236361548.
- Dev names in live files, before and after:

  | Name | Before | After |
  |---|---|---|
  | `DevBar` | 1 file | 0 |
  | `dataVarMap` | 1 | 0 |
  | `__schemaPage` | 0 | 0 |
  | `data-devbar` | 1 | 0 |
  | "Jump to Screen" | 1 | 0 |
  | `elm.dev.` | 2 | 0 |
  | "DEV ONLY" | 1 | 0 |
  | `__screen` | 2 | 1 |

  The one `__screen` left is the substring of `window.__screens`, in the `__goto` hook. That hook only runs when `IS_DEV` is true (note 1).
- One character of `dataVarMap.generated.json` changed, then built:
  - After: 334 of 334 live files keep their name and bytes (sha256 of every file, `b2/map_one_char_after.txt` is empty).
  - Before, the same test: 25 of 335 files change (`b2/map_one_char_before.txt`).
  - The file was put back.

## 2. The owner's dev link test

My own walk (`b2/dbw.mjs`), the same on before and after. The panel opens, with 97 buttons. Every step below gave the same result on both trees:
- The bar's Blade stem button seeds a chart, and the Advisor button sets the tier.
- Jump to Screen: 25 of 26 land on their route. The 26th, `app-daymaster`, lands on `app-reading` by the app's own redirect (`MERGE_V1`), on both trees.
- The six journey doors open their screens: album, how am I running?, domains, life chapters, stars, blueprint.
- The four device frames switch.
- The Schema tab:
  - It names the page on show for app-today, app-year, app-pillars, app-consultant, app-profile, chart-resonance and app-codex (the `__schemaPage` ids, all in the panel text).
  - Axes and Flags open, with 7 flag folds.
- The "before" view and back both reload, with `dp-before` and then `dp1 dp2`. The before view shows the old notice words.
- 0 page errors.

Where each build was walked:
- **`VITE_DEVTOOLS=1` builds under `vite preview`:** every key of the walk is the same before and after, except `notice_new`, which goes from "your chart and life context" to "your chart and your messages". The map JSON is not fetched until the Schema tab opens. Bundles: 334 files the same, only `AIConsultantScreen.js` and `sw.js` (precache revisions) differ (`b2/dev_bundle_compare.txt`). `DevBar.js` and the map chunk are byte for byte the same.
- **The dev server (5216) on each tree:** every key is the same except `notice_new`. The map is fetched at page load there on both trees (note 2).

Any difference other than the ruled notice: none.

## 3. Could the dev bar be reached on the live site today, and the returning reader

- No run-time route existed before B23:
  - `IS_DEV_TOOLS` reads only `import.meta.env`, fixed at build.
  - `DESIGN_BEFORE`, the only `localStorage` read (`elm.dev.design`), requires `IS_DEV_TOOLS`.
  - No query string or host name turns the bar on. The query strings read are `?hold=`, `?founding=`, `?selfreport=` and the analytics UTM fields.
  - `DevHelpers`, `__goto` and `__screen` all sit behind `IS_DEV`.
  - So B23 takes nothing away from any reader.
- Service worker:
  - `vite.config.js:167` has `globIgnores: ['**/DevBar-*.js']`, and the before build's `sw.js` names no DevBar file, so no device ever precached it.
  - The live code never requested it (`IS_DEV` false), so no runtime cache holds it either.
  - The worker uses `skipWaiting`, `clientsClaim` and `cleanupOutdatedCaches`. On a returning device the old precache (old `index.js`, which still holds the dead `DevBar` import) is replaced on the next visit. Until then the old code runs as before, and it never asks for the DevBar file.
  - The precache lists of the two live builds hold the same entries except `index.html`'s revision.

## 4. F17's words are true

- **Under `DP2`:** the request body is `{context, messages}`.
  - `context` holds the chart and readings worked from it: identity, pillars, positionalTenGods, elementFaces, composition, today's date, dailyGuidance, currents, yearFlow, lifeChapters, authoredVoice.
  - There is no `selfReport` and no `composedReport`. No birth year, place, gender, email or account id appears in it.
  - The worker (`workers/llm/index.js:250-264`) sends the provider only its charter, that context and the last 12 messages.
  - So "your chart and your messages" is true (see note 3).
- **In the "before" view:** the context still carries `selfReport` for an owner (`k10/D/mentor_owner_B1.body.json`), so "life context" is still true there, and it is the live wording.

## 5. Gates on my copy of `308fa6d`

- `npx eslint .`: exit 0, 0 errors, 90 warnings (the same count the builder gives for `ab3f148`).
- `npm run check`: exit 0.
- Journey sweep: 17 of 17.
- Schema sweep, short form: 22 pass, 0 failed. Frames 844 and 667: 0 failed.
- Builds: live before and after, dev before and after, and the two one-character builds, all exit 0.

## Notes

1. Dev hook code still ships, dead, in the live `index.js`: `DevHelpers` (`__seedBirth`, `__seedData`, `__welcomeSeeker`, `__openUpgrade`, `__setTier`, `__buySelfReport`) and the `__goto` hook. They are mounted or run only when `IS_DEV` is true, which is false on the live build, so they are unreachable. This is not dev bar code and is outside B23's words. Keeping them out of the live build would need the same build-time guard if the owner wants it.
2. On the dev server the map JSON is requested at page load, on both trees. On the dev-link build (`vite preview`) it is requested only when the Schema tab opens, on both trees. B23 changes neither.
3. "your messages": the request also carries the Mentor's own earlier replies (up to the last 12 turns), and the context carries today's date and readings composed from the chart. All of it is the chart or the conversation, so the words hold. "your conversation" would be the exact word if the owner wants it.
4. B23 renames 21 live files once, on the deploy that carries it. After that, a map change renames none (section 1).
5. `DEVTOOLS_BUILD` in `App.jsx` repeats the test of `IS_DEV_TOOLS` in `devtools.js`. If one is changed and the other is not, the bar and its gate could drift apart. A comment points to the pair, but nothing checks it.

## Not done

- A walk with a real installed PWA across a deploy (the service worker answer is from the built `sw.js`, the workbox options and the request logs).
- The live screens at 375 x 667.
- The Life Chapters and Blueprint cards on the live build, because B23 and F17 do not touch them. The hour finder's 64 answer sets were not taken again either: its chunk changed only by renamed imports (`b2/live_bundle_compare.txt`).
