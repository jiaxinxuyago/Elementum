# Brief for a G batch builder of B26 (the app reads the content file)

The owner chose the faster rewiring (Q42, 9 December): about six larger batches by app area, three at a time, the full screen-by-screen proof and one independent check a round, minor notes saved for one cleanup at the end. Quality still comes first (Q41): the written content must not change and the app must run safely.

## Read first, in order
1. `work/RULES_FOR_BUILDERS.md` (binding).
2. `RESUME.md` and the end of `BACKLOG.md` from "The owner's focus" on (the owner's words Q31 to Q42, verbatim).
3. `work/21/PLAN.md`: sections 1 to 5, the sections of the small batches your G batch is made of, section 8 (the (A) variables and the six generators) and section 10 (the director's amendments).
4. `work/19/DESIGN.md` and `work/20/SUMMARY.md`: the content file `Elementum_App/src/content/reading-content.json`, its address, and the loader `src/content/readingContentLoader.js`: `unit(variable, member, form, alternate, { sign, values, missing })`. A resolver tries the path member first, then the `|-` member.
5. `work/23/SUMMARY.md`: L0, the loading rails (the content file's own chunk, the early slice `reading-content.eager.json` for the first screens, the size guard) and the proof tool `tools/qa-words-same.mjs` with its usage line, safe parallelism and cost.
6. The "For the J batches" lists in `work/24/R2/SUMMARY.md` and in the SUMMARY.md of `work/25/S4`, `S5`, `S6`, `work/26/S7`, `S8`: words found only in code that the map never counted. If one sits in a file your batch owns, move it too: a variable in the map, a station key (words read from the code by script, never retyped), and the screen reads the content file.

## What a G batch does
For every variable of its small batches, the app stops reading a copy and reads the content file through the loader:
- A (B) or (C) variable: the hand-typed copy in code goes. The module may keep its export names as long as it holds no words and reads through the loader (the director's ruling: then the proof is an exact compare of exports).
- An (A) variable in your files: its resolver moves from the generated module to the loader. Do not delete a generator or a generated module: batch T does that last. A generated module that nothing imports any more is listed in your SUMMARY.md for T.
- When the last code place of a variable is gone, take its places out of `source.also` in `Reading/Database/datamap/variables.json`, and its lock base goes with it (the lock comes off by itself: see `work/24/R2/SUMMARY.md` and `tools/datamap/lockBase.mjs`). `engine_keys` stay (owner Q35: the engine keeps its keys).
- Never retype a word. Never edit a station word. If a station word and the code word differ, stop and report it: do not pick one.
- Everything behaves the same on elementum.life and on the dev link. `DP2` paths stay `DP2` paths.

## Proof (PLAN section 5), all of it
1. Values: every export of each changed module deep-equal to main's (`JSON.stringify`), and for resolvers the output for 22 invented charts plus the hour-unknown, balanced and year-switch cases equal to main's.
2. Text: with `tools/qa-words-same.mjs`, every page that draws your variables, as Free, Seeker and Advisor, live build and dev build, byte for byte equal to a build of main taken on the same machine.
3. Pixels: the same pages against main, within the main-against-main control.
4. Where it applies: the Mentor payload (`consultantPayload.js`), the engine goldens (`qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`), `npm run datamap:engine -- --quick`, `workers/push/almanacCopy.js` byte for byte.
5. A planted break: change one word of one of your variables in a scratch station copy, rebuild, and show the proof names the screen.
6. Gates: eslint 0 errors (91 warnings is main's baseline, no new warning), `npm run check` exit 0 writing nothing, the four map steps (the third writes 0), `build-reading-content.mjs --check`, the md check, the lock check, `npm run build`, no DevBar, data-devbar or dataVarMap in the live dist. The bundle: say the size of the content chunk and of the start-up load before and after.
7. The live word test: `node work/28/W1/scripts/live-words-in-main.mjs --tree <your Elementum_App> --dist <your live dist> --main scratchpad/L0b/dist_m2_live` exit 0. Every unit your live dist ships is a string or a template of main's live code, or is named in `live-words-explained.json` with main's file and line. A unit only dev code reads is marked in the map (`dev_only`, `dev_only_units`: `Reading/Database/datamap/README.md`) and read through `src/content/readingContentDev.js`.
8. The withheld part run: `bash work/28/W1/scripts/proof3-on.sh <your worktree> <log dir> <scratch dir>` and read `proof3-withheld.out.txt`. With the dev only part not joined, the exports, the resolvers of the live design, the values and the Almanac's resolver equal main's. A live reachable function that reads a dev only unit shows its word on the dev link and a blank on elementum.life: only this run sees it.

## Working
- Worktree in the scratchpad from the commit the director names. Link node_modules as the rules say. Ports: the range the director gives you.
- Other G batches run beside you on other app files. Touch only the files of your small batches. `variables.json` is shared: edit only your own variables' records. Generated files are rebuilt by the tools, never hand-merged.
- A QA baseline capture is using this machine's CPU for some hours. Captures are slow: keep your proof runs to the pages your variables are drawn on.
- Keep `PROGRESS.md` in your notes folder often (Bash heredocs): the container restarts. Say in it how every long script is resumed.
- Minor notes (wording of a message, a tidy-up, something outside your files): do not mend them. Append one line each to `work/CLEANUP.md` (file, line, what). Must-fix faults in your own batch you mend.
- Freeze as local commits, one per small batch where it makes sense. Do not push, do not deploy. Report in under 250 words: variables switched, files changed, locks taken off, the proof numbers, bundle sizes, and anything that did not fit.

## Wave 1 note (G1, G2, G3)
L0 is not on main yet: its three commits end at `29903c08` (worktree `scratchpad/wt23b`, on main `8f806eee`), its own proof is running and its check follows. Build your worktree from `29903c08`. When L0 lands on main (possibly with small mends) the director will tell you to rebase. `work/23/SUMMARY.md` may not exist yet: read the header of `Elementum_App/tools/qa-words-same.mjs` and the last part of `work/23/PROGRESS.md` for the proof tool's usage, its safe parallelism and how its runs are resumed. Do not touch `scratchpad/wt23b`, `scratchpad/L0`, `scratchpad/L0b` or `work/23/baseline/`.
