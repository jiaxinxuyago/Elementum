# Wave 3, batch G6: retire the six old generators and their modules, then the cleanup list (the director, 9 December)

Worktree `scratchpad/wtG6` from the wave 2 stack, commit b3de6e95 (head of `scratchpad/wtM2`: never work in `wtM2`), node_modules by symlink. When the director writes that wave 2 is on origin/main, rebase with `git rebase --onto origin/main b3de6e95` and rebuild generated files by tool. If wave 2 changes before it lands, the director tells you the new base. If it exists, an earlier builder stopped: read `work/30/G6/PROGRESS.md` and go on.

## Read first
- `work/21/PLAN.md` sections 8 (the table of the six generators and their fates, the modules deleted in T), 10 and 11.
- `work/BRIEF_G.md` whole, `work/RULES_FOR_BUILDERS.md`, `work/29/COMMON.md` (hard rules, trailer, prose, machine). They bind.
- `work/CLEANUP.md` and the SUMMARY.md of G1 to G5 (`work/28/G*/`, `work/29/G*/`) for what each left for T.

## Part 1: T
1. Every importer of the generated modules (`src/content/almanac.js`, `depth.js`, `depthChaptersEnergy.js`, `depthStars.js`, `year.js`, `domains.js`, `dmPools.js`) found by search, in src, tools and workers. App importers must already be none: if one is left, stop and report it. Tools (qa-depth-golden.mjs and the others) move to the loader.
2. `build-push-copy.mjs` reads the content file in place of `almanac.js`. `workers/push/almanacCopy.js` must come out byte for byte the same (sha1 before and after). The worker is never deployed.
3. The tools by the plan's table: two deleted (kept in git history), four moved to `tools/obsolete/` with their transcription and `--check` removed and their adopt/polish/fix/retire paths kept, `build-year-content.mjs` stays live with transcription removed and `--check` gating the station by voice only (the year writers need it). `export-reading-templates.mjs` moves to `tools/obsolete/`. `npm run check` and package.json scripts follow. Nothing named in `__ore` is touched.
4. The seven modules are deleted. The content check, the md check, the lock check and the four map steps must stay green with the map's records that cite them updated by tool or by hand where the record is hand kept.
5. If deleting any generated module would delete the only copy of a word, stop and report: no word may leave the repo except by retirement to `__ore`.

## Part 2: the cleanup list (`work/CLEANUP.md`)
- Do each mechanical item (headers, cited lines, guard of `sizes`, tool messages) in its own commit.
- Each "word still typed in code" item: give it a variable in the map, a station key and page fields, move the word by script (never retyped), and make its screen read the content file, with a value proof that the printed text is the same. If an item needs a reading decision (a word that differs between code and station, such as "Keep the mix." against "keep the mix."), do not choose: list it for the owner.
- Not yours: F19 ("The Ember" against "The Candle" in `workers/llm/index.js`), `/ids.txt`, `scratchpad/r3c`. These are the owner's.

## Proofs
- Proofs 1 to 8 of `BRIEF_G.md` on the head, both builds kept at `scratchpad/G6/dist_g6_live` and `dist_g6_dev` with tree sha1s, sizes before and after.
- The live and dev dists: every file other than the chunks that held the deleted modules must be byte for byte main's, or explained file by file.
- No browser until the director opens a slot. Then c08, three tiers, every route, live and dev, against the main walk the director names.

## Report (under 250 words)
Head and commits, the files deleted and moved, the importers changed, the almanacCopy sha1s, the cleanup items done and those listed for the owner, the proof numbers, the sizes, anything that did not fit. Keep `work/30/G6/PROGRESS.md` with a RESUME line and write `work/30/G6/SUMMARY.md`.
