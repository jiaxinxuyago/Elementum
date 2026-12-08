# AXIS NAMED IN REA_01 · DOMAIN × 8: The eight parts of life

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `DOMAIN`, shown as DOMAIN |
| Name | The eight parts of life |
| Kind | primitive |
| Count | 8 |
| Members | `Career`, `Wealth`, `Love`, `Family`, `Social`, `Health`, `Mind`, `Growth` |
| Basis | The eight parts of life a reading speaks to. Each god rules three of them (正财 rules Wealth, Family, Career) and each gate carries one, so a seat, a decade or a year can be read part by part. |
| Proof of the count | src/engine/almanac/index.js · DOMAINS:29. content/positions.js DOMAIN_TAXONOMY: Wealth, Health, Career, Love, Family, Social, Mind, Growth |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/DOMAIN/` |
| Status | live |
| Flags | `AXIS_CHANGED`: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D). |
| Part of | `GOD_DOMAIN`, `GOD_POSITION_DOMAIN`, `TG_PAIRING_DOMAIN`, `DOMAIN_GATE`, `FAMILY_DOMAIN_DIRECTION`, `DOMAIN_MEASURE` |

## Variables homed here (12)

### Text (8)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_domains · domain_unruled`](../../../../by_variable/md/tpl_domains.domain_unruled.md) | Unruled part of life | text.reading | DOMAIN × 8 (5 to write) | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_domains.json`, key `domain_unruled` | guidance.domain.how |
| [`tpl_domains · domain_unruled_headline`](../../../../by_variable/md/tpl_domains.domain_unruled_headline.md) | Unruled part of life, headline | text.reading | DOMAIN × 8 (5 to write) | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_domains.json`, key `domain_unruled_headline` | guidance.domain.open, guidance.domains |
| [`tpl_domains · domain_waiting`](../../../../by_variable/md/tpl_domains.domain_waiting.md) | Part of life still waiting | text.reading | DOMAIN × 8 (7 to write) | 1 | 1 | 7 | 7 | 0 | live | station: `TEMPLATED/tpl_domains.json`, key `domain_waiting` | guidance.domain.how |
| [`tpl_domains · domain_waiting_headline`](../../../../by_variable/md/tpl_domains.domain_waiting_headline.md) | Part of life still waiting, headline | text.reading | DOMAIN × 8 (7 to write) | 1 | 1 | 7 | 7 | 0 | live | station: `TEMPLATED/tpl_domains.json`, key `domain_waiting_headline` | guidance.domain.open, guidance.domains |
| [`tpl_domains · domain_note`](../../../../by_variable/md/tpl_domains.domain_note.md) | Closing note of a part of life | text.reading | DOMAIN × 8 | 3 | 1 | 9 | 9 | 0 | live | station: `TEMPLATED/tpl_domains.json`, key `domain_note` | guidance.domain.how, guidance.domain.locked, guidance.domain.seats |
| [`tpl_year · title.domain`](../../../../by_variable/md/tpl_year.title.domain.md) | Title of a part-of-life section | text.vocab | DOMAIN × 8 (7 to write) | 1 | 1 | 7 | 7 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.domain.Career"] and its family` | almanac.year.measures.domain |
| [`code.positions.DOMAIN_TAXONOMY`](../../../../by_variable/md/code.positions.DOMAIN_TAXONOMY.md) | Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth) | text.vocab | DOMAIN × 8 | 1 | 1 | 8 | 8 | 0 | live | station: `00_NAMED/DOMAIN/domains.json`, key `name`. Also in: content/positions.js:32 DOMAIN_TAXONOMY (the eight names. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/index.js:29 DOMAINS (the same eight names, what the Almanac reads). components/journey/EnergyJourney.jsx:137 ALL (the same eight names, the list the energy page prints its row of domains from) | reading.dm.type, guidance.chapters.board, guidance.domain.decade, guidance.domain.how, guidance.domain.locked, guidance.domain.open and 11 more |
| [`code.domainsResolve.OWN`](../../../../by_variable/md/code.domainsResolve.OWN.md) | A part of life in the reader's words (your money, your work, your body, ...) | text.vocab | DOMAIN × 8 | 1 | 1 | 8 | 8 | 0 | live | station: `00_NAMED/DOMAIN/domains.json`, key `own`. Also in: components/reading/domainsResolve.js:50 OWN (the eight phrases. The app reads this code copy until its B26 batch switches the screen.) | guidance.domain.how, guidance.domain.locked, guidance.domain.seats |

### Metrics (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.parts_of_life.level`](../../../../by_variable/md/metric.parts_of_life.level.md) | The eight parts of life of a period | metric | DOMAIN × 8 | 1 | 1 | 8 | computed |   | live | engine: `src/engine/almanac/index.js`, `readPeriod` | guidance.domain.open, almanac.day.sits.lands, almanac.month, almanac.month.lands.domains, almanac.month.lands.open, almanac.year and 2 more |
| [`metric.chapter_board.weight`](../../../../by_variable/md/metric.chapter_board.weight.md) | Where a chapter lands: the weight of each part of life | metric | DOMAIN × 8 | 1 | 1 | 8 | computed |   | live | code: `src/components/reading/chaptersResolve.js`, readEnergy · weights | guidance.chapters.board |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.dom`](../../../../by_variable/md/icon.dom.md) | Part-of-life mark | icon | DOMAIN × 8 | 1 | 1 | 8 | 8 | 0 | live | icons: `src/icons/readingIcons.js`, dom-career, dom-family, dom-growth, dom-health, dom-love, dom-mind, dom-social, dom-wealth | reading.energy.fn.where, guidance.chapters.board, guidance.chapters.decade, guidance.chapters.sections, guidance.chapters.years, guidance.domain.open and 8 more |

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.domain`](../../../../by_variable/md/image.domain.md) | Part-of-life painting | image | DOMAIN × 8 | 1 | 1 | 8 | 8 | 0 | live | picture files: `public/concept-arts/sections/dom_{domain}.png` | guidance.domain.open, guidance.domains, guidance.hub |

