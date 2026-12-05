# Work 9: questions

Each has a recommended option A. The smallest safe step was taken for each, and the work went on. None blocks the gates.

## The director's rulings (2026-12-04, round 2)

- Q1: A stands. The 12 pointer templates stay in `00_NO_AXIS/`.
- Q2: changed, and built. A station key added, removed or renamed by another session never fails the check. The template is then behind the station: a warning with the cure, exit 0. `--check` still fails on a missing template, a missing slot, a slot the map does not hold, broken JSON, a header changed by hand, and a pointer to code, the engine, an icon or a picture changed by hand. Proof: `proof_station_behind.sh` and its log.
- Q3: A stands. `held_in: "POSITION"`.
- Q4: A stands. The row stays and says the file is gone.
- Q5 and Q6: with the owner. Nothing was done for them.

## For the director

### Q1. The 12 facts keyed by no axis: where their templates go

The ruling says NONE gets a line in the index and no folder. The ruling also says every variable has one template in the folder of its axis. Twelve variables are keyed by NONE (the birth chart, the age, a date, the account email and the like). They are all derived facts with nothing to write.

- A (taken, recommended). Their 12 pointer templates sit in `by_axis/json/00_NO_AXIS/`, with a card that says the folder is not an axis folder. NONE has a line in the index and no axis folder. Every variable then has a template: 359 of 359, and `--check` has no exception.
- B. No template for the 12. The index names them. `--check` is taught that a variable keyed by NONE has no template.

To change to B: one constant (`NO_AXIS_DIR`) and one line in `folderOfVariable` of `tools/datamap/templates.mjs`.

### Q2. `--check` compares the pointers of a template, and the pointers come from the keys of the station

Rule 5 asks that pointer slots are generated and checked exactly. So a template is compared by `--check`, unlike the files that repeat station words. A change of words in the station never changes a template. A station key added, removed or renamed does, and then `npm run check` fails until the twin tool has run (the station's rules already ask for the twin tool after every station edit).

- A (taken, recommended). Keep it exact. The message names the template and the slot.
- B. Mark the templates of station variables as files that read the station, so `--check` skips them, and add a lighter test (each template exists and holds every member).

This matters on the day this work lands: if the station on main has gained or lost a key since `2c761e3`, run the map tool, the twin tool and the map tool again after the merge.

### Q3. The folder of POSITION × 7

The seven seats had no folder and no card. Their one variable (`POSITION.slot_zh`) is read from code, and its station twin sits in the 70 seat files of the folder `POSITION`, whose own axis is `GOD_POSITION` × 70.

- A (taken, recommended). A new key on the axis, `held_in: "POSITION"`. The card of the folder keeps `GOD_POSITION` as its head and lists `POSITION` under "Classes held inside this folder". `station_folder` stays null.
- B. Set `station_folder: "POSITION"`. Then the card of the folder is headed by POSITION × 7 and `GOD_POSITION` × 70 becomes a class held inside it.

### Q4. The obsolete row `icon.inline:b0d306`

Its file (`share/ShareCardOverlay.jsx`) was removed on 2026-12-04, so the inline drawing is no longer in the code.

- A (taken, recommended). The row stays as the record, says the file is gone, and carries `lives_in_exists: false`, as one other row already does.
- B. Take the row out of `obsolete.json` (271 rows).

## For the owner, through the director

### Q5. Empty places for the next year sign

Twelve variables are written again for each year sign. Their templates hold a slot for each line of the signs written so far (乙巳, 丙午, 丁未) and none for the sign that is due next, because the map holds the next sign as a sentence (`per_due_next`: "By 1 July 2027 the year after, 戊申") and not as a field a tool can read.

- A (recommended). Add one field to those 12 variables, the next sign due (`per_next_sign: "戊申"`), and let the tool add the empty slots of that sign: about 210 slots. A small change to the source and to `templates.mjs`.
- B. Leave it. The slots of a new sign appear when its first lines are in the station.

Nothing was done for this: A changes the planning numbers the owner reads (210 more slots to write), so it is the owner's call.

### Q6. A changed map renames the built files of the app

Found while proving that the app is untouched. The dev bar loads the map's copy by a name that holds a hash of its content, and that name is written into the DevBar chunk in a production build too (the JSON file itself is left out of production). So every change to the map renames the DevBar chunk, then every chunk that names it: 25 of the 335 built files get a new name, with the same code inside. A reader's browser then fetches those files again after the next deploy. It was already so before this work (every map change since the dev bar's tab was built did the same).

- A (recommended). Accept it until the release, and fix it with the release: the dev bar fetches the copy by a fixed name, or the DevBar chunk is left out of production. It is a change under `src/`, which this task could not make.
- B. Leave it for good. The cost is a larger download for returning readers after a deploy that follows a map change.

## Round 3 (2026-12-05)

Q5 is ruled by the owner (A) and built: see SUMMARY.md, "Round 3". Q6 is ruled and goes to another builder.

### Q7. For the owner: which sign is due next for the six lived forms

The ruling on Q5 put `per_next_sign: "戊申"` on all 12 variables written again for each year sign, and that is what is built. Six of the 12 are lived forms (`tpl_year · lived.animal`, `lived.closing`, `lived.feel`, `lived.makeup`, `lived.mantra`, `lived.seasons`). Their one written sign is 乙巳. The sentence the map holds for them reads: "By 4 February 2027 the lived form of 丙午 and the Fire Goat painting. By 1 July 2027 the year after, 戊申." So the lived form due first is 丙午, and the lived form of 戊申 comes two years after it. Today the six templates hold 92 empty slots for the lived form of 戊申 and none for the lived form of 丙午.

- A (recommended). Set `per_next_sign` of the six lived variables to `丙午`. One word in six records of `variables.json`, then the ordered tool sequence. The 92 slots change their sign and their names (`lived.closing.丙午.grow`). No number changes: 184 units, 909 to write. A value a writer has typed into a slot of 戊申 by then is kept and said, under `values_with_no_slot`.
- B. Leave 戊申 on all 12, as ruled.

Nothing was done for this beyond the ruling: it changes which lines a writer is asked for first.

A second point on the same slots, for the owner to know and not to rule: the year animal has a slot for all 25 landings of the sign due, and the map says a sign reaches 13 to 21 of them and does not name which. The template says so.

Ruling on Q7 (the director, 2026-12-05): A. Built: `source_edits_round3c.mjs`, see SUMMARY.md, the end of "Round 3".
