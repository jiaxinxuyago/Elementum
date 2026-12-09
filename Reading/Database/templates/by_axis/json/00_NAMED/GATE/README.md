# AXIS NAMED IN REA_01 · GATE × 4: The four gates (life chapters)

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `GATE`, shown as GATE |
| Name | The four gates (life chapters) |
| Kind | primitive |
| Count | 4 |
| Members | `year` Year Gate · The Early Chapter, `month` Month Gate · The Rising Chapter, `day` Day Gate · The Home Chapter, `hour` Hour Gate · The Late Chapter |
| Basis | 四柱: the four pillars read as four gates and four chapters of a life. Year (roots, to 15), month (work, 16 to 34), day (home and partner, 35 to 47), hour (what comes after, 48 on). |
| Proof of the count | src/content/positions.js · GATES:12. CHAPTERS: The Early Chapter \| The Rising Chapter \| The Home Chapter \| The Late Chapter. engine/almanac/index.js GATE_KEYS |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/GATE/` |
| Status | live |
| Flags | none |
| Part of | `STAR_GATE`, `DOMAIN_GATE`, `FAMILY_GATE_DIRECTION`, `EVENT_KIND_GATE`, `PERIOD_LEAD` |

## Variables homed here (9)

### Text (7)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · PUSH · clash`](../../../../by_variable/md/tpl_almanac.PUSH.clash.md) | Push line, a clash day | text.template | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · clash.day"] and its family` | no page (surface: push) |
| [`tpl_almanac · PUSH · punish`](../../../../by_variable/md/tpl_almanac.PUSH.punish.md) | Push line, a punish day | text.template | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · punish.day"] and its family` | no page (surface: push) |
| [`tpl_almanac · TEMPLATED · echo`](../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) | Echo line (the month presses the same gate) | text.reading | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · echo.day"] and its family` | almanac.day.sits.open |
| [`tpl_year · title.land`](../../../../by_variable/md/tpl_year.title.land.md) | Title of a landing section | text.vocab | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.land.day"] and its family` | almanac.year.measures.domain |
| [`code.BlueprintFigures.CAP`](../../../../by_variable/md/code.BlueprintFigures.CAP.md) | Caption of each gate on the gates figure (Year, Month, Day, Hour) | text.vocab | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `00_NAMED/GATE/gates.json`, key `cap` | guidance.blueprint.pairings, guidance.blueprint.seen, guidance.blueprint.structure, guidance.blueprint.unseen |
| [`code.positions.GATES`](../../../../by_variable/md/code.positions.GATES.md) | Words of a gate: its name, the name of its chapter, its part of life and its ages, in every spelling the app prints | text.vocab | GATE × 4 | 10 | 1 | 40 | 40 | 0 | live | station: `00_NAMED/GATE/gates.json`, key `gate`. Also in: engine/depth/chartDepth.js:25 GATE_OF (name, the same four words) | guidance.blueprint.pairings, guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.gap, guidance.chapters.open and 13 more |
| [`code.DomainsViews.life_key`](../../../../by_variable/md/code.DomainsViews.life_key.md) | The stretch of life of each gate under the older life line (childhood, working prime, home years, late life) | text.vocab | GATE × 4 | 1 | 1 | 4 | 4 | 0 | dormant | station: `00_NAMED/GATE/gates.json`, key `life_key` | no page |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.period_landing.gates`](../../../../by_variable/md/metric.period_landing.gates.md) | Where a period lands on the four gates (a line and a sign to each gate it touches) | metric | GATE × 4 | 1 | 1 | 4 | computed |   | live | engine: `src/engine/almanac/index.js`, `readPeriod · bonds` | almanac.day.sits.work.land, almanac.month.sits.work.land |

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.life_chapter`](../../../../by_variable/md/image.life_chapter.md) | Life chapter painting | image | GATE × 4 | 1 | 1 | 4 | 4 | 0 | live | picture files: `public/concept-arts/sections/chapter_{gate}.png` | guidance.chapters.chapter, guidance.chapters.gap, guidance.hub |

