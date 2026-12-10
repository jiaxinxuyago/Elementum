# B31 step 2: the deletions (the director, 10 December). Brief for the builder.

Owner rules, verbatim (BACKLOG.md): Q39 "Delete after the QA sweep that confirms no error with the new json database piped". Q40 "I expect once the builder land the new database and a QA sweep confirms the app still pipes the correct data, all the outdated folders will be removed". The director's list under Q40: `Reading/Database/_archive/` is deleted (git keeps history) and the three prompt tools lose their fallback to it. Kept: `Reading/Database/Prompts/`, `Rewrites/owner-northstar/`, `datamap/`, `templates/`, every `__ore` area inside a station.

You PREPARE the commits. You do not push. The director lands them only after B31's dev half passes.

## Where
- A new worktree from origin/main (e102011a or later): `git -C /home/user/elementum worktree add $S/wtDel origin/main` (S = /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad), branch `b31-deletions`. Link node_modules: `ln -s /home/user/elementum/Elementum_App/node_modules $S/wtDel/Elementum_App/node_modules`.
- Never touch /home/user/elementum's own files except your report.

## Commits (each its own, in this order)
1. D1, `Elementum_App/tools/obsolete/` (5 files: build-almanac-content, build-chapters-content, build-depth-content, build-stars-content, build-field-map-xlsx). Prove first that nothing runs or imports them (git grep, package.json scripts, CI workflows under .github/). The two documents that name the retired xlsx tool's path (Operations/README.md REA_03 row, Reading/Documents/REA_05 line 88) get one sentence each: retired and deleted, in git history. List each file with the station that holds the words it once wrote (the four content tools wrote modules now built from stations; name the station folders).
2. D2, `Reading/Database/_archive/` (986 files, 11 MB). Before deleting:
   - The prompt harness: `ComparativeAnalysis/Prompts/lib.mjs:41-43` (PROMPTS_ARCHIVE, cardPath fallback), `adopt.mjs:16-18` (Rewrites fallback), and `handoff.mjs` if it reads either. Remove the fallback. Show that every live field and every live rewrite the harness can name resolves without it (run the harness's own listing or a dry path check over every key the station gives).
   - `md_restored`: `tools/datamap/written.mjs:106-112`, `tools/build-template-twins.mjs:33, 283`, `tools/datamap/stationViews.mjs:1212` write a held file's safety copy under `_archive/md_restored/<day>/`. Repoint to `Reading/Database/md_restored/<day>/` (created only when used). Same behaviour otherwise.
   - Comments only: `src/contract/archetypeSchema.js:30`, `tools/export-reading-templates.mjs:412, 433`. Change the words to say the file was retired and deleted, in git history. A comment change in src must not change the live dist (prove: build live before and after, tree sha1 equal; a comment is stripped by the minifier).
   - Documents naming `_archive` (git grep outside ComparativeAnalysis/Handoffs and outside _archive itself: Operations/README.md, DEV_02, Reading/Database/{README,Prompts/README,Rewrites/README,templates/README}.md, templates/by_axis/{json,md}/TEMPLATED/README.md, REA_01, REA_02, REA_03, REA_06, datamap/obsolete.json). Each gets the smallest true change: the thing was in `_archive`, now deleted, in git history (name the last commit that holds it). If `datamap/obsolete.json` text is generated into REA_03, change the source and regenerate with the map steps.
   - Prove no word is lost that the app or a live station still needs: for each subfolder of `_archive`, name why it is outdated (Q17's ruling, B13 and B14 in BACKLOG.md) and that no tool, screen or map record reads it after the change.

## Rules (all binding)
- Do not edit reading words (station JSON words, md twins' words). Do not touch any `__ore`. No italic. Prose rule in anything you write: no em dash, no semicolon, no hedges.
- Never run wrangler or deploy. Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run `export-reading-templates.mjs --harvest`.
- Never use the real birth 1995-04-29 18:00 for anything.
- Gates on the final tree, all green: `npx eslint .` (0 errors), `npm run check`, the four map steps (`node tools/build-data-var-map.mjs`, `node tools/build-template-twins.mjs`, `node tools/build-data-var-map.mjs` must write 0 files, `--check`), `node tools/build-reading-content.mjs --check`, `node tools/sync-md-to-station.mjs --check`, `npm run build` and `VITE_DEVTOOLS=1 npm run build`. The live and dev dist trees must be byte for byte those of origin/main's own build (build origin/main in the same worktree first and keep the sha1 of `find . -type f | sort | xargs sha1sum | sha1sum`), or each differing file explained.
- Commit trailer:
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01YXTNNT8DuewSUcaXr48n1b

## Report
`ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/32/DELETIONS_REPORT.md`: the commits (sha), every deleted path with its reason and the station that holds its words where it had any, the tool changes, the gates log, the dist sha1 pairs, and anything you did not do and why.
