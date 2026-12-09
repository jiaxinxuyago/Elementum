# B32 summary: a station key for every row marked to write

Builder of B32, 9 December 2026. Worktree `scratchpad/wt27`, three local commits on origin/main 0052803c, not pushed. Design: `DESIGN.md`. Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## One thing waits for a ruling

A planned variable's words enter the content file. `build-reading-content.mjs` follows every station pointer of every text variable, whatever its status. Before B32 no row of a planned variable could be written, so the case never arose. Now a line typed into such a row and synced is in `reading-content.json` on the same run (scratch proof: 8,710 units of 282 variables became 8,713 of 285 after three lines, 9,038 of 293 after all 328). The brief names the right behaviour as: out of the file until the status is live. The tools do otherwise. I did not change the content tool.

The change is ready and not applied: `patches/content-leaves-planned-out.patch` (the content tool leaves out a variable whose status is planned and says how many written lines it left out). Tried on the scratch copy with all 328 rows filled: the content file is byte for byte origin/main's, and `--check` passes (`logs/proof-patch.log`). No screen reads a planned variable today, so the words would sit in the file unread. Nothing is at risk until the owner writes such a line.

## Done

| Commit | What |
|---|---|
| a0be0b8c | The keys, the rows, the records, the tools, the md twins and the map's views |
| e519debd | `codeCopies.mjs`: a planned variable has no copy in code |
| 910d46f3 | `Reading/Database/datamap/README.md`: a planned variable may count written lines |

1. The rows marked to write, counted three ways (`scripts/list-to-write.mjs`): the map 537, the templates 537, the station rows 537, in 63 station files. Before B32, 209 could be written from the md (the 18 year families of `tpl_year`) and 328 could not. The 328 belong to 11 planned variables. Each had no key because the station held no line of its kind to copy a key from and its record named no key of its own (DESIGN.md section 1 has the table).
2. The key of each (DESIGN.md section 2), all under `candidates`, each holding `null`, the station's own word for a value not written:

| Variable | Rows | Station file | Key |
|---|---|---|---|
| `ELEMENT_GOD.edge_latent` | 50 | `ELEMENT_GOD/<member>.json` | `edge_latent` |
| `MEASURES.function_line` | 75 | `FUNCTION_METRICS/<Function>.json` | `function_line.<bar>.<band>.<side>`, `function_line.<thread>.<band>` |
| `MEASURES.day_ask`, `pair_ask`, `domain_ask` | 5, 7, 3 | the card's station file in `00_NEW_AXES/1_TO_WRITE/` | `ask.<measure>` |
| `MEASURES.day_line` | 30 | `DAY_MEASURE_BAND/day_measure_bands.json` | `line["<member>"].a`, `.b` |
| `MEASURES.pair_line`, `domain_line` | 21, 9 | their band files | `line["<member>"]` |
| `tpl_almanac · GOD · month_line` | 60 | `TEMPLATED/tpl_almanac.json` | `month_line["<god>"].<Domain>.<side>`, beside `units` |
| `tpl_almanac · ENERGY · day_portrait`, `month_portrait` | 34, 34 | `TEMPLATED/tpl_almanac.json` | `day_portrait.<function>.<state>[0]`, `[1]`, beside `units` |

   The three almanac families sit beside `units`, not in it: `build-almanac-content.mjs` copies `units` whole into `almanac.js` and the push worker.
