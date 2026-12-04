# F10: retire the content that can never reach a reader. A brief for a content session

Backlog item F10. Written 2026-12-04, corrected the same day after the buddy check (the note at the foot). It serves the owner's ruling Q7 of that day: written units that can never show are retired to the station's `__ore`, kept, never deleted.

The full list is `F10_dead_units.json`, beside this brief: one row a unit, with `file`, `key`, `variable`, `kind`, `action`, `words`, `sha1`, `reason`, `proof`, `code_reader` and `ore` (the shape of the retired row in that file). Its `meta` block holds every total below. A `key` is a path inside the file: `candidates.units["<unit key>"]` in a unit file, and a dotted path elsewhere, with `[n]` for the item of a list.

## 1. What is in the list

Two kinds. Dormant: the only reader of the unit is a fallback that cannot fire, because the line it stands in for is always written. Unreachable: the unit is keyed to a case no chart produces. Every key was opened in its file on 2026-12-04 and found with its text, the last time on commit 9052894. None has moved and none is gone.

| Class | What you do | Units | Words | Files |
|---|---|---|---|---|
| A | Retire. This session, alone | 310 | 7,744 | 29 station files |
| B | Leave. It is retired only with a code session, in one change | 382 | 1,420 | 64 station files |
| C | Leave. The text lives in code and has no station file | 34 | 156 | 2 code files |
| D | Hold. Each waits on an answer from the owner | 20 | 910 | 3 station files |
| E | Keep. The list named it and a chart reaches it | 1 | 18 | 1 station file |
| All | | 747 | 10,248 | 94 station files, 2 code files |

The ruling counted 741 units (420 dormant, 321 unreachable). The list holds 747: those 741, four child forms of a year line written on 4 December that sit in the same dead cell, and two units of class D that were written on 4 December. The other 18 units of class D are among the 741.

## 2. Class A: what to do, in order

Step 0. Check before you touch anything. By script, for every row with `action: "retire"`: open the file, find the key, and confirm that the first 12 hex digits of the SHA-1 of its text equal `sha1`. Stop and report on any miss. Confirm that each file reads back unchanged through `JSON.stringify(doc, null, 2) + "\n"` (every one did on 4 December).

Steps 1 to 5. One file at a time, by script. Move the text, exactly as it is, into the shape of section 3. Then run the tool of that file, from `Elementum_App`.

| Step | File under `Reading/Database/templates/by_axis/json/` | Units | Words | Then run |
|---|---|---|---|---|
| 1 | `TEMPLATED/tpl_almanac.json` | 31 | 802 | `node tools/build-almanac-content.mjs` |
| 2 | `TEMPLATED/tpl_chapters.json` | 34 | 743 | `node tools/build-chapters-content.mjs` |
| 3 | `TEMPLATED/tpl_depth.json` | 55 | 1,370 | `node tools/build-depth-content.mjs` |
| 4 | `TEMPLATED/tpl_year.json` | 53 | 3,412 | `node tools/build-year-content.mjs` |
| 5 | `ELEMENT_PAIR/*.json`, all 25 | 137 | 1,417 | no tool: transcribe `src/content/pairs.js` |

`TEMPLATED/tpl_stars.json` is not touched. Its 18 lines are held (section 5, class D).

Step 1 also rewrites `workers/push/almanacCopy.js`, a generated file. Three entries leave it (`mind.even`, `order.even`, `mark.decade`). For the first two the worker has a line of its own behind. For `mark.decade` it drops the second half of the headline. No reader meets an empty line. Do not deploy the worker.

Step 5 takes the poles `catalyst` and `friction` out of `carry` and `carry_yin` in every file. In 8 files `carry_yin` is then empty: take the empty key out as well (土_土, 土_火, 木_土, 木_木, 木_火, 水_水, 火_火, 金_金). Make `src/content/pairs.js` match by hand: the same two pole lines leave every `carry` and `carry_yin`, and an emptied `carry_yin` block leaves with them (91 lines in all). Two cells hold a remedy with no clause (木_水 and 土_土, `carry_yin.friction`).

