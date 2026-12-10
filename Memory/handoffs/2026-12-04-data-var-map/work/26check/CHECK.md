# Check of B26 round 4 (S7, S8), head 27885547 on 1a7dd45a

Checker: an agent that built none of it. Checked 8 and 9 December 2026 in four worktrees of my own in the scratchpad, since removed: wtR4c (the head, gates and builds), wtR4c0 (1a7dd45a, the base builds), wtR4cx (experiments), wtR4cr (the rebase). Ledger: `LEDGER.md`. My compare script: `words.mjs` (output `words.out.txt`). My other scripts: `scripts/`. Their outputs: `out/`.

I formed my view from the code first and read the builders' notes in `work/26/` after. The container restarted once during the check. The two tests it cut were run again from a clean tree.

## Result: PASS WITH NOTES

- The words are right: 53,791 checks against the app code over the 20 variables, 0 differences, all 307 units reached. Main's 8,403 units are unchanged.
- Nothing in the app changed: the live dist is byte for byte 1a7dd45a's. The dev build differs only in the dev map data.
- No tool loses a word or a key in any mode.
- The lock holds for all 307 words from the md side and from the JSON side, on all 20 records.
- The new rule `members_beside_axis` is narrow and weakens no check on any other record. The 13 places under `engine_keys` are keys, none is drawn on a screen.
- No must fix. Six should fix, all small. Number 1 belongs before the push. Numbers 4 and 6 are the director's.

## Must fix

None.

## Should fix

### 1. `code.MergedViews.pillOf`: four code places are not in `source.also`

`components/journey/journeyData.js:853, 854, 859, 860`, in `characterLine`: "Release it." and "Grow it.", the pill's button words with a full stop. The energy page prints them (EnergyJourney.jsx:373, JourneyStage.jsx:1274). The record lists 48 other lines and all are right. These four hold the same words and neither builder's scan met them.

- Today the lock holds through the other places.
- Mend: add the four lines to the record (button, with a full stop), as round 3 did for the relation row and its tails.
- Beside them, lines 855 and 857 hold "Keep the mix.", which is not the keep word of the pill. It is counted nowhere and belongs in the J list.

### 2. `engine_keys` is read by no tool

I set `engine_keys` to the number 42 on one record and added a place in a file that does not exist to another. The map tool, `lockBase --check` and `sync --check` all pass. The S8 builder says so too.

- The 13 places are right today (see the new parts, 2).
- Mend: the loader checks the field as it checks `members_beside_axis`: a list of "file:line name" strings on a record whose source is the station, each file there, and no place under both lists.

### 3. One rule for a written word that no reader reaches

S7 marks the rank word "need" out of reach (`written_unreachable_cells`). S8 leaves four words of the same kind in reach: `rarity.repeat.month`, `repeat.year`, `void.month`, `void.year`.

- I ran 67,200 month and year readings on 400 charts (`out/rarity.txt`). A month or a year leads with bind, clash, frame, harm, punish or quiet, never with repeat or void.
- The code says why: a repeat scores 20 times at most 1.3, under the 30 a lead needs, and void is a signature of a day only (engine/almanac/index.js:183, 207, 221).
- Pick one rule for both batches. Marking the four out of reach is the one S7 used.

### 4. The page bindings still say NOT_IN_STATION (the director's, not the builders')

After this round no variable carries the flag. `pages.json` still carries it on 457 bindings of 86 variables, and all 86 now have the station as their source. The builders were told to touch only their records in `variables.json`, so they left it.

- The generated document now reads: "0 variables are text a reader sees ... They fill 315 fields. 0 units." (`Reading/Documents/REA_03_Reading_Generation_Schema.md:358`). The 315 has not moved since before round 2 (88, 56, 20, 0 variables).
- Mend: take the flag off the bindings when their variable has the station as its source, or have the tool read it from the variable.

### 5. `members_beside_axis`: two small gaps

- A beside word that no station line uses passes with no message (test T8). Mend: the template tool or the recount names it.
- For a record that carries the field, the check "units above the product with forms 1" is off. With `energy_row` set to 9 units while the station holds 5, the map and the content tool pass and only the recount warns (T9). A recount warning never fails a check. Mend: for such a record, fail when the map's count is ahead of the station's.

### 6. The plan does not name three screens the lock of `energy_current` waits on (the director's)

`work/21/PLAN.md` names none of `OnboardingSteps.jsx`, `CompatFriendSteps.jsx`, `CompatFriendB1.jsx`. The six lines the record lists there are right: each prints "Forward / Yang" or "Inward / Yin", the same two words as the profile. J4's file list needs the three files, or the lock of this record never comes off.

## The new parts of this round

### 1. `members_beside_axis` (S7, load.mjs and templates.mjs)

