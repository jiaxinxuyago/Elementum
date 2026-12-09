# gates  ·  GATE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/GATE/gates.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S7. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | GATE |
| **key** | gates |
| **construct** | The four gates: the name of a gate, the name of its chapter, the part of life it stands for and its ages, each in every spelling the app prints. The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the four keys (Q35). |
| **status** | LIVE · moved from code (B26 S7), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S7) |

## Reading words (editable)

| Key | Words |
|---|---|
| `gate.year.name` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Year Gate |
| `gate.year.chapter` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | The Early Chapter |
| `gate.year.chapter_short` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Early Chapter |
| `gate.year.chapter_word` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Early |
| `gate.year.life` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | your first home |
| `gate.year.life_draft` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | the family you came from |
| `gate.year.age_span` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | birth to 15 |
| `gate.year.age_span_dash` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | birth–15 |
| `gate.year.age_span_worded` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | birth to 15 |
| `gate.year.age_span_head` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Birth to age 15 |
| `gate.month.name` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Month Gate |
| `gate.month.chapter` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | The Rising Chapter |
| `gate.month.chapter_short` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Rising Chapter |
| `gate.month.chapter_word` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Rising |
| `gate.month.life` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | your work |
| `gate.month.life_draft` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | your work |
| `gate.month.age_span` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 16 to 34 |
| `gate.month.age_span_dash` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 16–34 |
| `gate.month.age_span_worded` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | ages 16 to 34 |
| `gate.month.age_span_head` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Ages 16 to 34 |
| `gate.day.name` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Day Gate |
| `gate.day.chapter` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | The Home Chapter |
| `gate.day.chapter_short` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Home Chapter |
| `gate.day.chapter_word` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Home |
| `gate.day.life` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | your home and partner |
| `gate.day.life_draft` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | your home and partnership |
| `gate.day.age_span` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 35 to 47 |
| `gate.day.age_span_dash` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 35–47 |
| `gate.day.age_span_worded` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | ages 35 to 47 |
| `gate.day.age_span_head` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Ages 35 to 47 |
| `gate.hour.name` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Hour Gate |
| `gate.hour.chapter` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | The Late Chapter |
| `gate.hour.chapter_short` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Late Chapter |
| `gate.hour.chapter_word` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | Late |
| `gate.hour.life` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | the people after you |
| `gate.hour.life_draft` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | the people after you |
| `gate.hour.age_span` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 48 on |
| `gate.hour.age_span_dash` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | 48 on |
| `gate.hour.age_span_worded` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | from age 48 |
| `gate.hour.age_span_head` · read-only: still shown from Elementum_App/src/engine/depth/chartDepth.js, editable once its screen reads the content file | From age 48 |
| `life_key.year` | childhood |
| `life_key.month` | working prime |
| `life_key.day` | home years |
| `life_key.hour` | late life |
| `cap.year` | Year |
| `cap.month` | Month |
| `cap.day` | Day |
| `cap.hour` | Hour |
