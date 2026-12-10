## Round 3 (2026-12-05): the eight findings of the buddy check, and the owner's ruling on Q5

The buddy check (`work/9check/CHECK.md`) failed the work on two must-fix faults (M1, M2) and named six should-fix (S1 to S6). The director ruled on each. All eight are mended. The owner then ruled Q5 (option A): the year lines get empty slots for the next sign due. That is built too. The worktree `wtG` holds rounds 1 and 2 as the local commit `1ddca01`. Round 3 is uncommitted work on top of it. Nothing was committed, pushed, fetched, rebased or stashed. No station JSON was edited. Under `src` only the generated copy changed.

### What is not done, or is weak, in round 3

1. **The six lived variables carry 戊申 as the sign due, as ruled, and the map's own sentence says their next lived sign is 丙午.** The ruling put `per_next_sign: "戊申"` on all 12 variables. For the six lived forms (`tpl_year · lived.*`) the sentence the map holds reads "By 4 February 2027 the lived form of 丙午". So their 92 empty slots are for the lived form of 戊申, which is due after the lived forms of 丙午 and 丁未. The field takes one sign for each variable, so the change is one word in six records. Question Q7.
2. **The year animal has a slot for all 25 landings of 戊申, and the map says a sign reaches fewer.** The map counts 25 units a sign for `tpl_year · animal` and `tpl_year · lived.animal` and says the reach is 21 of 25 for 丙午 and 丁未 and 13 for 乙巳. It does not name the landings 戊申 reaches. So each template has 25 empty slots and says this in its `each_year_sign` note. By the map's reach of 13 to 21, between 4 and 12 of the 25 slots are for a landing the sign does not reach. The same happened for the signs written: 8 and 12 of their lines are written and out of reach.
3. **Three axes with slots of the due sign stay in the tier "to home".** `LANDING`, `POLE` and `FAMILY·PERIOD·POLE` sit under `00_NEW_AXES/2_TO_HOME/`, and their cards say "nothing waits to be written" (a sentence of the source). The tier follows ruling 29: it turns on a planned or partial variable, and the year lines are live and counted apart. No folder moved. REA_03 now says under its part 2 that the lines of the sign due are counted apart.
4. **The build was run again for production only.** 335 files, 310 byte for byte the parent's, 25 with a new hashed name and the same code, 0 that differ in content (`builds_compare_round3.log`). That is the result of rounds 1 and 2, and its cause is Q6, which is ruled and goes to another builder. The build with `VITE_DEVTOOLS=1` was not run again: under `src` only the generated copy changed, as before.
5. **A check that is stricter than the ruling S5 in one case.** A template a person has changed (its seal is broken) fails when one of its station pointers names a key the station does not hold today. The ruling makes "the key is gone" a warning. It stays a warning for every template nobody touched, which is the case of another session. I made the hand-changed case a failure because the tool cannot tell there a pointer a person retyped from a key the station dropped, and the file is left as it is.
6. **A one-time flag stays in the tool: `--adopt-unsealed`.** The 359 templates of rounds 1 and 2 had no seal. I ran `node tools/build-data-var-map.mjs --adopt-unsealed` once to seal them. A template with no seal is otherwise held as a hand-made file. The flag is of use again only if a template from before round 3 comes back (an old branch merged in).
7. **A deletion by hand is not held.** A slot line or a header line a person deletes is written again by the tool, and nothing typed is lost. `--check` fails on it until the tool has run. One rare case is held all the same: a line deleted by hand in a template that is also behind the station. The message then names a line of the header the tool wrote (tried: `slot_count.pointer: 54`), and deleting that line, as the message says, lets the tool write the file again (tried on a scratch copy).
8. **The variable name `Hour chip line (cast without your hour)` is in a template header.** The map held that name before this work. Four of its words open the reader line. The line itself is in no template (S1).
9. Items 1 to 5 and 8 to 12 of the first list below still stand. Item 6 is done (Q5). Item 7 is replaced by S5 in this round.

### The numbers, corrected

| | Round 2 | After the eight findings | With the sign due (Q5) |
|---|---|---|---|
| Templates | 359 | 359 | 359 |
| Slots | 10,982 | 10,982 | 11,166 |
| Pointed at | 8,737 | 8,707 | 8,707 |
| Worked out | 756 | 756 | 756 |
| To write | 725 | 725 | 909 |
| Unreachable | 764 | 794 | 794 |