What the rule does: a record names words beside its axis, each with its reason. A station line whose key starts with such a word sits on that member, in reach. The loader refuses a word that is a member or an alias of the axis, a word not in lower case, an empty list, an empty reason, and a record whose source is not the station.

Planted tests on a scratch tree (`scripts/plant.mjs`, `out/plant.txt`). In each, the lock base was renamed with the key, so only the member was wrong:

| Test | Planted | Outcome |
|---|---|---|
| T1 | A wrong member on another record (`statusLabel`, formed as formd) | The content tool exits 1: "3 units with no member" |
| T1 on the base | The same kind of plant on 1a7dd45a (LIFE_STAGE, 长生 as zz) | The same: the content tool exits 1. A wrong member fails there before S7 and after it |
| T2 | `need_label`, the axis member shown as shwn | The content tool exits 1 (14 units with no member) |
| T3 | `need_label`, the beside member rank as rnk | The content tool exits 1 |
| T4 | `energy_row`, the axis member grow as grw | The content tool exits 1 |
| T6, T7 | A beside word that is an axis member, an empty list, a capital, a code source, an empty reason | The loader fails each, and every tool after it stops |
| T10 | The field taken off `need_label` | The content tool exits 1 |
| T5 | T1's wrong key, and the record made to name formd beside the axis | Everything passes. The member formed then has no line and nothing says so |
| T8, T9 | See should fix 5 | Pass |

- So the rule is opt-in for one record at a time, and a wrong member on any other record fails as before. On the two records that carry it, a wrong axis member and a wrong beside member both fail.
- A note on where it fails: the map loader does not fail on a wrong member. The content tool does, with exit 1, and `npm run check` runs its `--check`. That is the same on main.
- T5 is the way the rule can be misused. It takes a hand edit of two files that shows in the diff.

### 2. `engine_keys` (S8): are the 13 places keys?

Yes, all 13. I read each line.

- A bond type name reaches a screen by one road only: `yearResolve.js:55` sets `mark: b.type`, and the year page prints the mark (AlmanacYearB2.jsx:124 and 296, AlmanacViews.jsx:535). The bonds come from `engine/almanac/index.js`, which takes its types from `branchBonds` (chartDepth.js:205 to 216) and writes 伏吟 at index.js:196. Those eight lines are under `source.also`.
- The 12 places of `code.almanac.BOND_KIND` under `engine_keys` are tables keyed by the names (index.js:41, chaptersResolve.js:31 and 32, depthResolve.js:55 and 188) and tests of `b.type` (index.js:188 and 223, depthResolve.js:193, 330, 335, season.js:41).
- `depthResolve.js:197` makes a bond with type 刑 for a punishment of three branches. That bond goes to the Blueprint only. No Blueprint view prints `type`: the label comes from the bond label frames and the figure reads `kind`. So it is a key.
- `yearReactions.js:37` REACTION_ID is a table keyed by the 13 names. The names a page prints come from TABLE and the two pushes, which are under `source.also`.
- I searched every src line for the seven bond names and 伏吟. Every line outside comments is under one of the two lists.

### 3. The counts that changed, judged

Each matches the code.

- `code.positions.GATES` 16 to 40: ten spellings a gate. The chapter is typed three ways (The Early Chapter, Early Chapter, Early), the ages four ways, the part of life in two tables with two different words.
- `code.MergedViews.pillOf` 3 to 6: `pillOf(row, it)` gives the word and the button word. Keep is Keep on both.
- `code.AlmanacViews.energy_row` 3 to 5: three phrases and the two heads of the row.
- `code.depthResolve.need_label` 10 to 13, and 1 out of reach: two state tables (the label and the figure), five rank words, two absent lines, the frame.
  - The word out of reach is the rank word "need", for a fourth first-rank need. The season table has 120 cells with 1, 2 or 3 first-rank stems (37, 80, 3), never 4. On 584 Blueprint runs the most in one chart is 3. The mark is right.
- `code.depthResolve.bond_label` 6 to 13: a verb and a line for each of six kinds, and the line of three branches.
- `code.BlueprintFigures.TIE_ZH` 4 to 6: six kinds, as the code table has.
- S8 changed no count.

### 4. `code.ProfileScreen.energy_current` and the three screens

The six lines hold the two words exactly (`words.mjs` compares each). `pages.json` counts them as fixed labels of the onboarding step and the friend form. Listing them under `source.also` keeps the lock on until those screens read the station too, which is the safe side. See should fix 6.

## Notes