Step 6. The station check, the map and the twins. Run in this order, from `Elementum_App`, and read the exit code of each:

```
node tools/export-reading-templates.mjs --check
node tools/build-data-var-map.mjs
node tools/build-template-twins.mjs
node tools/build-data-var-map.mjs
node tools/build-data-var-map.mjs --check
```

The second command must exit 0 before you run the third. The twin tool deletes the generated views of the map (311 records in `by_variable/json`, 311 in `by_variable/md` and the cards under `by_axis/md`) and puts them back only when the source of the map is valid. A run of the map tool that exits 0 is the proof that it is. On the scratch copy a twin run after a failed map run left those views gone. Making the map tool exit 0, then running the twin tool and the map tool again, put every file back.

The twin tool rewrites 95 more files: 29 under `templates/by_axis/md`, 33 under `templates/by_variable/json` and 33 under `templates/by_variable/md`. They are generated from the station and they belong to the change.

Step 7. Bring the map's counts in step. Retiring units changes what `Reading/Database/datamap/variables.json` counts. Run the recount, `node tools/qa-data-var-map.mjs`: after step 6 it names 33 variables as ahead. Edit 29 of them as `Reading/Database/datamap/README.md` describes under "The recount". `meta.map_step` of the list gives the number for each variable:

- lower `written_unreachable` by the number of lines retired, and take the key out when it reaches 0 (on `tpl_depth · STRUCTURE · status` it goes from 30 to 19),
- lower `station_units` by the same number where the variable has that key,
- add one sentence to the end of `notes`: `<n> lines retired to __ore on <date> (ruling Q7, backlog F10).` Where n is 1 the sentence reads `1 line retired to __ore on <date> (ruling Q7, backlog F10).`

Keep the key order and the two-space layout: the file reads back unchanged through `JSON.stringify(doc, null, 2) + "\n"`. Leave four variables as they are, because the loader refuses the plain edit and the map tool then exits 1: `tpl_almanac · ENERGY · year` and `tpl_depth · TEMPLATED · year_bond` (a dormant variable must have `written` equal to `units`), `tpl_year · animal` and `tpl_year · lived.animal` (every sign must stay whole). They go to the owner of the map (section 6). Then run the last four commands of step 6 again, in the same order, and the recount again. It then names those 4 variables and 9 retired sets with no obsolete row, 7 of which were there before. 7 more files belong to the change. One is `variables.json`, which you edit by hand. The map tool writes the other six: `_generated.json` in `Reading/Database/datamap/`, `Reading/Database/REA_03_generation_schema.xlsx`, three documents in `Reading/Documents/` (`REA_01`, `REA_03`, `REA_03A`) and `Elementum_App/src/components/dev/dataVarMap.generated.json`.

Step 8. Run `npm run check`, from `Elementum_App`. It starts with eslint and then runs 29 node steps.

What was proven on a scratch copy on 2026-12-04, with steps 0 to 8 done as written: every command of steps 6 and 7 exits 0, and `npm run check` exits 0 (eslint with 0 errors and 90 warnings, then the 29 node steps). 137 files differ from the start: 29 station files, 5 content modules, the push copy, 95 twins and 7 outputs of the map.

## 3. The shape: the station's own

One set name in every file: `retired_<date>_never_shown`, where `<date>` is the day you do the work (YYYY-MM-DD). The name carries the status and the date. The note is the ruling, written once in each file that keeps a `$provenance` list:

> owner Q7 (2026-12-04): written units that can never show are retired to __ore (backlog F10). Each unit with its reason and proof: ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/F10_dead_units.json

Use the path the list has on the day of the work.

Two sets already in the station were read as the model. `tpl_depth.json` holds `candidates.__ore.retired_2026-11-29_unshown`: 41 units no screen reads, each under the key `units.<unit key>`, and one `$provenance` row for the set with `field`, `adopted_from`, `date` and `ruling`. `tpl_almanac.json` holds `__ore["retired_2026-11-14_never_shown (AM5 A)"]`: 27 units at the top level of the file, and the 24 that left `candidates.units` left `provenance` too, because that table lists the units in use and nothing else.