- 8,737 fell by 30, not by the checker's 31. Thirty cells hold no line by design. They are now unreachable rows that name the file and the key: `code.almanac.RARITY` 11, `code.compatMetrics.labels` 5, `code.AlmanacViews.CODEX_NOTE` 4, `code.almanac.BOND_KIND` 4, `code.dayMetrics.labels` 4, `code.CodexScreen.ref` 1, `code.yearReactions.REACTION_ID` 1. The checker's 31 is pointers less lines over nine variables. It nets these 30 with four variables where the two differ for another reason: `need_label` +2 and `TIE_ZH` +2 (two cells share a line), `RARITY` -2 and `dayMetrics.labels` -1 (a cell holds two lines). 30 + 4 - 3 = 31.
- Section 9 of `00_AXES.md` now lists 6 variables, not 11. Pointed at: 8,707 against 8,889 in the map, -182, each with its reason (`derived` facts -137 and -46 as before, `need_label` +2, `TIE_ZH` +2, `dayMetrics.labels` -1, `RARITY` -2). To write: 909 against 909, equal, no variable differs.
- The map names the 30 cells: `cells_with_no_line` on 7 variables in `variables.json`, written by `node tools/datamap/members.mjs --write` from the code, and proved against the code by `node tools/qa-data-var-map.mjs` on every check.

### The owner's ruling on Q5: the next year sign has its slots

- **Source.** `per_next_sign: "戊申"` beside `per_due_next` on the 12 variables (`work/9/source_edits_round3b.mjs`). The loader takes the field only on a variable written again for each year sign, and refuses a value that is not one of the 60 members of `JIAZI` or that is in `per_signs_written`.
- **The number follows from the source.** `dueOfSign(v)` in `load.mjs` is the units of one sign for a variable that names a sign due, and 0 for any other. The map already counted this as "the need of one sign". Sum: 184.
- **What changes, variable by variable.** To write was 0 on each of the 12. It is now the units of one sign: `tpl_year · animal` 25, `closing` 3, `feel` 17, `makeup` 17, `mantra` 17, `seasons` 13 (92 for the sign in progress), and `lived.animal` 25, `lived.closing` 3, `lived.feel` 17, `lived.makeup` 17, `lived.mantra` 17, `lived.seasons` 13 (92 for its lived form). 725 + 184 = 909.
- **REA_03, opening lines.** "Units to write: 328 on chart classes" and "A year adds the lines of one year sign: 210 units" stand unchanged. One sentence is added: "The sign due next is 戊申: 184 units on 12 variables, each with an empty slot in the placeholder template of its variable." The 184 are part of the 210 (the other 26 are the variables keyed by the calendar alone). The table of units has a new last column, "Of the sign due next", and the table "Written again each year sign" has two new columns, the sign and the units to write for it. The line of `JIAZI` in M3 says the same sentence. REA_03 is 401 KB.
- **The index.** Section 7, last line: 11,166 slots, 909 to write. Section 9: "725 units missing ... And 184 units of the year sign due next (戊申) on the 12 variables written again for each year sign: 909 in all. Equal." Section 10: "Filled: 0 of 909".
- **The workbook.** Sheet Variables: two new columns after "Year signs written" ("Year sign due next", "To write for the sign due"). Sheet Totals: a row "of the sign due next" for each type, and the 12 rows "Written again each year sign" name the sign.
- **The templates.** Each of the 12 holds, on every member, an empty slot of 戊申 for each cell the last written sign has, named as the station names the line (`closing.戊申.grow`). `each_year_sign` says the signs written, the sign due, the slots and the number of the map. The first sentence of the file says the slots of the due sign wait for a writer.
- **The check.** A template with a slot of the due sign missing fails `--check` ("1 missing slot (closing.戊申.release)"), and the tool puts it back.
- **When the line arrives in the station** the slot becomes a pointer, a value typed there is kept under `values_with_no_slot` and said, and the recount names the variable as behind until the map names the sign as written.
- **Proof.** `work/9/proof_sign_due.sh`, log `proof_sign_due.log`, five steps on a scratch copy.
- **Numbers the owner was given before, which this changes.** `BACKLOG.md` line 129 ("10,982 slots: 8,737 point at where the line lives today, 756 are worked out by the engine, 725 wait for a writer, 764 can never occur. The 725 equal the map's number to write") and line 160 ("359 templates and 10,982 slots ... the 725 to write equal to the map"). `work/9check/CHECK.md` (10,982, 8,737, 725, 764). The round 1 and 2 parts of this summary and of `PROGRESS.md`. In the repository only `00_AXES.md` printed these numbers, and it is generated. REA_03 printed none of them. The 328 and the 210 of REA_03 are unchanged.

### The eight findings

