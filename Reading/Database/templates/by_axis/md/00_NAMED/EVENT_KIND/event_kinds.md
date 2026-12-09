# event_kinds  ·  EVENT_KIND archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/EVENT_KIND/event_kinds.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S8. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | EVENT_KIND |
| **key** | event_kinds |
| **construct** | The six landings: the verb of a landing on a gate (land_verb), and the classical name of a landing, printed small beside its heading (sign_zh). The station file of the class, beside its card (owner Q34, 7 December 2026). The engine keeps the bond names as its keys (Q35). |
| **status** | LIVE · moved from code (B26 S8), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S8) |

## Reading words (editable)

| Key | Words |
|---|---|
| `land_verb.clash` | Strikes |
| `land_verb.punish` | Grinds against |
| `land_verb.harm` | Wears at |
| `land_verb.bind` | Ties into |
| `land_verb.frame` | Joins |
| `land_verb.repeat` | Repeats |
| `sign_zh.clash["六冲"]` | 六冲 |
| `sign_zh.punish["刑"]` | 刑 |
| `sign_zh.punish["伏吟"]` | 伏吟 |
| `sign_zh.harm["六害"]` | 六害 |
| `sign_zh.bind["六合"]` | 六合 |
| `sign_zh.frame["半合"]` | 半合 |
| `sign_zh.frame["三合"]` | 三合 |
| `sign_zh.repeat["自刑"]` | 自刑 |
