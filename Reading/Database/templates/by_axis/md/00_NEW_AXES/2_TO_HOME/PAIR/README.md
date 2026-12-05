# NEW AXIS, WRITTEN, NEEDS A HOME · PAIR × 1: The pair of charts

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, with nothing to write.** Every variable of this class is a mark the engine works out or a fact derived from the chart. Nothing is written for it and no station file will come. It needs a name in the catalogue. This folder holds this card and one placeholder template for each of its variables, which says where the value comes from.

|   |   |
|---|---|
| Axis | `PAIR`, shown as PAIR |
| Name | The pair of charts |
| Kind | pair |
| Count | 1 |
| Members | `pair` |
| Basis | 合盘: one number or fact of two charts read together (the ring number, the tie of the two Day Masters). The mirror of CHART for a pair. Its outcomes are named on each metric. |
| Proof of the count | ruling 46. No constant: one pair at a time (engine/compatMetrics.js ringNumber:172, engine/compatibility.js computeCompatibility) |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/PAIR/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Its home is two charts at once (rulings 8 and 46). |
| Note | Nothing is written for PAIR: every variable on it is a metric. |

## Variables homed here (2)

### Metrics (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.pair_ring.number`](../../../../../by_variable/md/metric.pair_ring.number.md) | The pair's number in the ring | metric | PAIR × 1 | 1 | 1 | 1 | computed |   | live | engine: `src/engine/compatMetrics.js`, `ringNumber` | compat.door, compat.reveal |
| [`metric.pair_relation.tie`](../../../../../by_variable/md/metric.pair_relation.tie.md) | The tie between two Day Masters, drawn as a mark (one sign bleeds into the other, cuts a crescent from it, or the two stand side by side) | metric | PAIR × 1 | 1 | 1 | 1 | computed |   | live | engine: `src/engine/compatibility.js`, `computeCompatibility · relation` | compat.fit.open, compat.reveal |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.pair_ring.number`](../../../../../by_variable/md/metric.pair_ring.number.md) (metric, live): The pair's number in the ring
- [`metric.pair_relation.tie`](../../../../../by_variable/md/metric.pair_relation.tie.md) (metric, live): The tie between two Day Masters, drawn as a mark (one sign bleeds into the other, cuts a crescent from it, or the two stand side by side)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.pair_ring.number.template.json`](metric.pair_ring.number.template.json) | [`metric.pair_ring.number`](../../../../../by_variable/md/metric.pair_ring.number.md) | `PAIR` | 1 | 0 | 1 | 0 | 0 |
| [`metric.pair_relation.tie.template.json`](metric.pair_relation.tie.template.json) | [`metric.pair_relation.tie`](../../../../../by_variable/md/metric.pair_relation.tie.md) | `PAIR` | 1 | 0 | 1 | 0 | 0 |

## Where this card goes next

Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.
