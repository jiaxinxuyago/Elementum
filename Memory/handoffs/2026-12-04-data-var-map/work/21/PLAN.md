# B26 plan, revised for the one content file

Revision of `work/18/PLAN.md` after Q33 to Q36, B28 (on main, `638b8755`) and B29 (`work/20/`, local commits in `scratchpad/wt20`, head c1030e4d, read there). The B25 audit (`work/18/AUDIT.md`, `audit.json`) stands: 122 (A), 81 (B), 82 (C), 0 (D), 8 planned. Read only on the repo.

## 1. The end state

- The station JSON and its md mirror stay the classified database, where words are written, polished and looked up (Q33).
- `Elementum_App/src/content/reading-content.json` is built from every station by `tools/build-reading-content.mjs`, never by hand. `npm run check` fails on any drift.
- Every screen gets its reading words through `src/content/readingContentLoader.js` with the B29 address `unit(variable, member, form, alternate, { sign, values, missing })`.
- No per-area generator, no generated module, no hand copy. The content modules that many files import (`pairs.js`, `k2.js`, `mergedReading.js`, `ladder.js`, `positions.js` and the rest) keep their export names for their consumers but hold no words: each builds its shape from the loader. That keeps every (B) batch to its own file and makes its proof an exact compare of the exports. A later tidy can inline them. They are not copies.

## 2. How the work is cut

- **L0** lays the rails once: the content file's own chunk, the eager slice, the size guard, the proof harness. No word moves.
- **S1 to S8** (station): each (C) variable gets its station JSON in the folder the audit named, `00_` folders included (Q34), and its md through the twin tool. Classical names: the station holds the display words, the engine and contract keep their keys (Q35). Each batch switches the map record of its own variables in `variables.json` from code to the station, so the tool takes their units into the content file. No app file changes.
- **R1 to R11** (content tables and resolvers): the (B) hand copies and the (A) generated modules give way to the loader, file by file. **E1, E2**: engine tables (display words only). **J1 to J4**: inline screen labels, last.
- **T** retires the six generators and their seven generated modules, last.
- No two batches touch the same app file or the same station file (checked by `work/21/scripts/plan21.py`: 0 clashes, every (B) and (C) variable switched, all 122 (A) variables moved). A variable whose words are copied in several app files is switched by each batch that owns one of those files, so it can appear in more than one batch.
- Shared generated files are rebuilt, not edited: `reading-content.json`, the eager slice, the map's generated outputs and the md mirrors. `variables.json` is hand kept, and each S batch edits only the records of its own variables. When two batches of one round merge, the second rebases, keeps the first's side of every generated file, and reruns the four map steps and `build-reading-content.mjs`. The output is deterministic, so the merge is exact.
- Tools are neither app nor station files. The three tools two batches touch (`vite.config.js`, `tools/export-reading-templates.mjs`, `package.json`) are touched by L0 and T only, which never run beside each other.

## 3. Loading the content file once at start

Today (`App.jsx:41` to `:57`, PERF-1): the shell and the eager screens (Welcome, the paywall `UpgradeModal`, `DayMasterChangeNote`) load first. `appCore.js` loads beside the first paint and statically pulls the 1.29 MB `content` chunk. Loading waits for appCore before the reveal, so no screen sees a half-loaded state.

The plan keeps that exactly:

1. `readingContentLoader.js` imports `reading-content.json` statically, as on main. L0 adds one rule to `manualChunks`: the JSON goes alone into a chunk named `reading-content`. Only the appCore graph and the lazy screens import the loader, so the browser fetches the chunk once, with appCore, and the PWA precaches it. The JSON is parsed once and frozen. `unit()` stays synchronous: every caller lives in a chunk that depends on the content chunk, so the words are there before any resolver runs.
2. The eager screens never import the loader, or the 1.5 MB chunk would join the first paint. They read `readingContentEager.js` over `reading-content.eager.json`, a slice the same tool writes from a short list kept in the tool: today only `STEM.archetype_name` (10 names, about 1 KB, for Welcome, the paywall and the Day Master change note). The same words stay in the main file, and `--check` proves the two equal. Same `unit()` API.
3. Guards: eslint `no-restricted-imports` stops an eager file from importing the loader, and the harness checks that the entry chunk and `index.html`'s modulepreload list name no reading-content chunk.
4. A native app bundles the same JSON (and the eager slice if it wants a fast first screen) and calls `createReadingContent(parsed)`.

## 4. Size, and the split decision