| File | The unit leaves | The text goes to | The note goes to |
|---|---|---|---|
| `tpl_almanac.json`, `tpl_year.json` | `candidates.units` and its entry in `provenance` | `__ore["<set>"]["<unit key>"]`, top level | no list in the file: the map's obsolete row (section 6) |
| `tpl_depth.json` | `candidates.units` | `candidates.__ore["<set>"]["units.<unit key>"]` | one new `$provenance` row: `{"field": "units (55 keys)", "adopted_from": "<path of the list>", "date": "<date>", "ruling": "<note>"}` |
| `tpl_chapters.json` | `candidates.units` | one new row a unit in `candidates.__ore.retired`: `{"key": "<unit key>", "text": "<text>", "replaced_by": "", "why": "<note>", "date": "<date>"}` | one new `$provenance` row: `{"adopted_from": "<path of the list>", "count": <units left in candidates.units>, "replaced_or_retired": <units moved>, "date": "<date>", "ruling": "<note>"}` |
| `ELEMENT_PAIR/*.json` | `candidates.carry.<pole>`, `candidates.carry_yin.<pole>` | `__ore["<set>"]["carry.<pole>.<part>"]` and `["carry_yin.<pole>.<part>"]`, top level, as `retired_2026-11-29_humanized` is written there | one new `$provenance` row: `{"field": "carry, carry_yin", "date": "<date>", "ruling": "<note>", "replaced": "<n> line(s), see __ore.<set>"}` |

## 4. Rules

1. Never delete. A text moves to `__ore` letter for letter.
2. In the station, touch the keys of class A and nothing else. No other key, no reordering, no reformatting. Write each file with `JSON.stringify(doc, null, 2) + "\n"`.
3. Never run `export-reading-templates.mjs` with `--harvest`. Never run wrangler or any deploy.
4. Do not edit a component, an engine file or a tool. By hand you change the station files of class A, `src/content/pairs.js` and `variables.json`. Every other file of the change is written by a tool of section 2: 4 content modules, the push copy, 95 twins and 6 outputs of the map. They belong to the change.
5. Leave classes B, C, D and E as they are.
6. Keep both tense lines of every bond in `tpl_depth.json`. A base line is dead only while its `.lived` and `.coming` lines are both written.
7. If a check turns red, stop, put the file back and report. Do not write a line to make a check pass.

## 5. Classes B to E: what you leave, and why

Class B is app code. It goes to a code session, or behind the design switch, in one change with the station. A content session that retires these alone turns `npm run check` red, because the checker compares each field with its copy in code. The reader that is left in code would draw an empty line if it ever ran.

| Variable | Units | Station files | The code that still names it |
|---|---|---|---|
| `CONDITION.run_line` | 3 | `CONDITION/` overfueled, balanced, underfueled | `src/content/mergedReading.js:17` to 21, `components/journey/journeyData.js:1066`, `components/journey/MergedViews.jsx:510`, `tools/export-reading-templates.mjs:84` to 86, `tools/qa-reading-coverage.mjs:124` |
| `ELEMENT_GOD.adj_chips` | 300 | `ELEMENT_GOD/`, all 50 | `src/content/k2.js` (the `adj` of each cell), `journeyData.js:450` to 451 and 463, `export-reading-templates.mjs:263` |
| `GOD.adj_catalyst`, `GOD.adj_friction` | 60 | `GOD/`, all 10 | `journeyData.js:244` to 255, 451 and 463, `export-reading-templates.mjs:236` to 237 |
| `tpl_depth · STRUCTURE · status`, the 19 notes keyed by function | 19 | `TEMPLATED/tpl_depth.json` | `tools/qa-domains-coverage.mjs:40` runs the older rules unless given `--v2`, and `npm run check` runs it without. It asks for 5 of the 19. Also `tools/qa-domains-shape.mjs:29` and `components/reading/depthResolve.js:254` |

