# lead_kinds  ·  LEAD_KIND archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/LEAD_KIND/lead_kinds.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S8. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | LEAD_KIND |
| **key** | lead_kinds |
| **construct** | What leads a period: how often each lead comes round, for a day, a month and a year, and for the exact return of a pillar (rarity). The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the choice of the phrase. |
| **status** | LIVE · moved from code (B26 S8), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S8) |

## Reading words (editable)

| Key | Words |
|---|---|
| `rarity.clash.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.clash.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.clash.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.punish.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.punish.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.punish.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.punish.exact.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 5 years |
| `rarity.punish.exact.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 60 years |
| `rarity.harm.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.harm.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.harm.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.bind.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.bind.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.bind.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.frame.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.frame.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.frame.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.repeat.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.repeat.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.repeat.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.star.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | every 12 days |
| `rarity.void.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | 2 days in 12 |
| `rarity.void.month` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
| `rarity.void.year` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once in 12 years |
| `rarity.return.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | 6 days a year |
| `rarity.turned.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | 6 days a year |
| `rarity.mark.day` · read-only: still shown from Elementum_App/src/engine/almanac/index.js, editable once its screen reads the content file | once a year |
