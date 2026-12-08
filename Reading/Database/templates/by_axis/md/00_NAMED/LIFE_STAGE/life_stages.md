# life_stages  ·  LIFE_STAGE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/LIFE_STAGE/life_stages.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | LIFE_STAGE |
| **key** | life_stages |
| **construct** | The twelve life stages: the English word printed in the facts of a day measure. The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the twelve Chinese keys (Q35). |
| **status** | LIVE · moved from code (B26 S6), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6) |

## Reading words (editable)

| Key | Words |
|---|---|
| `name_en["长生"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | newly born |
| `name_en["沐浴"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | unsettled |
| `name_en["冠带"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | coming of age |
| `name_en["临官"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | in office |
| `name_en["帝旺"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | at its peak |
| `name_en["衰"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | easing |
| `name_en["病"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | ailing |
| `name_en["死"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | spent |
| `name_en["墓"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | stored away |
| `name_en["绝"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | cut off |
| `name_en["胎"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | conceived |
| `name_en["养"]` · read-only: still shown from Elementum_App/src/engine/dayMetrics.js, editable once its screen reads the content file | nursed |