The shape for a registry field, when that change is made, is the one of `STEM.who`: the field stays in `candidates` with the value `null`, the text goes to `__ore["<set>"]["<field>"]` (inside `candidates` for the `GOD` files, which keep their `__ore` there), `field_status["<field>"]` reads `RETIRED <date> (owner Q7)`, and one `$provenance` row is added.

Class C: 34 lines in `components/journey/journeyData.js` (`REL_HEAD_FALLBACK`, 5) and `components/reading/depthResolve.js` (`GLOSS`, 10, and `STAR_GLOSS`, 19). They have no station file, so they cannot go to `__ore`. They are the sentence the app falls back on when a unit is missing. A code session rules on them.

Class D, 20 units in three files, each waiting on the owner:

- `TEMPLATED tpl_depth · bond.none_hard.nohour` waits on the owner's answer to ENG-Q3. Written on 4 December.
- `domain_note.ahead.Love` in `tpl_domains.json` is out of reach as the resolver stands, and the Beta 1 audit left it open for the owner. Written on 4 December.
- The 18 lines `STAR <id> · reading.hour.lived` in `tpl_stars.json` (876 words). The map counts them as never read. They are read: the Hour Gate ends at age 120 (`components/reading/depthResolve.js:35`, read as lived past it at lines 77 to 80), the birth year list of the app starts at 1900 (`components/onboarding/OnboardingSteps.jsx:42`), and nothing caps the age. On 2026-12-04 every chart born from 1900 to 4 December 1905 with one of these stars in its Hour Gate draws the written line. The window grows by a year each year.

The question for the owner on those 18 lines:

- A (recommended). Keep them. Nothing changes. A reader who enters the birth of a grandparent born in 1900 reads a written line.
- B. A code session first caps the age the Hour Gate reads as lived, or the first birth year the app offers. The 18 lines are then dead and go to `__ore` in a later pass.
- C. Retire them now. A chart born 1900 to 1905 then shows the draft sentence of the code in place of the written line.

Class E: `TEMPLATED tpl_chapters · ground.matches.grow.lived.b` is reachable. The map counts it as never met in 51,000 charts. A scan of 413,101 charts found 10 that draw it today, among them a reader born 1966-11-03 at 12:00 and one born 1983-07-26 at 12:00, both cast in Beijing.

Two dormant sets of class A keep a dead read in code: `almanacResolve.js:69` (the Almanac copy of a year energy line) and `almanacResolve.js:90` (the Blueprint copy of a year landing). With the unit gone each read falls to a sentence built in code, never to an empty line. Taking the two reads out is for a code session.

## 6. What to tell the data map's owner afterwards

The map lives in `Reading/Database/datamap/`. Step 7 brings 29 variables in step. What is left for the owner of the map:

1. Two dormant variables hold no line in the station any more and move to `obsolete.json` with the status `retired_ore`: `tpl_almanac · ENERGY · year` (19 units) and `tpl_depth · TEMPLATED · year_bond` (6 units). After class B four more follow: `CONDITION.run_line`, `ELEMENT_GOD.adj_chips`, `GOD.adj_catalyst`, `GOD.adj_friction`.
2. `tpl_year · animal` (8 lines retired) and `tpl_year · lived.animal` (12 lines retired) need a ruling on their count: the map holds 25 units a sign, and a sign now holds 21 and 13 lines. Until then the recount names them as ahead.
3. Two retired sets need an obsolete row, each with the date and the note of section 3 as its `why`: `ore.TEMPLATED.retired_<date>_never_shown` (3 files, 139 units, 5,584 words) and `ore.ELEMENT_PAIR.retired_<date>_never_shown` (25 files, 137 units, 1,417 words). The row `ore.TEMPLATED.retired.in_candidates` gains the 34 units of `tpl_chapters`.
4. `tpl_chapters · TEMPLATED · ground` has 44 units, not 43, and nothing out of reach.
5. `tpl_stars · STAR · reading` counts 18 lines as out of reach, and a chart born 1900 to 1905 reaches them. Its count follows the owner's answer to the question of section 5. `tpl_depth · TEMPLATED · bond.none_hard` and `tpl_domains · domain_note` keep 1 out of reach each. The three code variables of class C stay dormant.
6. `tpl_depth · STRUCTURE · status` keeps 19 out of reach until class B is done.
7. Section 12 of `work/2/base/counts.md` is settled for 17 of its 23 units: the ten `early.b` decade lines and the six punish alternates are out of reach by rule, and the ground alternate is reachable.

