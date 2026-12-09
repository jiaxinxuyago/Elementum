# B26 G3 summary: the Almanac whole (R10, R11, E1, J3)

Builder of batch G3, 9 December 2026. Worktree `scratchpad/wtG3`, five local commits on `29903c08` (L0), not pushed: `95171242` (part 1, the switch), `4ea73a3a` (part 2, the J list words), `f0af7dc8` (part 3, the relation row), `b16c6a7e` (part 4, the map's count proofs), `86bd90f6` (part 5, one comment). Ledger: `PROGRESS.md`. Evidence: `scripts/` and the `.out.txt` and `.log` files beside this one.

## What is done

Every Almanac file reads its words from the content file through the loader. No word was retyped: each was checked against the station by script before its code copy went (the 64 hexagram names, the 12 animals, the 4 gate lives, the 23 rarity phrases), or proved after by the exact compares below.

| Small batch | File | What changed |
|---|---|---|
| R11 | `components/dashboard/almanac/yearResolve.js` | `yearWords(key, baziYear)` turns the resolver's year key into the map's address (variable `tpl_year · <family>`, member, form, the year sign as its own step) and calls `unit()`. `content/year.js` is no longer imported. 56 (A) variables. |
| R10 | `components/dashboard/almanac/almanacResolve.js` | `almanacWords`, `chapterWords`, `depthWords` do the same for the units of tpl_almanac (25 (A) variables) and for the year lines it borrows from tpl_chapters and tpl_depth. `LIFT_WORD`, the landing clause, the three ahead frames and the landing verb are read from the content file. The three generated modules are no longer imported here. |
| E1 | `engine/almanac/index.js`, `yearSign.js`, `heluo.js`, `yearReactions.js` | RARITY, RARITY_EXACT and GATE_LIFE are built from the content file. YEAR_ANIMAL is built from it by a key table (YEAR_ANIMAL_KEY). GRID and WORLD keep the King Wen numbers, and `hexName` reads the name. `engine/calculator.js` is unchanged: it is in the first paint and holds only keys. |
| J3 | `AlmanacViews.jsx`, `AlmanacDayB1.jsx`, `AlmanacMonthB1.jsx`, `AlmanacYearB2.jsx`, and `AlmanacHubB1.jsx` | Every frame of the 12 variables is read through the new `almanacWords.js` (it holds no words). The second copy of the twelve animals is gone. |

Owner Q35, as built: the engine keeps every key, id and comparison (element, function, part of life, bond, reaction names). Where an Almanac file prints such a name, it prints the station's word for that key (`elWord`, `fnWord`, `domainWord`, `bondWord`, `reactionWord` in `almanacWords.js`). So a polish of a station word reaches every Almanac page, and the engine's output is unchanged (the goldens pass, the exports are deep-equal). The engine places moved from `source.also` to `engine_keys` in the records.

### The records (scripts/map-edit.py, jrecords.py, proof-lines.py)

24 records edited, 1 new. 70 code places left `source.also`: 63 in G3's files, and 7 of chartDepth.js that are keys now. Locks off (no code copy left): 14 variables: `code.almanacResolve.landing_clause`, `code.almanacResolve.ahead`, `code.almanac.BOND_KIND`, `code.almanac.RARITY`, `code.yearSign.YEAR_ANIMAL`, `code.yearReactions.REACTION_ID`, `code.heluo.GRID`, `code.AlmanacViews.energy_row`, `code.AlmanacViews.also_touched`, `code.AlmanacViews.season_month_line`, `code.AlmanacDayB1.condition_head`, `code.AlmanacDayB1.void_line`, `code.AlmanacMonthB1.landHead`, `code.AlmanacYearB2.lock_whole_year`.
Still locked, because a file of another batch holds a copy: `LIFT_WORD` and `LAND_VERB` (chaptersResolve.js), `GATES`, `K2_FUNCTIONS` (k2.js), `DOMAIN_TAXONOMY`, `ELEMENTS`, `CODEX_NOTE` (CompatB1.jsx, DepthViews.jsx), `CUE` (DepthViews.jsx), `stand_words` (MetricBars.jsx, CompatB1.jsx), `tpl_relation_row`.
`code.almanac.BOND_KIND`: the seven names `engine/depth/chartDepth.js` gives a bond are keys now (the year page prints the station word found by kind and name), so they moved to `engine_keys` in this record. chartDepth.js itself was not touched.

### The J list words in G3's files (scripts/jwords.mjs)

18 words the map never counted, read from the code of `29903c08` by script into four station files, and read back by the app:
- `tpl_almanac.json`: `also_touched.when` (today, this month, this year), `landing_period` (The day's, The month's, The year's: the new variable `code.almanacResolve.who`, bound in the two landing clause page fields), `ahead.article` (A, An), `land_head.aria_tail`.
- `codex.json` `almanac_note`: the fifth door note (The Council: "The ten gods"), and beside the axis `door.label`, `door.fallback`.
- `domain_states.json` `cue.label`: the three frames of the stroke label a screen reader reads.
- `animals.json` `name.frame`: the year's name, the zodiac tile title, the line of a year not yet written.
The content file: 8,728 units of 283 variables (main 8,710 of 282). Changed 0, removed 0, added 18.

## Proof

1. Values (`scripts/values.mjs`, out `values.out.txt`, PASS): 6,709 keys asked of the new lookups (every written unit and every key the resolvers' templates can build, present and lived), 0 differ from the old modules. Every export of the 7 changed modules deep-equal to main's (5 new exports named). 12,114 outputs of `resolveAlmanac` (day, hub, month, year), `resolveYear` (present and lived), `yearSign`, the push codes, `worldSign`, `hexOf`, `linesOf` on 27 invented charts (the tool's 25 and a child and a pillar return) and 53 days of 2025 to 2028: 0 differ.
2. `scripts/jproof.mjs` (out `jproof.out.txt`, PASS): the 18 J words back through `unit()`, the content file against main's, `workers/push/almanacCopy.js` byte for byte main's (sha1 7edf06b0).
3. Text and pixels: see "Captures" below.
4. Engine goldens (in `npm run check`): `qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`, `qa-year-coverage` pass. `npm run datamap:engine -- --quick` passes.
5. Planted break: see "Captures" below.
6. Gates on the head (`npm-check.log`): eslint 0 errors and 91 warnings, `npm run check` exit 0 and the tree clean after it, the four map steps (the second run wrote 0, `--check` exit 0, no recount warning), `build-reading-content.mjs --check` current, the md check, the lock check (960 words as moved), `npm run build` exit 0. Live dist: 0 files hold DevBar, data-devbar or dataVarMap (`dist-and-sizes.out.txt`).

CAPTURES_SECTION

## The bundle (`dist-and-sizes.out.txt`)

| | Base (29903c08) | G3 |
|---|---|---|
| Start-up load, live | 802.71 KB raw, 240.08 KB gzip | 802.86 KB raw, 240.12 KB gzip |
| Start-up load, dev | 803.38 KB raw, 240.32 KB gzip | 803.52 KB raw, 240.37 KB gzip |
| Chunk `reading-content` | not loaded by any screen | 1,427.77 KB raw (1,462,033 bytes), 404.59 KB gzip |
| Chunk `content` (old modules) | 1,260.01 KB raw | 1,260.01 KB raw (the same file) |

The entry imports only `engine`, `rolldown-runtime` and `tokens`. The content chunk loads with the app core, and the service worker precaches it. `vite.config.js` is G1's file copied whole, as the director asked (sha1 49a9b2ac): with L0's own rule the content file would have joined the first paint. Until T the words ship twice (old chunk and new).

## For T

- `src/content/year.js`: no file under `src` imports it any more (tools still do: qa-data-var-map.mjs, datamap/members.mjs, qa-year-coverage.mjs through the resolver).
- `src/content/almanac.js`, `depth.js`, `depthChaptersEnergy.js`: no G3 file imports them. `chaptersResolve.js` and `depthResolve.js` (G2) still do, and `build-push-copy.mjs` reads `almanac.js`.

## Tools changed, beside the app files

- `tools/qa-data-var-map.mjs` (2 lines) and `tools/datamap/members.mjs` (2 lines): they counted the LIFT and DOMAIN_STATE axes and read the Codex notes from three constants that held words. They read the keys the batch left in code (LIFT_STEP, CUE_STATES, CODEX_ENTRY). `axes.json`: the count_source text of those two axes.
- `AlmanacYearB2.jsx` imports the loader itself for the relation row, because `export-reading-templates.mjs --check` counts a twin screen as in step only then.

## Not done, or weak

- Not moved (in `work/CLEANUP.md`): LAND_PHRASE and the draft lines of almanacResolve.js and the "pair to write" row (shown only when a unit is missing), the eyebrow frames with their article, `calculator.js` PATTERNS (no screen reads it, and the file is in the first paint).
- The star names the year page prints as marks (`s.zh`) still come from `engine/depth/stars.js` (E2, G4).
- `EnergyManualScreen.jsx` prints the engine's YEAR_ANIMAL: it gets the station word now, with no change to that file.
- The helpers fall back to the key when the station holds no word for it (an element, a function, a part of life). A frame with no unit prints nothing.
- The base dists for the captures are copies of L0's builds of the same app source (`scratchpad/L0b/dist_l0_live`, `dist_l0_dev`), not builds of my own.
- The first two runs of `npm run check` failed (kept as `npm-check.f0af7dc8-failed.log`): the template export check and the map's count proofs. Both are mended (parts 3 and 4).
