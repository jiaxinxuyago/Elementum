# AXIS NAMED IN REA_01 · LIFT × 5: The lift of a period

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LIFT`, shown as LIFT |
| Name | The lift of a period |
| Kind | computed |
| Count | 5 |
| Members | `Weighs on you`, `Leans against you`, `Even`, `Leans with you`, `Lifts you` |
| Basis | How a period's mix of elements sits with the chart's 喜忌, in five steps from weighs on you to lifts you. |
| Proof of the count | src/components/dashboard/almanac/almanacResolve.js · LIFT_WORD:35. engine/almanac/index.js liftOf returns step 0 to 4. Engine: calendar run: 5 of 5 steps met for a day and for a month |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/LIFT/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A computed outcome of a period read against the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.almanacResolve.LIFT_WORD`](../../../../by_variable/md/code.almanacResolve.LIFT_WORD.md) | The word of a lift step (Weighs on you to Lifts you) | text.vocab | LIFT × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `00_NAMED/LIFT/lifts.json`, key `word`. Also in: components/dashboard/almanac/almanacResolve.js:35 LIFT_WORD (The app reads this code copy until its B26 batch switches the screen.). components/reading/chaptersResolve.js:30 LIFT_WORD (the same five words, read by Life Chapters) | guidance.chapters.chapter, almanac.day, almanac.day.sits.open, almanac.month, almanac.month.sits.open, almanac.year and 1 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.almanacResolve.LIFT_WORD`](../../../../by_variable/md/code.almanacResolve.LIFT_WORD.md) (text.vocab, live): The word of a lift step (Weighs on you to Lifts you)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.almanacResolve.LIFT_WORD.template.json`](code.almanacResolve.LIFT_WORD.template.json) | [`code.almanacResolve.LIFT_WORD`](../../../../by_variable/md/code.almanacResolve.LIFT_WORD.md) | `LIFT` | 5 | 5 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LIFT/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
