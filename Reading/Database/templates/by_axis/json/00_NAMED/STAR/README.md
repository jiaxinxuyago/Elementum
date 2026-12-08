# AXIS NAMED IN REA_01 · STAR × 19: The nineteen stars

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STAR`, shown as STAR |
| Name | The nineteen stars |
| Kind | primitive |
| Count | 19 |
| Members | `tianyi`, `wenchang`, `tiande`, `yuede`, `lu`, `jinyu`, `jiangxing`, `hongluan`, `tianxi`, `huagai`, `yima`, `taohua`, `yangren`, `jiesha`, `wangshen`, `guchen`, `guasu`, `kuigang`, `kongwang` |
| Basis | 神煞: the nineteen stars the app reads in a chart, from 天乙贵人 to 空亡. Seventeen are read from the year or day branch, 魁罡 from the day pillar, 空亡 from the day's decade of signs (旬). |
| Proof of the count | src/engine/depth/stars.js · STARS:27. STARS (line 27) holds 17. DAY_PILLAR_STARS (line 66) adds 1. The Void, kongwang, comes from voidOf (line 72) and adds 1 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/STAR/` |
| Status | live |
| Flags | none |
| Part of | `STAR_GATE` |

## Variables homed here (8)

### Text (8)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_stars · STAR · arriving`](../../../../by_variable/md/tpl_stars.STAR.arriving.md) | Arriving star reading (with a decade, with a year) | text.reading | STAR × 19 (18 to write) | 3 | 1 | 54 | 54 | 0 | live | station: `TEMPLATED/tpl_stars.json`, key `units["STAR guasu · arriving.decade.coming"] and its family` | guidance.stars.guests, guidance.stars.years |
| [`tpl_stars · STAR · line`](../../../../by_variable/md/tpl_stars.STAR.line.md) | Star line (in the chart, and arriving) | text.reading | STAR × 19 | 2 | 1 | 37 | 37 | 0 | live | station: `TEMPLATED/tpl_stars.json`, key `units["STAR guasu · line"] and its family` | guidance.stars.guests |
| [`tpl_year · lived.star`](../../../../by_variable/md/tpl_year.lived.star.md) | Arriving star reading, lived form | text.reading | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.star.guasu"] and its family` | almanac.year.zodiac.stars |
| [`tpl_year · lived.title.star`](../../../../by_variable/md/tpl_year.lived.title.star.md) | Title of a star section, lived form | text.vocab | STAR × 19 (8 to write) | 1 | 1 | 8 | 8 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.title.star.hongluan"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.stars |
| [`tpl_year · star`](../../../../by_variable/md/tpl_year.star.md) | Arriving star reading for the year | text.reading | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["star.guasu"] and its family` | almanac.year.zodiac.stars |
| [`tpl_year · title.star`](../../../../by_variable/md/tpl_year.title.star.md) | Title of a star section | text.vocab | STAR × 19 (18 to write) | 1 | 1 | 18 | 18 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.star.guasu"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.stars |
| [`code.depthResolve.STAR_GLOSS`](../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) | Short gloss of a star, used in draft lines | text.vocab | STAR × 19 | 1 | 1 | 19 | 19 | 0 | dormant | station: `00_NAMED/STAR/stars.json`, key `gloss`. Also in: components/reading/depthResolve.js:44 STAR_GLOSS (the draft lines of a star unit. The app reads this code copy until its B26 batch switches the screen.) | no page |
| [`code.stars.STARS`](../../../../by_variable/md/code.stars.STARS.md) | Name of a star (Chinese and English) | text.vocab | STAR × 19 | 2 | 1 | 38 | 38 | 0 | live | station: `00_NAMED/STAR/stars.json`, key `name`. Also in: engine/depth/stars.js:27 STARS (en and zh of 17 stars. The app reads this code copy until its B26 batch switches the screen.). engine/depth/stars.js:66 DAY_PILLAR_STARS (kuigang). engine/depth/stars.js:104 kongwang (starsOf: the zh and en of the Empty Seat typed again where the engine builds the star of a chart). engine/depth/stars.js:115 kongwang (arrivingStars: the zh and en of the Empty Seat typed again where the engine builds an arriving star). components/reading/depthResolve.js:53 STAR_NAME (kongwang, the Void) | guidance.chapters.decade, guidance.chapters.years, guidance.hub, guidance.stars.guests, guidance.stars.open, guidance.stars.years and 1 more |

## New since the Beta 1 design (8)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_stars · STAR · arriving`](../../../../by_variable/md/tpl_stars.STAR.arriving.md) (text.reading, live): Arriving star reading (with a decade, with a year)
- [`tpl_stars · STAR · line`](../../../../by_variable/md/tpl_stars.STAR.line.md) (text.reading, live): Star line (in the chart, and arriving)
- [`tpl_year · lived.star`](../../../../by_variable/md/tpl_year.lived.star.md) (text.reading, live): Arriving star reading, lived form
- [`tpl_year · lived.title.star`](../../../../by_variable/md/tpl_year.lived.title.star.md) (text.vocab, live): Title of a star section, lived form
- [`tpl_year · star`](../../../../by_variable/md/tpl_year.star.md) (text.reading, live): Arriving star reading for the year
- [`tpl_year · title.star`](../../../../by_variable/md/tpl_year.title.star.md) (text.vocab, live): Title of a star section
- [`code.depthResolve.STAR_GLOSS`](../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) (text.vocab, dormant): Short gloss of a star, used in draft lines
- [`code.stars.STARS`](../../../../by_variable/md/code.stars.STARS.md) (text.vocab, live): Name of a star (Chinese and English)

## Obsolete here (0)

None.

## Placeholder templates in this folder (8)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_stars.STAR.arriving.template.json`](tpl_stars.STAR.arriving.template.json) | [`tpl_stars · STAR · arriving`](../../../../by_variable/md/tpl_stars.STAR.arriving.md) | `STAR` | 57 | 54 | 0 | 0 | 3 |
| [`tpl_stars.STAR.line.template.json`](tpl_stars.STAR.line.template.json) | [`tpl_stars · STAR · line`](../../../../by_variable/md/tpl_stars.STAR.line.md) | `STAR` | 38 | 37 | 0 | 0 | 1 |
| [`tpl_year.lived.star.template.json`](tpl_year.lived.star.template.json) | [`tpl_year · lived.star`](../../../../by_variable/md/tpl_year.lived.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`tpl_year.lived.title.star.template.json`](tpl_year.lived.title.star.template.json) | [`tpl_year · lived.title.star`](../../../../by_variable/md/tpl_year.lived.title.star.md) | `STAR` | 19 | 9 | 0 | 0 | 10 |
| [`tpl_year.star.template.json`](tpl_year.star.template.json) | [`tpl_year · star`](../../../../by_variable/md/tpl_year.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`tpl_year.title.star.template.json`](tpl_year.title.star.template.json) | [`tpl_year · title.star`](../../../../by_variable/md/tpl_year.title.star.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`code.depthResolve.STAR_GLOSS.template.json`](code.depthResolve.STAR_GLOSS.template.json) | [`code.depthResolve.STAR_GLOSS`](../../../../by_variable/md/code.depthResolve.STAR_GLOSS.md) | `STAR` | 19 | 19 | 0 | 0 | 0 |
| [`code.stars.STARS.template.json`](code.stars.STARS.template.json) | [`code.stars.STARS`](../../../../by_variable/md/code.stars.STARS.md) | `STAR` | 38 | 38 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STAR/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
