# Wave 2: the merged stack (the director, 9 December)

## What is merged
- G4: `scratchpad/wtG4`, head a93590a3, six commits on 75c51161 (87dfaad6..a93590a3). Report `work/29/G4/SUMMARY.md`.
- G5: `scratchpad/wtG5`, head 9cd19836, eight commits on 533dbb9c (b5f8bf62..9cd19836). Report `work/29/G5/SUMMARY.md`.
- Neither worktree is touched. Both are frozen for the check.

## How
1. New worktree `scratchpad/wtM2` at origin/main (notes only past 75c51161), node_modules by symlink as `scratchpad/wtG4/Elementum_App/node_modules` does.
2. G4's six commits, then G5's eight, by cherry-pick, in their order.
3. Files both batches touch, found by the director:
   - Generated, never merged by hand, rebuilt by their tools after each batch lands: `dataVarMap.generated.json`, `reading-content.json` (and `.dev.json`, `.eager.json`), `datamap/_generated.json`, `_recount.json`, `templates/_written_files.json`, `by_axis/md/_sync_base.json`, `by_axis/{json,md}/00_AXES.md`, the axis READMEs, `by_variable/**`, `REA_03_generation_schema.xlsx`, `REA_03A_Data_Variable_Map_Pages.md`, the generated blocks of `REA_01` and `REA_03`.
   - Hand kept, merged by meaning: `datamap/pages.json`, `datamap/variables.json`, the station `00_NAMED/CODEX_ENTRY/code.AlmanacViews.CODEX_NOTE.template.json` and its md twin `codex.md`, the hand parts of `REA_01` and `REA_03`. Every word of both sides stays. If both sides changed the same reading word to different text, stop and report: never choose a word.
4. After each batch lands: the four map steps, the content tool, the md check, the lock check, all as the batch's own PROGRESS ran them.
5. Content file: every unit of the merged `reading-content.json` and `.dev.json` that differs from origin/main's must differ the same way in G4's head or G5's head, and every unit that changed in either batch must be in the merged file as that batch has it. Report the counts (units changed by G4, by G5, by both, any other).
6. Locks: the union of what each batch took off or kept. Say any lock whose state differs from both batches.

## Proofs on the merged head (values, no browser)
- G4's engine proof on 400 charts and its SSR states, G5's SSR proof (8,019 renders), each run again on the merged head against origin/main, as each SUMMARY says how. 0 differences.
- Proof 7 (`work/28/W1/scripts/live-words-in-main.mjs`) and proof 8 (`work/28/W1/scripts/proof3-on.sh`) on the merged head.
- Gates: eslint 0 errors (91 warnings), `npm run check` exit 0, the four map steps (third writes 0, `--check` passes), content check, `sync-md-to-station.mjs --check`, lock check, both builds with strict `sizes`, no `DevBar`/`data-devbar`/`dataVarMap` in the live dist, tree clean.
- Builds kept at `scratchpad/M2/dist_m2w_live` and `dist_m2w_dev` with the sha1 of each tree. Sizes: start-up load, cold open gzip, app core's part, old content chunk.

## Then
- Report to the director and stop. The director sends the checker and opens a slot for the gate walk: c08, three tiers, every route, live and dev, against `scratchpad/W1/gate/B_live` and `B_dev`, through `scratchpad/capture-slot.sh` with `--par 2`, from `scratchpad/wt23cap` (tool sha1 2ea77e41). Text is the gate, pixels are read by the rule in `work/28/MERGE.md`.

## Rules
`work/RULES_FOR_BUILDERS.md`, `work/BRIEF_G.md`, `work/29/COMMON.md` (hard rules, trailer, prose, machine). Never push. Do not edit `vite.config.js`, the loader or the proof tool. Keep `work/29/M2/PROGRESS.md` with a RESUME line.
