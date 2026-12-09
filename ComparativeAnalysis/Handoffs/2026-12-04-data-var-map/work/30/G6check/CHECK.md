# Check of batch G6 (wave 3 of B26), head e3241b1e on 25538569

Checker: an agent that built none of it, 9 December 2026. Checkouts of my own: `scratchpad/wtG6chk` (e3241b1e, the gates and both builds), `scratchpad/G6chk/wtplant` (e3241b1e, planted edits, put back after), `scratchpad/G6chk/wtbase` (25538569, tool outputs before). node_modules by symlink. Nothing written in wtG6 or wtM2. No browser, no push, no wrangler, no `--harvest`, backup-customer-data.mjs untouched. Scripts in `scratchpad/G6chk/scripts/`, outputs in `scratchpad/G6chk/`.

## Result: PASS WITH NOTES

- No must fix. No word left the repo, every importer of the seven modules is gone, the push copy is byte for byte, and the live dist differs from the walked wave 2 dist in three files only, each explained. The printed text and the aria text stay the same for every input I could reach.
- Three should fix. S1: the drift check of export-reading-templates.mjs went with the move to `tools/obsolete`, but the code still types tables it compared, so a station edit of a live old design word now passes `npm run check`. S2: a fourth copy of the level aria frame stays typed, unlisted and unlocked. S3: cleanup items the brief gave G6 that are not reading decisions were passed to the director, and four items are not accounted for at all.

## Must fix

None.

## Should fix

### S1. The station against the code: the drift check is gone while the code still types the words

`Elementum_App/package.json` check (export-reading-templates.mjs --check removed), `Elementum_App/tools/obsolete/export-reading-templates.mjs:1` to `:4` (its header says every table it compared is now read from the content file), `Elementum_App/src/content/elementalDraw.js:2` (still says the export check keeps the file and the station in sync).

- The plan (PLAN.md section 8) moved the tool on the premise that every table it compared would be an adapter over the content file. That is not so on the head. My scan (`scripts/typed-in-code.mjs`, `typed-in-code.out.txt`) finds station words still typed in src for POSITION (positions.js POSITION_READINGS, the fields the map retired, read by positionsResolve.js:50), ELEMENT_GOD (k2.js), GOD (tgNames.js, facesContent.js), TG_PATTERN (tgPatterns.js), tpl_elemental_draw (elementalDraw.js, 20 of 20), tpl_self_report (selfReportContent.js, 55 of 55), FUNCTION_METRICS (metrics.js), tpl_type (mergedReading.js) and cycles.js. Words of the first two ship in the live dist (`content-*.js`, `ElementalDrawScreen-*.js`).
- The md route is still closed: these rows are read-only in the twins. The JSON route is not. The map's lock covers only the 71 words with a `source.also`, and these records are obsolete or old design only, so they carry no lock.
- Failure scenario, planted in wtplant: "first move" to "bold move" in `TEMPLATED/tpl_elemental_draw.json`, then the twin tool as a writer would run it. Every command of `npm run check` after eslint passes. The base's export-reading-templates.mjs, run on the same tree, fails with `OWED TEMPLATED/tpl_elemental_draw.json :: decks`. The same for a POSITION defline (`POSITION/bijian_day_branch.json`): green on the head, OWED on the base tool. The live Elemental Draw and the live seat line keep the old words while the one source says otherwise, and nothing tells.
- Mend, either: keep a slim compare in `npm run check` for the tables the code still types (the compare part of the old tool, limited to them, until each leaves the code), or give each such record its code place in `source.also` so the lock holds the JSON side. Fix the two headers.

### S2. A fourth copy of the level aria frame

`Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx:211` types `${b.label}: level ${b.level} of 5`, the frame G6 now reads from `code.MetricBars.stand_words` frame > aria.level at `journeyWords.js:95`. The record has no `source.also` and no lock (`variables.json`, record `code.MetricBars.stand_words`).

- Failure scenario: an md edit of the aria.level frame passes every check and reaches MetricBars, DepthViews and CompatB1, while the Almanac day page of the dev link still says the old frame (the dev dist `AlmanacViews-*.js` holds the typed template). Dev only, nothing on elementum.life.
- Mend: the same `levelAria(b.label, b.level)` call (the 343 case proof below holds for it), or list the line in `source.also` so the lock holds until then.

### S3. Cleanup items left that are not reading decisions

