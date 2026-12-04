# `code.chartDepth.STRUCTURE_NAME`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.chartDepth.STRUCTURE_NAME` |
| Name | Name of a structure (Chinese and English) |
| Type | text.vocab |
| Axis and count | STRUCTURE × 11 |
| Axis | `STRUCTURE`: The eleven structures (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 22 |
| Written | 22 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/engine/depth/chartDepth.js`, STRUCTURE_NAME |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: STRUCTURE: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Two of the eleven share the English name Rival structure. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.open`: Structure name - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.hub`: Blueprint scene: structure name in Chinese - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.hub`: Scene headline - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION). When: Blueprint: "A {name} structure"
- `guidance.stars.close`: Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION)
- `guidance.stars.years`: Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)

## Members of STRUCTURE × 11

One row a member.

| Member | Name | State |
|---|---|---|
| `正官` | Magistrate structure | written |
| `七杀` | General structure | written |
| `正财` | Steward structure | written |
| `偏财` | Horizon structure | written |
| `正印` | Sage structure | written |
| `偏印` | Alchemist structure | written |
| `食神` | Artisan structure | written |
| `伤官` | Virtuoso structure | written |
| `建禄` | Self-made structure | written |
| `月刃` | Rival structure | written |
| `月劫` | Rival structure | written |
