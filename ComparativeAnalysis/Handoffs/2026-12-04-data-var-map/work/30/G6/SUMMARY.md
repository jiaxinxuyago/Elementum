# G6: T (the six generators and their seven modules retired) and the cleanup list

The builder of G6, 9 December 2026. Worktree `scratchpad/wtG6`, head `25c627f9`, 19 local commits on `b3de6e95` (the wave 2 stack). Not pushed, nothing deployed, no browser run. Notes, scripts and logs in this folder (`scripts/`, `logs/`, `proof8scripts/`). Base tree for the proofs: `scratchpad/G6/wtBase` (b3de6e95). Not touched: wtM2, wtM2chk, wt23cap, the main folder's code, `vite.config.js`. The loader files and the proof tool were edited only where the cleanup list names the change, each in its own commit (the loader headers, the sizes guard, the proof tool header).

## The commits, oldest first

| Commit | What |
|---|---|
| 4f6d11eb | T1: the tools stop reading the generated modules |
| 8bf75b44 | T2: the six generators by the plan's table |
| 553bc144 | T3: the seven generated modules are deleted, the map's cites moved |
| 65f221b2 | T4: the md check no longer counts the deleted modules as copies |
| 5b12ffbf | cleanup B30: the sync no longer blames a JSON change on the owner, capital letter |
| 291fcbd1 | cleanup round 4: a members_beside_axis fault is one plain line |
| c311e400 | cleanup: "1 unit", not "1 units" |
| 8dba8104 | cleanup G1: the loader headers |
| 37dc0ccf | cleanup G1: sizes fails a start-up load that holds the content chunk (selftest 47) |
| c8749022 | cleanup W1: the proof tool header (postbuild runs sizes with no flag) |
| d4a2611d | cleanup G2: the map's free text line cites, one sweep (39 fields) |
| e0ef5de3 | cleanup G3: four count sources (GRID, YEAR_ANIMAL, RARITY lines) |
| e37f07ca | cleanup G4, G5: 25 fixed labels that are variables now |
| 3c03580d | cleanup G2: the why of depthResolve.js:330 (BOND_KIND) |
| add99625 | cleanup W1: K2_FUNCTIONS no longer says FAMILY_FN holds the words |
| 02042042 | cleanup W1: the joined notes of LIFT_WORD, LAND_VERB, ELEMENTS put in the past |
| 2a8032c1 | cleanup G2, G5: GATE_ZH retired to the station's __ore, the export goes |
| 0534c94d | cleanup G4, G5: three level aria labels read the station's frame |
| 25c627f9 | cleanup G2: the golden holds the station's order of the Day Master pools |

## Part 1: T

- Importers (step 1). App: none (JourneyStage.jsx:45 names domains.js in a comment, workers/push/almanacCopy.js in its header line). Tools changed: `build-push-copy.mjs` (the content file), `qa-depth-golden.mjs` (the loader), `qa-year-coverage.mjs` (the content files), `qa-domains-coverage.mjs`, `qa-domains-shape.mjs`, `qa-reading-coverage.mjs`, `qa-measures-spread.mjs` (null to the two domain resolvers, which do not read that argument), `qa-data-var-map.mjs` and `datamap/members.mjs` (they count station keys, which the content file does not keep, so they read the unit tables of the station through recount.mjs readStation, the very tables the modules copied: deep equal to each module before deletion, `logs/tables-equal.out.txt`). Every tool output equals the baseline but the printed source names (`logs/tool-outputs/`).
- almanacCopy.js (step 2): sha1 7edf06b0 before and after. build-push-copy gains `--check`, which replaces build-almanac-content's in `npm run check`. Its first line keeps the words "from src/content/almanac.js" so the file stays byte for byte.
- Tools (step 3): deleted `build-domains-content.mjs`, `build-dm-pools.mjs`. Moved to `tools/obsolete/` with transcription and `--check` removed: `build-almanac-content.mjs` (--adopt), `build-depth-content.mjs` (--adopt), `build-stars-content.mjs` (--adopt, kept.json, its retired texts now read from the station), `build-chapters-content.mjs` (--adopt, --polish, --retire, --fix). A sandbox run of every kept path writes the station byte for byte as the old tool (`scripts/adopt-sandbox.sh`). `build-year-content.mjs` stays live, `--check` gates the station by voice (1,225 units, 0 failing). `export-reading-templates.mjs` to `tools/obsolete/` with a retired note. package.json check follows. Nothing under `__ore` touched.
- Modules deleted (step 4): `src/content/almanac.js`, `depth.js`, `depthChaptersEnergy.js`, `depthStars.js`, `year.js`, `domains.js`, `dmPools.js`. axes.json 17 count_source and obsolete.json 2 fields cite the station now.
- Step 5: every string of the seven modules stands in the station (`logs/words-kept.out.txt`). No word left the repo.
- Found and mended (T4): `datamap/codeCopies.mjs` took the 122 class A rows of the audit as copies in the deleted modules. An md edit of such a word would have made `npm run check` red for good (shown by a sync run in a scratch tree).