## New since the Beta 1 design (9)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · PUSH · clash`](../../../../by_variable/md/tpl_almanac.PUSH.clash.md) (text.template, live): Push line, a clash day
- [`tpl_almanac · PUSH · punish`](../../../../by_variable/md/tpl_almanac.PUSH.punish.md) (text.template, live): Push line, a punish day
- [`tpl_almanac · TEMPLATED · echo`](../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) (text.reading, live): Echo line (the month presses the same gate)
- [`tpl_year · title.land`](../../../../by_variable/md/tpl_year.title.land.md) (text.vocab, live): Title of a landing section
- [`code.BlueprintFigures.CAP`](../../../../by_variable/md/code.BlueprintFigures.CAP.md) (text.vocab, live): Caption of each gate on the gates figure (Year, Month, Day, Hour)
- [`image.life_chapter`](../../../../by_variable/md/image.life_chapter.md) (image, live): Life chapter painting
- [`code.positions.GATES`](../../../../by_variable/md/code.positions.GATES.md) (text.vocab, live): Words of a gate: its name, the name of its chapter, its part of life and its ages, in every spelling the app prints
- [`code.DomainsViews.life_key`](../../../../by_variable/md/code.DomainsViews.life_key.md) (text.vocab, dormant): The stretch of life of each gate under the older life line (childhood, working prime, home years, late life)
- [`metric.period_landing.gates`](../../../../by_variable/md/metric.period_landing.gates.md) (metric, live): Where a period lands on the four gates (a line and a sign to each gate it touches)

## Obsolete here (1)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ore.GATE.retired_2026-12-09_gate_zh` | variable | retired_ore | 4 | 00_NAMED/GATE/gates.json · __ore.retired_2026-12-09_gate_zh | B26 G6: content/positions.js GATE_ZH, the four pillar names in Chinese, was exported and read by no file, and printed nowhere (G5, work/CLEANUP.md). Its words stood nowhere else, so they were moved here by script and the export went. |   |

## Placeholder templates in this folder (9)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.PUSH.clash.template.json`](tpl_almanac.PUSH.clash.template.json) | [`tpl_almanac · PUSH · clash`](../../../../by_variable/md/tpl_almanac.PUSH.clash.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_almanac.PUSH.punish.template.json`](tpl_almanac.PUSH.punish.template.json) | [`tpl_almanac · PUSH · punish`](../../../../by_variable/md/tpl_almanac.PUSH.punish.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_almanac.TEMPLATED.echo.template.json`](tpl_almanac.TEMPLATED.echo.template.json) | [`tpl_almanac · TEMPLATED · echo`](../../../../by_variable/md/tpl_almanac.TEMPLATED.echo.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_year.title.land.template.json`](tpl_year.title.land.template.json) | [`tpl_year · title.land`](../../../../by_variable/md/tpl_year.title.land.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`code.BlueprintFigures.CAP.template.json`](code.BlueprintFigures.CAP.template.json) | [`code.BlueprintFigures.CAP`](../../../../by_variable/md/code.BlueprintFigures.CAP.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`image.life_chapter.template.json`](image.life_chapter.template.json) | [`image.life_chapter`](../../../../by_variable/md/image.life_chapter.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`code.positions.GATES.template.json`](code.positions.GATES.template.json) | [`code.positions.GATES`](../../../../by_variable/md/code.positions.GATES.md) | `GATE` | 40 | 40 | 0 | 0 | 0 |
| [`code.DomainsViews.life_key.template.json`](code.DomainsViews.life_key.template.json) | [`code.DomainsViews.life_key`](../../../../by_variable/md/code.DomainsViews.life_key.md) | `GATE` | 4 | 4 | 0 | 0 | 0 |
| [`metric.period_landing.gates.template.json`](metric.period_landing.gates.template.json) | [`metric.period_landing.gates`](../../../../by_variable/md/metric.period_landing.gates.md) | `GATE` | 4 | 0 | 4 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/GATE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
