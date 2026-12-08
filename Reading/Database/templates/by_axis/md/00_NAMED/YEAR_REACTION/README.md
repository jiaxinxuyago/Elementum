# AXIS NAMED IN REA_01 · YEAR_REACTION × 14: The reactions of a year

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `YEAR_REACTION`, shown as YEAR_REACTION |
| Name | The reactions of a year |
| Kind | computed |
| Count | 14 |
| Members | `yangren_qisha`, `shishen_qisha`, `sha_yin`, `guansha`, `cai_guansha`, `shangguan_guan`, `guan_yin`, `xiao_shi`, `shishang_cai`, `shangguan_yin`, `bijie_cai`, `cai_yin`, `bijie_bang`, `feeds_heavy` |
| Basis | What the year's god does on meeting a god of the chart or of the decade, by the named classical reactions (羊刃驾杀, 食神制杀, 杀印相生, 官杀混杂, 财生官杀, 伤官见官, 官印相生, 枭神夺食, 食伤生财, 伤官配印, 比劫夺财, 财坏印, 比劫帮身), and the year that feeds an energy already too strong. |
| Proof of the count | src/engine/almanac/yearReactions.js · REACTION_ID:37. Engine: main run: 14 of 14 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/YEAR_REACTION/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from the year's stem against the chart. |
| Part of | `YEAR_REACTION_FAMILY` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.yearReactions.REACTION_ID`](../../../../by_variable/md/code.yearReactions.REACTION_ID.md) | Classical name of a year reaction, printed small beside its heading (食神制杀) | text.vocab | YEAR_REACTION × 14 (13 to write) | 1 | 1 | 13 | 13 | 0 | live | station: `00_NAMED/YEAR_REACTION/year_reactions.json`, key `name_zh`. Also in: engine/almanac/yearReactions.js:37 REACTION_ID (its keys are the thirteen names, each with its id. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/yearReactions.js:39 TABLE (the name of each row, lines 40 to 48: the name the engine gives a reaction, which the year page prints). engine/almanac/yearReactions.js:40 (TABLE: 食神制杀, 杀印相生). engine/almanac/yearReactions.js:41 (TABLE: 官杀混杂). engine/almanac/yearReactions.js:42 (TABLE: 财生官杀). engine/almanac/yearReactions.js:43 (TABLE: 伤官见官, 官印相生). engine/almanac/yearReactions.js:44 (TABLE: 枭神夺食, 食伤生财). engine/almanac/yearReactions.js:45 (TABLE: 食神制杀, 伤官见官, 伤官配印). engine/almanac/yearReactions.js:46 (TABLE: 比劫夺财, 财坏印, 食伤生财). engine/almanac/yearReactions.js:47 (TABLE: 枭神夺食, 官印相生, 杀印相生, 财坏印). engine/almanac/yearReactions.js:48 (TABLE: 比劫夺财). engine/almanac/yearReactions.js:64 (羊刃驾杀, typed in a push). engine/almanac/yearReactions.js:70 (比劫帮身, typed in a push) | almanac.year.energy.reactions |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.yearReactions.REACTION_ID`](../../../../by_variable/md/code.yearReactions.REACTION_ID.md) (text.vocab, live): Classical name of a year reaction, printed small beside its heading (食神制杀)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.yearReactions.REACTION_ID.template.json`](code.yearReactions.REACTION_ID.template.json) | [`code.yearReactions.REACTION_ID`](../../../../by_variable/md/code.yearReactions.REACTION_ID.md) | `YEAR_REACTION` | 14 | 13 | 0 | 0 | 1 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/YEAR_REACTION/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
