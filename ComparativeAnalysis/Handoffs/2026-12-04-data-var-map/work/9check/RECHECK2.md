FAIL. MF1, MF2, MF3 and SF1 are mended as ruled, and 47 of my 48 cases keep every typed word. One path is still open, and it is new in round 4. A copy of a template that holds typed words in a row of `values_with_no_slot` is deleted by a plain run when a template the map places holds the same slot and value. `--check` first tells the person to run the tool. The cure is one comparison.

# Re-check of aadade3 (round 4) on top of eef34d6, against 2c761e3

Checked 2026-12-05. I read `scratchpad/wtG` (HEAD `aadade3`, clean) and edited nothing in it. Every test that writes ran on my own copies, `scratchpad/wtK` at `aadade3` and `scratchpad/wtK0` at `2c761e3`. Both are removed. Nothing was committed, pushed, fetched, rebased, stashed or deployed. I kept the order rule on every run. My scripts are in `scratchpad/rk/`: `mut.mjs`, `case4.sh`, `all4.sh`, with one log a case in `m4/*.log`. The key output is quoted below.

## Must fix

### MF4. A stray template is deleted when its typed words sit in a row of `values_with_no_slot`

Where: `strayTemplates` in `Elementum_App/tools/datamap/stationViews.mjs`. A stray is `safe` when nothing outside values and rows has changed and "every value here is also in the file the map places now". Rows are compared only as `[slot, value]` pairs (`readStray` builds `values` that way). A pair also matches a slot value in the placed file. So the `why` and any other field typed into a row of the stray are not looked at, and the file is taken away.

Two cases, both on my copy:

1. `strayrowwhy`. The placed `MEASURES.day_line.template.json` has the row `{"slot":"old","value":"RK strayrowwhy same value","why":"tool why"}`. Its copy in `STEM/` has the same row with `"why":"RK strayrowwhy a why typed only in the copy"`.
2. The placed file has the value "RK pair a value" in slot `drive=Drive_low · a`. A copy in `STEM/` has the row `{"slot":"drive=Drive_low · a","value":"RK pair a value","why":"RK pairwhy a note typed only in the copy","source":"RK pairwhy my own field"}`.

```
$ node tools/build-data-var-map.mjs --check
    .../STEM/MEASURES.day_line.template.json: a generated template the map no longer places here
  For that file, run: node tools/build-data-var-map.mjs                          exit 1
$ node tools/build-data-var-map.mjs
  took away 1 card or template that the map no longer places there: .../STEM/MEASURES.day_line.template.json     exit 0
$ grep -r 'RK pairwhy' (and 'RK strayrowwhy a why') over the templates      → 0
```

The twin tool does the same (`m4/strayrowwhy.log`, twin variant). The words are lost in silence, after a message that says to run the tool. That breaks the ruling: a row is the writer's list, kept with every field. The case is narrow: it needs two copies of the same template, one changed by hand. But it is the same kind of fault as MF1. Cure: count a stray as safe only when each of its rows is in the placed file as a row equal in every field, and each slot value is in the same slot there.

## Should fix

### SF2. "Or remove the words yourself" is offered with no condition

`WHAT_TO_DO` ends: "move the words into "value" of a slot whose state is empty, or into the station file the pointer names, or remove the words yourself." It is printed for every held file, 67 times in my logs. The ruling says nothing typed is "advised away". The row warning says it well: "A row whose words you no longer need is yours to remove". Give this line the same condition, for example "or, if you no longer need them, remove them yourself".

### SF3. A round 3 template with typed words names a line of the tool as typed

Case `r3sealhead`: the round 3 file of `MEASURES.day_line`, with words typed over `what_this_is`. It is held as it should be, but the message lists two places:

```
      what_this_is: RK r3sealhead words typed by a person. A placeholder ...
      seal_note: The mark of the tool: a hash of everything in this file but the values. It lets the tool s...
```

The second is round 3's own `seal_note`, not words a person typed. The ruling asks that every message name the true cause. If the person follows it, they remove a line of the tool's own text, which loses nothing. This only happens with an old file that also has typed words. Cure: treat the seal_note text of round 3 as the tool's own.

## The builder's weak points

1. **`--check` fails on a file that differs only in layout, until the tool runs.** Acceptable. I tried six such cases: 4 spaces, sorted keys, Python `json.dump` with `\u` escapes and a value, a `é` in a value, a byte-order mark, and the seal edited. `--check` named the true cause each time ("the same content in another layout (key order, spacing or escapes). The run writes it in the layout of the tool and loses nothing", or "the seal is missing or does not match the file ..."). The run then kept every value and row and ended with exit 0. The cure is safe. One cost: a formatter run over the station folder fails `npm run check` until the map tool runs.
2. **A variable renamed and given other slots in the same edit reads as dropped.** The words are kept and the cure is safe. Case `renamevarslots`: `MEASURES.day_line` was renamed to `day_line2` and its alternates cut from 2 to 1, with a value and a typed note in the old file. The run, `--check` and the ordered run all end with exit 1. Each place is named with its words, and the file stays. The cure ("into the station file where each line belongs, or into an archive file of your choice. Then remove this file yourself") keeps the words. It does not point at `day_line2`, where the value belongs. Note: the tool could name the templates on the same axis and of the same type as likely homes.
3. **A stray from before round 4 with no `seal_parts` is held as "the whole file".** Acceptable. Nothing is deleted.
4. **The templates are 0.28 MB larger.** Acceptable.
5. **A true round 3 seal is still accepted.** Acceptable: no hand change rides in on it. The round 3 hash covers everything but the slot values and `values_with_no_slot`.
   - A typed header (`r3sealhead`) breaks the hash, and the file is held.
   - A typed `why` plus a field of the person's own in a row (`r3sealrow`) rides in as sealed. But round 4 keeps rows exactly as on disk, so both phrases are still there after the run.
   - A value (`r3seal`) is kept.
   - The one loss path for rows is MF4, which does not depend on the seal.
