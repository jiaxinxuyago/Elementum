# F10: retire the content that can never reach a reader. A brief for a content session

Backlog item F10. Written 2026-12-04. It serves the owner's ruling Q7 of that day: written units that can never show are retired to the station's `__ore`, kept, never deleted.

The full list is `F10_dead_units.json`, beside this brief: one row a unit, with `file`, `key`, `variable`, `kind`, `action`, `words`, `sha1`, `reason`, `proof`, `code_reader` and `ore` (the shape of the retired row in that file). Its `meta` block holds every total below. A `key` is a path inside the file: `candidates.units["<unit key>"]` in a unit file, and a dotted path elsewhere, with `[n]` for the item of a list.

## 1. What is in the list

Two kinds. Dormant: the only reader of the unit is a fallback that cannot fire, because the line it stands in for is always written. Unreachable: the unit is keyed to a case no chart produces. Every key was opened in its file on 2026-12-04 at 22:50 UTC (commit ddb0e8f) and found with its text. None has moved and none is gone.

| Class | What you do | Units | Words | Files |
|---|---|---|---|---|
| A | Retire. This session, alone | 328 | 8,620 | 30 station files |
| B | Leave. It is retired only with a code session, in one change | 382 | 1,420 | 64 station files |
| C | Leave. The text lives in code and has no station file | 34 | 156 | 2 code files |
| D | Hold. Each waits on an answer from the owner | 2 | 34 | 2 station files |
| E | Keep. The list named it and a chart reaches it | 1 | 18 | 1 station file |
| All | | 747 | 10,248 | 94 station files, 2 code files |

The ruling counted 741 units (420 dormant, 321 unreachable). The list holds 747: those 741, four child forms of a year line written on 4 December that sit in the same dead cell, and the two units of class D.

## 2. Class A: what to do, in order

Step 0. Check before you touch anything. By script, for every row with `action: "retire"`: open the file, find the key, and confirm that the first 12 hex digits of the SHA-1 of its text equal `sha1`. Stop and report on any miss. Confirm that each file reads back unchanged through `JSON.stringify(doc, null, 2) + "\n"` (every one did on 4 December).

Steps 1 to 6. One file at a time, by script. Move the text, exactly as it is, into the shape of section 3. Then run the tool of that file, from `Elementum_App`.

| Step | File under `Reading/Database/templates/by_axis/json/` | Units | Words | Then run |
|---|---|---|---|---|
| 1 | `TEMPLATED/tpl_almanac.json` | 31 | 802 | `node tools/build-almanac-content.mjs` |
| 2 | `TEMPLATED/tpl_chapters.json` | 34 | 743 | `node tools/build-chapters-content.mjs` |
| 3 | `TEMPLATED/tpl_depth.json` | 55 | 1,370 | `node tools/build-depth-content.mjs` |
| 4 | `TEMPLATED/tpl_stars.json` | 18 | 876 | `node tools/build-stars-content.mjs` |
| 5 | `TEMPLATED/tpl_year.json` | 53 | 3,412 | `node tools/build-year-content.mjs` |
| 6 | `ELEMENT_PAIR/*.json`, all 25 | 137 | 1,417 | no tool: transcribe `src/content/pairs.js` |

Step 1 also rewrites `workers/push/almanacCopy.js`, a generated file. Three entries leave it (`mind.even`, `order.even`, `mark.decade`). The worker has its own line behind each. Do not deploy it.

Step 6 takes the poles `catalyst` and `friction` out of `carry` and `carry_yin` in every file. In 8 files `carry_yin` is then empty: take the empty key out as well (土_土, 土_火, 木_土, 木_木, 木_火, 水_水, 火_火, 金_金). Make `src/content/pairs.js` match by hand: the same two pole lines leave every `carry` and `carry_yin`, and an emptied `carry_yin` block leaves with them (91 lines in all). Two cells hold a remedy with no clause (木_水 and 土_土, `carry_yin.friction`).

Step 7. Run, from `Elementum_App`:

```
node tools/export-reading-templates.mjs --check
node tools/build-template-twins.mjs
npm run check
```

All three passed on a scratch copy after steps 1 to 6 (the 28 node steps of `npm run check`. eslint was not run there). A run of 51,000 charts on that copy then drew the same 2,759 keys the same number of times as before the retirement, and asked for no key it had not asked for before.

## 3. The shape: the station's own

One set name in every file: `retired_<date>_never_shown`, where `<date>` is the day you do the work (YYYY-MM-DD). The name carries the status and the date. The note is the ruling, written once in each file that keeps a `$provenance` list:

> owner Q7 (2026-12-04): written units that can never show are retired to __ore (backlog F10). Each unit with its reason and proof: ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/F10_dead_units.json

Use the path the list has on the day of the work.

Two sets already in the station were read as the model. `tpl_depth.json` holds `candidates.__ore.retired_2026-11-29_unshown`: 41 units no screen reads, each under the key `units.<unit key>`, and one `$provenance` row for the set with `field`, `adopted_from`, `date` and `ruling`. `tpl_almanac.json` holds `__ore["retired_2026-11-14_never_shown (AM5 A)"]`: 27 units at the top level of the file, and the 24 that left `candidates.units` left `provenance` too, because that table lists the units in use and nothing else.