## New since the Beta 1 design (12)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_domains · domain_unruled`](../../../../by_variable/md/tpl_domains.domain_unruled.md) (text.reading, live): Unruled part of life
- [`tpl_domains · domain_unruled_headline`](../../../../by_variable/md/tpl_domains.domain_unruled_headline.md) (text.reading, live): Unruled part of life, headline
- [`tpl_domains · domain_waiting`](../../../../by_variable/md/tpl_domains.domain_waiting.md) (text.reading, live): Part of life still waiting
- [`tpl_domains · domain_waiting_headline`](../../../../by_variable/md/tpl_domains.domain_waiting_headline.md) (text.reading, live): Part of life still waiting, headline
- [`tpl_domains · domain_note`](../../../../by_variable/md/tpl_domains.domain_note.md) (text.reading, live): Closing note of a part of life
- [`tpl_year · title.domain`](../../../../by_variable/md/tpl_year.title.domain.md) (text.vocab, live): Title of a part-of-life section
- [`metric.parts_of_life.level`](../../../../by_variable/md/metric.parts_of_life.level.md) (metric, live): The eight parts of life of a period
- [`icon.dom`](../../../../by_variable/md/icon.dom.md) (icon, live): Part-of-life mark
- [`image.domain`](../../../../by_variable/md/image.domain.md) (image, live): Part-of-life painting
- [`code.positions.DOMAIN_TAXONOMY`](../../../../by_variable/md/code.positions.DOMAIN_TAXONOMY.md) (text.vocab, live): Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth)
- [`metric.chapter_board.weight`](../../../../by_variable/md/metric.chapter_board.weight.md) (metric, live): Where a chapter lands: the weight of each part of life
- [`code.domainsResolve.OWN`](../../../../by_variable/md/code.domainsResolve.OWN.md) (text.vocab, live): A part of life in the reader's words (your money, your work, your body, ...)

## Obsolete here (1)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `icon.dom-rel` | icon | icon_unused | 1 | src/components/journey/journeyDefs.js BASE_DEFS (jny-), src/components/reading/ReadingSprite.jsx | Parts of life: no page of the new design draws it. |   |

## Placeholder templates in this folder (12)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_domains.domain_unruled.template.json`](tpl_domains.domain_unruled.template.json) | [`tpl_domains · domain_unruled`](../../../../by_variable/md/tpl_domains.domain_unruled.md) | `DOMAIN` | 8 | 5 | 0 | 0 | 3 |
| [`tpl_domains.domain_unruled_headline.template.json`](tpl_domains.domain_unruled_headline.template.json) | [`tpl_domains · domain_unruled_headline`](../../../../by_variable/md/tpl_domains.domain_unruled_headline.md) | `DOMAIN` | 8 | 5 | 0 | 0 | 3 |
| [`tpl_domains.domain_waiting.template.json`](tpl_domains.domain_waiting.template.json) | [`tpl_domains · domain_waiting`](../../../../by_variable/md/tpl_domains.domain_waiting.md) | `DOMAIN` | 8 | 7 | 0 | 0 | 1 |
| [`tpl_domains.domain_waiting_headline.template.json`](tpl_domains.domain_waiting_headline.template.json) | [`tpl_domains · domain_waiting_headline`](../../../../by_variable/md/tpl_domains.domain_waiting_headline.md) | `DOMAIN` | 8 | 7 | 0 | 0 | 1 |
| [`tpl_domains.domain_note.template.json`](tpl_domains.domain_note.template.json) | [`tpl_domains · domain_note`](../../../../by_variable/md/tpl_domains.domain_note.md) | `DOMAIN` | 24 | 10 | 0 | 0 | 14 |
| [`tpl_year.title.domain.template.json`](tpl_year.title.domain.template.json) | [`tpl_year · title.domain`](../../../../by_variable/md/tpl_year.title.domain.md) | `DOMAIN` | 8 | 8 | 0 | 0 | 0 |
| [`metric.parts_of_life.level.template.json`](metric.parts_of_life.level.template.json) | [`metric.parts_of_life.level`](../../../../by_variable/md/metric.parts_of_life.level.md) | `DOMAIN` | 8 | 0 | 8 | 0 | 0 |
| [`icon.dom.template.json`](icon.dom.template.json) | [`icon.dom`](../../../../by_variable/md/icon.dom.md) | `DOMAIN` | 8 | 8 | 0 | 0 | 0 |
| [`image.domain.template.json`](image.domain.template.json) | [`image.domain`](../../../../by_variable/md/image.domain.md) | `DOMAIN` | 8 | 8 | 0 | 0 | 0 |
| [`code.positions.DOMAIN_TAXONOMY.template.json`](code.positions.DOMAIN_TAXONOMY.template.json) | [`code.positions.DOMAIN_TAXONOMY`](../../../../by_variable/md/code.positions.DOMAIN_TAXONOMY.md) | `DOMAIN` | 8 | 8 | 0 | 0 | 0 |
| [`metric.chapter_board.weight.template.json`](metric.chapter_board.weight.template.json) | [`metric.chapter_board.weight`](../../../../by_variable/md/metric.chapter_board.weight.md) | `DOMAIN` | 8 | 0 | 8 | 0 | 0 |
| [`code.domainsResolve.OWN.template.json`](code.domainsResolve.OWN.template.json) | [`code.domainsResolve.OWN`](../../../../by_variable/md/code.domainsResolve.OWN.md) | `DOMAIN` | 8 | 8 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DOMAIN/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
