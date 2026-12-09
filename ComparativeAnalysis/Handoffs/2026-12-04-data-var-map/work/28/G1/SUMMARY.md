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
| Md round trip | Two md edits of unlocked words reach the station and the app's modules, the old words kept in `__ore` (scratch tree) | `md-roundtrip.out.txt` |
| Gates on bf635048 | eslint 0 errors and 91 warnings. `npm run check` exit 0. Map step 1 wrote 0, step 3 wrote 0, `--check` exit 0. Content current. 284 md twins agree. Lock 960 words. The engine quick run. `npm run build` exit 0. Tree clean after | `gates/gates.txt` |
| Live build | 0 files with DevBar, data-devbar or dataVarMap. The `npm run build` dist is byte for byte the dist the walk reads | `gates/gates.txt` |

The resolver proof calls, per case: `getDailyGuidance` (and eleven more days), the Mentor payload with and without a Self-Report, `buildIdentity`, `buildJourneyModel`, `buildMergedModel`, `buildDiagnosisModel`, `buildGlossary`, `buildElementScreen` x10, `resolveArchetype` x4, `resolveDayMasterReading` x4, `resolvePositions`, `resolveBlueprint`, `resolveChapters`, `resolveStars`, `resolveEnergyChapters`, `resolveDomains`, `dayMetrics`. Then `computeCompatibility` over 27 pairs and all 100 stem pairs.

The engine goldens (`qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`) pass inside `npm run check`. `workers/` is untouched, so `workers/push/almanacCopy.js` is byte for byte main's.

### The walk (text and pixels)

WALK_SECTION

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

- NOT_DONE_SECTION
- `PAIR_CELLS` reads 137 units the content file marks out of reach (the two turns of `carry` and `carry_yin`), by their address, so the export stays equal.
- `code.k2.K2_FUNCTIONS` is in G1, G2 (R7) and G3 (E1). I changed its `source.also`, `notes` and `proof`. The merge must keep each batch's removal.
- The size guard of `qa-words-same.mjs sizes` missed the 3 MB start-up load. In `work/CLEANUP.md`.
- The headers of `readingContentLoader.js` and `readingContentEager.js` still say nothing imports them. In `work/CLEANUP.md`.
- The container restarted once (out of memory, many agents' browsers). Nothing was lost but walks in flight.
