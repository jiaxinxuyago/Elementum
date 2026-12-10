# G1 summary: the reading content modules read the content file (R1, R2, R3, R4, R5)

Builder of G1, 9 December 2026. Worktree `scratchpad/wtG1` on 29903c08 (L0 part 3). Eight local commits, not pushed, head `bf635048`:

| Commit | What |
|---|---|
| 30a299ba | rails: the chunk rule (vite.config.js) |
| 743f7c5d | R1: pairs, metrics, tgNames, tgPatterns, stemVariants, compatContent, and the list EAGER |
| 6beb9b19 | R2: mergedReading |
| f713a90e | R3: ladder |
| 052866fd | R4: k2, reading/readingContent, reading/facesContent, dailyGuidance, the tone in the station |
| 1ca008f6 | R5: archetypeSource, WelcomeScreen, UpgradeModal |
| d80e7bab | the map: source.also, lock bases, generated views and twins |
| bf635048 | the map: the cited lines |

Only the head is meant to pass every gate. Ledger: `PROGRESS.md`. Scripts: `scripts/`.

## What is done

- 71 variables switched (R1 14, R2 23, R3 18, R4 9, R5 7). Each of the 15 files keeps its export names, keys and key order, holds no word of a map variable, and reads `unit()`.
  - Thirteen content modules read `readingContentLoader.js`.
  - `compatContent.js`, `WelcomeScreen.jsx` and `UpgradeModal.jsx` load with the first screens and read `readingContentEager.js`.
  - A missing unit throws when the module loads, so `npm run check` goes red. The two JSX files do not throw.
