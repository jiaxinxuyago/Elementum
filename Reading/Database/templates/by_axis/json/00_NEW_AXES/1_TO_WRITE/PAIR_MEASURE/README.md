# NEW AXIS, CONTENT TO WRITE · PAIR_MEASURE × 7: The seven pair measures

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `PAIR_MEASURE`, shown as PAIR_MEASURE |
| Name | The seven pair measures |
| Kind | pair |
| Count | 7 |
| Members | `chemistry` Chemistry, `comfort` Comfort, `trust` Trust, `growth` Growth, `lasting` Lasting, `gives` Who gives, `leads` Who leads |
| Basis | Seven measures of two charts together: Chemistry, Comfort, Trust, Growth, Lasting, and the threads Who gives and Who leads. |
| Proof of the count | src/engine/compatMetrics.js · compatMetrics:97 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: Its home is two charts at once. |
| Part of | `PAIR_MEASURE_BAND` |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.pair_ask`](../../../../../by_variable/md/MEASURES.pair_ask.md) | planned | 7 | 0 | 7 | CBR-1 A | Pair measure ask line (what the measure measures) |

## Variables homed here (5)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.pair_ask`](../../../../../by_variable/md/MEASURES.pair_ask.md) | Pair measure ask line (what the measure measures) | text.reading | PAIR_MEASURE × 7 | 1 | 1 | 7 | 0 | 7 | planned | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, key `ask` | no page |
| [`code.compatMetrics.facts`](../../../../../by_variable/md/code.compatMetrics.facts.md) | The facts behind a pair measure | text.template | PAIR_MEASURE × 7 | 8 | 1 | 35 | 35 | 0 | live | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, key `facts`. Also in: engine/compatMetrics.js:65 SEAT (Year, Month and Day in tie_year, tie_month and tie_day. The app reads this code copy until its B26 batch switches the screen.). engine/compatMetrics.js:80 tieFact (tie_year, tie_month, tie_day). engine/compatMetrics.js:112 easeFacts (comfort). engine/compatMetrics.js:117 teamFacts (growth). engine/compatMetrics.js:123 sparkFacts (chemistry). engine/compatMetrics.js:127 closeFacts (trust). engine/compatMetrics.js:136 stayFacts (lasting). engine/compatMetrics.js:162 facts (gives). engine/compatMetrics.js:152 leadFacts (leads) | compat.meas.behind, compat.meas.measure |
| [`code.compatMetrics.labels`](../../../../../by_variable/md/code.compatMetrics.labels.md) | Name of a pair measure (Chemistry, Comfort, Trust, Growth, Lasting, Who gives, Who leads) and the two ends of a thread | text.vocab | PAIR_MEASURE × 7 | 2 | 1 | 11 | 11 | 0 | live | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, key `labels`. Also in: engine/compatMetrics.js:156 bars (the label of each measure, and the ends of gives and leads at lines 162 and 163. The app reads this code copy until its B26 batch switches the screen.) | compat.meas.measure, compat.meas.open, compat.reveal |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.pair_measure.level`](../../../../../by_variable/md/metric.pair_measure.level.md) | Pair measure: the level mark and the thread mark | metric | PAIR_MEASURE × 7 | 1 | 1 | 7 | computed |   | live | engine: `src/engine/compatMetrics.js`, `compatMetrics` | compat.meas.measure, compat.meas.open, compat.reveal |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.cm`](../../../../../by_variable/md/icon.cm.md) | Pair measure mark | icon | PAIR_MEASURE × 7 | 1 | 1 | 7 | 7 | 0 | live | icons: `src/icons/readingIcons.js`, cm-chemistry, cm-comfort, cm-gives, cm-growth, cm-lasting, cm-leads, cm-trust | compat.meas.measure |

## New since the Beta 1 design (5)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.pair_measure.level`](../../../../../by_variable/md/metric.pair_measure.level.md) (metric, live): Pair measure: the level mark and the thread mark
- [`MEASURES.pair_ask`](../../../../../by_variable/md/MEASURES.pair_ask.md) (text.reading, planned): Pair measure ask line (what the measure measures)
- [`icon.cm`](../../../../../by_variable/md/icon.cm.md) (icon, live): Pair measure mark
- [`code.compatMetrics.facts`](../../../../../by_variable/md/code.compatMetrics.facts.md) (text.template, live): The facts behind a pair measure
- [`code.compatMetrics.labels`](../../../../../by_variable/md/code.compatMetrics.labels.md) (text.vocab, live): Name of a pair measure (Chemistry, Comfort, Trust, Growth, Lasting, Who gives, Who leads) and the two ends of a thread

## Obsolete here (0)

None.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.pair_measure.level.template.json`](metric.pair_measure.level.template.json) | [`metric.pair_measure.level`](../../../../../by_variable/md/metric.pair_measure.level.md) | `PAIR_MEASURE` | 7 | 0 | 7 | 0 | 0 |
| [`MEASURES.pair_ask.template.json`](MEASURES.pair_ask.template.json) | [`MEASURES.pair_ask`](../../../../../by_variable/md/MEASURES.pair_ask.md) | `PAIR_MEASURE` | 7 | 0 | 0 | 7 | 0 |
| [`icon.cm.template.json`](icon.cm.template.json) | [`icon.cm`](../../../../../by_variable/md/icon.cm.md) | `PAIR_MEASURE` | 7 | 7 | 0 | 0 | 0 |
| [`code.compatMetrics.facts.template.json`](code.compatMetrics.facts.template.json) | [`code.compatMetrics.facts`](../../../../../by_variable/md/code.compatMetrics.facts.md) | `PAIR_MEASURE` | 56 | 35 | 0 | 0 | 21 |
| [`code.compatMetrics.labels.template.json`](code.compatMetrics.labels.template.json) | [`code.compatMetrics.labels`](../../../../../by_variable/md/code.compatMetrics.labels.md) | `PAIR_MEASURE` | 16 | 11 | 0 | 0 | 5 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/PAIR_MEASURE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