The brief (BRIEF.md part 2) gave G6 each "word still typed in code" item, with a reading decision as the only reason to list one for the owner. G6 moved the three aria labels and retired GATE_ZH, and listed the rest for the director as "more than a cleanup". Some are mechanical in the way G4 and G5 moved J list words: NUMW and NUM (`DepthViews.jsx:31`, `DomainsViews.jsx:25`), the MetricBars list label "{label} metrics" and "Function" (`MetricBars.jsx:16`, `:29`), the J list words of `ReadingDayMasterCard.jsx` and `FnMark.jsx` (", open its reading", "Release these", "Grow these"). The rest (ELEMENTS, EL_HZ, GATES, the eyebrow frames with the article, DomainsViews drawn on neither site) do need an audit or a new station form, and G6's reasons hold (checked: GATE_OF at `chartDepth.js:25` is read by no file, and DayPage prints engine element keys as words).

Not accounted for anywhere in SUMMARY.md: W1's `depthResolve.js:32` STEM_EL, and the wave 2 check's notes 2, 3 and 6 (`journeyWords.js` nodes() keeps a `{token}` for a null value, MetricBars prints nothing for a level outside 1 to 5, proof 7 holds only against L0b). Each wants a line: done, listed, or left with a reason.

`calculator.js` PATTERNS is listed for the owner, but no screen reads chart.pattern (G3) and the early slice (readingContentEager.js) can serve the first paint. That is a director's question, not a reading decision.

## Notes (none changes a screen)

