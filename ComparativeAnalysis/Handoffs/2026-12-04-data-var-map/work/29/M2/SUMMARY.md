# M2: the merged stack of wave 2 (G4, G5)

The merger, 9 December 2026. Worktree `scratchpad/wtM2`, head `b3de6e95`, 16 local commits on origin/main 008f0eaa. Not pushed, nothing deployed, no browser run. Ledger `PROGRESS.md`, scripts `scripts/`, logs `logs/`, proof 8 `proof8/`. Base for the value proofs: `scratchpad/wtM2base` (origin/main). Not touched: wtG4, wtG5, wt23cap, the main folder's code, `vite.config.js`, the loader, the proof tool.

## The stack, oldest first

| Commit | From | What |
|---|---|---|
| 3746a909, a1234243, 595018fd, 8c8a1c78, 9ee1a48b, 8fcffedb | G4 87dfaad6 .. a93590a3 | E2, J4a, J4b, J4c, J4d, tools. Picked clean, whole |
| a9848bb1, b8d662f8, 94cf8f4a, 684447dd, 9b42af15, 8e3a6381, 61c5a47d, 316295c2 | G5 b5f8bf62 .. 9cd19836 | hand kept files only (`scripts/pick.sh`, W1's) |
| 54f6fcfd | the merger | the lock of code.AlmanacViews.CODEX_NOTE goes with its last code place |
| b3de6e95 | the merger | the generated files after G5, written by the tools |

After G4 the app tree is G4's head byte for byte, and the map steps wrote 0: no merger commit was due. G5's generated files went back to the stack's side at each pick and were written once by the tools.

## Conflicts and how each was settled

- `variables.json`, two conflicts, both in code.AlmanacViews.CODEX_NOTE. (1) `source.also`: G4 took out CompatB1.jsx:342, G5 took out DepthViews.jsx:59. Both removals taken, no place left, so the key goes as in every switched record (`scripts/settle-codex-note.py`). (2) G4 added a sentence to `notes`, G5 moved the cite in `proof` (:68 to :75). Notes of G4, proof of G5, each other side checked to be the base's (`settle-codex-note-2.py`).
- `pages.json`: git merged it clean.
- The 21 generated files both touched: rebuilt by the tools, none by hand. Map step 1 wrote 131, step 3 wrote 0. REA_01 and REA_03: the hand part outside the GENERATED marks is the same on main, G4 and G5 (`logs/hand-parts.txt`).
- No reading word was changed by both sides. No word chosen or edited.
- Field check (`scripts/check-variables.mjs`, `logs/check-variables.out.txt`): 33,876 fields of variables, pages and axes, 1,122 changed by one side as that side has them, 1 list changed by both (the source.also above), 8 the merger's (lock_base leaves, one sentence), 0 not as wanted.
- Files: 312 differ from main. 125 are G4's head byte for byte, 164 G5's, 23 neither: exactly the 23 files both batches touch.

## The content file (`scripts/content-units.mjs`, `logs/content-units.out.txt`)

Each file on its own, unit by unit, against main, G4 and G5.

| | G4 only | G5 only | both | other | clash |
|---|---|---|---|---|---|
| reading-content.json (7,459 units, main 7,408) | 21 | 30 | 0 | 0 | 0 |
| reading-content.dev.json (1,335, main 1,325) | 0 | 10 | 0 | 0 | 0 |
| reading-content.eager.json (130, main 60) | 70 | 0 | 0 | 0 | 0 |

Out of reach marks: 193 and 40, unchanged. 8,794 units of 296 variables.

## Locks (`logs/locks.out.txt`)

Main 42 records, 466 words. The stack 7 records, 63 words. Off by G4: 20. Off by G5: 14. Kept by both: 7 (tpl_relation_row, GATES, K2_FUNCTIONS, pillOf, EL_HZ, body_mind_line, ELEMENTS, each with a place left in a file no batch switched). One lock differs from both batches: code.AlmanacViews.CODEX_NOTE. Each batch kept it for the other's file. Together no place is left and the map tool refused the record, so its lock_base went (7 words) by W1's rule (`scripts/locks-go.mjs`). A search of the whole of src finds no printed copy of the seven words.

## Proofs on b3de6e95 (no browser)

- G4 e2values, 400 charts: 303,762 leaves, 0 differ, the dumps byte for byte. G4 jsxproof: 313 of 313 live and 313 of 313 dev byte for byte. G5 render: 8,019 of 8,019 live and 8,019 of 8,019 dev, 0 split otherwise, 0 threw, 0 console lines (`logs/values.out.txt`).
- Proof 7 exit 0: 7,459 units ship, 7,167 strings, 78 templates, 214 on the list, 0 dev only, 0 not held. The list is G4's and G5's joined, 35 entries (`scripts/live-words-explained-m2.json`, `logs/proof7.out.txt`).
- Proof 8 (`proof8/`): G1 exports 72 of 72, G1 resolvers live and dev byte for byte, G2 values 0 of 1,439,844, keys 0 of 74,815, wide 0, G3 values 0 of 12,114, the Almanac with the dev part withheld 0 of 9,225 of the live design, frames 0 of 718, misses 0 at load and over every value run, almanacCopy.js 7edf06b0. jproof says FAIL by its own rule (it allows only G3's 18 added units). With the part withheld, G1's resolvers differ in dayMetrics only (538 leaves, 27 cases): dev only by G4's ruling (AlmanacDayB1 behind DP_DOOR and DP2). The file is G4's own proof 8 line for line.
- Proof 8 needs `scratchpad/wtW1main` (362311b5) and `wtW1l0` (c5ebc96f), which were gone. Made again at those commits and left for the checker.

## Gates (`logs/gates.txt`)

eslint 0 errors 91 warnings. `npm run check` exit 0, tree clean after. Map step 1 wrote 0, no recount warning, twins 0, step 3 wrote 0, `--check` 0. Content, md (284 twins, 9,267 editable words), lock check 0. `datamap:engine --quick` 0, push copy check 0. Both builds exit 0 with strict `sizes`. 0 files of the live dist hold DevBar, data-devbar or dataVarMap. Tree clean after the builds.

## Builds and sizes

- `scratchpad/M2/dist_m2w_live`: 335 files, tree sha1 1b65c1ad7e04a56f6a93532090cea75aa5440a34.
- `scratchpad/M2/dist_m2w_dev`: 340 files, tree sha1 53cc6524cb8806571d86c0915828f9f97e94146f.
- Sha1 of the tree: `find . -type f -print0 | sort -z | xargs -0 sha1sum | sha1sum` in the dist.

| live | wave 1 | G4 | G5 | the stack |
|---|---|---|---|---|
| start-up load raw / gzip | 808.14 / 243.05 | 811.19 / 243.91 | 808.14 / 243.06 | 811.19 / 243.91 KB |
| cold open whole, gzip | 870.54 | 871.67 | 826.11 | 827.24 KB |
| app core's part, gzip | 627.48 | 627.77 | 583.04 | 583.33 KB |
| old `content` chunk, raw | 537.48 | 537.48 | 376.27 | 376.27 KB |
| `reading-content` chunk, raw | 1,038.19 | 1,039.08 | 1,039.71 | 1,040.60 KB |

Dev build: start-up 812.01 KB raw, app core's part 736.96 KB gzip (`sizes` warns over 730, not a failure: G5's dev stood at 736.62).

## Not done, or weak

- No screen walk: the director's gate walk.
- The G4 sentence in CODEX_NOTE's notes ("the lock stays") now reads before the merger's sentence that says it went. Both kept, every word.

## The mends after the check (work/29/M2check/CHECK.md)

New head `25538569`, two commits on b3de6e95.
- f0aa4cc6 (S1): the lock of code.positions.DOMAIN_TAXONOMY is back as main held it. `domainsResolve.js:47` (RULING) and `:102` (the pages built and matched by name) in `source.also`, one sentence in notes (`scripts/s1-domain-lock.mjs`), the lock base by `lockBase.mjs --write`: 8 words, equal to origin/main's. No app code change. Locked words 63 to 71. Editable words in the md twins 9,267 to 9,259.
- 25538569: the notes of code.AlmanacViews.CODEX_NOTE say once that the lock came off on the stack because no typed copy is left (`scripts/codex-note-notes.mjs`). Notes text only.
- Map steps after each (step 3 wrote 0, `--check` 0), the content tool changed nothing, md and lock checks 0.
- Gates on 25538569 (`logs/gates2.txt`): eslint 0 errors 91 warnings, `npm run check` exit 0, tree clean, both builds exit 0 with strict `sizes`, 0 dev markers in the live dist.
- Builds `scratchpad/M2/dist_m2w2_live` (335 files, tree sha1 1b65c1ad7e04a56f6a93532090cea75aa5440a34, the same as dist_m2w_live) and `dist_m2w2_dev` (340 files, bf8bbbc54f30da4eb113837e6f687b1871c24e9a).
- File by file (`scripts/dist-diff.mjs`, `logs/dist-diff-*.txt`): live 335 of 335 the same bytes and names. Dev: 309 the same. 1 file's own bytes changed: `dataVarMap.generated` (the map data the DevBar bundles, 943,296 to 943,921 bytes). 28 chunks and index.html differ only in the hashed names they carry or hold (the cascade from that file's new hash). sw.js differs in the precache revision of index.html and the letter of one minified local name.