- **Words in code the map never counted.** The builders' two lists cover what I found (the short gate names of BlueprintFigures.jsx:24, the four words of DomainsViews.jsx:24, the landing phrases of almanacResolve.js:33 and the rest). To add: "Keep the mix." (should fix 1) and the article and " · " of the Blueprint title (depthResolve.js:339).
- **Glue the code keeps**, each named in its provenance row: the gate name with " Gate" cut off, the lower case of the bond verb and the capital put back on the label, the small first letter of the landing verb in almanacResolve.js:32.
- **Three spellings of one chapter name and four of one age span** are now four units each. After the lock comes off, nothing checks that they agree.
- **`REA_03_Reading_Generation_Schema.md` is 418 KB of a 450 KB limit.** It was 407 KB after round 3.
- **The dev build.** With the chunk hashes put aside, 2 of 338 files differ: the dev map data (the 20 records, and the totals of the flag) and `sw.js` (the revision of index.html, and one short name the minifier picks).
- **One locked edit holds back the whole md twin**, as in rounds 2 and 3.

## Evidence

### 1. Words

- `words.mjs` reads the code of the tree: tables sliced from the source or imported, the code's own expressions sliced from their lines and run, the JSX text of a line with its expressions run, and the resolvers and the engine run on 500 seeded invented charts (never the birth the rules name).
  - S7: the gate words from 18 tables, lists and patterns. `pillOf` itself. The need label line of depthResolve.js run for every rank and state, and the rank function and the absent lines of the figure. The two bond label lines run on made bonds of every type and on punishments of three and four gates. The two energy rows of AlmanacViews.jsx. Then `resolveBlueprint` on 584 runs: the structure names, the status word, 996 need labels and 1,283 bond labels, each matched to its frame.
  - S8: the tables. `reactions()` for ten year stems on every chart (11,535 names). `branchBonds()` with every passing branch and `readPeriod()` over days, months and years (37,721 bond types). `hexOf()` for all 64 numbers and `worldSign()` for the nine years. The profile's expression and the six typed labels.
  - Result: 20 variables, 53,791 checks, 0 differences, 307 of 307 units reached (`words.out.txt`).
  - Mutation test: one word changed in each of the 20 variables in a scratch content file. All 20 were caught.
- The content file (`out/content_cmp.txt`): main's 8,403 units all unchanged, 307 added in exactly the 20 changed records. Each count equals the map's `units`, but for `need_label` (14 in the file, 13 in reach). `out_of_reach` 228 to 229, that one cell.
- No existing station file changed. 16 new station files. Every other changed file is one a tool writes (20 placeholder templates, 41 by_variable pages, 34 md files, 17 cards, the documents), and the map tools write 0 over them.
- `variables.json`: exactly 20 records changed.

### 2. Nothing missing, and the code places

- Code to station: every table entry and every line the code makes was compared. Station to code: every unit was reached.
- `source.also` and `engine_keys`: 145 entries on the 20 records. Each is a real file and line with its name or its quoted words on it.
- My search for typed copies outside them (`scripts/places4.mjs`, and a loose search for the phrases): the four lines of should fix 1. Every other hit is a key, another variable's table or a reading sentence.

### 3. Tools

On wtR4cx, with a snapshot of every leaf of the 285 station files before and after each run:

- `out/tools_test.txt`: chapters `--adopt`, `--polish --retire`, `--fix`, depth `--adopt`, stars `--adopt`, year `--adopt`, almanac `--adopt`, domains, dm-pools, the twin tool, the md sync with no edit. 0 strings lost in each. The 34 keys of the 29 station files in 00_ folders unchanged in each.
- `out/tools_default.txt`: default and `--check` of the six generators and dm-pools: exit 0, tree clean. Two md twins deleted: the twin tool writes them back byte for byte.
- An unlocked word still syncs (a tpl_compat headline): written, the old word in `__ore`, the round's keys untouched, `words.mjs` on that tree 0 differences.

### 4. The lock

- md side, one word at a time (`out/lock_md.txt`): a gate's chapter, the rank words first and need (beside the axis, one of them out of reach), the row head under (beside the axis), an animal, a bond sign and a reaction name (the two `engine_keys` records), the current. Each: sync exit 1, the row named with its code files, 0 station files and 0 src files changed, the typed md kept, the twin tool after it stops and keeps the md.
- md side, all at once: one read-only row changed in each of the 16 new twins. One sync: exit 1, 16 named, nothing written.
- JSON side, all 20 records (`out/lock_json.txt`): 20 of 20. `lockBase --check` exit 1 and named, the content tool refuses and the content file stays byte for byte, its `--check` exit 1.
- `npm run check` with a hand-edited word of each batch (`out/npmcheck_red.txt`): exit 1 twice, the word, its variable and its code files named, the content file unchanged.
- Clean head: 1,100 locked words (793 and 307). 307 read-only rows in the 16 twins. `NOT_IN_STATION` on none of the 20.

