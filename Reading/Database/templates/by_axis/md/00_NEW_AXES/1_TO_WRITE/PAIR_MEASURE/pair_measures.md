# pair_measures  ·  PAIR_MEASURE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../../README.md).
>
> Nothing is written yet. Every unit waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.

| | |
|---|---|
| **axis** | PAIR_MEASURE |
| **key** | pair_measures |
| **construct** | The seven pair measures: Pair measure ask line (what the measure measures) (MEASURES.pair_ask). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | PLANNED · no words yet, never shown |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34) |

## Reading words (editable)

| Key | Words |
|---|---|
| `chemistry` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `comfort` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `trust` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `growth` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `lasting` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `gives` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `leads` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (7 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `chemistry` | MEASURES.pair_ask | chemistry | empty |  |
| `comfort` | MEASURES.pair_ask | comfort | empty |  |
| `trust` | MEASURES.pair_ask | trust | empty |  |
| `growth` | MEASURES.pair_ask | growth | empty |  |
| `lasting` | MEASURES.pair_ask | lasting | empty |  |
| `gives` | MEASURES.pair_ask | gives | empty |  |
| `leads` | MEASURES.pair_ask | leads | empty |  |
