# AXIS NAMED IN REA_01 · FAMILY·DIRECTION × 10: Function by grow or release

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `FAMILY_DIRECTION`, shown as FAMILY·DIRECTION |
| Name | Function by grow or release |
| Kind | compound |
| Count | 10 |
| Made of | `FAMILY` × 5, `DIRECTION` × 2 |
| Members | `body_grow`, `body_release`, `mind_grow`, `mind_release`, `expression_grow`, `expression_release`, `action_grow`, `action_release`, `order_grow`, `order_release` |
| Basis | Each function as an energy the chart grows or one it releases. |
| Proof of the count | src/components/reading/chaptersResolve.js · readEnergy:52 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/FAMILY_DIRECTION/` |
| Status | live |
| Flags | none |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · TEMPLATED · rule`](../../../../by_variable/md/tpl_almanac.TEMPLATED.rule.md) | Rule line of a period (how to use the energy) | text.reading | FAMILY·DIRECTION × 10 | 1 | 1 | 10 | 10 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · rule.action.grow"] and its family` | almanac.day.sits.open, almanac.month.sits.open |
| [`tpl_chapters · ENERGY · chapter_manual`](../../../../by_variable/md/tpl_chapters.ENERGY.chapter_manual.md) | Life chapter manual line (the chapter you are in) | text.reading | FAMILY·DIRECTION × 10 | 1 | 1 | 10 | 10 | 0 | live | station: `TEMPLATED/tpl_chapters.json`, key `units["ENERGY action · chapter_manual.grow"] and its family` | guidance.chapters.decade, guidance.chapters.sections |
| [`tpl_chapters · ENERGY · decade`](../../../../by_variable/md/tpl_chapters.ENERGY.decade.md) | Decade line | text.reading | FAMILY·DIRECTION × 10 | 9 | 2 | 130 | 130 | 0 | live | station: `TEMPLATED/tpl_chapters.json`, key `units["ENERGY action · decade.grow.coming.a"] and its family` | guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.gap |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · TEMPLATED · rule`](../../../../by_variable/md/tpl_almanac.TEMPLATED.rule.md) (text.reading, live): Rule line of a period (how to use the energy)
- [`tpl_chapters · ENERGY · chapter_manual`](../../../../by_variable/md/tpl_chapters.ENERGY.chapter_manual.md) (text.reading, live): Life chapter manual line (the chapter you are in)
- [`tpl_chapters · ENERGY · decade`](../../../../by_variable/md/tpl_chapters.ENERGY.decade.md) (text.reading, live): Decade line

## Obsolete here (0)

None.

## Placeholder templates in this folder (3)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.TEMPLATED.rule.template.json`](tpl_almanac.TEMPLATED.rule.template.json) | [`tpl_almanac · TEMPLATED · rule`](../../../../by_variable/md/tpl_almanac.TEMPLATED.rule.md) | `FAMILY_DIRECTION` | 10 | 10 | 0 | 0 | 0 |
| [`tpl_chapters.ENERGY.chapter_manual.template.json`](tpl_chapters.ENERGY.chapter_manual.template.json) | [`tpl_chapters · ENERGY · chapter_manual`](../../../../by_variable/md/tpl_chapters.ENERGY.chapter_manual.md) | `FAMILY_DIRECTION` | 10 | 10 | 0 | 0 | 0 |
| [`tpl_chapters.ENERGY.decade.template.json`](tpl_chapters.ENERGY.decade.template.json) | [`tpl_chapters · ENERGY · decade`](../../../../by_variable/md/tpl_chapters.ENERGY.decade.md) | `FAMILY_DIRECTION` | 180 | 140 | 0 | 0 | 40 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/FAMILY_DIRECTION/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