1. `00_NAMED/GATE/gates.json:135` cites commit 02042042 as where GATE_ZH was read from. That hash is the chain before the rebase and is on no branch now. The same line stands at 25538569 and e2e70d09.
2. SUMMARY.md says the two JourneyStage aria labels (`JourneyStage.jsx:1375`, `:1417`) are on the energy pages of the older design. They sit under `!EJ_LIVE` (`liveFlags.js:38` sets EJ_LIVE true) and are in neither dist (no `el-edge-dots` in my live dist, none in M2's). Only the DepthViews one ships. Harmless, but the walk need not look for them.
3. `journeyData.js:1091`: `export const POOL_DOORS` is appended to the one line function relHead. It works (the array is never written, `.map` only), but it hides an export at the end of a line.
4. `pages.json`, the WelcomeScreen note: G6 moved the cite to line 23, but the sentence "typed again ... a code copy of the station names" is not true since WelcomeScreen reads `STEM.archetype_name` at that line.
5. Stale names G6 listed, confirmed: `vite.config.js:149` (the content group names the deleted modules), `TEMPLATED/tpl_almanac.json:7` candidate_note ("transcribe (node tools/build-almanac-content.mjs)"), `tools/datamap/docs.mjs:856` (guards a REA_03 table for the tool now obsolete), `tools/build-depth-samples.mjs:8`, `:24`.
6. G6's adopt sandbox passes `--retire 5` (an array index, not a key), so it never retires a unit. My run with a real key (`ENERGY action · chapter.day.release.now`): old and new tool write the same station, 4 retired rows for the key, exit 0 both.

## 1. No word left the repo

- `scripts/words-kept.mjs` over the seven modules of 25538569 (`git show`), every string leaf against the string values (keys not counted) of every JSON under `by_axis/json` on the head, `__ore` included: 4,469 strings, 4,469 exact leaves, 0 only inside a longer leaf, 0 not found (`words-kept.out.txt`). Per module: almanac 384, depth 534, depthChaptersEnergy 607, depthStars 287, dmPools 610, domains 822, year 1,225.
- GATE_ZH: on 25538569 the four words 年柱 月柱 日柱 时柱 stand in one file only, `positions.js:13`. No file of the repo names GATE_ZH but that line (generated map aside), and no namespace import of positions.js reads its keys (members.mjs and the old export tool read named fields only). `gates.json __ore.retired_2026-12-09_gate_zh` equals the old object by script, with a provenance row and an obsolete row.
- Station files G6 changed besides gates.json: README and twin cites only (seal and line numbers, `WORLD (line 95)` and `lines 604 to 608` both right on the head). No reading word changed.

## 2. Importers

- src, tools, workers, package.json, `.github/workflows` (both run `npm run check` and `npm run build`), vite and eslint configs: no import of the seven modules or the two deleted tools. Left: a comment at `JourneyStage.jsx:45`, the header line of `almanacCopy.js` (kept for the byte), `AlmanacViews.jsx:580` (a comment), and the retired export tool (says it cannot run).
- The domain tools pass `null` for the content argument. Both resolvers ignore it (`domainsResolve.js:89` and `depthResolve.js:351`, the argument is never read after the signature).
- Tool outputs, base against head (`tools-out/`): qa-depth-golden, qa-year-coverage, qa-domains-coverage, qa-domains-shape the same to the line. qa-data-var-map differs in one line, the count of code lines cited (1,057 to 1,059, the new cites). qa-year-coverage's HEX reads `tpl_year · hexname` from the whole file (it is in the dev part): true, as before.
- tools/obsolete: almanac, depth, stars (with kept.json), chapters --adopt, --polish, --retire, --fix all run and write the same station as the base tools (G6's sandbox rerun by me plus the retire run of note 6). Each warns and exits 1 with no mode. export-reading-templates.mjs does not run from there and says so.

## 3. The push copy

In wtplant (never the worker for deploy): almanacCopy.js removed, `node tools/build-push-copy.mjs` wrote 15 energy halves, 37 landing halves, 15 bodies, sha1 7edf06b0, equal to 25538569's and 008f0eaa's. `--check` exit 0. A planted word in a PUSH unit of the content file makes `--check` exit 1 and name the worker file. Put back.

## 4. The year tool

`build-year-content.mjs:97` runs the same `gateSet` over the station as before. Only the year.js staleness test went, which the content check now covers. Planted a hedge ("may") in `feel.丁未.action.even`: `--check` exit 1 naming the unit. `--adopt` on the real batch folder: 14 files gated, 0 failing, 0 units changed, station untouched. The voice gate is as strong as before and the writers' path is whole. The blank station template's candidate_note still says "then transcribe" (only used when no station exists).

## 5. App code and the dists

- levelAria (`journeyWords.js:95`): fill() replaces in one pass with a function (`readingContentCore.js:19`), so no `$&` and no second pass. `scripts/levelaria.mjs`, 343 cases (labels and levels with null, undefined, NaN, braces, `$&`, `{n}`, `{label}`, Chinese, objects): 0 differ from the template literal.
- POOL_DOORS: the same seven keys, read by `.map` and an index only. The new golden check fails when I swap two gifts of `STEM/yi.json` (1 mismatch, named). Put back.
- The 25 fixed labels and the cite sweep: pages.json and variables.json only. Cites sampled (App.jsx FLOW 299 to 309 and 634, almanacResolve.js:93 and 103, AlmanacViews.jsx:56, dayMetrics.js:65, journeyData.js:604 to 608, yearReactions.js:95): each right.
- Live dist of `wtG6chk`: 335 files, tree sha1 f73965aa, G6's to the byte. Against `scratchpad/M2/dist_m2w_live` (`scripts/distcmp.mjs`, hashes in names and in references put aside, `dist-live-cmp.txt`): 332 the same, 3 differ, none on one side only.
  - `assets/appCore-*.js`: the levelAria helper and the DepthViews call that replaced `` `Weight: level ${e.weight} of 5` ``, plus the minifier's names and the hashed imports. The JourneyStage calls are not in the dist (note 2).
  - `assets/readingResolve-*.js`: `Object.freeze([...])` of POOL_DOORS, the rest renames.
  - `sw.js`: the revisions of those chunks and index.html.
- Dev dist: 340 files, tree sha1 95aec217, G6's. Against `dist_m2w_dev`: the same three and `dataVarMap.generated.json` (the map).
- Live dist: 0 files with DevBar, data-devbar or dataVarMap.

## 6. The md check and the sizes guard

- `codeCopies.mjs:75`: a class A audit row whose module is gone is no copy. All 122 class A rows name the seven deleted modules, so the rule touches nothing else, and a typed copy in `source.also` is still added. The generator is kept only if its file exists. Proven sound by the case it was for: an md edit of `STEM.gifts` (jia, "Quick to start" to "Quick to begin") syncs to the station, the old word to `__ore`, the content file rebuilds, and every command of `npm run check` passes. Not weakened.
- `qa-words-same.mjs:983`: a start-up file named `content-*.js` fails, beside the old tests and the 900 KB limit. Additive. Self test exit 0, 47 tests, the new G1 test among them. Strict sizes pass on both of my builds.

## 7. Items for the owner and the director

The owner's list holds: the draft lines (a stand-in in the station would read as written), a gate name without "Gate" (a new form), "Keep the mix" at `ReadingDayMasterCard.jsx:29` against the station's "Keep the mix." (a period apart) and at `MergedViews.jsx:323` (a longer line). PATTERNS is not a reading decision (S3). The director's list mixes audits that are real with mechanical moves (S3).

## 8. Gates on e3241b1e, my worktree, one at a time (`gates/gates.txt`)

| gate | result |
|---|---|
| eslint | 0 errors, 90 warnings |
| map steps | wrote 0, no warning, twins exit 0, wrote 0, `--check` 0, tree clean |
| content, md, lock checks | 0, 0, 0 (71 words) |
| `npm run check` | exit 0, tree clean after |
| `datamap:engine --quick` | 0 |
| live build | exit 0, strict sizes, start-up 811.19 KB raw, 243.91 KB gzip, core part 583.36 KB gzip, reading-content 1,040.60 KB |
| dev build | exit 0, strict sizes, start-up 812.01 KB, core part 736.98 KB gzip (the watchdog warning, as on M2) |
| tree after both builds | 0 changed files |

Not run by me: G6's proofs 7 and 8 and the 8,019 render (I re-proved the changed values directly above), the screen walk (the director's).