| | Raw on disk | As bundled | gzip |
|---|---|---|---|
| B29 file today (7,610 units, 194 variables) | 1.58 MB | about 1.46 MB (B28's measure) | 409 KB |
| Added by B26: the 6 code-sourced (B) variables (169 units) and the 82 (C) variables (898 units by the map, fewer as stored: the metric facts become about 40 frames) | about +0.12 MB (about 60 KB of words, about 60 bytes of address per unit) | about +0.10 MB | about +35 KB |
| **After B26** | **about 1.70 MB** | **about 1.56 MB** | **about 445 KB** |
| Growth: each year sign adds about 34 KB of present lines and 35 KB of lived lines (measured on 丙午, 丁未 and 乙巳) | about +70 KB a year | | |

The limit. Workbox skips a precache file over `maximumFileSizeToCacheInBytes`. Its default is 2 MiB, and this app sets 3 MiB (`vite.config.js:170`, since the main chunk passed 2 MB on 2026-11-14). The plan keeps every file under 2 MiB anyway.

Decision: **no split now.** One file of about 1.56 MB as bundled leaves about 0.5 MB under 2 MiB, about seven years of year lines. L0 adds a size guard to `build-reading-content.mjs --check`: it warns when the compact file passes 1.8 MB. At that point the tool splits off `tpl_year` (0.39 MB today, read only by `yearResolve.js`) into `reading-content.year.json`, in a chunk of its own. The loader hides the split: `createReadingContent` takes the parts and joins their `variables` (no variable sits in two parts), so `unit()` and every caller stay as they are. A native app passes both parts.

The cost while B26 runs: from the first batch that imports the loader (R1) until T, words ship twice, in the old `content` chunk and in the new one, about +400 KB gzip on a first load. Each adapter batch shrinks the old chunk. T ends it. That is a reason to keep rounds 4 to 12 close together.

## 5. The proof every batch gives

L0 builds `tools/qa-words-same.mjs`. For a list of variables it takes their pages from `variables.json` (`pages`) and how to open each page from `pages.json` (`reach`, `test`), walks every page at 390 x 844 as Free, Seeker and Advisor, on 22 invented charts plus the hour-unknown, balanced and year-switch cases (the signs 乙巳, 丙午, 丁未), with the clock frozen, on two builds: the live build (no VITE_DEVTOOLS) and the dev build (DP2). Invented charts only: never the real birth the rules name.

1. Text: the visible text of each page, aria-labels included (the relation row sits in aria-labels), byte for byte equal to main's.
2. Pixels: a screenshot of each page against main's. Before the batch, the same harness runs main against main on the same machine. That control gives the noise of each page. A batch passes when no page differs from main by more than its control.
3. Values: for an adapter, every export of the module deep-equal to main's (`JSON.stringify`). For an S batch, every new unit read back with `unit()` equal to the code words for every member.
4. Where it applies: the Mentor payload of `consultantPayload.js` for the 22 charts (R4, R5), the engine goldens `qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo` (E1, E2, R8, R10, T), `workers/push/almanacCopy.js` byte for byte (R10, T).
5. The gates of the rules: eslint 0 errors, `npm run check` exit 0, the four map steps (the third writes 0), `build-reading-content.mjs --check`, no DevBar, data-devbar or dataVarMap in the live build.

An S batch draws no new words on a screen, so its proof is items 3 and 5 and a dist compare: every file but the reading-content chunk (and the files that name its hash) byte for byte main's.

## 6. The rounds (two or three batches at a time)

Content tables first, inline labels last. A batch starts when every batch it needs is merged.

| Round | Batches | Why together |
|---|---|---|
| 1 | L0 | Rails, alone. |
| 2 | S1, S2, S3 | Station only, disjoint station files. |
| 3 | S4, S5, S6 | Station only. |
| 4 | S7, S8, R1 | Station only, and the first adapters (needs L0 only). |
| 5 | R2, R3, R11 | Adapters of whole modules, and the year lines (one helper). |
| 6 | R4, R5, R6 | Adapters that need S1 (and S4, S7 for R6). |
| 7 | R7, R9, R10 | Resolvers with (A) families of their own. |
| 8 | R8 | depthResolve.js: the largest and riskiest file, alone. |
| 9 | E1, E2 | Engine tables, display words only. |
| 10 | J1, J2 | Inline labels: reading and guidance screens. |
| 11 | J3, J4 | Inline labels: Almanac, compatibility, Codex, profile, hour finder. |
| 12 | T | Retirement, alone. |

## 7. The batches

| Batch | Round | What | (B)(C) variables | (A) variables | Station files | App files | Needs |
|---|---|---|---|---|---|---|---|
| L0 | 1 | Loading rails: own chunk, eager slice, proof harness | 0 | 0 | 0 | 2 | - |
| S1 | 2 | Member axes: FAMILY, ELEMENT, GOD keys, STEM element_intro | 12 | 0 | 4 | 0 | L0 |
| S2 | 2 | tpl_depth and tpl_chapters keys | 10 | 0 | 2 | 0 | L0 |
| S3 | 2 | tpl_domains, tpl_stars and tpl_year keys | 11 | 0 | 3 | 0 | L0 |
| S4 | 3 | tpl_almanac and tpl_compat keys, and the 5 code-sourced (B) records | 13 | 0 | 2 | 0 | L0 |
| S5 | 3 | New tpl_journey and tpl_hour_finder | 8 | 0 | 2 | 0 | L0 |
| S6 | 3 | 00_ station files, part 1 | 14 | 0 | 9 | 0 | L0 |
| S7 | 4 | 00_ station files, part 2 | 10 | 0 | 7 | 0 | L0 |
| S8 | 4 | 00_ station files, part 3 | 10 | 0 | 9 | 0 | L0 |
| R1 | 4 | Content modules that are whole station copies | 14 | 0 | 0 | 6 | L0 |
| R2 | 5 | mergedReading.js | 23 | 0 | 0 | 1 | L0 |
| R3 | 5 | ladder.js | 18 | 0 | 0 | 1 | L0 |
| R11 | 5 | yearResolve.js (the year lines) | 0 | 56 | 0 | 1 | L0 |
| R4 | 6 | k2, Day Master reading, faces, daily guidance | 9 | 0 | 0 | 4 | L0, S1 |
| R5 | 6 | archetypeSource and the two eager name copies | 7 | 0 | 0 | 3 | L0, S1 |
| R6 | 6 | positions and the element contract | 7 | 0 | 0 | 2 | L0, S1, S4, S7 |
| R7 | 7 | journeyData.js | 14 | 2 | 0 | 1 | L0, S1, S5 |
| R8 | 8 | depthResolve.js | 19 | 22 | 0 | 1 | L0, S1, S2, S3, S6, S7 |
| R9 | 7 | chaptersResolve and domainsResolve | 9 | 17 | 0 | 2 | L0, S1, S2, S3, S6, S7, S8 |
| R10 | 7 | almanacResolve.js | 4 | 25 | 0 | 1 | L0, S4, S6, S8 |
| E1 | 9 | Engine tables, Almanac side | 9 | 0 | 0 | 5 | S1, S6, S7, S8 |
| E2 | 9 | Engine tables, metrics and depth | 8 | 0 | 0 | 4 | S6, S7 |
| J1 | 10 | Reading screens (JSX) | 9 | 0 | 0 | 8 | S1, S3, S4, S5, S7, R8, R9 |
| J2 | 10 | Guidance screens (JSX) | 10 | 0 | 0 | 5 | S1, S2, S3, S7, S8 |
| J3 | 11 | Almanac screens (JSX) | 12 | 0 | 0 | 4 | S3, S4, S6, S7, S8 |
| J4 | 11 | Compatibility, Codex, profile, hour finder, chart card (JSX) | 13 | 0 | 0 | 6 | S4, S5, S6, S8 |
| T | 12 | Retire the six generators and their modules | 0 | 0 | 0 | 1 | every batch above |

Over the size of about 15: R2 `mergedReading.js` (23) and R3 `ladder.js` (18), plain transcriptions the export check maps today, and R8 `depthResolve.js` (19 and 22 (A) through one lookup helper). R11 (56) and R10 (25 and 4) count many (A) variables, but each is one family read through one helper. One file cannot be split between batches.

### L0 · Loading rails: own chunk, eager slice, proof harness (round 1)


App files: `Elementum_App/src/content/readingContentEager.js (new)`, `Elementum_App/src/content/reading-content.eager.json (new, generated)`.

Tools and map: `vite.config.js (manualChunks: reading-content.json alone in a chunk named reading-content)`, `tools/build-reading-content.mjs (writes the eager slice, and a size guard in --check)`, `tools/export-reading-templates.mjs (a twin screen that reads the loader counts as in step)`, `tools/qa-words-same.mjs (new: the proof harness)`, `eslint.config.js (no-restricted-imports: no eager file imports readingContentLoader.js)`.

How: See section 3 and 4. No screen reads the loader yet.

Proof: The dist is byte for byte main's (nothing imports the loader, the eager slice or the new chunk rule yet). The harness run main against main gives the control noise per route, kept in the notes for every later batch.

### S1 · Member axes: FAMILY, ELEMENT, GOD keys, STEM element_intro (round 2)

(B) and (C) variables: `code.journeyData.REL_HEAD_FALLBACK`, `code.dailyGuidance.RELATIONS`, `code.k2.K2_FUNCTIONS`, `code.EnergyJourney.RelationMark`, `code.chaptersResolve.FN_WORD`, `code.depthResolve.FAMILY_NOUN`, `code.journeyData.EL_HZ`, `code.archetypeSchema.ELEMENTS`, `code.dailyGuidance.ELEMENT_HOURS`, `code.depthResolve.GLOSS`, `code.facesContent.PERSONA_READING`, `code.archetypeSource.STEM_CARD_DATA.elementIntro`.

Station files: `Reading/Database/templates/by_axis/json/FAMILY/{core,drive,duty,root,voice}.json`, `Reading/Database/templates/by_axis/json/ELEMENT/{wood,fire,earth,metal,water}.json`, `Reading/Database/templates/by_axis/json/GOD/*.json (10)`, `Reading/Database/templates/by_axis/json/STEM/*.json (10, element_intro only)`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: STEM element_intro is the live copy of `__ore.elementIntro` (the ore stays). FAMILY, ELEMENT, GOD take one new key in each member file.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S2 · tpl_depth and tpl_chapters keys (round 2)

(B) and (C) variables: `code.depthResolve.stars_claim`, `code.depthResolve.rescue_label`, `code.depthResolve.missing_label`, `code.depthResolve.shareWords`, `code.depthResolve.WHEN`, `code.chaptersResolve.claim`, `code.chaptersResolve.decade_label`, `code.ChaptersViews.year_head`, `code.ChaptersViews.years_lock`, `code.chaptersResolve.brings`.

Station files: `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_depth.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S3 · tpl_domains, tpl_stars and tpl_year keys (round 2)

(B) and (C) variables: `code.DomainsViews.claim`, `code.depthResolve.domain_intro`, `code.DepthViews.seatHead`, `code.depthResolve.seat_meta`, `code.depthResolve.gap_label`, `code.depthResolve.period_label`, `code.domainsResolve.notes`, `code.DepthViews.domain_frames`, `code.depthResolve.star_where`, `code.DepthViews.stars_years_lock`, `code.AlmanacYearB2.lock_whole_year`.

Station files: `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_domains.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: The year tool gates every tpl_year unit by voice (REA_20 section 6): run its --gate on the lock line first. If the gate refuses an interface line, the line goes to tpl_almanac in S4 instead, which the director rules before S3 starts.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S4 · tpl_almanac and tpl_compat keys, and the 5 code-sourced (B) records (round 3)

(B) and (C) variables: `code.AlmanacDayB1.condition_head`, `code.almanacResolve.landing_clause`, `code.AlmanacViews.also_touched`, `code.AlmanacMonthB1.landHead`, `code.AlmanacViews.season_month_line`, `code.AlmanacDayB1.void_line`, `code.almanacResolve.ahead`, `code.CompatB1.measuresHead`, `POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`, `tpl_hour_chip · pattern`, `tpl_relation_row · pattern`.

Station files: `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_compat.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: New tpl_almanac keys must not start with "TEMPLATED tpl_almanac · head." or "PUSH · " (build-push-copy picks those up for the push worker). The 5 (B) variables whose map source is code (POSITION.term, term_zh, slot_zh, tpl_hour_chip, tpl_relation_row) change only their record in variables.json: their station files already hold the live words (B28 part 5), so no station file is touched.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S5 · New tpl_journey and tpl_hour_finder (round 3)

(B) and (C) variables: `code.journeyData.words_sheet`, `code.RunSequence.body_mind_line`, `code.journeyData.mechTitle`, `code.V5Views.AcrossChart`, `code.JourneyStage.v5Next`, `code.ChartResonanceScreen.ROUNDS`, `code.ChartResonanceScreen.confNote`, `code.ChartResonanceScreen.result_templates`.

Station files: `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_journey.json (new)`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_hour_finder.json (new)`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S6 · 00_ station files, part 1 (round 3)

(B) and (C) variables: `code.CodexScreen.ENTRIES`, `code.CodexScreen.ref`, `code.AlmanacViews.CODEX_NOTE`, `code.depthResolve.STAR_GLOSS`, `code.stars.STARS`, `code.dayMetrics.STAGE_EN`, `code.dayMetrics.facts`, `code.dayMetrics.labels`, `code.compatMetrics.facts`, `code.compatMetrics.labels`, `code.CompatB1.WHERE`, `code.almanacResolve.LIFT_WORD`, `code.compatMetrics.TIE_WORD`, `code.MetricBars.stand_words`.

Station files: `Reading/Database/templates/by_axis/json/00_NAMED/CODEX_ENTRY/codex.json`, `Reading/Database/templates/by_axis/json/00_NAMED/STAR/stars.json`, `Reading/Database/templates/by_axis/json/00_NAMED/LIFE_STAGE/life_stages.json`, `Reading/Database/templates/by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, `Reading/Database/templates/by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, `Reading/Database/templates/by_axis/json/00_NAMED/THREAD_STAND/thread_stands.json`, `Reading/Database/templates/by_axis/json/00_NAMED/LIFT/lifts.json`, `Reading/Database/templates/by_axis/json/00_NAMED/TIE/ties.json`, `Reading/Database/templates/by_axis/json/00_NAMED/LEVEL/levels.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: The day and pair measure frames go into the existing `day_measures.json` and `pair_measures.json` (B27 made them for the MEASURES slots), beside `__to_write`. The station holds the frames with their {slots}, not the 142 and 53 sentences.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S7 · 00_ station files, part 2 (round 4)

(B) and (C) variables: `code.chartDepth.STRUCTURE_NAME`, `code.positions.GATES`, `code.MergedViews.pillOf`, `code.AlmanacViews.energy_row`, `code.positions.DOMAIN_TAXONOMY`, `code.domainsResolve.OWN`, `code.depthResolve.statusLabel`, `code.depthResolve.need_label`, `code.depthResolve.bond_label`, `code.BlueprintFigures.TIE_ZH`.

Station files: `Reading/Database/templates/by_axis/json/00_NAMED/STRUCTURE/structures.json`, `Reading/Database/templates/by_axis/json/00_NAMED/GATE/gates.json`, `Reading/Database/templates/by_axis/json/00_NAMED/POLE/poles.json`, `Reading/Database/templates/by_axis/json/00_NAMED/DOMAIN/domains.json`, `Reading/Database/templates/by_axis/json/00_NAMED/STRUCTURE_STATUS/structure_status.json`, `Reading/Database/templates/by_axis/json/00_NAMED/SHOWN/shown.json`, `Reading/Database/templates/by_axis/json/00_NAMED/BOND/bonds.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: Q35: the structure names, element and domain names keep their keys in the engine and contract, the station holds the display words only.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### S8 · 00_ station files, part 3 (round 4)

(B) and (C) variables: `code.chaptersResolve.LAND_VERB`, `code.almanac.BOND_KIND`, `code.almanac.RARITY`, `code.CompatB1.TIE`, `code.yearSign.YEAR_ANIMAL`, `code.AlmanacViews.CUE`, `code.yearReactions.REACTION_ID`, `code.heluo.GRID`, `code.ProfileScreen.energy_current`, `code.ChartResonanceScreen.HOURS`.

Station files: `Reading/Database/templates/by_axis/json/00_NAMED/EVENT_KIND/event_kinds.json`, `Reading/Database/templates/by_axis/json/00_NAMED/LEAD_KIND/lead_kinds.json`, `Reading/Database/templates/by_axis/json/00_NAMED/PAIR_RELATION/pair_relations.json`, `Reading/Database/templates/by_axis/json/00_NAMED/ANIMAL/animals.json`, `Reading/Database/templates/by_axis/json/00_NAMED/DOMAIN_STATE/domain_states.json`, `Reading/Database/templates/by_axis/json/00_NAMED/YEAR_REACTION/year_reactions.json`, `Reading/Database/templates/by_axis/json/00_NAMED/HEXAGRAM/hexagrams.json`, `Reading/Database/templates/by_axis/json/00_NAMED/POLARITY/polarities.json`, `Reading/Database/templates/by_axis/json/00_NAMED/BRANCH/branches.json`.

Tools and map: `Reading/Database/datamap/variables.json (only the records of its own variables)`.

Needs: L0.

How: Q35: BOND_KIND, REACTION_ID and the 64 hexagram names keep their keys in the engine, the station holds the display words only.

Proof: Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main's, and that chunk differs only by the new units (no screen reads them yet).

### R1 · Content modules that are whole station copies (round 4)

(B) and (C) variables: `ELEMENT_PAIR.mechanism`, `ELEMENT_PAIR.function`, `ELEMENT_PAIR.cta_verdict`, `ELEMENT_PAIR.carry`, `ELEMENT_PAIR.carry_yin`, `ELEMENT_PAIR.mechanism_yin`, `FUNCTION_METRICS.bars`, `GOD.persona_name`, `TG_PATTERN.name_zh`, `TG_PATTERN.name_en`, `TG_PATTERN.fused_line`, `STEM_BAND.yourNature_desc`, `tpl_compat · pairs`, `tpl_compat · teaser`.

App files: `Elementum_App/src/content/pairs.js`, `Elementum_App/src/content/metrics.js`, `Elementum_App/src/content/tgNames.js`, `Elementum_App/src/content/tgPatterns.js`, `Elementum_App/src/content/stemVariants.js`, `Elementum_App/src/content/compatContent.js`.

Needs: L0.

How: Each module keeps its export names and shapes, built from the loader instead of typed words (an adapter that holds no words). Its consumers, owned by other batches, do not change.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R2 · mergedReading.js (round 5)

(B) and (C) variables: `CONDITION.run_line`, `CONDITION.run_short`, `CONDITION.run_headline`, `ELEMENT_PAIR.head`, `ELEMENT_PAIR.head_yin`, `ELEMENT_PAIR.story`, `ELEMENT_PAIR.story_yin`, `tpl_codex_tests · score`, `tpl_codex_tests · reason`, `tpl_codex_tests · season`, `tpl_codex_tests · root`, `tpl_codex_tests · allies`, `tpl_cycle_line · relation_labels`, `tpl_now_line · fn_clause`, `tpl_now_line · core`, `tpl_now_line · volume_clause`, `tpl_rx_ribbon · pattern`, `tpl_rx_ribbon · clauses`, `tpl_type · name`, `tpl_type · pattern`, `tpl_type · mode`, `tpl_type · needs`, `tpl_type · circle`.

App files: `Elementum_App/src/content/mergedReading.js`.

Needs: L0.

How: Adapter, as R1. 23 variables in one file: a transcription the export check already maps field by field.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R3 · ladder.js (round 5)

(B) and (C) variables: `STEM.ladder`, `tpl_ladder · naming_footnote`, `tpl_ladder · model_heading`, `tpl_ladder · model_close`, `tpl_ladder · element_heading`, `tpl_ladder · function_plain`, `tpl_ladder · function_short`, `tpl_ladder · nature_pair`, `tpl_ladder · in_you`, `tpl_ladder · notice`, `tpl_ladder · try`, `tpl_ladder · condition`, `tpl_ladder · mode_plain`, `tpl_ladder · need_phrase`, `tpl_ladder · circle_close`, `tpl_ladder · need_pattern`, `tpl_ladder · bridge`, `tpl_ladder · try_bridged`.

App files: `Elementum_App/src/content/ladder.js`.

Needs: L0.

How: Adapter, as R1. LADDER_NOTICE_BAND and LADDER_TRY_POLE are logic and stay. 18 variables in one file.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R11 · yearResolve.js (the year lines) (round 5)


(A) variables, 56: `tpl_year · animal`, `tpl_year · closing`, `tpl_year · domain`, `tpl_year · feel`, `tpl_year · hex`, `tpl_year · hex.none`, `tpl_year · hexname`, `tpl_year · land`, `tpl_year · lived.animal`, `tpl_year · lived.closing`, `tpl_year · lived.domain`, `tpl_year · lived.feel`, `tpl_year · lived.land`, `tpl_year · lived.lunar`, `tpl_year · lived.makeup`, `tpl_year · lived.mantra`, `tpl_year · lived.meet`, `tpl_year · lived.react`, `tpl_year · lived.seasons`, `tpl_year · lived.star`, `tpl_year · lived.title.feel`, `tpl_year · lived.title.mantra`, `tpl_year · lived.title.meet`, `tpl_year · lived.title.react`, `tpl_year · lived.title.seasons`, `tpl_year · lived.title.star`, `tpl_year · lived.title.turn`, `tpl_year · lived.title.world`, `tpl_year · lived.turn`, `tpl_year · lived.world`, `tpl_year · lived.worldname`, `tpl_year · lunar`, `tpl_year · makeup`, `tpl_year · mantra`, `tpl_year · meet`, `tpl_year · react`, `tpl_year · seasons`, `tpl_year · star`, `tpl_year · tease`, `tpl_year · title.animal`, `tpl_year · title.domain`, `tpl_year · title.feel`, `tpl_year · title.hex`, `tpl_year · title.hexline`, `tpl_year · title.land`, `tpl_year · title.makeup`, `tpl_year · title.mantra`, `tpl_year · title.meet`, `tpl_year · title.react`, `tpl_year · title.seasons`, `tpl_year · title.star`, `tpl_year · title.turn`, `tpl_year · title.world`, `tpl_year · turn`, `tpl_year · world`, `tpl_year · worldname`.

App files: `Elementum_App/src/components/dashboard/almanac/yearResolve.js`.

Needs: L0.

How: The resolver's one lookup of YEAR_UNITS by station key becomes `unit(variable, member, form, alternate, { sign })`. One helper, 56 variables of one family.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R4 · k2, Day Master reading, faces, daily guidance (round 6)

(B) and (C) variables: `ELEMENT_GOD.adj_chips`, `ELEMENT_GOD.fn_reading`, `ELEMENT_GOD.edge`, `code.k2.K2_FUNCTIONS`, `STEM.dm_claims`, `STEM.dm_mechanism`, `code.facesContent.PERSONA_READING`, `code.dailyGuidance.RELATIONS`, `code.dailyGuidance.ELEMENT_HOURS`.

App files: `Elementum_App/src/content/k2.js`, `Elementum_App/src/content/reading/readingContent.js`, `Elementum_App/src/content/reading/facesContent.js`, `Elementum_App/src/content/dailyGuidance.js`.

Needs: L0, S1.

How: Adapters. The tables of these modules that the map retired (FACE_CARD, ENERGY_CONTENT, GOD_DOMAINS and the like) stay as they are: they are not reading variables of the map.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### R5 · archetypeSource and the two eager name copies (round 6)

(B) and (C) variables: `STEM.archetype_name`, `STEM.manifesto`, `STEM.inscription`, `STEM.stem_keywords`, `STEM.yourNature_desc`, `STEM.dm_overview`, `code.archetypeSource.STEM_CARD_DATA.elementIntro`.

App files: `Elementum_App/src/content/archetypeSource.js`, `Elementum_App/src/components/onboarding/WelcomeScreen.jsx`, `Elementum_App/src/components/dashboard/UpgradeModal.jsx`.

Needs: L0, S1.

How: archetypeSource.js builds the six STEM fields and elementIntro from the loader. WelcomeScreen and UpgradeModal are eager (App.jsx:16, :32): they read the ten names from `readingContentEager.js`, never the loader, so Welcome does not wait on the content chunk (PERF-1). The header of archetypeSource names an HTML copy kept as a second editing surface: say whether it is still used.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### R6 · positions and the element contract (round 6)

(B) and (C) variables: `POSITION.domains`, `POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`, `code.positions.GATES`, `code.positions.DOMAIN_TAXONOMY`, `code.archetypeSchema.ELEMENTS`.

App files: `Elementum_App/src/content/positions.js`, `Elementum_App/src/contract/archetypeSchema.js`.

Needs: L0, S1, S4, S7.

How: POSITION_READINGS domains and the 70 seat names from the loader. GATES, CHAPTERS, DOMAIN_TAXONOMY, ELEMENTS: Q35, the keys stay in code, the printed words come from the loader.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R7 · journeyData.js (round 7)

(B) and (C) variables: `CONDITION.term`, `CONDITION.defline`, `CONDITION.fold_verdict`, `CONDITION.reading`, `CONDITION.appr_tail`, `REMEDY.term`, `GOD.adj_catalyst`, `GOD.adj_friction`, `code.journeyData.REL_HEAD_FALLBACK`, `code.journeyData.words_sheet`, `code.journeyData.EL_HZ`, `code.journeyData.mechTitle`, `code.archetypeSchema.ELEMENTS`, `code.k2.K2_FUNCTIONS`.

(A) variables, 2: `STEM.gifts`, `STEM.shadows`.

App files: `Elementum_App/src/components/journey/journeyData.js`.

Needs: L0, S1, S5.

How: The CONDITION and GOD tables, the glossary, mechTitle and the names read the loader. DM_POOLS (STEM gifts and shadows, class A) is read through the loader too, so dmPools.js has no reader left.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R8 · depthResolve.js (round 8)

(B) and (C) variables: `code.depthResolve.GLOSS`, `code.depthResolve.STAR_GLOSS`, `code.depthResolve.stars_claim`, `code.depthResolve.statusLabel`, `code.depthResolve.rescue_label`, `code.depthResolve.missing_label`, `code.depthResolve.need_label`, `code.depthResolve.bond_label`, `code.depthResolve.domain_intro`, `code.depthResolve.seat_meta`, `code.depthResolve.gap_label`, `code.depthResolve.period_label`, `code.depthResolve.star_where`, `code.depthResolve.FAMILY_NOUN`, `code.depthResolve.shareWords`, `code.depthResolve.WHEN`, `code.positions.GATES`, `code.stars.STARS`, `code.archetypeSchema.ELEMENTS`.

(A) variables, 22: `tpl_depth · GOD · missing`, `tpl_depth · GOD · season_need`, `tpl_depth · GOD · seen`, `tpl_depth · GOD · year_domain`, `tpl_depth · SEASON · reading`, `tpl_depth · STRUCTURE · reading`, `tpl_depth · STRUCTURE · status`, `tpl_depth · TEMPLATED · bond`, `tpl_depth · TEMPLATED · bond.none_hard`, `tpl_depth · TEMPLATED · bridge`, `tpl_depth · TEMPLATED · rescue`, `tpl_depth · TEMPLATED · seat`, `tpl_depth · TEMPLATED · seen`, `tpl_depth · TEMPLATED · strongest`, `tpl_depth · TEMPLATED · structure_rule`, `tpl_depth · TEMPLATED · year_bond`, `tpl_depth · TG_PATTERN · blueprint_line`, `tpl_stars · STAR · arriving`, `tpl_stars · STAR · line`, `tpl_stars · STAR · reading`, `tpl_stars · TEMPLATED · star_void`, `tpl_stars · TEMPLATED · star_void.own`.

App files: `Elementum_App/src/components/reading/depthResolve.js`.

Needs: L0, S1, S2, S3, S6, S7.

How: The resolver's `unit(key, draft)` and `fill()` helpers move from DEPTH_UNITS and STAR_UNITS to the map address. resolveDomainView reads the domains words from the loader, not the DOMAINS_CONTENT it is passed. The fallback rule the B29 check names: a STRUCTURE status note is the path member, else the `|-` member. 19 (B)(C) variables and 22 (A) in one file: the riskiest batch, alone in its wave.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### R9 · chaptersResolve and domainsResolve (round 7)

(B) and (C) variables: `code.chaptersResolve.claim`, `code.chaptersResolve.FN_WORD`, `code.chaptersResolve.decade_label`, `code.chaptersResolve.LAND_VERB`, `code.chaptersResolve.brings`, `code.almanacResolve.LIFT_WORD`, `code.positions.GATES`, `code.domainsResolve.notes`, `code.domainsResolve.OWN`.

(A) variables, 17: `tpl_chapters · ENERGY · chapter`, `tpl_chapters · ENERGY · chapter_domain`, `tpl_chapters · ENERGY · chapter_manual`, `tpl_chapters · ENERGY · decade`, `tpl_chapters · ENERGY · favours`, `tpl_chapters · ENERGY · year`, `tpl_chapters · TEMPLATED · land`, `tpl_chapters · TEMPLATED · ground`, `GOD.decade_lines`, `POSITION.domain_climb`, `TG_PATTERN.domain_lines`, `tpl_domains · domain_gaps`, `tpl_domains · domain_unruled`, `tpl_domains · domain_unruled_headline`, `tpl_domains · domain_waiting`, `tpl_domains · domain_waiting_headline`, `tpl_domains · domain_note`.

App files: `Elementum_App/src/components/reading/chaptersResolve.js`, `Elementum_App/src/components/reading/domainsResolve.js`.

Needs: L0, S1, S2, S3, S6, S7, S8.

How: Life Chapters reads its units and the shared Almanac landing lines through the loader (`{ missing: 'empty' }`, as today). domainsResolve reads the domains words from the loader, not the DOMAINS_CONTENT it is passed.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### R10 · almanacResolve.js (round 7)

(B) and (C) variables: `code.almanacResolve.LIFT_WORD`, `code.almanacResolve.landing_clause`, `code.almanacResolve.ahead`, `code.chaptersResolve.LAND_VERB`.

(A) variables, 25: `tpl_almanac · ENERGY · day`, `tpl_almanac · ENERGY · month`, `tpl_almanac · ENERGY · year`, `tpl_almanac · GOD · favours`, `tpl_almanac · PUSH · clash`, `tpl_almanac · PUSH · mark`, `tpl_almanac · PUSH · punish`, `tpl_almanac · PUSH · return`, `tpl_almanac · PUSH · turned`, `tpl_almanac · STAR · day`, `tpl_almanac · TEMPLATED · echo`, `tpl_almanac · TEMPLATED · favours_land`, `tpl_almanac · TEMPLATED · ground`, `tpl_almanac · TEMPLATED · head.energy`, `tpl_almanac · TEMPLATED · head.lead`, `tpl_almanac · TEMPLATED · land`, `tpl_almanac · TEMPLATED · land.void`, `tpl_almanac · TEMPLATED · land.quiet`, `tpl_almanac · TEMPLATED · mark`, `tpl_almanac · TEMPLATED · pillar`, `tpl_almanac · TEMPLATED · rule`, `tpl_almanac · TEMPLATED · rule.even`, `tpl_almanac · GOD · month_line`, `tpl_almanac · ENERGY · day_portrait`, `tpl_almanac · ENERGY · month_portrait`.

App files: `Elementum_App/src/components/dashboard/almanac/almanacResolve.js`.

Needs: L0, S4, S6, S8.

How: ALMANAC_UNITS, and the DEPTH_UNITS and chapter units it borrows, read through the loader. The push worker copy is untouched (it is built from almanac.js until T).

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### E1 · Engine tables, Almanac side (round 9)

(B) and (C) variables: `code.almanac.BOND_KIND`, `code.almanac.RARITY`, `code.positions.GATES`, `code.k2.K2_FUNCTIONS`, `code.positions.DOMAIN_TAXONOMY`, `code.yearSign.YEAR_ANIMAL`, `code.yearReactions.REACTION_ID`, `code.heluo.GRID`, `code.archetypeSchema.ELEMENTS`.

App files: `Elementum_App/src/engine/almanac/index.js`, `Elementum_App/src/engine/almanac/yearSign.js`, `Elementum_App/src/engine/almanac/yearReactions.js`, `Elementum_App/src/engine/almanac/heluo.js`, `Elementum_App/src/engine/calculator.js`.

Needs: S1, S6, S7, S8.

How: Q35: every key, id and comparison stays in the engine. Only the printed words come from the loader. The engine is imported by the tools too: the loader is plain JS, so they keep working.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### E2 · Engine tables, metrics and depth (round 9)

(B) and (C) variables: `code.dayMetrics.STAGE_EN`, `code.dayMetrics.facts`, `code.dayMetrics.labels`, `code.compatMetrics.facts`, `code.compatMetrics.labels`, `code.compatMetrics.TIE_WORD`, `code.chartDepth.STRUCTURE_NAME`, `code.stars.STARS`.

App files: `Elementum_App/src/engine/dayMetrics.js`, `Elementum_App/src/engine/compatMetrics.js`, `Elementum_App/src/engine/depth/chartDepth.js`, `Elementum_App/src/engine/depth/stars.js`.

Needs: S6, S7.

How: Q35: every key, id and comparison stays in the engine. Only the printed words come from the loader. The engine is imported by the tools too: the loader is plain JS, so they keep working.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds, and item 4.

### J1 · Reading screens (JSX) (round 10)

(B) and (C) variables: `code.MergedViews.pillOf`, `tpl_relation_row · pattern`, `code.DomainsViews.claim`, `code.JourneyStage.v5Next`, `code.RunSequence.body_mind_line`, `code.journeyData.EL_HZ`, `code.EnergyJourney.RelationMark`, `code.archetypeSchema.ELEMENTS`, `code.V5Views.AcrossChart`.

App files: `Elementum_App/src/components/journey/MergedViews.jsx`, `Elementum_App/src/components/journey/WheelMotion.jsx`, `Elementum_App/src/components/journey/JourneyStage.jsx`, `Elementum_App/src/components/journey/RunSequence.jsx`, `Elementum_App/src/components/journey/EnergyJourney.jsx`, `Elementum_App/src/components/journey/LadderViews.jsx`, `Elementum_App/src/components/journey/FunctionReading.jsx`, `Elementum_App/src/components/journey/V5Views.jsx`.

Needs: S1, S3, S4, S5, S7, R8, R9.

How: Each literal becomes a loader call and a fill. JourneyStage stops importing domains.js (R8 and R9 no longer read what it passes).

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### J2 · Guidance screens (JSX) (round 10)

(B) and (C) variables: `code.DepthViews.seatHead`, `code.DepthViews.domain_frames`, `code.DepthViews.stars_years_lock`, `code.positions.GATES`, `code.AlmanacViews.CUE`, `code.DomainsViews.claim`, `code.ChaptersViews.year_head`, `code.ChaptersViews.years_lock`, `code.BlueprintFigures.TIE_ZH`, `code.archetypeSchema.ELEMENTS`.

App files: `Elementum_App/src/components/journey/DepthViews.jsx`, `Elementum_App/src/components/journey/DomainsViews.jsx`, `Elementum_App/src/components/journey/ChaptersViews.jsx`, `Elementum_App/src/components/journey/GuidanceHub.jsx`, `Elementum_App/src/components/journey/BlueprintFigures.jsx`.

Needs: S1, S2, S3, S7, S8.

How: Each literal becomes a loader call and a fill.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### J3 · Almanac screens (JSX) (round 11)

(B) and (C) variables: `code.AlmanacViews.CODEX_NOTE`, `code.AlmanacViews.energy_row`, `code.AlmanacViews.also_touched`, `code.AlmanacViews.season_month_line`, `code.AlmanacViews.CUE`, `code.yearSign.YEAR_ANIMAL`, `code.AlmanacDayB1.condition_head`, `code.AlmanacDayB1.void_line`, `code.MetricBars.stand_words`, `code.AlmanacMonthB1.landHead`, `code.AlmanacYearB2.lock_whole_year`, `tpl_relation_row · pattern`.

App files: `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx`.

Needs: S3, S4, S6, S7, S8.

How: Each literal becomes a loader call and a fill. Most Almanac pages are dev only (ALMANAC_LIVE): the proof names which lines reach elementum.life.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### J4 · Compatibility, Codex, profile, hour finder, chart card (JSX) (round 11)

(B) and (C) variables: `code.CompatB1.WHERE`, `code.CompatB1.TIE`, `code.CompatB1.measuresHead`, `code.MetricBars.stand_words`, `tpl_type · circle`, `code.CodexScreen.ENTRIES`, `code.CodexScreen.ref`, `code.ProfileScreen.energy_current`, `code.ChartResonanceScreen.HOURS`, `code.ChartResonanceScreen.ROUNDS`, `code.ChartResonanceScreen.confNote`, `code.ChartResonanceScreen.result_templates`, `tpl_hour_chip · pattern`.

App files: `Elementum_App/src/components/dashboard/tabs/CompatB1.jsx`, `Elementum_App/src/components/journey/MetricBars.jsx`, `Elementum_App/src/components/dashboard/CodexScreen.jsx`, `Elementum_App/src/components/dashboard/tabs/ProfileScreen.jsx`, `Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx`, `Elementum_App/src/components/reading/ReadingPillarChartCard.jsx`.

Needs: S4, S5, S6, S8.

How: Each literal becomes a loader call and a fill. The Codex h1 keeps its line break at the same space.

Proof: section 5, items 1, 2, 3 and 5 on every page its variables draw, as Free, Seeker and Advisor, live and dev builds.

### T · Retire the six generators and their modules (round 12)


App files: `Elementum_App/src/content/almanac.js, depth.js, depthChaptersEnergy.js, depthStars.js, year.js, domains.js, dmPools.js (deleted, kept in git history)`.

Tools and map: `tools/build-domains-content.mjs (deleted: it holds nothing but the transcription)`, `tools/build-dm-pools.mjs (deleted: nothing else)`, `tools/build-almanac-content.mjs, build-depth-content.mjs, build-stars-content.mjs, build-chapters-content.mjs (transcription and --check removed, then moved whole to tools/obsolete/: they still hold --adopt, and chapters --polish and --fix, for the record)`, `tools/build-year-content.mjs (stays live: transcription removed, --gate and --adopt kept, --check gates the station by voice only, for the 丙午 lived lines due by 4 February 2027)`, `tools/build-push-copy.mjs (reads the content file through createReadingContent, same picks)`, `tools/export-reading-templates.mjs (to tools/obsolete/: every table it compared is an adapter over the file, and build-reading-content --check guards drift)`, `tools/qa-depth-golden.mjs, qa-year-coverage.mjs, qa-domains-coverage.mjs, qa-domains-shape.mjs, qa-reading-coverage.mjs, qa-measures-spread.mjs, qa-data-var-map.mjs, datamap/members.mjs (read the loader)`, `package.json (the check line loses the five --check calls and the export check)`, `vite.config.js (the content chunk regex loses the deleted names)`, `Reading/Database/datamap/FOUND_ON_THE_WAY.md (close the "typed twice" rows)`.

Needs: every batch above.

How: Nothing reads the seven modules any more (grep in src, tools, workers and ComparativeAnalysis/Prompts outside out/ gives 0).

Proof: `workers/push/almanacCopy.js` byte for byte the same after build-push-copy (so the worker needs no deploy). The goldens give the same output through the loader. The full harness (every route, three tiers, both builds) against main.

## 8. The (A) variables and the six generators

Where each (A) family moves (its resolver batch): `tpl_year` 56 in R11, `tpl_almanac` 25 in R10, `tpl_depth` 17 and `tpl_stars` 5 in R8, `tpl_chapters` 8 and the domains family 9 (`tpl_domains`, `GOD.decade_lines`, `POSITION.domain_climb`, `TG_PATTERN.domain_lines`) in R9 (and R8 for the domain page view), `STEM.gifts` and `STEM.shadows` 2 in R7. Before T, the old modules stay on disk and in `npm run check`, so a batch can be reverted alone.

In T:

| Tool | What it holds besides the transcription | Fate |
|---|---|---|
| `build-domains-content.mjs` | nothing (write and --check) | deleted, kept in git history |
| `build-dm-pools.mjs` | nothing (write and --check) | deleted, kept in git history |
| `build-almanac-content.mjs` | --adopt (gate a handoff, adopt units with provenance into the station), and it calls build-push-copy | transcription and --check removed, the file moved to `tools/obsolete/` |
| `build-depth-content.mjs` | --adopt | moved to `tools/obsolete/` |
| `build-stars-content.mjs` | --adopt, kept.json polish | moved to `tools/obsolete/` |
| `build-chapters-content.mjs` | --adopt, --polish, --fix, --retire | moved to `tools/obsolete/` |
| `build-year-content.mjs` | --gate (the REA_20 voice law, in `npm run check`), --adopt | stays live: transcription removed, `--check` gates the station by voice only. The year writers need it for the 丙午 lived lines due by 4 February 2027 |

Generated modules deleted in T: `src/content/almanac.js`, `depth.js`, `depthChaptersEnergy.js`, `depthStars.js`, `year.js`, `domains.js`, `dmPools.js`. `build-push-copy.mjs` reads the content file instead of `almanac.js`, and `workers/push/almanacCopy.js` must come out byte for byte the same, so the worker needs no deploy. `export-reading-templates.mjs` goes to `tools/obsolete/`: every table it compared is then an adapter over the file, and the content check guards drift. The qa tools that import the modules read the loader.

## 9. Open points for the director

1. The adapters (section 1). If every consumer must call `unit()` itself, the R1 to R6 work moves into the consumers' batches (R7 to J4) and those batches grow. The proof gets weaker: a screen compare instead of an exact compare of exports.
2. `code.AlmanacYearB2.lock_whole_year` in `tpl_year`: the year voice gate can refuse an interface line. Fallback named in S3.
3. B29 check should fix S1: 216 units no reader reaches carry their key spelling as member. No batch lists `members()` of those variables for display. R8 uses the rule the check names (path member, else the `|-` member).
4. The (B) variable `code.archetypeSource.STEM_CARD_DATA.elementIntro` and the other Mentor-only words prove by the Mentor payload, not a screen.

## 10. The director's amendments (9 December 2026)

- J4 also switches `OnboardingSteps.jsx`, `CompatFriendSteps.jsx` and `CompatFriendB1.jsx`: each prints the two words of `energy_current` ("Forward / Yang", "Inward / Yin") as choice labels. Its lock waits on them (round 4 check, should fix 6).
- Every J batch also moves the words listed under "For the J batches" in `work/24/R2/SUMMARY.md` and in the SUMMARY.md of S4, S5, S6, S7 and S8: words found only in code that the map never counted. Each gets a variable in the map, a station key, and its screen reads the content file.
- `lock_whole_year` moved from S3 to S4 (the year voice gate refused it in tpl_year).

## 11. The faster rewiring (owner Q42, 9 December 2026)

The 18 small batches left are run as six larger ones by app area. No two share an app file (the small batches never did).

| G batch | Small batches | Area | Wave |
|---|---|---|---|
| G1 | R1, R2, R3, R4, R5 | Reading content modules: the whole station copies, mergedReading, ladder, k2, the Day Master reading, faces, daily guidance, archetypeSource and the two early name copies | 1 |
| G2 | R6, R7, R8, R9 | Positions and the element contract, journeyData, depthResolve, chaptersResolve, domainsResolve | 1 |
| G3 | R10, R11, E1, J3 | The Almanac whole: almanacResolve, yearResolve, the engine's Almanac tables, the Almanac screens | 1 |
| G4 | E2, J4 | Engine tables of metrics and depth, and Compatibility, Codex, profile, hour finder, chart card, onboarding and the friend forms | 2 |
| G5 | J1, J2 | Reading screens and Guidance screens (after G2) | 2 |
| G6 | T, and `work/CLEANUP.md` | Retire the six generators and their modules, then the saved minor notes | 3 |

One checker a wave, on the merged stack. Then B31, the full QA sweep against the baseline, and the deletions (owner Q39, Q40).