- The tone tag of the day's relation (J list of `work/24/R2/SUMMARY.md`, in my file) is in the station: `FAMILY/*.json candidates.day_relation.tone`, 5 words copied from the code by `scripts/write-tone.mjs`. `code.dailyGuidance.RELATIONS` counts 9 forms and 45 units. The content file holds 8,715 units of 282 variables.
- The map (`scripts/update-map.mjs`, `scripts/update-cites.mjs`): the code places of my files left `source.also` on 8 records.
  - Locks taken off, 4 records and 140 words: `code.dailyGuidance.RELATIONS` 40, `code.facesContent.PERSONA_READING` 50, `code.dailyGuidance.ELEMENT_HOURS` 30, `code.archetypeSource.STEM_CARD_DATA.elementIntro` 20. `lockBase.mjs --check`: 960 words (1,100 before).
  - `code.k2.K2_FUNCTIONS` keeps its lock: `engine/almanac/index.js:37` still types the five labels (G3's file).
  - `STEM.archetype_name`, `STEM.dm_claims`, `STEM.dm_mechanism` had code copies and no lock: the copies are gone.
  - Four page notes and two record proofs cite the new lines. `UpgradeModal.jsx` keeps its line numbers. The recount: 0 stale, 0 moved.
- `archetypeLabel` in `archetypeSource.js` ("Yang Wood — The Oak", sent to the Mentor) held a typed copy of the name. The name is now joined from the content file. The polarity and element before it stay typed.
- The header of `archetypeSource.js` named an HTML copy as a second editing surface. The repository holds no such file. The header says so.

## Two things outside my file list, both needed

1. `vite.config.js`. L0's chunk rule broke as soon as a module of the `content` chunk read the loader.
   - With one `manualChunks` function, rolldown lets a chunk take what its modules import. The content file, the loader and the core joined `content` (2,343 KB), and the first screens, which read the core, loaded all of it: start-up 3,147.79 KB against 802.71 KB. The size guard stayed green.
   - Now three groups with priorities (`output.codeSplitting`): `readingCore` (the core), `reading-content` (the JSON and its loader), `content` (the same ten modules).
   - Main's source built with the new rule is byte for byte main's live dist (334 files, 0 differ).
   - G2 meets the same fault with `positions.js`. The director was told by message.
2. `tools/build-reading-content.mjs`, one line: `tpl_compat · pairs` and `tpl_compat · teaser` join the list EAGER. `engine/compatibility.js` imports `compatContent.js`, and the engine loads with the first screens. The slice holds 60 units, 7.9 KB.

## Proof

| Proof | Result | Evidence |
|---|---|---|
| Exports | 72 of 72 exports of 15 modules deep-equal to main, the two dumps byte for byte. `ladderTry` on 280 inputs, each narrative on 7 | `exports.out.txt` |
| Resolvers | 27 cases, clock frozen: main and G1 byte for byte, live design (9,760,839 bytes) and dev design (9,740,129 bytes). No call threw | `resolvers.out.txt` |
| No word left | 0 units of two words or more still typed in a live table (main: 2,989). 13 persona names sit in tables the map retired | `no-words-left.out.txt` |
| Sizes | start-up load, content chunks and the guard, main and G1, live and dev | `sizes.out.txt` |
| Md round trip | Two md edits of unlocked words reach the station and the app's modules, the old words kept in `__ore` (scratch tree) | `md-roundtrip.out.txt` |
| Gates on bf635048 | eslint 0 errors and 91 warnings. `npm run check` exit 0. Map step 1 wrote 0, step 3 wrote 0, `--check` exit 0. Content current. 284 md twins agree. Lock 960 words. The engine quick run. `npm run build` exit 0. Tree clean after | `gates/gates.txt` |
| Live build | 0 files with DevBar, data-devbar or dataVarMap. The `npm run build` dist is byte for byte the dist the walk reads | `gates/gates.txt` |

The resolver proof calls, per case: `getDailyGuidance` (and eleven more days), the Mentor payload with and without a Self-Report, `buildIdentity`, `buildJourneyModel`, `buildMergedModel`, `buildDiagnosisModel`, `buildGlossary`, `buildElementScreen` x10, `resolveArchetype` x4, `resolveDayMasterReading` x4, `resolvePositions`, `resolveBlueprint`, `resolveChapters`, `resolveStars`, `resolveEnergyChapters`, `resolveDomains`, `dayMetrics`. Then `computeCompatibility` over 27 pairs and all 100 stem pairs.

The engine goldens (`qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`) pass inside `npm run check`. `workers/` is untouched, so `workers/push/almanacCopy.js` is byte for byte main's.

### The walk (text and pixels)

The walks were cut by the director after the check of L0 found three faults in the proof tool (`work/28/L0check/CHECK.md`, M1 to M3). The merged stack of wave 1 is walked whole with the mended tool: that walk is the gate. What follows is the evidence that G1 is sound on its own. Tool: `tools/qa-words-same.mjs` of 29903c08 (sha1 2130e66f), case c08 (a 甲 chart), every route, each walk through the machine's limiter with `--par 2`.

Every compare below is read by its `text:` line and by the raw list of screens that differ (`scripts/strict-compare.mjs`, which forgives nothing: a screen is the walk's own only when B's words are byte for byte the control's). The tool's last line and exit code are not used.

**Live build (elementum.life), Free, Seeker and Advisor** (`strict-live.out.txt`, `compare-live.out.txt`):

- Main 1,628 screens, G1 1,629, control 1,628 (0 differ from main).
- 1,627 of 1,628 screens hold the same words byte for byte. Free 642 of 642, Advisor 490 of 490, Seeker 495 of 496.
- 1 screen differs: `c08|seeker|app-month|`, the first screen of the Almanac month page as Seeker. Main shows the paged reader ("1 of 6 · 1 min", "Read it all as one page"). G1's walk shows the same page with the reader not yet on (all six cards, no reader bar). The control equals main. The tool did not set it aside.
- 1 screen is in G1's walk only: `c08|seeker|app-month|div:What the month carries… > next`, the tap that follows from it.
- Why this is the walk and not G1:
  - `month-reader.out.txt`: G3's walk of main's own live dist shows the same reader-not-yet-on screen for the Seeker jobs of c13, nohour and y丁未. G2's build and G3's build show it for c08. G3's build shows c08 both ways in two walks. Of the 12 Seeker jobs of the quick cases walked after the restart, 10 have it, main's 3 included.
  - `month-test.out.txt`: the month route walked alone as Seeker, three times on main's live dist and three times on G1's: the reader is on in all six, and each pair holds the same 12 screens and words.
  - The live reader turns on in a requestAnimationFrame after the page mounts (`components/journey/V5Reader.jsx:31`, `:85`). No file of G1 is on that path.
- No route has 0 screens in either walk. `reveal`, `app-reading` and `app-daymaster` stop at the cap of 120 screens in each tier (the check's S1).

**Dev build (DP2), Free and Seeker** (`strict-dev.out.txt`, `compare-dev.out.txt`):

- Main 1,738 screens, G1 1,738, control 1,738 (8 differ from main in words: main against main).
- 1,733 of 1,738 screens hold the same words byte for byte. 0 are in one walk only.
- 5 screens differ, each in exactly one line. The tool set all 5 aside as noise. Read strictly:
  - 2 hold exactly the control's words: `c08|free|compat-friends|button:Go on without a name#0 > button:next#2` (the year wheel one row further: "2000" against "1981" as the line that differs) and `c08|free|reveal|button:Share your identity card#0 > button:Share to TikTok#0`.
  - 3 equal neither main nor the control, and main and the control differ from each other on all three: `c08|free|app-daymaster|…Share to X#0`, `c08|seeker|app-reading|…Share to TikTok#0`, `c08|seeker|app-reading|…Share to X#0`. The one line that differs is the share card's status line, which reads " ", "Rendering your card…" or "Image saved — post it anywhere" by the moment it is read. G1's walk caught the third.
  - None of the five lines is a word of a G1 variable.
- `compat-reveal` has 0 screens in both walks: on the dev build the tool cannot open it (the check's M2). So the pair's reveal (`tpl_compat · pairs`, `tpl_compat · teaser` on `compat.reveal`, `compat.fit.*`, `compat.meas.*`) is not proved by a screen on dev. By values it is: `computeCompatibility` over all 100 stem pairs is byte for byte main's.
- `reveal`, `app-guidance`, `app-reading`, `app-daymaster` and `app-draw` stop at the cap of 120 screens.

**Pixels** (`pixels-live.out.txt`, `pixels-dev.out.txt`): no gate can be read from them with this tool.

- The tool reports 48 screenshots "over the control" on live and 46 on dev. It counts noise only when the same screen differs between main and the control, and the walk's pixel noise falls on other screens each time.
- Measured: main against main 103 of 1,628 screenshots apart on live (largest 1,982 pixels of 329,160) and 105 of 1,738 on dev. Main against G1 101 on live and 107 on dev, in the same boxes. G1's live build walked twice: 5 of 120 apart, 237 pixels each.
- The one large difference on live is the month screen above (71,006 pixels). Every other is at most 1,941 pixels on live and 2,883 on dev.

**The planted break** (`compare-planted.out.txt`): one word changed in a scratch station copy (`tpl_ladder.json` `model_heading`, "Everyone" to "Everybody"), the content file rebuilt by the tool, a live dist built. `build-reading-content.mjs --check` names the unit. The walk of the revelation names 4 screens, each with "Everyone holds all five elements" against "Everybody holds all five elements".

**Coverage** (the tool's page tests): of the 83 map pages that draw G1's variables, the dev walk meets 39 and the live walk 16 (the tests describe the new design, which the live build does not draw). The 44 not met on dev are listed in `compare-dev.out.txt`. `upgrade.welcome` and the Day Master change note are met by no screen (two of the three readers of the early slice). The Welcome screen is.

**Which runs read jobs back, and from which bytes** (the check's M3):

| Run | Jobs | Bytes |
|---|---|---|
| `proof/B_live` | walked whole by G1, 05:41 to 06:22, in a new folder, no job read back | `scratchpad/G1/dist_g1_live`, built 03:38, byte for byte the `npm run build` dist of bf635048 |
| `proof/A_live`, `proof/C_live` | all three jobs are L0's own, copied by `scripts/seed.mjs` and read back by the tool (0 seconds) | L0's `dist_main_live` and `dist_l0_live` (main 8f806eee, the two byte for byte the same). Not checked against the dist by me |
| `pre/B_dev_fs` | Free and Seeker walked by G1, 06:58 to 07:22, in a new folder. Assembled from the two kept jobs by `scripts/assemble.mjs` (no browser). I stopped the walk before the Advisor tier | `scratchpad/G1/dist_g1_dev`, built at bf635048 (it replaced an older build at 04:07, before any walk read it) |
| `pre/A_dev_fs`, `pre/C_dev_fs` | L0's own jobs of Free and Seeker, assembled the same way | L0's `dist_main_dev` and `dist_l0_dev` |
| `proof/ref_reveal`, `proof/planted_reveal`, `proof/month/*` | walked whole, new folders | G1's live dist, the planted dist, main's live dist |

`scripts/assemble.mjs` gives the tool's own read-back byte for byte (checked on `C_live`).

## Bundle (live build)

| | Main | G1 |
|---|---|---|
| Start-up load | 802.71 KB raw, 240.08 KB gzip | 806.23 KB raw, 242.35 KB gzip |
| `content` chunk | 1,260.01 KB raw, 356.07 KB gzip | 914.87 KB raw, 253.72 KB gzip |
| `reading-content` chunk | none | 1,427.21 KB raw (1,461,463 bytes on disk), 404.39 KB gzip |
| Dev start-up load | 803.38 KB raw | 806.83 KB raw |

The `reading-content` chunk loads with the app core, never at start, and is under 2 MiB. Until T the words ship twice.

## For T

G1 owned none of the seven generated modules. None lost its last reader here.

## For the J batches and B31: found, not moved

- `Elementum_App/workers/llm/index.js:65`: the Mentor's system prompt types the ten archetype names and says "The Ember" for 丁. The station and every screen say "The Candle". A word differs, so the owner picks. Also in `work/CLEANUP.md`.
- `src/content/archetypeSource.js:62` and nine more: the polarity and element of `archetypeLabel` ("Yang Wood — ") stay typed. `src/content/selfReportContent.js:192` joins the same label with its own dash.
- `src/components/dashboard/UpgradeModal.jsx:241`: the fallback `{Element} Day Master`.
- Tables the map retired stay typed in my files, for B31: `TG_DEFLINE`, `TG_PATTERNS[].line` and `.reading`, `FUNCTION_METRICS[].element_note`, `TYPE_LINE.five`, `K2_CELLS[].overview`, `.functional`, `.domain_readings`, `GOD_DOMAINS`, `ENERGY_CONTENT`, `DM_READING_FALLBACK`, `FACE_CARD`, `PERSONA_DOMAINS`, the `FAMILY_*` tables, the legacy fields of `STEM_CARD_DATA`, all of `TG_CARD_DATA`. `ENERGY_CONTENT` and `TG_CARD_DATA` type 13 persona names again.

## Not done, or weak

- Not walked: the Advisor tier on the dev build (main's dev build has no Advisor walk to hold it against). Any case but c08, so the nine other stems and the other strengths are carried by the values proofs alone. `compat-reveal` on dev. The walks were cut by the director. The merged stack is walked whole with the mended tool.
- One live screen differs in my walk (the month page as Seeker, the reader not yet on). The evidence that it is the walk is above. A walk with the mended tool should settle it for good.
- Pixels prove nothing with this tool's control (above).
- `PAIR_CELLS` reads 137 units the content file marks out of reach (the two turns of `carry` and `carry_yin`), by their address, so the export stays equal.
- `code.k2.K2_FUNCTIONS` is in G1, G2 (R7) and G3 (E1). I changed its `source.also`, `notes` and `proof`. The merge must keep each batch's removal.
- The size guard of `qa-words-same.mjs sizes` missed the 3 MB start-up load. In `work/CLEANUP.md`.
- The headers of `readingContentLoader.js` and `readingContentEager.js` still say nothing imports them. In `work/CLEANUP.md`.
- The container restarted once (out of memory, many agents' browsers). Nothing was lost but walks in flight.
- L0 has since landed on main with its own mends, and its check says `vite.config.js` there is the file of `wtG1`. My first commit (30a299ba) is that same chunk rule: the merger drops or squares it when it moves the eight commits. I did not rebase.
