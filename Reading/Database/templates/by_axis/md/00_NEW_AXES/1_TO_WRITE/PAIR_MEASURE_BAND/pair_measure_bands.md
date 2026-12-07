# pair_measure_bands  ·  PAIR_MEASURE_BAND archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/pair_measure_bands.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../../README.md).
>
> Nothing is written yet. Every unit waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.

| | |
|---|---|
| **axis** | PAIR_MEASURE_BAND |
| **key** | pair_measure_bands |
| **construct** | Pair measure by band: Pair measure line (a line for each band or stand) (MEASURES.pair_line). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | PLANNED · no words yet, never shown |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34) |

## Reading words (editable)

| Key | Words |
|---|---|
| `chemistry=Chemistry_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `chemistry=Chemistry_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `chemistry=Chemistry_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `comfort=Comfort_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `comfort=Comfort_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `comfort=Comfort_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `trust=Trust_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `trust=Trust_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `trust=Trust_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `growth=Growth_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `growth=Growth_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `growth=Growth_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `lasting=Lasting_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `lasting=Lasting_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `lasting=Lasting_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `gives=Who gives_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `gives=Who gives_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `gives=Who gives_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `leads=Who leads_low` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `leads=Who leads_mid` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `leads=Who leads_high` · read-only | (to write, MEASURES.pair_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (21 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `chemistry=Chemistry_low` | MEASURES.pair_line | chemistry=Chemistry_low | empty |  |
| `chemistry=Chemistry_mid` | MEASURES.pair_line | chemistry=Chemistry_mid | empty |  |
| `chemistry=Chemistry_high` | MEASURES.pair_line | chemistry=Chemistry_high | empty |  |
| `comfort=Comfort_low` | MEASURES.pair_line | comfort=Comfort_low | empty |  |
| `comfort=Comfort_mid` | MEASURES.pair_line | comfort=Comfort_mid | empty |  |
| `comfort=Comfort_high` | MEASURES.pair_line | comfort=Comfort_high | empty |  |
| `trust=Trust_low` | MEASURES.pair_line | trust=Trust_low | empty |  |
| `trust=Trust_mid` | MEASURES.pair_line | trust=Trust_mid | empty |  |
| `trust=Trust_high` | MEASURES.pair_line | trust=Trust_high | empty |  |
| `growth=Growth_low` | MEASURES.pair_line | growth=Growth_low | empty |  |
| `growth=Growth_mid` | MEASURES.pair_line | growth=Growth_mid | empty |  |
| `growth=Growth_high` | MEASURES.pair_line | growth=Growth_high | empty |  |
| `lasting=Lasting_low` | MEASURES.pair_line | lasting=Lasting_low | empty |  |
| `lasting=Lasting_mid` | MEASURES.pair_line | lasting=Lasting_mid | empty |  |
| `lasting=Lasting_high` | MEASURES.pair_line | lasting=Lasting_high | empty |  |
| `gives=Who gives_low` | MEASURES.pair_line | gives=Who gives_low | empty |  |
| `gives=Who gives_mid` | MEASURES.pair_line | gives=Who gives_mid | empty |  |
| `gives=Who gives_high` | MEASURES.pair_line | gives=Who gives_high | empty |  |
| `leads=Who leads_low` | MEASURES.pair_line | leads=Who leads_low | empty |  |
| `leads=Who leads_mid` | MEASURES.pair_line | leads=Who leads_mid | empty |  |
| `leads=Who leads_high` | MEASURES.pair_line | leads=Who leads_high | empty |  |
