# B29 summary: the cell address before B26

Builder of B29, 7 December 2026. Worktree `scratchpad/wt20` from origin/main d5b5aec5. Two local commits, not pushed: bf7f0311 (part 1, the map) and 2228424d (part 2, the content file and the loader). Ledger: `PROGRESS.md`. Evidence: `scripts/`.

## What is done

1. A member for every slot (`tools/datamap/templates.mjs`, `axes.json`).
   - A compound member that ends in `-` is read from a key that stops before it (正官|formed|none|- from `zhengguan_ge · status.formed.none`).
   - A key that heads several members goes to the one among them with no line of its own, as `depthResolve.js` falls back from the path note to the status note (偏财|formed|none|output reads `piancai_ge · status.formed.none`).
   - The axis lists the spellings: FAMILY takes `feeds`, `tames`, `you tame`, STRUCTURE its eleven pinyin keys (`jianlu_ge`). `relation_labels`, `tpl_type · mode`, `STRUCTURE · reading` and `STRUCTURE · status` now list their slots by member.
   - A line written for a cell the axis does not list takes the words of its key as its member (`mind.even`, `jianlu_ge.formed.none`, `土_土.catalyst`), less a form the listed members end in, and keeps `out_of_reach`.
   - Survey (`scripts/survey.out.txt`): 0 station slots with no member, 0 cells shared (323 and 2,259 before).
2. One short form per list item: its number from 1 after the word of its list (`1.phrase`, `mech.3`, `ledger.1.word`), the same on every member. `recount.mjs` hands each line its unnamed list items.
3. The year sign is a step of its own. `reading-content.json` format 2: variable > sign (`-` when not written per sign) > member > form > alternate. Loader: `unit(variable, member, form, alternate, { sign, values, missing })`, `signs`, `units` and `members` with `{ sign }`. No key index. 1.58 MB, 7,610 units.
4. `00_AXES.md` section 10 counts a word typed in a `not_due` slot as not due, apart from the slots to write.

## Proof

- `scripts/proof-a.out.txt`: 4,111 of 4,111 units of the 119 (A) variables with words equal the generated modules, through the new address. 7,610 of 7,610 leaves back through `unit()`. Members `-`: 0. Slot-name forms: 0. The sign step works (`tpl_year · feel` 丙午 found with `{ sign }`, null without).
- The tool still keeps a unit the map leaves with no member or a shared cell, and names each one on every run. Today it names none.
- `scripts/typed-words.out.txt`: a word typed in a `not_due` slot and one in an empty slot of `tpl_year · tease` are kept through the map tool and the twin tool. `--check` stays at exit 0. Section 10 reads "Filled: 1 of 596 ... typed in a slot that is not due yet: 1". The file was restored after.
- No slot id of any template changed. `STRUCTURE · status` gains one unreachable cell: 正财|formed|none|output shares the note of 正财|formed|none|- (the map's "two states read one note").
- B27 rows still agree: 537, 537, 537, and 313 not due (`work/19/scripts/agree.mjs`).
- Gates on 2228424d: eslint 0 errors (91 warnings, the baseline). `npm run check` exit 0. The four map steps: the second run writes 0, `--check` exit 0, no recount warning. `npm run build` exit 0. The live dist matches main's byte for byte (`scripts/dist-diff.txt` empty). No DevBar, data-devbar, dataVarMap or reading-content in it.

## Weak

- A line no reader reaches is named by its key's own spelling (`jianlu_ge.formed.none`), not the axis spelling. It is not a member of the axis.
- The head fallback rule follows `depthResolve.js` for STRUCTURE_STATE. Any other compound axis with that key shape gets the same rule.
- `dataVarMap.generated.json` (dev only) was rewritten by the map tool.

## Round 2: the check's should fix (work/20check/CHECK.md S1)

Rebased on origin/main 7a2f8db9. Three local commits, not pushed: 55e31261 (part 1), c1030e4d (part 2), 06fa4a39 (part 3).

- The 228 units the map marks out of reach stay in `reading-content.json` and are listed once, per variable, under `out_of_reach` (format 3, 1.60 MB). They are 216 lines written for cells the axis does not list and the 12 `lived.animal` cells of 乙巳. `members()` leaves them out unless `{ outOfReach: true }` (`tpl_depth · STRUCTURE · status`: 86, with the option 116). `isOutOfReach()` tells, and `unit()` still returns their words by address.
- Their member spelling stays (it names where the words live). Each template slot names its own reason ("Written for jianlu_ge.formed.none, a cell that STRUCTURE_STATE does not list, so no reader reaches it ...").
- Proof (`scripts/proof-a.out.txt`): the 228 slots in the map equal the 228 addresses in the file. 4,111 of 4,111 (A) units, 7,610 of 7,610 entries back through `unit()`, no member `-`, no slot-name form.
- `work/19/DESIGN.md` "For B26": a resolver tries the path member first, then the `|-` member. The section also describes the out-of-reach list and format 3.
- Gates: eslint 0 errors (91 warnings), `npm run check` exit 0, the four map steps (second run writes 0, `--check` exit 0), the content check current, the build passes, and the live dist matches main's byte for byte (`scripts/dist-diff.txt` empty).
- Not done: check notes N3 (making `--check` fail on a unit with no member) and N4 (FAMILY `count_source` names the three new spellings).

## Round 3: check notes N3 and N4

Rebased on origin/main 314dc5ca. Four local commits, not pushed: 5876c806 f53fd5a9 60c924d0 e34d8d7b.

- N3: `build-reading-content.mjs` ends with exit 1, in `--check` too, and names every unit with no member or on a shared cell. Two breaks planted in a scratch copy (`scripts/planted-break.out.txt`). With the FAMILY spellings feeds and tames taken out, it names 10 units with no member and 6 on shared cells, exit 1. With list items unnumbered in the template tool, it names 2,255 units on shared cells, exit 1. The clean copy exits 0.
- N4: the FAMILY `count_source` names feeds, tames and you tame, added by B29 for the keys of RELATION_LABELS.
- Gates on e34d8d7b: eslint 0 errors (91 warnings), `npm run check` exit 0, the four map steps (second run writes 0, `--check` exit 0), the content check current, the build passes, and the live dist matches main's byte for byte (`scripts/dist-diff.txt` empty).
