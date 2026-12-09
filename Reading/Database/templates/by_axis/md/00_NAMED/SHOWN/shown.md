# shown  ·  SHOWN archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/SHOWN/shown.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S7. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | SHOWN |
| **key** | shown |
| **construct** | Shown, rooted, hidden: the label of a season need, with its rank words, its state words and the lines of a stem the chart does not hold. The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S7), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S7) |

## Reading words (editable)

| Key | Words |
|---|---|
| `need_label.hidden.word` | hidden deep |
| `need_label.hidden.figure` | hidden deep |
| `need_label.rooted.word` | inside a branch, not on show |
| `need_label.rooted.figure` | inside |
| `need_label.shown.word` | on show |
| `need_label.shown.figure` | on show |
| `need_label.rank.first` | first need |
| `need_label.rank.second` | second need |
| `need_label.rank.third` | third need |
| `need_label.rank.need` | need |
| `need_label.rank.support` | support |
| `need_label.absent.chart` | not in your chart |
| `need_label.absent.known_gates` | not in your known gates |
| `need_label.frame` | {rank} · {stem}, the {persona} · {state} |
