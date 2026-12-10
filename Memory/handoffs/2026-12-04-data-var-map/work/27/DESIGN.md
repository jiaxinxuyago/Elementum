# B32 design: a station key for every row marked to write

Builder of B32, 9 December 2026. Worktree `scratchpad/wt27`, from origin/main 8f806eee. Written before any change.

## 1. What is marked to write today

Counted by `scripts/list-to-write.mjs` (the map's `toWriteOf`, the empty slots of the templates the map builds, the rows under `__to_write` in the station files). The three agree: 537, 537, 537, in 63 station files. 313 more slots are not due.

| Rows | Variables | Can be written from the md today |
|---|---|---|
| 209 | the 18 year families of `tpl_year` (signs 戊申 and lived 丙午, years 2028 and 2026) | yes: the key is the key a written line of another sign has |
| 328 | 11 planned variables, below | no: read-only, "no station key yet" |

The 328, and why each has no key. In every case the station holds no written line of the variable, so `toWritePlace` (tools/datamap/stationMd.mjs) has no line to copy a key from, and the variable's record in `variables.json` names no key of its own.

| Variable | Rows | Station file | Why no key |
|---|---|---|---|
| `ELEMENT_GOD.edge_latent` | 50 | `ELEMENT_GOD/<element>_<god>.json` (50 files) | the record names `candidates.edge (a new key, to be written)`. `edge` is the key of `ELEMENT_GOD.edge`, another variable |
| `MEASURES.function_line` | 75 | `FUNCTION_METRICS/<Function>.json` (5 files) | the record names `retired_gloss.lines`, the retired drafts. No key under `candidates` |
| `MEASURES.day_ask` | 5 | `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json` | record: "(not in the station)" |
| `MEASURES.day_line` | 30 | `.../DAY_MEASURE_BAND/day_measure_bands.json` | same |
| `MEASURES.pair_ask` | 7 | `.../PAIR_MEASURE/pair_measures.json` | same |
| `MEASURES.pair_line` | 21 | `.../PAIR_MEASURE_BAND/pair_measure_bands.json` | same |
| `MEASURES.domain_ask` | 3 | `.../DOMAIN_MEASURE/domain_measures.json` | same |
| `MEASURES.domain_line` | 9 | `.../DOMAIN_MEASURE_BAND/domain_measure_bands.json` | same |
| `tpl_almanac · GOD · month_line` | 60 | `TEMPLATED/tpl_almanac.json` | record: "to be written (60 new units)" |
| `tpl_almanac · ENERGY · day_portrait` | 34 | `TEMPLATED/tpl_almanac.json` | record: "to be written" |
| `tpl_almanac · ENERGY · month_portrait` | 34 | `TEMPLATED/tpl_almanac.json` | record: "to be written" |

## 2. The key of each

Rule: the key is the map's address spelled in the station. One key of `candidates` a variable, then the member as `axes.json` spells it (a dotted member is one step a part), then the form or the alternate. An empty key holds `null`, the station's own word for a value not written (993 `null` leaves and no empty string in `candidates` today). `null` is not a line: the recount, the templates and the content tool read only text, so a key that holds `null` is a place and counts as nothing written.

| Variable | Key under `candidates` | Pattern followed |
|---|---|---|
| `ELEMENT_GOD.edge_latent` | `edge_latent` (one line a file, the file is the member) | a registry key a variable, as `edge` and `fn_reading` |
| `MEASURES.function_line` | `function_line.<bar>.<band>.<side>` for a trait, `function_line.<thread>.<band>` for a style thread | a registry key of the folder. The steps are the member less the file name: `Action.ambition.low.grow` is `Action.json` `function_line.ambition.low.grow` |
| `MEASURES.day_ask`, `pair_ask`, `domain_ask` | `ask.<measure>` | S6: a key a variable in the card's station file, keyed by the member (`facts.drive`, `labels.drive`) |
| `MEASURES.day_line` | `line["<member>"].a` and `.b` | S6, the member as the axis spells it (`drive=Drive_low`), the alternate last |
| `MEASURES.pair_line`, `domain_line` | `line["<member>"]` | S6 |
| `tpl_almanac · GOD · month_line` | `month_line["<god>"].<Domain>.<side>` | S4: a key of its own beside `units` in tpl_almanac.json |
| `tpl_almanac · ENERGY · day_portrait`, `month_portrait` | `day_portrait.<function>.<state>[0]` and `[1]`, `month_portrait...` | S4, and B29: an item of a list is the form by its number (form `1`, `2`) |

Why the three almanac families do not go into `units`: `build-almanac-content.mjs` copies `units` whole into `src/content/almanac.js` and the push worker. An empty unit there would change an app file now, and a line of a planned family written later would ship in the app module before any ruling makes it live. Beside `units` no generator reads them (the round 2 lesson, binding on every batch since). The app will read them by the map's address through the content file, never by station key.

Each of the 328 rows under `__to_write` gains `key`: the address (`"key": "candidates.edge_latent"`). The row keeps its slot, member, state and why. Each touched file gets one `$provenance` row that names B32 and says the keys are empty places.

No word is written, copied or generated. The 75 drafts of `retired_gloss.lines` stay where they are.

## 3. The map

- The 11 records: `source.path` and `source.key` name the new key. Status stays `planned`, `written` stays 0, notes say the key is an empty place. Nothing else of a record changes.
- `tools/datamap/recount.mjs`, `claimsOf`: a variable of a file of units whose record names a key the file holds beside `units` is read at that key (today its id forces it into `units`). A planned variable has a place when its record names a key (the text "to be written" is gone from the 11 keys).
- `tools/datamap/load.mjs`: a planned variable may count written lines. Today the rule `planned and written` fails the map on the first line, so the sync puts every file back. Planned then means: a ruling asks for it and no screen draws it. Its status changes only by hand.
- `tools/datamap/templates.mjs`: no change to how a slot is found. One change to names: the empty cells of a member keep the names they have today (`drive=Drive_low · b`, `body.core_over · part 2`) after a first line of the variable is written, where today they would all be renamed `open 1`, `open 2`. So a row of `__to_write` and its template slot keep the same name.
- `tools/datamap/stationViews.mjs`: the sentence "Nothing is written yet" of a planned record holds only while nothing is written.

## 4. The md and the sync

- `toWritePlace`: a row that names `key` has its place there, when the key is in `candidates` and holds `null`. The 209 year rows keep today's rule.
- `twinOf`: the key of such a row is printed once, where it sits in the JSON, as `` `key` · to write `` with an empty cell. A `null` leaf no row names stays "(no words yet)", read-only, as today.
- The sync needs no new path: a typed line is set at the row's key, the row leaves `__to_write`, a `$provenance` row says `written_by: "the owner, in the md twin"`, `written` goes up by one in `variables.json`.
- A not-due slot has no row and no key, an out-of-reach cell is a pointer with words: neither can be filled, as today.

## 5. What does not change

The content file (it follows pointers, and an empty key is no pointer), every app file, every word of the station, the 209 year rows, the md twins of the 203 station files B32 does not touch.

## 6. Open for a ruling: a planned variable's words and the content file

`build-reading-content.mjs` follows every station pointer of every text variable, whatever its status. So once a planned variable can be written from the md, its words would enter the content file on the next build. The brief names the right behaviour: they stay out until the status is live. I will prove what the tools do on a scratch copy, say it, and not change the content tool without a ruling. The change is small (leave out a variable whose status is planned) and is kept ready as a patch in `work/27/patches/`, not applied.

## 7. Proof plan

1. `scripts/list-to-write.mjs`: 537, 537, 537 before and after, 537 writable after, 0 read-only.
2. `scripts/make-keys.mjs` writes the keys and the row `key` from the rows themselves, and refuses a file where a key would land on an existing key.
3. Scratch worktree: one word typed into one row of each pattern (a registry key, a card file, tpl_almanac), synced. Then all 328 at once, to prove every key is read on its own member.
4. Every mode of every tool that writes a touched station file, on a scratch worktree (the list of `work/25/S4/scripts/tools-proof/prove-tools.sh`).
5. Gates.
