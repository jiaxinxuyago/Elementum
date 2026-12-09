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
| `rarity.clash.day` | every 12 days |
| `rarity.clash.month` | once a year |
| `rarity.clash.year` | once in 12 years |
| `rarity.punish.day` | every 12 days |
| `rarity.punish.month` | once a year |
| `rarity.punish.year` | once in 12 years |
| `rarity.punish.exact.month` | once in 5 years |
| `rarity.punish.exact.year` | once in 60 years |
| `rarity.harm.day` | every 12 days |
| `rarity.harm.month` | once a year |
| `rarity.harm.year` | once in 12 years |
| `rarity.bind.day` | every 12 days |
| `rarity.bind.month` | once a year |
| `rarity.bind.year` | once in 12 years |
| `rarity.frame.day` | every 12 days |
| `rarity.frame.month` | once a year |
| `rarity.frame.year` | once in 12 years |
| `rarity.repeat.day` | every 12 days |
| `rarity.repeat.month` | once a year |
| `rarity.repeat.year` | once in 12 years |
| `rarity.star.day` | every 12 days |
| `rarity.void.day` | 2 days in 12 |
| `rarity.void.month` | once a year |
| `rarity.void.year` | once in 12 years |
| `rarity.return.day` | 6 days a year |
| `rarity.turned.day` | 6 days a year |
| `rarity.mark.day` | once a year |
