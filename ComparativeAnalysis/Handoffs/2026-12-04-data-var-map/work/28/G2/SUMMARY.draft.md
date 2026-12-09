# G2 summary: R6, R7, R8, R9 of B26 (positions, journeyData, depthResolve, chaptersResolve, domainsResolve)

Builder of G2, 9 December 2026. Worktree `scratchpad/wtG2` from 29903c08 (L0). Seven local commits, not pushed, head `e78916d7`. Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

| Commit | What |
|---|---|
| 360a8056 | R6: `src/content/positions.js` |
| efd34527 | R7: `src/components/journey/journeyData.js` |
| 0aa8de6e | R9: `chaptersResolve.js`, `domainsResolve.js`, the new `stationUnits.js` |
| fb149859 | R8: `depthResolve.js` |
| 0a89bb14 | G1's chunk rule in `vite.config.js`, copied byte for byte from wtG1 (the director's message) |
| e3d4c8b7 | the map records, the generated views, four lines of `tools/qa-depth-golden.mjs` |
| e78916d7 | the switched files keep every line at its number |

## What is switched

The six app files read the content file through the loader. No word was typed: scripts cut the typed tables and put loader calls in their place (`scratchpad/G2/edit_*.py`, `edit_*.mjs`, the last form in `edit_keep_lines.py`).