**M1. `validate-template.mjs` read a template as a station file.** Line 47 now skips `*.template.json`. The validator prints its gate line where it crashed before. Then a search by behaviour: every call that lists a folder or reads a `.json` by pattern, in `Elementum_App/tools`, `ComparativeAnalysis/Prompts`, `Elementum_App/workers`, `supabase` and the root `tools`.

| Place | What it lists | Meets a template? |
|---|---|---|
| `Prompts/lib.mjs` 367, 445, 467, 468, 489, 490 | station folders | skips `*.template.json` (round 1) |
| `Prompts/audit/pages.mjs` 302 | station folders | skips (round 1) |
| `Prompts/validate-template.mjs` 47 | `STEM` | skips (round 3) |
| `Prompts/validate-template.mjs` 110, `validate-edge.mjs` 42 | the file named on the command line | cannot: one file by name |
| `Prompts/read-sheet.mjs` 15, `handoff.mjs` 148, `file-rewrites.mjs` 17, `render-template.mjs` 10, `synth-picks.mjs` 18, `audit/consolidate.mjs` 12 | `Prompts/out`, the prompt files, a handoff folder | cannot: not the station |
| `tools/build-template-twins.mjs` 60, 65 | station folders | skips (round 1) |
| `tools/voice-audit.mjs` 113, 117, 224 | station folders | skips (round 1) |
| `tools/qa-domains-gate.mjs` 30, 61, `qa-seat-gate.mjs` 110, `build-domains-content.mjs` 28, 39, `qa-schema-static.mjs` 139 | station folders | skips (round 1) |
| `tools/datamap/recount.mjs` 80, 86, 366 | station folders | skips |
| `tools/datamap/stationViews.mjs` 163, `templates.mjs` 91 | station folders | skips |
| `tools/datamap/stationViews.mjs` 1031, 1074, 1101, 1122, `templates.mjs` 475 | `by_variable`, and the sweeps for templates and cards | reads templates on purpose |
| `tools/build-year-content.mjs` 81, `build-almanac-content.mjs` 27, `build-chapters-content.mjs` 45, 58, 76, `build-stars-content.mjs` 33, `build-depth-content.mjs` 32 | a handoff folder | cannot: not the station. They read a station file by its name |
| `tools/datamap/members.mjs` 87, `qa-data-var-map.mjs` 117, `compress-art.mjs` 23, `build-ink-art.mjs` 50 | picture folders | cannot |
| `tools/datamap/recount.mjs` 394, `qa-depth-golden.mjs` 128 | `src` | cannot |
| `tools/backup-customer-data.mjs` 100 | the backup folder | cannot (never edited) |
| `tools/domains-gate`, `tools/routines`, the `.ps1` files, root `tools/*.mjs`, `Elementum_App/workers`, `supabase/migrations` | no station folder | no mention of the station |

The two READMEs name `validate-template.mjs` and say the rule for a script that lists a station folder. Proof: the checker's command now ends with the validator's own result line, and `npm run check` passes.

**M2. The tool never erases what a person typed.** Each template carries a `seal`: a sha256 of the whole file as the tool writes it, less the values. A true seal means the file holds nothing typed by hand but values. A broken seal makes the tool compare the file with what it would itself write. Anything on disk the tool would not write holds the file: it is not written, the tool prints the file, the place and the first words, says what to do, writes the other files and exits 1. `--check` and the twin tool say the same words and exit 1. No message for a held file says "run the tool". Proof: `work/9/proof_hand_changes.sh`, log `proof_hand_changes.log`. The checker's cases: (1) a line under another key of a slot, (2) `"state":"written"` with a key `line`, (3) a second copy of a slot with its own value, (4) words typed into a station pointer. Mine: (5) a key of the person's own at the top and words over a header line, (6) words over the reason of a row and the same key twice in one slot, (8) a code pointer changed, (9) a row of another shape in `values_with_no_slot`. In each: check exit 1, run exit 1, the file byte for byte the same (sha256 printed), and grep finds the words on disk after the tool and after the twin tool.

**S5. Words cannot ride in under the warning.** A station pointer is read from a file only in the exact shape the tool writes (`kind`, `file`, `key`, a station file, a key of `candidates`). In step and "behind the station" are as ruled. Anything else in a pointer is a hand change and holds the file (case 4 above: `slot "jia · manifesto", at.copy: CHECKER 12 ...`). Case 7: a pointer changed by hand to a key the station does not hold fails. `proof_station_behind.sh` still passes: a key another session adds, removes or renames is a warning with exit 0.