## 7. What the proof rests on, and what was not confirmed

The proof of every unit of class A is a rule in code, cited in its row. Two runs stand beside the rules.

- The before and after run. 76,200 charts, births 1900 to 2026 (every year the app offers), one day and 24 hours a month, both genders, one birth in twelve with no hour, through every resolver, with 2026-12-04 as today. Before and after the retirement on the scratch copy it drew the same 1,644 unit keys the same number of times, read the same 1,177 year keys, and gave the same hash of every string on all 13 page models. The 18 held star lines were drawn 6,956 times, written.
- What that run cannot see. A chart it does not hold: the line of class E is reached by 10 charts in 413,101, and the first run of this brief (51,000 charts, births 1940 to 2024) missed the star lines of class D because of its years. A day other than 2026-12-04 as today. A lead that falls on one day of a year: each chart reads the Almanac on one day, so a birthday that starts a decade is seldom met, and the two lines of the decade mark rest on the rule in code and on the 255,855 such birthdays the buddy check ran. And the count of keys does not see the 137 lines of step 5 at all, because they are not keyed units.
- Step 5 rests on the code search: no file under `src` reads `carry.catalyst` or `carry.friction`, and the only reader of a carry cell takes six other states (`components/journey/journeyData.js:619` to 628). The hash of the page strings is the second witness. The buddy check showed that it moves when a carry line a reader sees is dropped.

Not confirmed:

- The proofs of class C were not rechecked beyond the note of the map: that every unit whose draft sentence uses `GLOSS` or `STAR_GLOSS` is written.
- Class B's 363 dormant units: the claim that their fallback cannot fire was read in code and not run. They stay in place, so nothing is lost if it is wrong.
- The other six units of section 12 of `counts.md` (23 less the 17 above) were not found by name.
- The slow test of the map, `npm run datamap:engine`, was not run on the scratch copy.
- Whether the entry of a retired unit stays in `provenance` in `tpl_almanac.json` and `tpl_year.json` is the director's call. This brief follows what the file did before and takes it out. The entry survives in git.
- The station as it will be on the day of the work. Step 0 settles it.

## Corrections after the check (2026-12-04)

The buddy check is `work/11/CHECK.md`. What changed in this brief and in the list:

- Must fix: the 18 `STAR <id> · reading.hour.lived` lines moved from class A to class D, with the reason and the question for the owner (A recommended: keep them). The old step 4 is gone and the steps are numbered again. Class A is 310 units, 7,744 words, 29 files. Class D is 20 units, 910 words, 3 files. The `meta` block of the list, its group names and the 18 rows are corrected.
- The run: its years are widened to births 1900 to 2026 and it now hashes every page string. Section 7 says what it sees, what it cannot see, and that step 5 rests on the code search.
- Step 6: the order of the map tool and the twin tool is given, with the reason. The 95 twins are named as part of the change.
- Step 7 is new: the recount and the edit of 29 variables of `variables.json`, with the four the loader does not let a session edit. Section 6 is cut down to what is left for the owner of the map.
- Step 8: `npm run check` starts with eslint, it passes, and the node steps are 29.
- Smaller: the time of the key check is one statement in both files. The line on the push worker says what it does for `mark.decade`.

After the second check (`work/11/RECHECK.md`), the same day:

- Step 7: the sentence added to `notes` reads "1 line retired" where one line is retired.
- The list: the 162 rows whose proof cited the first run of 51,000 charts now cite the run of 76,200 charts (births 1900 to 2026) beside it. Each was checked against that run: 145 keys are drawn 0 times, and the 17 lines of the Almanac copy are proven by the before and after run. The two rows of the decade mark say what a run cannot show for them.
- Step 7 says that `variables.json` is edited by hand and that the map tool writes the other six files. Section 7 names one more thing the run cannot see.