- R6 `positions.js`: the gate names and chapter names (`code.positions.GATES`), the eight domain names (`code.positions.DOMAIN_TAXONOMY`), the seven seat names (`POSITION.slot_zh`), the 70 seat terms (`POSITION.term`, `POSITION.term_zh`, through `positionTerm` and `positionZh`, same callers), the domains of each seat (`POSITION.domains`). The other fields of `POSITION_READINGS` are tables the map retired: they stay as typed.
- R7 `journeyData.js`: `CONDITION.term`, `.defline`, `.fold_verdict`, `.reading` (55 units), `.appr_tail`, `REMEDY.term`, `GOD.adj_catalyst`, `GOD.adj_friction`, the element names and signs (`code.archetypeSchema.ELEMENTS`, `code.journeyData.EL_HZ`), the function labels (`code.k2.K2_FUNCTIONS` in `FAMILY_FN`), `code.journeyData.words_sheet` (core, cat, fric, cond, cond_balanced), `code.journeyData.mechTitle`, `code.journeyData.REL_HEAD_FALLBACK`, the nine places of the role words (`code.MergedViews.pillOf`), and the (A) pair `STEM.gifts`, `STEM.shadows` (DM_POOLS is read from the loader, `dmPools.js` has no reader in `src`).
- R8 `depthResolve.js`: the 22 (A) variables of `tpl_depth` and `tpl_stars` by station key, and the 19 (B)(C) variables of its list (labels, frames, glosses, the Empty Seat's name, the chapter words).
- R9 `chaptersResolve.js` and `domainsResolve.js`: the 8 (A) variables of `tpl_chapters` with the two Almanac families Life Chapters falls back to, the 9 of the domains family (`tpl_domains · …`, `GOD.decade_lines`, `POSITION.domain_climb`, `TG_PATTERN.domain_lines`, and `TG_PATTERN.fused_line`), and the 9 (B)(C) variables of its list. The function labels typed in `chaptersResolve.js` (`FN_OF_FAMILY`) read the loader too.

How the resolvers read a unit: they keep their station keys in the page models (`key`, `src`), and the new `src/components/reading/stationUnits.js` turns a key into the map address by rule, family by family, and reads the loader. It holds keys only, and the content file holds no index. `resolveDomains` and `resolveDomainView` read the content file, not the `content` they are passed (the argument stays for the callers).

Every line of the five edited files keeps its number (the map cites code lines of them, and its recount warns on a line that moved): a word's line now holds its loader call, and the helpers are function declarations at the end of the file. `journeyData.js` 91 lines changed in place and 30 added at the end, `positions.js` 86 and 19, `domainsResolve.js` 23 and 0, `depthResolve.js` 56 and 0, `chaptersResolve.js` 21 and 0.

## The map

`scripts/switch-records.mjs` (run once, `logs/switch-records.out.txt`): 36 records of `variables.json`, 73 code places of the switched files out of `source.also`.

- Lock off, no code place left (26): `POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`, `code.journeyData.REL_HEAD_FALLBACK`, `code.journeyData.mechTitle`, `code.depthResolve.GLOSS`, `.STAR_GLOSS`, `.stars_claim`, `.statusLabel`, `.rescue_label`, `.missing_label`, `.bond_label`, `.domain_intro`, `.seat_meta`, `.gap_label`, `.period_label`, `.star_where`, `.FAMILY_NOUN`, `.shareWords`, `.WHEN`, `code.chaptersResolve.claim`, `.FN_WORD`, `.decade_label`, `.brings`, `code.domainsResolve.notes`, `.OWN`. Locked words: 1,100 on main, 757 now (343 unlocked). Editable words in the md twins: 7,819 on main, 8,162 now.
- Lock stays, places left in other batches' files (10): `code.journeyData.words_sheet` (JourneyStage.jsx), `code.almanacResolve.LIFT_WORD` and `code.chaptersResolve.LAND_VERB` (almanacResolve.js), `code.stars.STARS` (stars.js), `code.positions.GATES` (11 left), `code.MergedViews.pillOf` (43 left), `code.journeyData.EL_HZ`, `code.archetypeSchema.ELEMENTS` (calculator.js), `code.positions.DOMAIN_TAXONOMY`, `code.depthResolve.need_label` (BlueprintFigures.jsx).
- `engine_keys` untouched everywhere. One added: `contract/archetypeSchema.js:52 ELEMENTS` moved from `source.also` to `engine_keys` on `code.archetypeSchema.ELEMENTS`.
- The content file and the early slice are byte for byte main's (0 diff lines). No station JSON changed.

## Proof

1. Values (`logs/values.out.txt`, `scripts/dump-values.mjs`, `compare-values.mjs`): every export of the six modules and the output of every resolver and reading model for 117 invented cases (the 27 of the proof tool, read from its source: 22 charts, no birth hour, balanced, the meeting year, the two year switches, and 90 more of every age), each with the app's rules, the dev-site rules on and off. 1,439,844 leaves, 0 differences, the two dumps byte for byte the same.
2. Wide values (`logs/values-wide.out.txt`, `values-wide-3000.out.txt`, `scripts/dump-hash.mjs`): 3,000 more invented births, 48,000 parts, 0 differ. 600 births with every station unit read as unwritten, so every draft line and fallback is drawn (this reads the dormant words: the god glosses, the star glosses, the bond verbs, the draft parts of life): 9,600 parts, 0 differ.
3. Keys (`logs/keys.out.txt`, `scripts/proof-keys.mjs`): `stationUnits.js` against main's generated modules: all 821 keys of depth.js and depthStars.js (19 of them obsolete units no variable holds, read as nothing), all 607 keys of depthChaptersEnergy.js, the 24 Almanac keys Life Chapters can read, the 822 domains words, and 72,539 keys that can be named (every id crossed with every part, and each with a part more): 74,815 checks, 0 differences, no two keys read one unit.
4. Goldens and tools on the head (`logs/map-steps.out.txt`): qa-engine-regression, qa-depth-golden, qa-almanac-golden, qa-heluo exit 0. `npm run datamap:engine -- --quick` exit 0. `build-push-copy.mjs --check` exit 0 and `workers/` has 0 diff lines. `consultantPayload.js` imports none of the six files.
5. Gates on e78916d7 (`logs/gates.out.txt`): eslint 0 errors, 91 warnings (the baseline). `npm run check` exit 0, git status empty after it, no warning of the recount. The four map steps (the third wrote 0, `--check` 0). `build-reading-content.mjs --check`, `sync-md-to-station.mjs --check`, `lockBase.mjs --check` exit 0. `npm run build` exit 0. No DevBar, data-devbar or dataVarMap in the live dist.
6. Bundle (`logs/sizes.out.txt`): the start-up load is 802.71 KB raw (240.08 KB gzip) on main and 802.89 KB (240.11 KB) now, the same six files, no content chunk in it. The `content` chunk goes from 1,290,253 to 1,192,164 bytes. The new `reading-content` chunk is 1,461,328 bytes (404.36 KB gzip), under 2 MiB, precached.