### 5. The app

- Under `Elementum_App/src` only `content/reading-content.json` and `components/dev/dataVarMap.generated.json` changed. Tools changed: `tools/datamap/load.mjs` and `templates.mjs`.
- Builds (`out/builds.txt`): live and dev of both trees, all four exit 0. Live: 334 files, `diff -rq` empty, no DevBar, data-devbar or dataVarMap. Dev: see the notes.
- Gates on 27885547 (`out/gates.txt`), the tree status empty before and after each step:
  - eslint: 0 errors, 91 warnings.
  - The four map steps: wrote 0, twins exit 0, wrote 0, `--check` exit 0.
  - `build-reading-content.mjs --check`: current, 8,710 units of 282 variables, 1.70 MB.
  - `sync-md-to-station.mjs --check`: exit 0, 284 twins.
  - `npm run check`: exit 0, writing nothing.

### 6. Rebase

origin/main is 2a8f664c (notes only past 1a7dd45a). The six commits rebase onto it cleanly (head c5e0fcc0 in my scratch worktree). The result differs from 27885547 only in 29 note files. On it: map `--check` 0, the content check current, sync `--check` 0, `lockBase --check` 0.

## Re-check of the mends (head ac776212 on origin/main 059eee7f)

**Result: PASS WITH NOTES.** The five mends hold. No must fix. Two small notes.

Checked 9 December in three worktrees of my own (wtR4m, wtR4m0, wtR4mx), since removed. Evidence: `out/recheck/`, `scripts/plant_recheck.mjs`.

- **Range-diff.** The six commits checked above are unchanged (all `=`). Seven mend commits follow.
- **Words.** `words.mjs` on ac776212: 53,791 checks, 0 differences, 307 of 307 units. Against 27885547 the content file holds every variable, address and word the same. Only `out_of_reach` changed (229 to 233).
- **Mend 1.** `code.MergedViews.pillOf` lists journeyData.js:853, 854, 859 and 860 (52 places now). "Keep the mix." is on S7's J list.
- **Mend 2.** The loader checks `engine_keys`. My two plants fail and are named (the number 42, a file that does not exist). So do three more: a place under both lists, a place moved off its line, an empty list. Every tool stops and the content file stays as it was.
- **Mend 3.** The four rarity cells are out of reach, with the reason and its four engine lines on the record.
  - `unit()` still returns each of the four by its address.
  - `isOutOfReach()` is true for the four and false for the day phrases of the same members.
  - `members()` still lists repeat and void. That is right: it leaves out only a member all of whose units are out of reach, and each of these keeps its day phrase. A reader of the content file asks `isOutOfReach()` for a cell.
- **Mend 4.** In `pages.json` the bindings with the flag went from 457 to 0 and the fields from 315 to 0.
  - No page differs in anything but this flag and its note.
  - No binding of a variable that is not station-sourced lost the flag. None carries it now: 19 code-sourced variables are left and none is a text type.
  - REA_03 line 358 reads "0 variables ... They fill 0 fields. 0 units." I counted the variables, the fields and the units from the two source files. The sentence is true.
  - Plant: the flag put back on one binding of `pillOf`. The map fails and names the page, the field and the variable.
- **Mend 5.** A beside word with no line (T8), `energy_row` at 9 units (T9) and `need_label` one unit too high all fail.
  - The map tool says it in one plain sentence: the record, the word or the two counts, and what to do.
  - The content tool and `lockBase.mjs` exit 1 with a Node trace. The fault is named clearly enough to act on: the line that starts "Error:" is the same plain sentence. It sits under a 300 character line of tool source and above the stack lines, so a reader who is not a programmer meets noise first. The twin tool and the sync wrap the same sentence in their own message.
- **The app.** Under `src` only the content file and the dev map copy differ from 059eee7f. Live dist: 334 files, byte for byte 059eee7f's, no DevBar, data-devbar or dataVarMap. Dev build, chunk hashes put aside: only the dev map data (the 20 records, and 94 pages for the flag) and `sw.js` differ.
- **Gates on ac776212.** eslint 0 errors and 91 warnings. The four map steps: wrote 0, twins exit 0, wrote 0, `--check` 0. Content check current (8,710 units of 282 variables). Sync check 0. `lockBase --check` 1,100 words. `npm run check` exit 0, writing nothing.
- **Rebase.** origin/main is 059eee7f, the stack's own base.

Notes:

1. On a mend 5 fault, the content tool and `lockBase.mjs` could catch the error and print the sentence alone, as the map tool does.
2. Two page notes of the Codex in `pages.json` still say in prose that every string of the Codex has no station file (ruling 12, NOT_IN_STATION). Round 3 moved the entries to `codex.json`. The sentence is stale.
