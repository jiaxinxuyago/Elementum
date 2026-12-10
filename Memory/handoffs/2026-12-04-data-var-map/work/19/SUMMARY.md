# B28 summary: the foundation of the one content file (owner Q33)

Builder of B28, 7 December 2026. Worktree `scratchpad/wt19`, rebased on origin/main 6d5838bd (F18). Five local commits, not pushed. Design: `DESIGN.md`. Ledger: `PROGRESS.md`.

## What is done

| Part | Commit | What |
|---|---|---|
| 1 | 80d6f29a | `Elementum_App/tools/build-reading-content.mjs` builds `Elementum_App/src/content/reading-content.json` from the station through the map's own slot builder. Sorted keys, no date in the file, a digest. `--check` names each drifting unit (added, changed with the words around the change, gone) and exits 1. It is in `npm run check`. |
| 2 | c2bff952 | `Elementum_App/src/content/readingContentLoader.js`: `createReadingContent(data)`, `readingContent`, `unit(variable, member, form, alternate, values, opts)`, `units`, `members`, `has`, `variables`, `fill`. Plain JS, no React, frozen objects. Nothing imports it. |
| 3 | c7182f0c | The twin tool mirrors station JSON in `00_NAMED/<AXIS>/` and `00_NEW_AXES/<tier>/<AXIS>/` and shows `__to_write` rows in the md. The recount says a station file beside its card is its home (Q34) instead of warning. |
| 4 | e49c9101 | B27: 549 rows under `__to_write` in 63 station files (537 empty and marked to write, 12 `lived.animal` cells of 乙巳 marked unreachable). Year lines carry the sign due next only. Six new station files for the MEASURES variables beside their cards. Script: `scripts/mark-to-write.mjs`. |
| 5 | c1c50da3 | `tpl_hour_chip` and `tpl_relation_row` take the live words. The older words go to `candidates.__ore.retired_2026-12-07_live_words` with a `$provenance` row, and an obsolete row claims the set. `export-reading-templates.mjs` reads the two patterns from the JSX. |

## Evidence

- The file: 7,610 units of 194 variables. 1.62 MB on disk, 1.46 MB as Vite bundles it, 404 KB gzip, 317 KB brotli. Today's live `content` chunk is 1.29 MB (368 KB gzip) and loads at start too, so one file at start is fine. The limit to watch is workbox's 2 MiB per file.
- Proof (`scripts/proof-a.mjs`, output `scripts/proof-a.out.txt`): 4,111 units of the 119 class (A) variables that have words, each returned by the loader, equal character for character the words of `almanac.js`, `depth.js`, `depthChaptersEnergy.js`, `depthStars.js`, `year.js`, `domains.js` and `dmPools.js`. 0 differ. The unit modules are covered in full but 19 obsolete `depth.js` units no resolver builds. Every one of the 7,610 leaves comes back through `unit()`. `fill` checked for `{the archetype}` and `missing: 'empty'`.
- Gates on the rebased head: eslint 0 errors (91 warnings, the baseline), `npm run check` exit 0 (`scripts/npm-check.log`), the four map steps (second run writes 0, `--check` exit 0, no warning of the recount), `npm run build` exit 0, live dist identical to main's byte for byte (`scripts/dist-diff.txt` is empty), no DevBar, data-devbar or dataVarMap in it.
- Negative tests: one changed station word makes `--check` exit 1 and name the unit. The old hour chip words in the station make `export-reading-templates.mjs` report OWED.

## What is weak or not done

- 6 of the 81 (B) variables are not in the file: the map gives code as their source with the station only as a twin (`POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`, `tpl_hour_chip · pattern`, `tpl_relation_row · pattern`, `elementIntro`). They come in when B26 makes the station their source in the map.
- The cell address follows the map's slots as they are: 323 units have no member in the map (`-`), and 2,259 list items take their slot name as form. Clean members and forms in the map before B26 switches any resolver (DESIGN Questions 1 and 2).
- `tpl_relation_row` holds one plain form. The full-stop and " energy." forms are named in its note, not as keys.
- The 25 `lived.animal` cells of 丙午 are all marked to write, though some are out of reach in a Horse year.
- `dataVarMap.generated.json` (dev only) was rewritten by the map tool after the obsolete row: an app file the brief did not name, generated, not in the live build.

## Round 2: the check's rulings (work/19check/CHECK.md)

Rebased on origin/main 0129ddb5. Six local commits, not pushed: c6c5799c, 7a328271, 2f2f61d3, 30e65764, 8d7de675 (parts 1 to 5, as before) and 67e4e91a (part 6, the rulings).

1. The 12 `lived.animal` cells of 乙巳 left `__to_write`. `variables.json` names them (`written_unreachable_cells`), and their template slots stay pointers that say `out_of_reach`. They stay in `reading-content.json` (still 7,610 units), as `year.js` ships them. Marked rows now: 537 in 63 station files, all empty. No row in any of the 259 station files names a cell that holds words (`scripts/agree.mjs`).
2. Q36 in the map: the 6 year variables name `member_due_next`. The template tool gives 313 slots the state `not_due` (none deleted, a typed value kept). For every text variable the map's to-write number, the template's empty slots and the station's rows agree. For the six: `tease` 2, `title.animal` 1, `world` 10, `worldname` 1, `lived.world` 10, `lived.worldname` 1. In all: 537, 537, 537, and 313 not due in the map and in the templates (`scripts/agree.out.txt`). Section 9 of `00_AXES.md` prints "Slots to write 596 Equal" (537 plus 59 year-sign pictures) and "Slots not due yet 313 Equal".
3. B29's needs are in DESIGN.md (last section).
4. Small notes mended: the drift message says the file and the station differ, the loader header names the fill-in values each resolver passes, the hour chip provenance cites line 116.

Gates on 67e4e91a: eslint 0 errors (91 warnings), `npm run check` exit 0, the four map steps (writes 0, `--check` exit 0, no recount warning), `npm run build` exit 0, the live dist identical to main 0129ddb5's (`scripts/dist-diff.txt` empty), proof-a 4,111 of 4,111.
