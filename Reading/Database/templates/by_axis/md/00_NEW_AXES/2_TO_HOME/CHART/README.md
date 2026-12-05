# NEW AXIS, WRITTEN, NEEDS A HOME · CHART × 1: The whole chart

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, with nothing to write.** Every variable of this class is a mark the engine works out or a fact derived from the chart. Nothing is written for it and no station file will come. It needs a name in the catalogue. This folder holds this card and one placeholder template for each of its variables, which says where the value comes from.

|   |   |
|---|---|
| Axis | `CHART`, shown as CHART |
| Name | The whole chart |
| Kind | primitive |
| Count | 1 |
| Members | `chart` |
| Basis | 命局: a measure or a fact of the whole chart has one value a reader (the condition, the strength score, what the chart takes in and spends). It is no class of archetypes. The classes are its outcomes, named on each metric. |
| Proof of the count | ruling 41. No constant: one chart a reader (store/chartContext.jsx). The outcomes are counted on each metric (CONDITION 3, the strength score 0 to 7) |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/CHART/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Note | Kept apart from TEMPLATED, which is for text written once for every reader. Nothing is written for CHART: every variable on it is a metric. |

## Variables homed here (7)

### Metrics (7)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.condition.band`](../../../../../by_variable/md/metric.condition.band.md) | The condition of the chart | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | engine: `src/engine/energyRoles.js`, `resolveBand` | revelation.story.cond, reading.dm.run |
| [`metric.dm_strength.score`](../../../../../by_variable/md/metric.dm_strength.score.md) | The Day Master's strength score | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | engine: `src/engine/calculator.js`, `computeDMStrength` | revelation.story.cond, reading.dm.run |
| [`metric.star_count.number`](../../../../../by_variable/md/metric.star_count.number.md) | The count of stars in the chart | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | engine: `src/engine/depth/stars.js`, `starsOf` | guidance.hub, guidance.stars.open |
| [`metric.decade_strip.position`](../../../../../by_variable/md/metric.decade_strip.position.md) | The decade strip (the decades, and the year of the decade) | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | code: `src/components/reading/chaptersResolve.js`, resolveEnergyChapters | guidance.chapters.open, almanac.hub, almanac.year.zodiac.months |
| [`metric.blueprint_figures.marks`](../../../../../by_variable/md/metric.blueprint_figures.marks.md) | The Blueprint's figures (gates and bonds, share, season asks, seek and ease) | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | code: `src/components/reading/depthResolve.js`, resolveBlueprint | guidance.blueprint.pairings, guidance.blueprint.runs, guidance.blueprint.season, guidance.blueprint.seen, guidance.blueprint.structure, guidance.blueprint.unseen |
| [`metric.intake_spend.percent`](../../../../../by_variable/md/metric.intake_spend.percent.md) | What adds to you and what spends you: two percents of the chart | metric | CHART × 1 | 2 | 1 | 2 | computed |   | live | code: `src/components/journey/RunSequence.jsx`, RunSequence · takes, spends | reading.dm.run |
| [`metric.season_month.state`](../../../../../by_variable/md/metric.season_month.state.md) | Whether a month brings what the birth season asks for (met, a trace, none) | metric | CHART × 1 | 1 | 1 | 1 | computed |   | live | code: `src/components/dashboard/almanac/almanacResolve.js`, seasonSlots | almanac.month.sits.work.five |

## New since the Beta 1 design (7)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.condition.band`](../../../../../by_variable/md/metric.condition.band.md) (metric, live): The condition of the chart
- [`metric.dm_strength.score`](../../../../../by_variable/md/metric.dm_strength.score.md) (metric, live): The Day Master's strength score
- [`metric.star_count.number`](../../../../../by_variable/md/metric.star_count.number.md) (metric, live): The count of stars in the chart
- [`metric.decade_strip.position`](../../../../../by_variable/md/metric.decade_strip.position.md) (metric, live): The decade strip (the decades, and the year of the decade)
- [`metric.blueprint_figures.marks`](../../../../../by_variable/md/metric.blueprint_figures.marks.md) (metric, live): The Blueprint's figures (gates and bonds, share, season asks, seek and ease)
- [`metric.intake_spend.percent`](../../../../../by_variable/md/metric.intake_spend.percent.md) (metric, live): What adds to you and what spends you: two percents of the chart
- [`metric.season_month.state`](../../../../../by_variable/md/metric.season_month.state.md) (metric, live): Whether a month brings what the birth season asks for (met, a trace, none)

## Obsolete here (0)

None.

## Placeholder templates in this folder (7)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.condition.band.template.json`](metric.condition.band.template.json) | [`metric.condition.band`](../../../../../by_variable/md/metric.condition.band.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |
| [`metric.dm_strength.score.template.json`](metric.dm_strength.score.template.json) | [`metric.dm_strength.score`](../../../../../by_variable/md/metric.dm_strength.score.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |
| [`metric.star_count.number.template.json`](metric.star_count.number.template.json) | [`metric.star_count.number`](../../../../../by_variable/md/metric.star_count.number.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |
| [`metric.decade_strip.position.template.json`](metric.decade_strip.position.template.json) | [`metric.decade_strip.position`](../../../../../by_variable/md/metric.decade_strip.position.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |
| [`metric.blueprint_figures.marks.template.json`](metric.blueprint_figures.marks.template.json) | [`metric.blueprint_figures.marks`](../../../../../by_variable/md/metric.blueprint_figures.marks.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |
| [`metric.intake_spend.percent.template.json`](metric.intake_spend.percent.template.json) | [`metric.intake_spend.percent`](../../../../../by_variable/md/metric.intake_spend.percent.md) | `CHART` | 2 | 0 | 2 | 0 | 0 |
| [`metric.season_month.state.template.json`](metric.season_month.state.template.json) | [`metric.season_month.state`](../../../../../by_variable/md/metric.season_month.state.md) | `CHART` | 1 | 0 | 1 | 0 | 0 |

## Where this card goes next

Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.
