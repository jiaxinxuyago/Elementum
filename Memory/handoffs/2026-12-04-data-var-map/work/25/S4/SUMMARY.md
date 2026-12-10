# B26 S4 summary: tpl_almanac and tpl_compat keys, the 5 code-sourced (B) records, and lock_whole_year

Builder of batch S4, 8 December 2026. Worktree `scratchpad/wtS4`, two local commits on origin/main 4787017c (notes only past 3937b929): 16f74ca0 (the station words, the records, the lock rule) and 525bebe1 (the almanac tool mend). Not pushed. Ledger: `PROGRESS.md`. Evidence: `scripts/`, `logs/`.

## What is done

14 variables switched from code to the station, 237 units, every one read from the code by a script, never typed.

| Variable | Station key | Units (forms) |
|---|---|---|
| `code.AlmanacDayB1.condition_head` | `tpl_almanac.json` `candidates.condition_head` | 2 (top_low, even) |
| `code.almanacResolve.landing_clause` | `tpl_almanac.json` `candidates.landing_clause` | 1 |
| `code.AlmanacViews.also_touched` | `tpl_almanac.json` `candidates.also_touched` | 3 (also, quiet, all_quiet) |
| `code.AlmanacMonthB1.landHead` | `tpl_almanac.json` `candidates.land_head` | 3 (pair, one, none) |
| `code.AlmanacViews.season_month_line` | `tpl_almanac.json` `candidates.season_month` | 3 (brings, trace, none) |
| `code.AlmanacDayB1.void_line` | `tpl_almanac.json` `candidates.void_line` | 1 |
| `code.almanacResolve.ahead` | `tpl_almanac.json` `candidates.ahead` | 3 (year, gate, decade) |
| `code.AlmanacYearB2.lock_whole_year` | `tpl_almanac.json` `candidates.lock_whole_year` | 1 (S3's fallback: the year voice gate refused it in tpl_year) |
| `code.CompatB1.measuresHead` | `tpl_compat.json` `candidates.measures_head` | 8 (you_give, they_give, you_lead, they_lead, highest, top_low, even, even_between) |
| `POSITION.term`, `POSITION.term_zh` | `POSITION/*.json` `candidates.term`, `term_zh` | 70 each, no station word changed |
| `POSITION.slot_zh` | `POSITION/*.json` `candidates.slot_zh` | 70 (see below), no station word changed |
| `tpl_hour_chip · pattern`, `tpl_relation_row · pattern` | their own station files, `candidates.pattern` | 1 each, no station word changed |

- New words sit in keys of their own beside `units`: `build-almanac-content.mjs` copies `units` whole into `almanac.js` and the push worker. No new key starts with "TEMPLATED tpl_almanac · head." or "PUSH · ". Each key has a `$provenance` row (batch `B26 S4`): the code lines, what each fill-in stands for, the glue the code keeps (a space after also_touched.also, the lean line and a space before measures_head.highest).
- measures_head: the code chose You or They and "give more" or "lead" in `say` and `FORM`. Each choice is a form of its own, so no word of the headline stays in code. The map said 6 units, the record now says 8.
- Records: `source` is the station, `source.also` lists every code place that still holds the words (file:line, a name checked on that line, the forms in brackets: 57 places), `NOT_IN_STATION` off, the note says the app still reads code until its screen batch.
- `POSITION.slot_zh`: each of the 70 seat files holds its seat name, so the station holds 70 words. Its axis stays POSITION x 7 (a page field binds it, so GOD_POSITION failed the map), with forms 10 (form axis GOD): member the seat, form the god of the file. The recount agrees, no warning. Address: `unit('POSITION.slot_zh', 'year_stem', 'bijian')`.

## The lock

- The rule (`shownFromCode`, `tools/datamap/load.mjs`) took only `code.` ids. It now also takes a record with `switched_from_code` (a string naming the batch), which the 5 (B) records carry. The map checks the field (a string, on a station source). `stationMd.mjs` comment, `docs.mjs` flag line and README item 11 say so.
- `lockBase.mjs --write`: 237 words of the 14 variables. `--check`: 507 locked words (270 of round 2 and these), as moved.

## Proof

`scripts/proof.mjs` (out `scripts/proof.out.txt`), exit 0, on the rebased head:
- 25 of 25 units read back with `unit()` equal the code words. Every word a sub puts in is checked to be in the code piece or a second piece of the same file (FORM, listJoin). 26 renders: the code's own expression on test values equals `fill(unit)` with its glue.
- (B): 210 of 210 POSITION units equal `positionTerm`, `positionZh` and `SLOTS[].zh` for 10 gods by 7 seats. `tpl_hour_chip` equals the text of div.hour-chip. `tpl_relation_row`: 21 of 21 code places hold the sentence, each equal to `fill(unit)` plus what the code adds (".", " energy.", aria tails).
- Content file: 8,117 units of 240 variables (main 7,880 of 226). Main's units changed 0, removed 0, bag of words equal for every old variable, `out_of_reach` equal. Added 237, all S4's.
- App source files that differ from origin/main: 0.

## Tools that write the station files

`scripts/tools-proof/prove-tools.sh` (out `prove-tools.out.txt`), each mode on a clean scratch worktree:
- `build-almanac-content.mjs --adopt` on main dropped all 8 S4 keys, the top-level `__ore` and `__to_write`, and 769 strings of the file. Mended (525bebe1, the way S2 mended the chapters tool): it owns `candidates.units`, each unit's provenance and `candidates.__ore.retired`. A unit it replaces or leaves out goes there with its words and provenance. A station keeps its header. It stops when a key it does not own would change. After the mend: the 8 keys byte for byte the same, 0 strings lost, 244 earlier units in `__ore.retired`.
- Default, `--check`, `build-push-copy`, `build-chapters-content` default and `--check`, `export-reading-templates` (check), the twin tool and `--restore`: both station files byte for byte the same.
- Sync: an edit of a locked S4 word (land_head.none) and of a locked (B) word (POSITION term) is refused and named, nothing written. An edit of words that are not locked (a tpl_almanac unit, tpl_compat teaser.same, POSITION domains[0]) is written: the S4 keys and their order kept, 0 strings lost, the old word in `__ore`. `--dry` writes nothing.
- JSON side: void_line and a POSITION term changed by hand: `build-reading-content` refuses (the file byte for byte as before), its `--check`, `lockBase --check` and `sync --check` exit 1, naming AlmanacDayB1.jsx and positions.js.

## Gates

The four map steps (map exit 0, twins, map again wrote 0, `--check` exit 0), no recount warning, the content `--check` current, `npm run check` exit 0 with eslint 0 errors (91 warnings), `npm run build` exit 0. Live dist against origin/main's: `diff -rq` empty (`logs/dist-diff.txt`), no DevBar, data-devbar or dataVarMap.

## For the J batches: words in code the map never counted

- `Elementum_App/src/components/dashboard/almanac/almanacResolve.js:84`, `who`: "The day's", "The month's", "The year's" (the {Period} of landing_clause).
- `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx:330`, `WHO`: "today", "this month", "this year" (the {when} of also_touched.all_quiet, and line 363).
- `Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx:163`, the tile aria-label tail ". Read each part".
- The relation row aria tails: `components/journey/RunSequence.jsx:93` ". Open its page", `components/journey/EnergyJourney.jsx:247` ". Read what it means in you", `components/reading/ReadingDayMasterCard.jsx:35` ", open its reading".
- `Elementum_App/src/components/dashboard/almanac/almanacResolve.js:189`: "A" or "An", the {A} of `ahead.year`, picked by the first letter of the element name. (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)

## Weak

- The 5 (B) records' code places are expressions, so the exact-place copy check names them "cannot verify", as for S2 and S3. The lock holds them.
- `tpl_relation_row` lists 21 code places, including 5 of JourneyStage.jsx the map says the new design does not draw.
