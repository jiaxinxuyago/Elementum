# AXIS · FUNCTION_MEASURE × 15: The fifteen function measures

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 1 of its 2 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `FUNCTION_MEASURE`, shown as FUNCTION_MEASURE |
| Name | The fifteen function measures |
| Kind | primitive |
| Count | 15 |
| Made of | `FAMILY` × 5 |
| Members | `Body.independence`, `Body.competitiveness`, `Body.solo_team`, `Mind.intuition`, `Mind.stability`, `Mind.instinct_research`, `Expression.warmth`, `Expression.creativity`, `Expression.reserved_expressive`, `Action.ambition`, `Action.discipline`, `Action.focused_multitasking`, `Order.leadership`, `Order.responsibility`, `Order.flexible_structured` |
| Basis | Three measures for each of the five functions: one for each of its two gods (Independence for 比肩, Competitiveness for 劫财) and one style thread. |
| Proof of the count | src/content/metrics.js · FUNCTION_METRICS:53. station FUNCTION_METRICS/*.json bars |
| Station folder | `by_axis/json/FUNCTION_METRICS/` |
| Folder of its templates | `by_axis/json/FUNCTION_METRICS/` |
| Status | live |
| Flags | none |
| Part of | `FUNCTION_MEASURE_BAND` |
| Note | The folder FUNCTION_METRICS holds one file a function, three measures in each. |

## Variables homed here (2)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`FUNCTION_METRICS.bars`](../../../by_variable/md/bars.md) | The measures of a function (name, ask line, persona, ends) | text.vocab | FUNCTION_MEASURE × 15 | 4 | 1 | 50 | 50 | 0 | live | this folder: `FUNCTION_METRICS/*.json`, key `bars` | revelation.story.energy, reading.energy, reading.energy.fn.measures, almanac.day, almanac.day.cond.why.1, almanac.day.cond.why.2 and 4 more |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.function_measure.level`](../../../by_variable/md/metric.function_measure.level.md) | Function measure: the level mark of a trait and the thread mark of a style | metric | FUNCTION_MEASURE × 15 | 1 | 1 | 15 | computed |   | live | engine: `src/engine/functionMetrics.js`, `functionMetrics` | revelation.story.energy, reading.energy, reading.energy.fn.measures |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`FUNCTION_METRICS.bars`](../../../by_variable/md/bars.md) (text.vocab, live): The measures of a function (name, ask line, persona, ends)
- [`metric.function_measure.level`](../../../by_variable/md/metric.function_measure.level.md) (metric, live): Function measure: the level mark of a trait and the thread mark of a style

## Obsolete here (0)

None.

## Other classes with content in this folder's files (1)

These variables are keyed by another axis of the map and their content sits in this folder's files.

| File | Variable | Type | Axis and count | Units | Written | Missing | Status |
|---|---|---|---|---|---|---|---|
| `FUNCTION_METRICS/*.json` | [`MEASURES.function_line`](../../../by_variable/md/MEASURES.function_line.md) | text.reading | FUNCTION_MEASURE·BAND × 75 | 75 | 0 | 75 | planned |

## Obsolete rows of other classes in this folder's files (6)

Retired keys and sets that sit in this folder's files and are keyed by an axis this card does not head. Nothing is deleted.

| Id | Axis | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `FUNCTION_METRICS.element_note` | `FAMILY` | written_no_page | 5 | FUNCTION_METRICS/*.json · candidates.element_note | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: metrics.js carries element_note and no file names it |   |
| `ore.FUNCTION_METRICS.Action.retired_gloss` | `FUNCTION_MEASURE_BAND` | retired_ore | 15 | FUNCTION_METRICS/Action.json · retired_gloss | Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line. | MEASURES.function_line (planned, CBR-1 A) |
| `ore.FUNCTION_METRICS.Body.retired_gloss` | `FUNCTION_MEASURE_BAND` | retired_ore | 15 | FUNCTION_METRICS/Body.json · retired_gloss | Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line. | MEASURES.function_line (planned, CBR-1 A) |
| `ore.FUNCTION_METRICS.Expression.retired_gloss` | `FUNCTION_MEASURE_BAND` | retired_ore | 15 | FUNCTION_METRICS/Expression.json · retired_gloss | Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line. | MEASURES.function_line (planned, CBR-1 A) |
| `ore.FUNCTION_METRICS.Mind.retired_gloss` | `FUNCTION_MEASURE_BAND` | retired_ore | 15 | FUNCTION_METRICS/Mind.json · retired_gloss | Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line. | MEASURES.function_line (planned, CBR-1 A) |
| `ore.FUNCTION_METRICS.Order.retired_gloss` | `FUNCTION_MEASURE_BAND` | retired_ore | 15 | FUNCTION_METRICS/Order.json · retired_gloss | Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line. | MEASURES.function_line (planned, CBR-1 A) |

## Keys in this folder's files (2)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `FUNCTION_METRICS.function` | `FAMILY` | 5 | the function a measure file belongs to |
| `FUNCTION_METRICS.gods` | `FAMILY` | 5 | the two gods of a function: engine/functionMetrics.js |

## Retired sets (5)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 5 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`FUNCTION_METRICS.bars.template.json`](FUNCTION_METRICS.bars.template.json) | [`FUNCTION_METRICS.bars`](../../../by_variable/md/bars.md) | `FUNCTION_MEASURE` | 60 | 50 | 0 | 0 | 10 |
| [`metric.function_measure.level.template.json`](metric.function_measure.level.template.json) | [`metric.function_measure.level`](../../../by_variable/md/metric.function_measure.level.md) | `FUNCTION_MEASURE` | 15 | 0 | 15 | 0 | 0 |