6. **`proof_hand_changes.sh` case 9 now says "THE FILE CHANGED".** That is right, because the run keeps the row and writes the seal again.
7. **The production build was not run again by the builder.** I ran it (below).

## The cases (`m4/*.log`)

For each case I ran `--check` first, then the map tool, then `--check`, then the twin tool, and counted every phrase marked "RK" on disk before and after.

| Result | Cases |
|---|---|
| Held: map tool, `--check` and twin tool all exit 1, file untouched, words the same (24) | beside, textkey, written, inpointer, pointerkey, header, newkey, nestedkey, dupslot, trailing (broken JSON), movedwords, copied, pyjsonnote, linevalue, twicekey, twicehead, r3sealhead. Through the ordered run (map exit 1, no twin): memberwords, dropvar, dropvarwords, renamevar, renamevarwords, renamevarall, renamevarslots |
| Kept: exit 0 after the run, words the same, each value that leaves its slot printed (23) | value, objvalue, valueonpointer, renameslot, moved, looserow, loosestring (a bare string row and a row with only a `why`), whynote (the three rows of MF1), escaped, bom, sorted, pretty, pyjson, seal, r3seal, r3sealrow, member, forms, nextsign, stationgains, behindvalue |
| Lost (1) | strayrowwhy (MF4), and the second form of it above |

`escaped` shows as "changed" in my count only because `café` is written back as `café`. The words are the same.

The round 3 findings, case by case:

- **MF1** (`whynote`): all three rows, with both copies of the `why`, are on disk after the run.
- **MF2**: no message says to delete a line, and no message names a false layout cause. `grep` over the 48 logs finds no "deleted whole" and no "delete the file". The old cause "the layout of the file differs" appears 0 times.
- **MF3**: every stray names each place with its first words. A rename names the new template (`MEASURES.day_line2`). A drop names the station or an archive file. No such file is ever taken away.
- **SF1**: `--adopt-unsealed` is no longer read: a run with it holds a file with a typed key, exactly as a plain run does. A file with no seal and nothing typed is taken up with exit 0.

## S5 again, from the side of a content session

In `tpl_stars.json` I removed one key, renamed one and added one, then ran `build-stars-content.mjs` and no twin tool. `npm run check` ended with exit 0. It printed the "behind the station" warning with the cure twice (the map check and the recount), and wrote nothing. The cure (map exit 0, twin exit 0, map, `--check` exit 0) cleared it: "No warning of the recount".

## Gates and numbers (on wtK at aadade3)

- The ordered run: map exit 0, wrote 0 of 1,416. The twin tool twice: the hash of every file under `Reading/Database/templates` was the same before, after the first run and after the second (`c72b5460d1961ae2`). The map tool again: wrote 0. `--check`: exit 0, 914 files agree, no warning. `export-reading-templates.mjs --check`: exit 0.
- `npm run check`: exit 0, 0 errors, 90 eslint warnings, "No warning of the recount". `git status` was empty after it.
- Numbers counted from the files: 359 templates, 11,166 slots, 8,707 pointed at, 756 worked out, 909 to write, 794 unreachable, 0 filled. The `slot_count` headers sum to the same.
  - The 725 equal the map's units less written, variable by variable.
  - The 184 are 戊申 on six variables and the lived 丙午 on six. Each is the name of a slot of the last written sign, with the sign changed.
  - 7,610 station pointers, all to a key that holds text. 162 picture files, all on disk. 30 cells with no line.
- Against `2c761e3`: no station JSON changed. Under `src`, `public` and `workers` only `src/components/dev/dataVarMap.generated.json` changed. Round 4 itself changes only the three tools, the two READMEs and the 359 templates.
- REA_03: 411,234 bytes. §4b has the same sha256 as at the base (`37fc6c37d9716c8d`).
- Production build: exit 0, 335 files, 0 JSON files, 0 templates, 0 map files. No `seal_parts`, `what_this_is` or `values_with_no_slot` in any file. The worktree was unchanged by it.
- Words: the 219 lines round 4 adds to the tools and READMEs have no em dash, no semicolon in prose, no italic, no hedge word in a message, and none of the five barred words.

## Not done

- I did not run the read watcher of M1 again. Round 4 changes only `tools/datamap/` and the map tool, and the clean `npm run check` and the twin tool passed.
- The `VITE_DEVTOOLS=1` build.
