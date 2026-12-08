# AXIS NAMED IN REA_01 · STRUCTURE × 11: The eleven structures

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STRUCTURE`, shown as STRUCTURE |
| Name | The eleven structures |
| Kind | primitive |
| Count | 11 |
| Members | `正官` Magistrate structure, `七杀` General structure, `正财` Steward structure, `偏财` Horizon structure, `正印` Sage structure, `偏印` Alchemist structure, `食神` Artisan structure, `伤官` Virtuoso structure, `建禄` Self-made structure, `月刃` Rival structure, `月劫` Rival structure |
| Other keys for a member | `正官` = zhengguan_ge. `七杀` = qisha_ge. `正财` = zhengcai_ge. `偏财` = piancai_ge. `正印` = zhengyin_ge. `偏印` = pianyin_ge. `食神` = shishen_ge. `伤官` = shangguan_ge. `建禄` = jianlu_ge. `月刃` = yueren_ge. `月劫` = yuejie_ge |
| Basis | 格局 by 子平真诠: the stem the month branch reveals names the structure. Eight god structures, and 建禄, 月刃, 月劫 when the month branch is the Day Master's own. |
| Proof of the count | src/engine/depth/chartDepth.js · STRUCTURE_NAME:35. 8 god structures + 建禄 + 月刃 + 月劫. Two share the English name Rival structure |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/STRUCTURE/` |
| Status | live |
| Flags | none |
| Part of | `STRUCTURE_STATE` |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_depth · STRUCTURE · reading`](../../../../by_variable/md/tpl_depth.STRUCTURE.reading.md) | Structure reading (格局) | text.reading | STRUCTURE × 11 | 1 | 1 | 11 | 11 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["STRUCTURE jianlu_ge · reading"] and its family` | guidance.blueprint.open |
| [`code.chartDepth.STRUCTURE_NAME`](../../../../by_variable/md/code.chartDepth.STRUCTURE_NAME.md) | Name of a structure (Chinese and English) | text.vocab | STRUCTURE × 11 | 2 | 1 | 22 | 22 | 0 | live | station: `00_NAMED/STRUCTURE/structures.json`, key `name`. Also in: engine/depth/chartDepth.js:35 STRUCTURE_NAME (zh and en of the eleven structures. The app reads this code copy until its B26 batch switches the screen.) | guidance.blueprint.open, guidance.hub, guidance.stars.close, guidance.stars.years |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · STRUCTURE · reading`](../../../../by_variable/md/tpl_depth.STRUCTURE.reading.md) (text.reading, live): Structure reading (格局)
- [`code.chartDepth.STRUCTURE_NAME`](../../../../by_variable/md/code.chartDepth.STRUCTURE_NAME.md) (text.vocab, live): Name of a structure (Chinese and English)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_depth.STRUCTURE.reading.template.json`](tpl_depth.STRUCTURE.reading.template.json) | [`tpl_depth · STRUCTURE · reading`](../../../../by_variable/md/tpl_depth.STRUCTURE.reading.md) | `STRUCTURE` | 11 | 11 | 0 | 0 | 0 |
| [`code.chartDepth.STRUCTURE_NAME.template.json`](code.chartDepth.STRUCTURE_NAME.template.json) | [`code.chartDepth.STRUCTURE_NAME`](../../../../by_variable/md/code.chartDepth.STRUCTURE_NAME.md) | `STRUCTURE` | 22 | 22 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STRUCTURE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
