# B26 G3 summary: the Almanac whole (R10, R11, E1, J3)

Builder of batch G3, 9 December 2026. Worktree `scratchpad/wtG3`, clean and frozen at `ad3d16be`: six local commits on `29903c08` (L0), not pushed, not rebased: `95171242` (part 1, the switch), `4ea73a3a` (part 2, the J list words), `f0af7dc8` (part 3, the relation row), `b16c6a7e` (part 4, the map's count proofs), `86bd90f6` (part 5, one comment), `ad3d16be` (part 6, the same text nodes as before). Ledger: `PROGRESS.md`. Evidence: `scripts/` and the `.out.txt` and `.log` files beside this one.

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

1. Values (`scripts/values.mjs`, out `scripts/values.out.txt`, PASS on the head): 6,709 keys asked of the new lookups (every written unit and every key the resolvers' templates can build, present and lived), 0 differ from the old modules. Every export of the 7 changed modules deep-equal to main's (5 new exports named). 12,114 outputs of `resolveAlmanac` (day, hub, month, year), `resolveYear` (present and lived), `yearSign`, the push codes, `worldSign`, `hexOf`, `linesOf` on 27 invented charts (the tool's 25 and a child and a pillar return) and 53 days of 2025 to 2028: 0 differ.
2. `scripts/jproof.mjs` (out `scripts/jproof.out.txt`, PASS on the head): the 18 J words back through `unit()`, the content file against main's, `workers/push/almanacCopy.js` byte for byte main's (sha1 7edf06b0).
3. Text and pixels: see "Screens" below.
4. Engine goldens (in `npm run check`): `qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`, `qa-year-coverage` pass. `npm run datamap:engine -- --quick` passes.
5. Planted break: see "Screens" below.
6. Gates on the head `ad3d16be` (`npm-check.log`): eslint 0 errors and 91 warnings, `npm run check` exit 0 and the tree clean after it, the four map steps (the second run wrote 0, `--check` exit 0, no recount warning), `build-reading-content.mjs --check` current, the md check, the lock check (960 words as moved), the live and dev builds of the head exit 0 (`npm run build` itself ran on part 4, exit 0). Live dist: 0 files hold DevBar, data-devbar or dataVarMap (`dist-and-sizes.out.txt`).

## Screens (tools/qa-words-same.mjs of 29903c08, the four Almanac routes app-today, app-day, app-month, app-year, three tiers)

Every compare was read by its `text:` line and its raw list, and checked again by `scripts/m1check.mjs`, which reads the job files and forgives nothing (the proof tool's fault M1, `work/28/L0check/CHECK.md`). The queue was cut on the director's word after the check of L0, so the walk is smaller than planned.

| Walk | Build | Cases | Screens |
|---|---|---|---|
| A_live, A_dev | base `29903c08` (copies of L0's dists) | all 27 | 3,003 and 4,323 |
| C_live | base again (the control) | 4 quick | 541 |
| B_live | head `ad3d16be` live | 4 quick | 542 |
| B_dev | head `ad3d16be` dev | 14: c01 to c11, c13, nohour, y丁未 | 2,676 |
| B1_live | part 4 `b16c6a7e` live | all 27 | 3,004 |
| P_live | the planted break, live | 4 quick | 543 |

Text:
- Dev, head against base (`m1-dev.out.txt`): 42 jobs of 14 cases, 2,676 screens in each, 2,676 the same text and labels, 0 differ, 0 only in one run. All 30 Almanac pages of the map that draw the batch's variables were met (`compare-dev.out.txt`, coverage).
- Live, head against base, quick cases (`m1-live.quick.out.txt`): 541 of 542 the same. Named:
  - `nohour|seeker|app-month|` differs: the base walk read the Seeker month page whole, the head's walk read it as cards (its card reader had mounted). The head's text equals the control's on this screen. Every one of the 79 lines of the page read whole is in the cards of the head's walk (`m1-month-reader.out.txt`).
  - `nohour|seeker|app-month|div:What the month carries…#0 > next` is only in the base: a tap of the page read whole. The control lacks it too.
- Live, part 4 against base, all 27 cases (`m1-live.all-part4.out.txt`): 3,002 of 3,003 the same. Named: `c08|seeker|app-month|` differs the other way round (the base read cards, part 4 the whole page: 91 lines, each found in the base's cards), and its tap `…#0 > next` is only in part 4. The control equals the base there, so the tool's control does not excuse it: the line check does. Parts 5 and 6 change no word (a comment, and the split of five sentences into text nodes), and the head's own quick walk is the proof above.
- For M3: `cap/B_live` was deleted and made new after the last rebuild (dists 05:44 UTC, its 12 jobs 06:17 to 06:25, `resumed` 0, no "read back" line). The first walk of the folder is kept apart as `cap/B1_live`. `cap/B_dev` was made new after the same rebuild: its jobs are dated 06:55 to 07:30, and the 3 jobs "read back" in its second run (c08) are of 07:05 to 07:09, the same dist. A_live and A_dev read back 33 and 31 jobs after the container restart, walked from the same base dists (unchanged since 03:14).

Pixels (the quick cases carry the screenshots):
- The first compare (part 4) found a word-shaped box on the energy row: 105 pixels in 17 by 12 on 80 screens. Cause: a sentence the old JSX printed as several text nodes was printed as one string, and the browser shapes each text node on its own. Part 6 prints the same pieces as before (`fillParts`). On the head no such box is left (`scratchpad/G3/pxbox.mjs`).
- Live, head against base with the control (`compare-live.quick.out.txt`): 542 screenshots, 453 identical, 78 within the control's noise, 11 over it. The 11, by name: `c08|seeker|app-month|next > next > next > next > next > button:Almanac · Month#0`, `c13|advisor|app-today|button:This year…#0`, `c13|free|app-month|button:Open with Seeker#0 > button:Almanac · Month#0`, `c13|seeker|app-today|button:Life chapter…#0`, `nohour|advisor|app-month|button:Almanac · Month#0`, `nohour|free|app-month|button:Open with Seeker#0`, `nohour|seeker|app-today|`, `y丁未|advisor|app-day|…button:25 Jun…#0`, `y丁未|free|app-day|button:Open with Seeker#0 > button:Close#0`, `y丁未|seeker|app-month|div:What the month carries…#0 > next`, `y丁未|seeker|app-today|button:This year…#0`. Each differs by 31 to 609 pixels in the tool's count, scattered over a box of about 300 by 500, the shape of the noise between two walks of the base (83 of 541 screens differ between A and C, `compare-live.control.out.txt`). Not proved: that these 11 are noise. A second walk of the head was dropped with the queue.
- Dev, head against base, no control walked (`compare-dev.out.txt`): 1,318 screenshots of the quick cases, 1,197 identical, 121 differ. The two smallest boxes were looked at (a heading and a paragraph, the same glyphs a fraction of a pixel lower). Not judged against a control.

Planted break (`planted-break.out.txt`): three words of `code.AlmanacViews.energy_row` changed in a scratch station copy ("you" to "you now"), the content tool, a live build, the quick cases walked. Against the base: 196 screens differ and 51 are only in each run, on app-today, app-day, app-month and app-year of every case and tier, for example `c08|free|app-day|`: "BODY · YOU GROW IT" against "BODY · YOU NOW GROW IT". The scratch tree is reset.

Not walked: the control on the dev build (C_dev), the head's live build on the 23 other cases (part 4 was), the head's dev build on 13 cases (c12, c14 to c22, balanced, meet, y乙巳), a second walk of the head. By the director's word the merged stack of wave 1 is walked whole with the mended tool: that walk is the gate.

## The bundle (`dist-and-sizes.out.txt`)

| | Base (29903c08) | G3 |
|---|---|---|
| Start-up load, live | 802.71 KB raw, 240.08 KB gzip | 802.86 KB raw, 240.12 KB gzip |
| Start-up load, dev | 803.38 KB raw, 240.32 KB gzip | 803.52 KB raw, 240.38 KB gzip |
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
- The base dists for the walks are copies of L0's builds of the same app source (`scratchpad/L0b/dist_l0_live`, `dist_l0_dev`), not builds of my own.
- The Seeker month page of the live build is read by the walk either whole or as cards, by chance of timing. It is one screen a run, and it hides a word difference from a plain compare on that screen. The line check above covers it for this batch.
- Pixels are not closed: 11 live screens over the control and the dev build with no control (see Screens).
- The first two runs of `npm run check` failed (the second kept as `npm-check.f0af7dc8-failed.log`): the template export check and the map's count proofs. Both are mended (parts 3 and 4). My ledger said "exit 0" for the first before its log was read, and the line was corrected.
- For a moment at 07:11 UTC three captures ran: a walk of mine I had stopped lived on after its slot was freed. It was killed.
- Scratch left in place: `scratchpad/wtG3base` (29903c08, the pinned tool and base), `scratchpad/wtG3j` (clean, at part 3), `scratchpad/G3/` (dists and walks).