| File | The unit leaves | The text goes to | The note goes to |
|---|---|---|---|
| `tpl_almanac.json`, `tpl_year.json` | `candidates.units` and its entry in `provenance` | `__ore["<set>"]["<unit key>"]`, top level | no list in the file: the map's obsolete row (section 6) |
| `tpl_depth.json` | `candidates.units` | `candidates.__ore["<set>"]["units.<unit key>"]` | one new `$provenance` row: `{"field": "units (55 keys)", "adopted_from": "<path of the list>", "date": "<date>", "ruling": "<note>"}` |
| `tpl_chapters.json`, `tpl_stars.json` | `candidates.units` | one new row a unit in `candidates.__ore.retired`: `{"key": "<unit key>", "text": "<text>", "replaced_by": "", "why": "<note>", "date": "<date>"}` | one new `$provenance` row: `{"adopted_from": "<path of the list>", "count": <units left>, "replaced_or_retired": <units moved>, "date": "<date>", "ruling": "<note>"}` |
| `ELEMENT_PAIR/*.json` | `candidates.carry.<pole>`, `candidates.carry_yin.<pole>` | `__ore["<set>"]["carry.<pole>.<part>"]` and `["carry_yin.<pole>.<part>"]`, top level, as `retired_2026-11-29_humanized` is written there | one new `$provenance` row: `{"field": "carry, carry_yin", "date": "<date>", "ruling": "<note>", "replaced": "<n> line(s), see __ore.<set>"}` |

## 4. Rules

1. Never delete. A text moves to `__ore` letter for letter.
2. Touch the keys of class A and nothing else. No other key, no reordering, no reformatting. Write each file with `JSON.stringify(doc, null, 2) + "\n"`.
3. Never run `export-reading-templates.mjs` with `--harvest`. Never run wrangler or any deploy.
4. Do not edit a component, an engine file or a tool. The only files of `Elementum_App` you change are `src/content/pairs.js` by hand and what the tools of section 2 write.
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

Class D: `TEMPLATED tpl_depth · bond.none_hard.nohour` waits on the owner's answer to ENG-Q3. `domain_note.ahead.Love` in `tpl_domains.json` is out of reach as the resolver stands, and the Beta 1 audit left it open for the owner. Both were written on 4 December.

Class E: `TEMPLATED tpl_chapters · ground.matches.grow.lived.b` is reachable. The map counts it as never met in 51,000 charts. A scan of 413,101 charts found 10 that draw it today, among them a reader born 1966-11-03 at 12:00 and one born 1983-07-26 at 12:00, both cast in Beijing.

Two dormant sets of class A keep a dead read in code: `almanacResolve.js:69` (the Almanac copy of a year energy line) and `almanacResolve.js:90` (the Blueprint copy of a year landing). With the unit gone each read falls to a sentence built in code, never to an empty line. Taking the two reads out is for a code session.

## 6. What to tell the data map's owner afterwards

The map lives in `Reading/Database/datamap/`. After class A, say:

1. `written_unreachable` goes to 0 on 31 variables: `ELEMENT_PAIR.carry` and `.carry_yin`, the five of `tpl_almanac` (`ENERGY · day`, `ENERGY · month`, `TEMPLATED · head.energy`, `· head.lead`, `· mark`), the four of `tpl_chapters` (`ENERGY · decade`, `· favours`, `· year`, `TEMPLATED · land`), `tpl_depth · TEMPLATED · bond` and `· bridge`, `tpl_stars · STAR · reading`, and the 17 of `tpl_year`. It goes from 30 to 19 on `tpl_depth · STRUCTURE · status` until class B is done.
2. Two variables move to `obsolete.json` with the status `retired_ore`: `tpl_almanac · ENERGY · year` (19 units) and `tpl_depth · TEMPLATED · year_bond` (6 units). After class B four more follow: `CONDITION.run_line`, `ELEMENT_GOD.adj_chips`, `GOD.adj_catalyst`, `GOD.adj_friction`.
3. Two retired sets need an obsolete row, each with the date and the note of section 3 as its `why`: `ore.TEMPLATED.retired_<date>_never_shown` (3 files, 139 units, 5,584 words) and `ore.ELEMENT_PAIR.retired_<date>_never_shown` (25 files, 137 units, 1,417 words). The row `ore.TEMPLATED.retired.in_candidates` gains 52 units (34 of `tpl_chapters`, 18 of `tpl_stars`).
4. `tpl_chapters · TEMPLATED · ground` has 44 units, not 43, and nothing out of reach.
5. `tpl_depth · TEMPLATED · bond.none_hard` and `tpl_domains · domain_note` keep 1 out of reach each. The three code variables of class C stay dormant.
6. Section 12 of `work/2/base/counts.md` is settled for 17 of its 23 units: the ten `early.b` decade lines and the six punish alternates are out of reach by rule, and the ground alternate is reachable.

Then the owner of the map runs `node tools/build-data-var-map.mjs` and `node tools/build-template-twins.mjs`. The recount in `node tools/qa-data-var-map.mjs` names every variable still out of step.

## 7. What was not confirmed

- eslint was not run on the scratch copy. Every other step of `npm run check` was.
- The proofs of class C were not rechecked beyond the note of the map: that every unit whose draft sentence uses `GLOSS` or `STAR_GLOSS` is written.
- The other six units of section 12 of `counts.md` (23 less the 17 above) were not found by name. No unit of this list rests on a run alone: each row cites the rule in code that keeps it out of reach.
- Whether the entry of a retired unit stays in `provenance` in `tpl_almanac.json` and `tpl_year.json` is the director's call. This brief follows what the file did before and takes it out. The entry survives in git.
- The station as it will be on the day of the work. Step 0 settles it.
