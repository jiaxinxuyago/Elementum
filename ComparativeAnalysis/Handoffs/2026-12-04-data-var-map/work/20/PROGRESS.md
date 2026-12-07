# B29 progress ledger

Builder of B29 (the cell address before B26), from work/19/DESIGN.md "B29" and the director's rulings. Worktree: scratchpad/wt20 from origin/main. Notes: work/20/.

Rulings: the year sign is its own step, unit(variable, member, form, alternate, { sign }). No index by station key. A member for every slot. One short form per list item (PART). 00_AXES.md counts a typed word in a not_due slot as not due, never as to write.

## Steps
- [x] Worktree, node_modules linked
- [x] Baseline main dist
- [x] Survey: which slots have member null, which forms collide, by variable
- [x] Map fix: members for null slots
- [x] Map fix: list items get a part form
- [x] Year sign as a step: tool, file, loader
- [x] 00_AXES.md filled count for not_due
- [x] Proofs, map steps, gates, dist, commits, SUMMARY

## State for a resumer
Done. Head 06fa4a39 in scratchpad/wt20, three commits over origin/main 7a2f8db9, not pushed. Part 1 (bf7f0311) is green on its own (its content file built by the tool of that commit). If main moves: rebase, take main's side of generated map files on conflict, run the four map steps and node tools/build-reading-content.mjs, then the gates and a fresh main dist diff.
