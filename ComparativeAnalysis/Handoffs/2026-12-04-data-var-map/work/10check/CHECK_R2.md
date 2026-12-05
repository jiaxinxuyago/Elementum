PASS WITH NOTES

# Re-check of the dev-link merge on main b0828a3 (wtR, 87 files uncommitted)

Checker, 5 December 2026. My copy: `scratchpad/wtQ` at b0828a3 with wtR's staged (14) and unstaged (73) changes applied. `git diff HEAD` sha256 dbb8e97d... is the same as wtR's, before and after my gates. wtR was not touched. Main: `scratchpad/wtQ0` at b0828a3. Evidence: `r2/`.

No must fix. No should fix. Three notes.

## 1. The code (App.jsx, against b0828a3)

- Without DP2, the Codex Back is `backFrom('app-codex', 'app-guidance')`, main's own expression (the `: backFrom(...)` arm of `codexBack`).
- The added `openCodexAt` line only acts when `DP2 && screen === 'app-guidance'`. Its second argument is ignored otherwise.
- The new `onOpenCodex` arguments in JourneyStage sit on DP2-only doors, plus the word sheet. On the live site the word sheet's handler is `goto('app-codex')` (unchanged from main), which ignores arguments.
- Chart resonance: `backFrom('chart-resonance', 'app-profile')` is not changed.
- The two kept pieces are DP2 only and built on backFrom:
  - The section return calls `backFrom(...)()` and then `setSectionTarget`, and only when `cameFrom` is `app-guidance`.
  - The reveal goes to `app-reading` when `cameFrom === 'reveal'` (main's fallback there is Guidance).
- Stale ref: `codexSection` is cleared by an effect whenever the screen is not `app-codex`. That includes address changes, which bypass `setScreen` (the gap I noted in the final check), so the stale-ref path is closed.
- Tested on the dev build: open the Codex from Guidance › Life Chapters, leave by the tab bar, then open the Guidance hub card. Back goes to the hub, not to Life Chapters (`r2/stale.mjs`).

## 2. The live site (b0828a3 against wtR, no dev tools, each build alone)

- Bundles: 312 files the same. DevBar.js is gone. The rest are renamed imports and dead DP2 branches. DevBar, data-devbar, dataVarMap: 1 file each on main, 0 in wtR's live dist.
- 86 screens (17 routes as Free, Seeker and Advisor, the birth chart, profile, upgrade sheet, Mentor): 0 pixel differences, 0 text differences.
- Mentor request bodies are byte identical: owner 11,285 bytes (sha256 4afebc5b...), non-owner 10,505 bytes (sha256 41ff6e9c...).
- Codex doors with the in-app Back, Free and Advisor: identical JSON on both builds (`r2/r2doors_L0.json` = `r2doors_L1.json`).
  - Guidance tile → Guidance.
  - Word sheet on Your reading → Your reading.
  - Reveal word sheet → Guidance.
- Chart resonance from Profile → Profile, and from the birth chart → birth chart. 0 page errors.

## 3. Dev link (VITE_DEVTOOLS=1 build, vite preview)

- Dev bar walk: panel up, Jump to Screen 25 of 26 (`app-daymaster` redirects to Your reading, as on main), the map fetched only on the Schema tab, Flags 7 folds, the before view both ways, F17 notice ruled words, 0 page errors.
- Codex Back under DP2:
  - pillars, day, month, year and compat return to their screen
  - the Guidance hub returns to the hub
  - Guidance › Life Chapters, Stars and Blueprint each reopen their section
  - Your reading › Life Chapters and the word sheet return to Your reading's catalogue
  - the reveal returns to Your reading
  - 0 errors.

## 4. Gates on my copy

- eslint: 0 errors, 91 warnings, the same as main.
- `npm run check`: exit 0.
- `node tools/build-data-var-map.mjs --check`: exit 0, "916 generated files agree".
- All three builds exit 0.

## Notes

1. Under DP2, the Codex opened from Your reading's Life Chapters now returns to Your reading's catalogue, not to Life Chapters as batch 3 did on efd1186. This is main's backFrom (the app-reading handler stays `goto('app-codex')`), which fits the ruling. The section return now exists for Guidance's sections only.
2. A Codex opened by its address after the reader typed another address goes back to that typed screen (main's `cameFrom`, set by the effect on hash changes too). This is main's behaviour on both sites.
3. Not run this round: the journey and schema sweeps, the hour finder's 64 answer sets, and the year pages on live (the live chunks for those differ only by renamed imports).
