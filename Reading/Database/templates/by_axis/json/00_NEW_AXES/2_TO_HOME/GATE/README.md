# NEW AXIS, WRITTEN, NEEDS A HOME · GATE × 4: The four gates (life chapters)

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `GATE`, shown as GATE |
| Name | The four gates (life chapters) |
| Kind | primitive |
| Count | 4 |
| Members | `year` Year Gate · The Early Chapter, `month` Month Gate · The Rising Chapter, `day` Day Gate · The Home Chapter, `hour` Hour Gate · The Late Chapter |
| Basis | 四柱: the four pillars read as four gates and four chapters of a life. Year (roots, to 15), month (work, 16 to 34), day (home and partner, 35 to 47), hour (what comes after, 48 on). |
| Proof of the count | src/content/positions.js · GATES:12. CHAPTERS: The Early Chapter \| The Rising Chapter \| The Home Chapter \| The Late Chapter. engine/almanac/index.js GATE_KEYS |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/GATE/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Part of | `STAR_GATE`, `DOMAIN_GATE`, `FAMILY_GATE_DIRECTION`, `EVENT_KIND_GATE`, `PERIOD_LEAD` |

## Variables homed here (7)

### Text (5)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · PUSH · clash`](../../../../../by_variable/md/tpl_almanac.PUSH.clash.md) | Push line, a clash day | text.template | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · clash.day"] and its family` | no page (surface: push) |
| [`tpl_almanac · PUSH · punish`](../../../../../by_variable/md/tpl_almanac.PUSH.punish.md) | Push line, a punish day | text.template | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · punish.day"] and its family` | no page (surface: push) |
| [`tpl_almanac · TEMPLATED · echo`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) | Echo line (the month presses the same gate) | text.reading | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · echo.day"] and its family` | almanac.day.sits.open |
| [`tpl_year · title.land`](../../../../../by_variable/md/tpl_year.title.land.md) | Title of a landing section | text.vocab | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.land.day"] and its family` | almanac.year.measures.domain |
| [`code.positions.GATES`](../../../../../by_variable/md/code.positions.GATES.md) | Name of a gate, of its chapter, and its part of life | text.vocab | GATE × 4 | 4 | 1 | 16 | 16 | 0 | live | code: `src/content/positions.js`, GATES, CHAPTERS, and GATE_LIFE in engine/almanac/index.js. Also in: components/journey/DepthViews.jsx:26 (the short chapter word). components/journey/GuidanceHub.jsx:47 (the short chapter word). components/journey/DepthViews.jsx:27 and 29 GATE_AGES, GATE_AGES_WORDED (the age span). components/reading/domainsResolve.js:43 GATE_SPAN (the age span). components/journey/ChaptersViews.jsx:211 AGE_SPAN (the age span). components/reading/chaptersResolve.js:26 (the chapter name). components/reading/depthResolve.js:34 (the chapter name) | guidance.blueprint.pairings, guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.gap, guidance.chapters.open and 13 more |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.period_landing.gates`](../../../../../by_variable/md/metric.period_landing.gates.md) | Where a period lands on the four gates (a line and a sign to each gate it touches) | metric | GATE × 4 | 1 | 1 | 4 | computed |   | live | engine: `src/engine/almanac/index.js`, `readPeriod · bonds` | almanac.day.sits.work.land, almanac.month.sits.work.land |

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.life_chapter`](../../../../../by_variable/md/image.life_chapter.md) | Life chapter painting | image | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | picture files: `public/concept-arts/sections/chapter_{gate}.png` | guidance.chapters.chapter, guidance.chapters.gap, guidance.hub |

## New since the Beta 1 design (7)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · PUSH · clash`](../../../../../by_variable/md/tpl_almanac.PUSH.clash.md) (text.template, live): Push line, a clash day
- [`tpl_almanac · PUSH · punish`](../../../../../by_variable/md/tpl_almanac.PUSH.punish.md) (text.template, live): Push line, a punish day
- [`tpl_almanac · TEMPLATED · echo`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) (text.reading, live): Echo line (the month presses the same gate)
- [`tpl_year · title.land`](../../../../../by_variable/md/tpl_year.title.land.md) (text.vocab, live): Title of a landing section
- [`image.life_chapter`](../../../../../by_variable/md/image.life_chapter.md) (image, live): Life chapter painting
- [`code.positions.GATES`](../../../../../by_variable/md/code.positions.GATES.md) (text.vocab, live): Name of a gate, of its chapter, and its part of life
- [`metric.period_landing.gates`](../../../../../by_variable/md/metric.period_landing.gates.md) (metric, live): Where a period lands on the four gates (a line and a sign to each gate it touches)

## Obsolete here (0)

None.

## Placeholder templates in this folder (7)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.PUSH.clash.template.json`](tpl_almanac.PUSH.clash.template.json) | [`tpl_almanac · PUSH · clash`](../../../../../by_variable/md/tpl_almanac.PUSH.clash.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_almanac.PUSH.punish.template.json`](tpl_almanac.PUSH.punish.template.json) | [`tpl_almanac · PUSH · punish`](../../../../../by_variable/md/tpl_almanac.PUSH.punish.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_almanac.TEMPLATED.echo.template.json`](tpl_almanac.TEMPLATED.echo.template.json) | [`tpl_almanac · TEMPLATED · echo`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_year.title.land.template.json`](tpl_year.title.land.template.json) | [`tpl_year · title.land`](../../../../../by_variable/md/tpl_year.title.land.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`image.life_chapter.template.json`](image.life_chapter.template.json) | [`image.life_chapter`](../../../../../by_variable/md/image.life_chapter.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`code.positions.GATES.template.json`](code.positions.GATES.template.json) | [`code.positions.GATES`](../../../../../by_variable/md/code.positions.GATES.md) | `GATE` | 16 | 16 | 0 | 0 | 0 |
| [`metric.period_landing.gates.template.json`](metric.period_landing.gates.template.json) | [`metric.period_landing.gates`](../../../../../by_variable/md/metric.period_landing.gates.md) | `GATE` | 4 | 0 | 4 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/GATE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