3. Built by script (`scripts/make-keys.mjs`, `scripts/set-records.mjs`): 62 station files changed, 328 empty keys, each of the 328 rows names its key (`"key": "candidates.edge_latent"`), one `$provenance` row a key. The 11 records name the key, status `planned`, `written` 0. The md twins show 328 more rows `` `key` · to write `` with an empty cell. After: the map 537, the templates 537, the station rows 537, all 537 writable from the md, 0 read-only. Row names and template slot names agree for every variable. The content file is byte for byte origin/main's (8,710 units of 282 variables). No word was written, copied or generated.
4. Tool changes, all under `Elementum_App/tools/datamap/` (and the how-to in `templates/README.md`):
   - `stationMd.mjs`: a row that names `key` has its place there when the key is in `candidates` and holds `null`. The twin prints it once, where the key sits.
   - `recount.mjs`: a variable of a file of units whose record names a key the file holds beside `units` is read at that key.
   - `load.mjs`: a planned variable may count written lines. The rule "planned and written" failed the map on the first line, so the sync put every file back.
   - `templates.mjs`: the empty cells of a member keep their names after a first line of the variable is written (`drive=Drive_low · b`, `body.core_over · part 2`). With these two changes alone the map tool wrote 0.
   - `stationViews.mjs`: a planned record with lines written says the count.
   - `codeCopies.mjs`: the sync said `almanac.js` holds a copy of a portrait line (the audit of 7 December expected the family inside `units`). It no longer does.
   - The by_variable pages `ELEMENT_GOD.edge_latent` and `MEASURES.function_line` became the pivots `edge_latent` and `function_line`, as the twin tool does for every registry key of a station folder.

## Proof on a scratch copy (`scratchpad/wt27s`, never pushed)

- `logs/proof-step4.log`, one word a pattern: a registry key (`ELEMENT_GOD/木_比肩.md` `edge_latent`), a card file (`day_measure_bands.md` `line["drive=Drive_low"].a`), tpl_almanac (`day_portrait.body.core_over[1]`). Each time: the word is at its key, its row left `__to_write`, the three totals fell by one (536, 535, 534, each for the map, the templates and the rows), the names still agree, `$provenance` says `written_by: "the owner, in the md twin"`, the status stays planned with `written` 1. The map's pointer sits on the row's member and cell. The content file took each word (above).
- `logs/proof-p3.log`: the other 325 in one sync. 325 of 325 are read at their key on the member and cell of their row. 209, 209, 209 left (the year rows). Every check green, the eight generator checks exit 0, and under `Elementum_App/src` only the content file and the dev map copy changed.
- `logs/proof-p2.log`, what still cannot be filled: a row added by hand for a not-due cell is refused. A row marked `not_due` or `unreachable` is read-only and a line typed there is refused. A row whose key was taken out of the JSON is read-only and says why. A written word cannot be emptied. The station and the content file were byte for byte as before each time.

## Every mode of every tool that writes these files

`scripts/prove-generators.sh`, each mode from the committed tree on a scratch worktree, the B32 keys, the rows of `__to_write` and the B32 provenance compared leaf by leaf over the 62 files:

- `logs/prove-generators-empty.out.txt` (the tree as built, keys empty): 42 modes, 2,817 leaves, 0 differences in each.
- `logs/prove-generators-filled.out.txt` (the scratch tree with all 328 written): 42 modes, 3,070 leaves, 0 differences in each.
- `build-almanac-content.mjs --adopt` rewrites `tpl_almanac.json` and keeps every B32 key (the S4 mend holds). The `--adopt`, `--fix`, `--polish` and `--gate` modes of the chapters, depth, stars and year tools end with exit 1 for want of a handoff file, as in rounds 3 and 4, and write nothing.
- Not run: `export-reading-templates.mjs --harvest` (forbidden). It rebuilds the station from code and would write over every key only the station holds, as on main.

## Gates (`logs/gates.log`, on e519debd, main 0052803c)

The four map steps: map exit 0 wrote 0, twins, map wrote 0, `--check` exit 0. Content check current. md check passes (284 twins). Lock check: 1,100 words as moved. No recount warning. eslint 0 errors, 91 warnings. `npm run check` exit 0. `npm run build` exit 0. The live dist is byte for byte main's: 334 files, `logs/dist-diff.txt` empty, no DevBar, data-devbar or dataVarMap. The README commit after it touches one hand-kept doc: the four map steps and the checks were run again on the head, and `npm run check` (`logs/npm-check-final.log`).

Main moved once while I worked (8f806eee to 0052803c, notes only). Rebased, no generated file in conflict.

## Weak or not done