## Part 2: the cleanup list

Done (one commit each, above): B30 (blame and capital), round 4 trace, "1 units", the loader headers, the sizes guard, the proof tool header, the free text line cites, the count source lines, the fixed labels, the BOND_KIND why, K2_FUNCTIONS, the joined notes, GATE_ZH (its four words stood nowhere else, so they went to `00_NAMED/GATE/gates.json __ore` by script, with an obsolete row), the three level aria frames, the pool order check. Settled before G6 (checked): G2's qa-depth-golden imports (T1), G3's qa-data-var-map reads (T1), G3's Codex door label (M2), G3's star Chinese names (stars.js reads the content file since G4), G4's two recount warnings (none now), W1's console misses (proof 8: 0), G2's "Keep the mix." in journeyData.js (no longer there), chaptersResolve.js:203 "your" and depthResolve.js:339 the Blueprint title (G5 moved both).

For the owner (a reading decision, not chosen):
- The draft lines that stand in for an unwritten unit: depthResolve.js and chaptersResolve.js (G2, G5), almanacResolve.js LAND_PHRASE and its draft heads (G3), the AlmanacViews.jsx Domains draft row (G3). A stand-in line in the station would read as written.
- A form of the gate name without "Gate" (depthResolve.js:330, 331, domainsResolve.js:190 cut it in code): a new station word.
- calculator.js PATTERNS: in the first paint, it cannot read the content file.
- "Keep the mix" still typed in ReadingDayMasterCard.jsx:29 and MergedViews.jsx:323, beside the station's "keep the mix." and "Keep the mix.".

For the director (more than a cleanup, each needs a variable, a station key and page fields, or an audit):
- ELEMENTS and EL_HZ: switching ElementalDrawScreen.jsx:24, 25 and CodexScreen.jsx:26 would take both locks off, but screens print engine element keys as words never listed in source.also (DayPage.jsx:62 "${dayEl} Day", :122 "lifts your {dmElement}", and more). Tried, reverted: the locks stay until that audit.
- GATES: chartDepth.js:25 GATE_OF is read by no file. Switching it alone would take the lock off while ChaptersViews.jsx:148, 227 and domainsResolve.js:144 print gate names inside typed sentences that are not in source.also.
- Words with no variable: the Almanac eyebrow frames with the article (4 files), NUMW and NUM (DepthViews.jsx:31, DomainsViews.jsx:25), G4's fixed labels (CodexScreen, ChartResonanceScreen, MetricBars, CompatB1), domainsResolve.js:151 to 182 and 202 (older page model), ReadingDayMasterCard.jsx and FnMark.jsx (they keep four locks), DomainsViews.jsx (drawn on neither site), the J1 files' other words.
- EnergyManualScreen.jsx:175 prints YEAR_ANIMAL: the map has no page for that screen.
- The proof tool's capture (a frame before a screen still, G1) and compare noise rule (G1): a change of capture logic, to be proven with a browser.
- Stale names, harmless: vite.config.js:149 (the content group names the deleted modules), the station headers and REA docs that say "transcribe with build-*-content.mjs", tools/build-depth-samples.mjs (inert).
Noted only (no action): the round 2 hand lock base, NOTE_UNDER_PATH, the lost engine chunk, the EAGER list, DepthViews.jsx:307 pixels, the bindings beside a sibling field. Not mine: F19, /ids.txt, scratchpad/r3c.

