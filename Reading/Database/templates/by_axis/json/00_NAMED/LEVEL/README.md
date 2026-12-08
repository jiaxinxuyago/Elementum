# AXIS NAMED IN REA_01 · LEVEL × 5: The five levels of a measure

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LEVEL`, shown as LEVEL |
| Name | The five levels of a measure |
| Kind | computed |
| Count | 5 |
| Members | `1`, `2`, `3`, `4`, `5` |
| Basis | A measure reads on five steps. The steps are cut by fixed thresholds in the engine. |
| Proof of the count | src/engine/functionMetrics.js · traitLevel:24. trait_share_steps [0,6,14,24] make 5 levels. dayMetrics.js and compatMetrics.js return level 1 to 5 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/LEVEL/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A computed outcome: the level a measure takes for this chart, this day or this pair. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.MetricBars.stand_words`](../../../../by_variable/md/code.MetricBars.stand_words.md) | The stand of a measure in words (N of 5, Leans X, Between the two) | text.template | LEVEL × 5 | 2 | 1 | 10 | 10 | 0 | live | station: `00_NAMED/LEVEL/levels.json`, key `stand`. Also in: components/journey/MetricBars.jsx:67 (trait and style. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacDayB1.jsx:194 stand (trait and style). components/dashboard/tabs/CompatB1.jsx:72 stand (trait. A thread is said with WHERE) | reading.energy.fn.measures, almanac.day.cond.measures, compat.meas.measure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.MetricBars.stand_words`](../../../../by_variable/md/code.MetricBars.stand_words.md) (text.template, live): The stand of a measure in words (N of 5, Leans X, Between the two)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.MetricBars.stand_words.template.json`](code.MetricBars.stand_words.template.json) | [`code.MetricBars.stand_words`](../../../../by_variable/md/code.MetricBars.stand_words.md) | `LEVEL` | 10 | 10 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LEVEL/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
