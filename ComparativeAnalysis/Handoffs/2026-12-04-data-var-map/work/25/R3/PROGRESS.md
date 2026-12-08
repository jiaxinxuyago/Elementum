# R3 progress ledger (round 3 merge: S4, S5, S6)

- Worktree scratchpad/wtR3 from origin/main 06e8d10a. Cherry-pick order S4 (16f74ca0, 525bebe1), S5 (e1f537b3), S6 (43b958e6, 27f5be7a).
- Merged: c5793c48 09244f57 (S4), ee64f9f2 (S5), deb5f9f7 1482a04d (S6). Conflicts only in generated files: HEAD's side, then twins, map steps, content. hand-kept PASS, union PASS, batch proofs fail only on the other batches' units. Next: tools proofs, lock proofs, gates.

## R3 mend (8 December 2026), from the check's two should fix points

- Read RULES_FOR_BUILDERS.md, BRIEF_S.md with the round 2 lessons, 25check/CHECK.md. Worktree scratchpad/wtR3, head 1482a04d, clean.
- Point 1 done in the worktree, not yet committed: nine entries added to source.also on five records by scripts/mend/add-also.mjs (it refuses an entry unless the file, the line, the name and the words are on that line). scripts/mend/also-check.mjs: 36 records, 124 entries, 64 with a name, 0 problems.
- Search of all 36 records: scripts/mend/places2.mjs (any fixed piece, the wide net) and scripts/mend/places3.mjs (the whole unit on a line, the strict pass). Nothing more to add. Judged and left out: BlueprintFigures.jsx:26 TIE_WORD (S6 lists it for the J batches as words the map never counted), "is your Core" at JourneyStage.jsx:1834 and 1895 and journeyData.js:632 (the map's tpl_share_coreline words), journeyData.js:692 (a prefix the code cuts off, not drawn).
- Point 2 done in the main folder (notes): 1 line added to S4/SUMMARY.md, 2 to S5/SUMMARY.md, 3 to S6/SUMMARY.md, each checked on its line in the code. No word moved.
- Next: twin tool, four map steps, content tool and check, gates, build and dist compare, commit, rebase on origin/main, rerun.
- Mend committed in wtR3 as 4b1f7adc on 1482a04d (31 files: variables.json typed, 30 written by the tools). Before the commit: twin tool exit 0, map steps wrote 7, then 0, --check exit 0, content tool and --check exit 0, reading-content.json byte for byte as before, lockBase --check 793 words, sync --check exit 0, eslint 0 errors 91 warnings, npm run check exit 0.
- The J list lines of point 2 are on origin/main already: the director's notes commit 25dfc116 took them in from the main folder. They are not in the mend commit.
- Rebased the six commits onto origin/main a6fd109b with no conflict. New head 84d3016f. Outside the notes the tree is the same as 4b1f7adc.
- On 84d3016f: twin tool exit 0, map wrote 0, twin, map wrote 0, --check exit 0, content tool and --check exit 0 (8,403 units, the file byte for byte 1482a04d's), lockBase --check exit 0, sync --check exit 0, eslint 0 errors 91 warnings, npm run check exit 0, npm run build exit 0. Tree clean after every step.
- Live dist of 84d3016f against a live build of origin/main a6fd109b: 334 files each, diff -rq empty. No DevBar, data-devbar or dataVarMap in it. Logs: logs/mend/.
- Not pushed. SUMMARY.md written.