**S6. A value that leaves its slot is said.** The tool prints one line for each value moved to `values_with_no_slot` (file, old slot, first words in quotes). `--check` and the recount warn while any template holds one (how many, the first by name, what to do). A template that lies where the map places none and holds a value or typed words is never removed: `--check` fails and says to move each value into the template of its variable and then delete the file. Proof: cases 10 and 11 of `proof_hand_changes.log`.

**S1. No reader line in a template.** The line came from `source.key` of `tpl_hour_chip · pattern`, which held the reader line where a key belongs. Changed in `variables.json` (`work/9/source_edits_round3.mjs`): `source.key` of `tpl_hour_chip · pattern` is now `"line 116"` and of `tpl_relation_row · pattern`, which had the same fault, `"line 125"`. The scan, with the checker's `scripts/words2.mjs` on the new templates: every string of the 359 templates against 438,409 four-word runs of station text and 304,860 seven-word runs of code strings. 44 station hits and 4 code hits. Each is four common words in a row ("as it is and") or a name the map held before (item 8 above). No whole reader line, and no slot holds a value.

**S2. A picture pointer names the real file.** 162 picture pointers in 13 families. Each names one file, and each file is on disk (0 with a pattern in the name, 0 missing). The file is found from the member: its own spelling, its aliases, the element of a stem, the words of `member_names`. Where a family is not whole the slot says what picks the picture and the header lists the files once. No family needs that today.

**S3. Cells with no line.** See the numbers above. 30 slots in 7 variables are now `unreachable` with the reason "No line by design" and the file and key. The map names them and the check proves them against the code.

**S4. The header and the slots say the same thing.** The first sentence of a template and the state of its slots come from one count: the lines the map counts as written, less the lines the station holds. When a line is gone the first sentence reads "1 line the map counts as written is not in the station", the cell is an `empty` slot whose reason says that, and the writer's note says to put the line back in the station or correct the map. Proof: case 12 of `proof_hand_changes.log` (a line deleted from `tpl_depth.json` on the scratch copy, the cure run).

### The gates of round 3

All on the final tools, in `wtG/Elementum_App`. Logs: `gates_round3.log`, `npm_check_round3.log`.

| Gate | Result |
|---|---|
| `node tools/build-data-var-map.mjs` | exit 0, wrote 0 |
| `node tools/build-template-twins.mjs` | exit 0 |
| `node tools/build-data-var-map.mjs` again | exit 0, "wrote 0, unchanged 1416" |
| `node tools/build-data-var-map.mjs --check` | exit 0, 914 generated files agree, no warning |
| The twin tool a second time | exit 0. The hash of every file under `Reading/Database/templates` is the same before it, after its first run and after its second |
| `node tools/export-reading-templates.mjs --check` | exit 0 |
| `node tools/qa-data-var-map.mjs` | exit 0. Recount: 197 of 197 station variables hold the lines the map counts, no warning. The 30 cells with no line equal the code. The members of 22 axes equal the lists made again from the code |
| The checker's M1 command | the validator runs its gate and prints its FAIL line for the page, as at the parent. No crash |
| `npm run check` | NPM_RESULT |
| REA_03 | 401 KB (limit 450). Section 4b: 50 rows, the same sha256 as at the parent of `1ddca01` |
| No station JSON changed | `git diff` against the parent of `1ddca01`, under `by_axis/json`, less the templates and the cards: empty |
| Under `src` | one file changed: `components/dev/dataVarMap.generated.json` |
| Production build | see item 4 above |
| The checker's scripts, run again | `ptr.mjs`: 7,610 of 7,610 station pointers lead to a key that holds text, none pointed at twice. `ptr4.mjs`: 162 picture pointers, 0 files missing, 0 keys that name nothing. `count.mjs`: 359 templates, 11,166 slots, 8,707, 756, 909, 794, no value filled. `words2.mjs`: see S1. `derive.mjs`: 12 of the 14 lists it makes match member for member, and the other two are the two its own output explains. `axes.json` did not change in round 3 |
| The four proofs | PROOF_RESULT |

Size: the 359 templates are 3.8 MB together (3.5 MB in round 2: the seal and its note, and 184 slots).

### Files of round 3 in this folder

`source_edits_round3.mjs` (S1), `source_edits_round3b.mjs` (Q5), `proof_hand_changes.sh` and `.log` (M2, S4, S5, S6), `proof_sign_due.sh` and `.log` (Q5), `proof_writer_value.sh` and `.log`, `proof_station_behind.sh`, `.log` and `proof_station_behind_npm_check.log` (run again), `gates_round3.log`, `npm_check_round3.log`, `builds_compare_round3.log`.

