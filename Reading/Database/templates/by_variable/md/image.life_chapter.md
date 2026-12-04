# `image.life_chapter`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `image.life_chapter` |
| Name | Life chapter painting |
| Type | image |
| Axis and count | GATE × 4 |
| Axis | `GATE`: The four gates (life chapters) (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Fallback | nothing |
| Lives today | picture files: `public/concept-arts/sections/chapter_{gate}.png` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: GATE: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.chapter`: Chapter painting - image.life_chapter - GATE × 4 (image, from free, NEW_AXIS)
- `guidance.chapters.gap`: Chapter painting - image.life_chapter - GATE × 4 (image, from free, NEW_AXIS)
- `guidance.hub`: Scene painting - image.life_chapter - GATE × 4 (image, from free, singleton, NEW_AXIS). When: Life Chapters: the painting of the chapter the reader is in

## Members of GATE × 4

One row a member.

| Member | Name | State |
|---|---|---|
| `year` | Year Gate · The Early Chapter | painted |
| `month` | Month Gate · The Rising Chapter | painted |
| `day` | Day Gate · The Home Chapter | painted |
| `hour` | Hour Gate · The Late Chapter | painted |
