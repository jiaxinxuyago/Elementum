# NEW AXIS, WRITTEN, NEEDS A HOME · STAR × 19: The nineteen stars

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STAR`, shown as STAR |
| Name | The nineteen stars |
| Kind | primitive |
| Count | 19 |
| Members | `tianyi`, `wenchang`, `tiande`, `yuede`, `lu`, `jinyu`, `jiangxing`, `hongluan`, `tianxi`, `huagai`, `yima`, `taohua`, `yangren`, `jiesha`, `wangshen`, `guchen`, `guasu`, `kuigang`, `kongwang` |
| Basis | 神煞: the nineteen stars the app reads in a chart, from 天乙贵人 to 空亡. Seventeen are read from the year or day branch, 魁罡 from the day pillar, 空亡 from the day's decade of signs (旬). |
| Proof of the count | src/engine/depth/stars.js · STARS:27. STARS (line 27) holds 17. DAY_PILLAR_STARS (line 66) adds 1. The Void, kongwang, comes from voidOf (line 72) and adds 1 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/STAR/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 8 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Part of | `STAR_GATE` |

## Variables homed here (8)

### Text (8)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_stars · STAR · arriving`](../../../../../by_variable/md/tpl_stars.STAR.arriving.md) | Arriving star reading (with a decade, with a year) | text.reading | STAR × 19 (18 to write) | 3 | 1 | 54 | 54 | 0 | live | station: `TEMPLATED/tpl_stars.json`, key `units["STAR guasu · arriving.decade.coming"] and its family` | guidance.stars.guests, guidance.stars.years |
| [`tpl_stars · STAR · line`](../../../../../by_variable/md/tpl_stars.STAR.line.md) | Star line (in the chart, and arriving) | text.reading | STAR × 19 | 2 | 1 | 37 | 37 | 0 | live | station: `TEMPLATED/tpl_stars.json`, key `units["STAR guasu · line"] and its family` | guidance.stars.guests |
| [`tpl_year · lived.star`](../../../../../by_variable/md/tpl_year.lived.star.md) | Arriving star reading, lived form | text.reading | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.star.guasu"] and its family` | almanac.year.zodiac.stars |
| [`tpl_year · lived.title.star`](../../../../../by_variable/md/tpl_year.lived.title.star.md) | Title of a star section, lived form | text.vocab | STAR × 19 (8 to write) | 1 | 1 | 8 | 8 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.title.star.hongluan"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.stars |
| [`tpl_year · star`](../../../../../by_variable/md/tpl_year.star.md) | Arriving star reading for the year | text.reading | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["star.guasu"] and its family` | almanac.year.zodiac.stars |
| [`tpl_year · title.star`](../../../../../by_variable/md/tpl_year.title.star.md) | Title of a star section | text.vocab | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.star.guasu"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.stars |
| [`code.depthResolve.STAR_GLOSS`](../../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) | Short gloss of a star, used in draft lines | text.vocab | STAR × 19 | 1 | 1 | 19 | 19 | 0 | dormant | code: `src/components/reading/depthResolve.js`, STAR_GLOSS (line 44) | no page |
| [`code.stars.STARS`](../../../../../by_variable/md/code.stars.STARS.md) | Name of a star (Chinese and English) | text.vocab | STAR × 19 | 2 | 1 | 38 | 38 | 0 | live | code: `src/engine/depth/stars.js`, STARS[].en, STARS[].zh, DAY_PILLAR_STARS, and STAR_NAME in depthResolve.js | guidance.chapters.decade, guidance.chapters.years, guidance.hub, guidance.stars.guests, guidance.stars.open, guidance.stars.years and 1 more |

## New since the Beta 1 design (8)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_stars · STAR · arriving`](../../../../../by_variable/md/tpl_stars.STAR.arriving.md) (text.reading, live): Arriving star reading (with a decade, with a year)
- [`tpl_stars · STAR · line`](../../../../../by_variable/md/tpl_stars.STAR.line.md) (text.reading, live): Star line (in the chart, and arriving)
- [`tpl_year · lived.star`](../../../../../by_variable/md/tpl_year.lived.star.md) (text.reading, live): Arriving star reading, lived form
- [`tpl_year · lived.title.star`](../../../../../by_variable/md/tpl_year.lived.title.star.md) (text.vocab, live): Title of a star section, lived form
- [`tpl_year · star`](../../../../../by_variable/md/tpl_year.star.md) (text.reading, live): Arriving star reading for the year
- [`tpl_year · title.star`](../../../../../by_variable/md/tpl_year.title.star.md) (text.vocab, live): Title of a star section
- [`code.depthResolve.STAR_GLOSS`](../../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) (text.vocab, dormant): Short gloss of a star, used in draft lines
- [`code.stars.STARS`](../../../../../by_variable/md/code.stars.STARS.md) (text.vocab, live): Name of a star (Chinese and English)

## Obsolete here (0)

None.

## Placeholder templates in this folder (8)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_stars.STAR.arriving.template.json`](tpl_stars.STAR.arriving.template.json) | [`tpl_stars · STAR · arriving`](../../../../../by_variable/md/tpl_stars.STAR.arriving.md) | `STAR` | 57 | 54 | 0 | 0 | 3 |
| [`tpl_stars.STAR.line.template.json`](tpl_stars.STAR.line.template.json) | [`tpl_stars · STAR · line`](../../../../../by_variable/md/tpl_stars.STAR.line.md) | `STAR` | 38 | 37 | 0 | 0 | 1 |
| [`tpl_year.lived.star.template.json`](tpl_year.lived.star.template.json) | [`tpl_year · lived.star`](../../../../../by_variable/md/tpl_year.lived.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`tpl_year.lived.title.star.template.json`](tpl_year.lived.title.star.template.json) | [`tpl_year · lived.title.star`](../../../../../by_variable/md/tpl_year.lived.title.star.md) | `STAR` | 19 | 9 | 0 | 0 | 10 |
| [`tpl_year.star.template.json`](tpl_year.star.template.json) | [`tpl_year · star`](../../../../../by_variable/md/tpl_year.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`tpl_year.title.star.template.json`](tpl_year.title.star.template.json) | [`tpl_year · title.star`](../../../../../by_variable/md/tpl_year.title.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`code.depthResolve.STAR_GLOSS.template.json`](code.depthResolve.STAR_GLOSS.template.json) | [`code.depthResolve.STAR_GLOSS`](../../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`code.stars.STARS.template.json`](code.stars.STARS.template.json) | [`code.stars.STARS`](../../../../../by_variable/md/code.stars.STARS.md) | `STAR` | 38 | 38 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STAR/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