## Proofs on 25c627f9 (no browser)

1. Values: exports of the changed modules equal the base but the two keys changed on purpose (positions.js GATE_ZH gone, journeyData.js POOL_DOORS new, journeyWords.js levelAria new: `logs/exports-compare.out.txt`). G5 render 8,019 of 8,019 live and 8,019 of 8,019 dev, 0 differ, 0 threw. levelAria 312 cases, 0 differ.
4. Goldens and qa tools in `npm run check` exit 0. `datamap:engine --quick` 0. almanacCopy.js 7edf06b0. Mentor payload: no file of it changed.
5. Planted breaks (`logs/proof5.out.txt`): the aria frame "of five" makes levelAria fail on 312 of 312 cases (the render reads text, not aria labels: 0 of 8,019, so the walk must read them), a push word makes `build-push-copy --check` fail and name the worker file.
6. Gates (`logs/gates.txt`): eslint 0 errors, 90 warnings (the stack's 91, less the one of the deleted build-dm-pools.mjs). Map step 1 wrote 0, no recount warning, twins 0, step 3 wrote 0, `--check` 0. Content, md, lock (63 words) checks 0. `npm run check` exit 0, tree clean after. Both builds exit 0 with strict sizes. Live dist: 0 files with DevBar, data-devbar or dataVarMap.
7. Live word test exit 0: 7,167 strings, 78 templates, 214 on the list, 0 not held, no dev only unit ships (`logs/proof7.out.txt`, M2's list).
8. Withheld part run (`logs/proof8/`, G6's copy of the scripts, `scripts/proof8-g6.sh`, where three imports of domains.js give null on the head): G1 exports 72 of 72 byte for byte, resolvers live and dev byte for byte, G2 keys 0 of 74,815, wide 0 of 48,000, G3 values 0 of 12,114, withheld: every function of the live design is main's (0 of 9,225), frames 0 of 718, misses 0. G2 values name only the two export keys, and with them put aside 0 of 1,439,840 leaves differ, joined and withheld (`logs/g2-values-keys-aside.out.txt`). jproof says FAIL by its own rule, as on M2.

## Builds and sizes

- `scratchpad/G6/dist_g6_live`: 335 files, tree sha1 f73965aaca2334cc74e29e0adf6a5ce1d3e86561.
- `scratchpad/G6/dist_g6_dev`: 340 files, tree sha1 6a73314a6981e3ec4f8bc32cc1fa13511ec16785.
- Against the wave 2 stack's dists (`scripts/dist-compare.mjs`, hashes in names put aside): live 332 of 335 the same, dev 336 of 340. Differ: appCore (levelAria and the two aria calls of JourneyStage and DepthViews), readingResolve (journeyData's POOL_DOORS, the minifier's names), sw.js (the revisions), and on dev dataVarMap.generated.json (the map). No chunk held a deleted module: their last importers left in wave 1 and 2.

| live | wave 2 stack | G6 |
|---|---|---|
| start-up load raw / gzip | 811.19 / 243.91 KB | 811.19 / 243.91 KB |
| cold open whole, gzip | 827.24 KB | 827.27 KB |
| app core's part, gzip | 583.33 KB | 583.36 KB |
| old `content` chunk, raw | 376.27 KB | 376.27 KB |
| `reading-content` chunk, raw | 1,040.60 KB | 1,040.60 KB |

Dev: start-up 812.01 KB raw, app core's part 736.99 KB gzip (the warning over 730 as on M2).

## Screens

Not run: no slot. The walk the brief names: c08, three tiers, every route, live and dev, against the main walk the director names. The aria labels of the edge dots (energy pages) and the weight row (stars page) are unchanged by proof, and only the walk reads aria labels on a screen.
