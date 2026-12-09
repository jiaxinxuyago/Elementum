# NEW AXIS, CONTENT TO WRITE · DAY_MEASURE × 5: The five day measures

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `DAY_MEASURE`, shown as DAY_MEASURE |
| Name | The five day measures |
| Kind | primitive |
| Count | 5 |
| Members | `drive` Drive, `mood` Mood, `stamina` Stamina, `closeness` Intimacy, `mind` Instinct vs Intellect |
| Basis | Five measures of a day for this chart: Drive, Mood, Stamina, Intimacy, and the thread Instinct against Intellect. Read from the day's gods, its 十二长生 stage and its landings. |
| Proof of the count | src/engine/dayMetrics.js · dayMetrics:95 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: A measure of a day against the chart, not a standing class of the chart. |
| Part of | `DAY_MEASURE_BAND` |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.day_ask`](../../../../../by_variable/md/MEASURES.day_ask.md) | planned | 5 | 0 | 5 | CBR-1 A | Day measure ask line (what the measure measures) |

## Variables homed here (5)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.day_ask`](../../../../../by_variable/md/MEASURES.day_ask.md) | Day measure ask line (what the measure measures) | text.reading | DAY_MEASURE × 5 | 1 | 1 | 5 | 0 | 5 | planned | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, key `ask` | no page |
| [`code.dayMetrics.facts`](../../../../../by_variable/md/code.dayMetrics.facts.md) | The facts behind a day measure (Advisor) | text.template | DAY_MEASURE × 5 | 8 | 1 | 34 | 34 | 0 | live | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, key `facts`. Also in: engine/dayMetrics.js:64 SEAT (Day and Month in tie_day and tie_month. The app reads this code copy until its B26 batch switches the screen.). engine/dayMetrics.js:89 tieFact (tie_day, tie_month). engine/dayMetrics.js:108 liftFact (lift_grows, lift_weighs, lift_even). engine/dayMetrics.js:109 godFact (god, and the head of god_rests, god_draws, god_leaves, god_measured, god_quick). engine/dayMetrics.js:113 driveFacts (drive). engine/dayMetrics.js:118 moodFacts (mood). engine/dayMetrics.js:124 staminaFacts (stamina). engine/dayMetrics.js:131 closeFacts (closeness). engine/dayMetrics.js:146 mindFacts (mind) | almanac.day.cond.why.1, almanac.day.cond.why.2 |
| [`code.dayMetrics.labels`](../../../../../by_variable/md/code.dayMetrics.labels.md) | Name of a day measure (Drive, Mood, Stamina, Intimacy, Instinct vs Intellect) and the two ends of the thread | text.vocab | DAY_MEASURE × 5 | 2 | 1 | 7 | 7 | 0 | live | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, key `labels`. Also in: engine/dayMetrics.js:152 bars (the label of each measure, and the ends of mind at line 157. The app reads this code copy until its B26 batch switches the screen.) | almanac.day, almanac.day.cond.measures, almanac.day.cond.open |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.day_measure.level`](../../../../../by_variable/md/metric.day_measure.level.md) | Day measure: the level mark and the thread mark | metric | DAY_MEASURE × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/dayMetrics.js`, `dayMetrics` | almanac.day, almanac.day.cond.measures, almanac.day.cond.open |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.dm-measure`](../../../../../by_variable/md/icon.dm-measure.md) | Day measure mark | icon | DAY_MEASURE × 5 | 1 | 1 | 5 | 5 | 0 | live | icons: `src/icons/readingIcons.js`, dm-closeness, dm-drive, dm-mind, dm-mood, dm-stamina | almanac.day.cond.measures |

## New since the Beta 1 design (5)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.day_measure.level`](../../../../../by_variable/md/metric.day_measure.level.md) (metric, live): Day measure: the level mark and the thread mark
- [`MEASURES.day_ask`](../../../../../by_variable/md/MEASURES.day_ask.md) (text.reading, planned): Day measure ask line (what the measure measures)
- [`icon.dm-measure`](../../../../../by_variable/md/icon.dm-measure.md) (icon, live): Day measure mark
- [`code.dayMetrics.facts`](../../../../../by_variable/md/code.dayMetrics.facts.md) (text.template, live): The facts behind a day measure (Advisor)
- [`code.dayMetrics.labels`](../../../../../by_variable/md/code.dayMetrics.labels.md) (text.vocab, live): Name of a day measure (Drive, Mood, Stamina, Intimacy, Instinct vs Intellect) and the two ends of the thread

## Obsolete here (0)

None.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.day_measure.level.template.json`](metric.day_measure.level.template.json) | [`metric.day_measure.level`](../../../../../by_variable/md/metric.day_measure.level.md) | `DAY_MEASURE` | 5 | 0 | 5 | 0 | 0 |
| [`MEASURES.day_ask.template.json`](MEASURES.day_ask.template.json) | [`MEASURES.day_ask`](../../../../../by_variable/md/MEASURES.day_ask.md) | `DAY_MEASURE` | 5 | 0 | 0 | 5 | 0 |
| [`icon.dm-measure.template.json`](icon.dm-measure.template.json) | [`icon.dm-measure`](../../../../../by_variable/md/icon.dm-measure.md) | `DAY_MEASURE` | 5 | 5 | 0 | 0 | 0 |
| [`code.dayMetrics.facts.template.json`](code.dayMetrics.facts.template.json) | [`code.dayMetrics.facts`](../../../../../by_variable/md/code.dayMetrics.facts.md) | `DAY_MEASURE` | 40 | 34 | 0 | 0 | 6 |
| [`code.dayMetrics.labels.template.json`](code.dayMetrics.labels.template.json) | [`code.dayMetrics.labels`](../../../../../by_variable/md/code.dayMetrics.labels.md) | `DAY_MEASURE` | 11 | 7 | 0 | 0 | 4 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DAY_MEASURE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
