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
| Lives today | station: `00_NAMED/STRUCTURE/structures.json`, key `name`. Also in: engine/depth/chartDepth.js:35 STRUCTURE_NAME (zh and en of the eleven structures. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Two of the eleven share the English name Rival structure. B26 S7 (8 December 2026): the words moved into the station file beside the card of STRUCTURE (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/depth/chartDepth.js, STRUCTURE_NAME. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.open`: Structure name - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NOT_IN_STATION)
- `guidance.hub`: Blueprint scene: structure name in Chinese - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NOT_IN_STATION)
- `guidance.hub`: Scene headline - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, singleton, NOT_IN_STATION). When: Blueprint: "A {name} structure"
- `guidance.stars.close`: Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from free, NOT_IN_STATION)
- `guidance.stars.years`: Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 (text.vocab, from advisor, NOT_IN_STATION)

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
