# levels  ·  LEVEL archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/LEVEL/levels.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | LEVEL |
| **key** | levels |
| **construct** | The five levels of a measure: where a measure stands, in words, for a level measure (trait) and for a thread (style). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S6), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6) |

## Reading words (editable)

| Key | Words |
|---|---|
| `stand["1"].trait` | 1 of 5 |
| `stand["1"].style` | Leans {end} |
| `stand["2"].trait` | 2 of 5 |
| `stand["2"].style` | Leans {end} |
| `stand["3"].trait` | 3 of 5 |
| `stand["3"].style` | Between the two |
| `stand["4"].trait` | 4 of 5 |
| `stand["4"].style` | Leans {end} |
| `stand["5"].trait` | 5 of 5 |
| `stand["5"].style` | Leans {end} |
| `stand.frame.aria.step` | {label}: step {n} of 5 |
| `stand.frame.aria.level` | {label}: level {n} of 5 |
| `stand.frame.aria.list` | {label} metrics |
| `stand.frame.aria.list_fallback` | Function |
| `stand.frame.deep.head` | HOW YOUR {FN} MEASURES |
| `stand.frame.deep.or` | {first} or {second} |