- The ruling above. Until it lands, do not let a line of a planned variable be written on main, or apply the patch first.
- A planned variable that is fully written stays `planned` (scratch: 50 of 50, 75 of 75). Nothing turns it live or dormant: that is a hand edit of its record.
- The by_variable page of a planned variable in a card file or a registry folder shows the count, not the lines. The words show in the md twin.
- `MEASURES.function_line`: its 75 drafts stay in `retired_gloss.lines`. The keys follow the map's member (`<bar>.<band>.<side>`), the drafts are keyed `<bar>.<side>.<band>` with catalyst and friction for grow and release. Whoever revives them maps one onto the other.
- The 209 year rows keep B30's rule (the key is worked out from a written sign, nothing is in `units` until the line is typed). Not changed.
- The twin's "To write" paragraph still ends "The others wait for a place in the station" where no other row waits. Main's sentence, left as it is.

## After the ruling (9 December): a planned variable's words stay out of the content file

The director's ruling: apply the patch. The content file holds the words the app shows. A planned variable's words stay in the station and its md, and out of the content file, until its status in the map becomes live, which is the act of whoever builds its screen. The section "One thing waits for a ruling" above is closed by this.

Four local commits on origin/main 705df19e (rebased, main moved by notes only), not pushed: e34b7bf3, 5ad9e5db, 758cb5f3 and the head f3ed3566 (the ruling).

What the fourth commit holds:

- `build-reading-content.mjs` leaves out a variable whose status is planned, whatever the station holds for it, and says how many written lines it left out. Partial and dormant variables stay in. `--check` holds the file to the same rule.
- `sync-md-to-station.mjs` says it plainly each time a word of a planned variable is written, a row filled or a written word polished, in `--dry` too: the word is kept in the station and its md twin, left out of the content file, and reaches the app when the status of the variable in the map becomes live. It names each word.
- `Reading/Database/templates/README.md`, item 2: one line on this. `stationViews.mjs`: the record of a planned variable with lines written says they stay out until it is live.

Proof on the scratch copy (`scripts/p5-planned-out.sh`, `logs/proof-p5-planned-out.log`):

- A. The tree as built: `--check` exit 0, the content file byte for byte origin/main's (8,710 units of 282 variables).
- B. One row of a planned variable written from the md: the sync says the sentence above and names the word. The word is at its key, the row left, 536, 536, 536, status planned. The content file is byte for byte main's ("1 written line of planned variables left out"), `--check` and the md check exit 0.
- C. The same word polished in the md: the sync says it again, the old word goes to `__ore`, the content file is byte for byte main's.
- D. All 328 rows filled: the content file is byte for byte main's, 328 lines left out, `--check` exit 0.
- E. `ELEMENT_GOD.edge_latent` and `tpl_almanac · ENERGY · day_portrait` made live in `variables.json`: the four map steps exit 0, the file holds 8,794 units of 284 variables. 50 of 50 and 34 of 34 written lines come back through the app's loader at the map's address (`unit("ELEMENT_GOD.edge_latent", "木_比肩", "-", "-")`, `unit("tpl_almanac · ENERGY · day_portrait", "body.core_over", "1", "-")`). The two variables are the only ones added, 0 removed, 0 changed among the 282.
- F. Both made planned again: the content file is byte for byte main's.
- G. The 282 variables in the file are 267 live, 9 dormant and 6 partial. None changed: the file is main's to the byte in A, B, C, D and F.

Gates on f3ed3566, main 705df19e (`logs/gates.log`. The gates before the ruling are in `logs/gates-before-ruling.log`): the four map steps (wrote 0, wrote 0, `--check` exit 0), content check current, md check passes, lock check 1,100 words, no recount warning, 537, 537, 537, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, the live dist byte for byte main's (334 files, `logs/dist-diff.txt` empty, no DevBar, data-devbar or dataVarMap). `logs/prove-generators-head.out.txt`: the 42 tool modes again on f3ed3566, 0 differences in each.

For whoever makes a planned variable live: the map asks for `written` equal to `units`, a page, and for a new axis whose last planned variable it is, the tier of the axis changed in the same edit (the map fails and says so otherwise). `MEASURES.day_ask` and `pair_ask` have no page yet.
