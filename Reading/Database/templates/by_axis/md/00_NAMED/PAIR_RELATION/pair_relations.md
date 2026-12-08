# pair_relations  ·  PAIR_RELATION archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/PAIR_RELATION/pair_relations.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S8. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | PAIR_RELATION |
| **key** | pair_relations |
| **construct** | The five ways one Day Master stands to the other: the sentence said under the mark of the pair, and its sign (tie). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S8), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S8) |

## Reading words (editable)

| Key | Words |
|---|---|
| `tie.same.said` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | You match |
| `tie.same.sign` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | 比 |
| `tie["you-generate"].said` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | You feed them |
| `tie["you-generate"].sign` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | 生 |
| `tie["they-generate"].said` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | They feed you |
| `tie["they-generate"].sign` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | 生 |
| `tie["you-control"].said` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | You shape them |
| `tie["you-control"].sign` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | 克 |
| `tie["they-control"].said` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | They shape you |
| `tie["they-control"].sign` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | 克 |
