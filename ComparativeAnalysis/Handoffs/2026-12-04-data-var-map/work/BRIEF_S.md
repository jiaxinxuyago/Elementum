# Brief for an S batch builder of B26 (station files for code-held words)

Read first, in order: work/RULES_FOR_BUILDERS.md, the end of ../BACKLOG.md from "The owner's focus" (Q31 to Q40 and B25 to B32, the owner's words verbatim), work/21/PLAN.md (sections 2, 5, and your batch's own section), work/18/AUDIT.md rows for your variables, work/19/DESIGN.md and work/20/SUMMARY.md (the content file and its address), Reading/Database/templates/README.md (md editing, B30).

Your batch writes the station JSON for its (C) variables in the folder the audit names (00_ folders included, Q34), with display words only for classical names (Q35: the engine keeps its keys), and switches each variable's record in Reading/Database/datamap/variables.json from code to the station. No app file changes. The words are copied exactly as the app holds them today: read them from the code, never retype them. Every member and form of each variable gets its unit at the B29 address.

Then: `node tools/build-template-twins.mjs` writes the md mirrors (never hand-write an md), the four map steps, `node tools/build-reading-content.mjs`, and its `--check`.

Proof (PLAN.md section 5, S batches): every new unit read back with `unit()` from the content file equals the code words for every member, checked by a script you write (keep it in your notes folder). The gates. The live dist: every file but the reading-content chunk (and files that name its hash) byte for byte main's.

Batch L0 (the loading rails and the proof tool) is still being built and may land while you work. When main moves, rebase, keep main's side of every generated file, and rerun the twin tool, the four map steps and the content tool (they are deterministic). Never hand-merge a generated file.

Other S batches run beside you. Touch only your batch's station files and your own variables' records in variables.json.

Write notes with Bash heredocs. Keep PROGRESS.md as a ledger often: the container has restarted twice today. Freeze as local commits, do not push. Report in under 200 words: the variables done, units written, station files made, the proof numbers, and anything that did not fit.

## Lessons from round 2 (on main since 572a3c2d), binding on S4 to S8
- List every code place that still holds a variable's words under `source.also` in its record (file:line plus the name on that line, checked on that line). The copy check and the edit lock read it.
- Lock each switched variable (the lock and lock base mechanism of round 2, see work/24/R2/SUMMARY.md): its words read-only in the md, refused by the sync, and `npm run check` red if the station word differs from its lock base.
- Take NOT_IN_STATION off each switched record, and say in its note that the app still reads code until its screen batch.
- Put new words in keys of their own beside `units` when a generator copies `units` whole into an app module, so no app file changes.
- Test every mode of every tool that writes the station files you touch (generators with --polish, --fix, --adopt and the like, the md sync, the twin tool) on a scratch copy: none may drop or change your keys or lose a word. Mend any that does, and prove it.
- Words you find only in code that the map never counted: do not move them, list them under "For the J batches" in your SUMMARY.md with file and line.

## Round 4 note (S7, S8)
Round 3 (S4, S5, S6) is not on main yet: it is the stack head 1482a04d (remote branch claude/wip-b26-R3), in its check. Build your worktree from 1482a04d, not origin/main, because you need S6's changes (tools/datamap/recount.mjs and templates.mjs read station files in 00_ folders) and S4's lock extension. Read work/25/S6/SUMMARY.md first and follow its pattern for station files beside a card. When round 3 lands on main (possibly with small mends), rebase onto main as the brief says. A QA baseline capture is using this machine's CPU: builds are slower than usual.
