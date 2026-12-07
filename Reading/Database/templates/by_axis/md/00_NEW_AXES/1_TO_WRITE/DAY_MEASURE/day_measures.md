# day_measures  ·  DAY_MEASURE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../../README.md).
>
> Nothing is written yet. Every unit waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.

| | |
|---|---|
| **axis** | DAY_MEASURE |
| **key** | day_measures |
| **construct** | The five day measures: Day measure ask line (what the measure measures) (MEASURES.day_ask). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | PLANNED · no words yet, never shown |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34) |

(no words in this file yet)

## To write (5 empty marked slots, never shown to a reader, read-only here)

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Value | Why |
|---|---|---|---|---|---|
| `drive` | MEASURES.day_ask | drive | empty | *(unauthored)* |  |
| `mood` | MEASURES.day_ask | mood | empty | *(unauthored)* |  |
| `stamina` | MEASURES.day_ask | stamina | empty | *(unauthored)* |  |
| `closeness` | MEASURES.day_ask | closeness | empty | *(unauthored)* |  |
| `mind` | MEASURES.day_ask | mind | empty | *(unauthored)* |  |
