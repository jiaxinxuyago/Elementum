# NEW AXIS, CONTENT TO WRITE · JIAZI × 60: The sixty signs

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `JIAZI`, shown as JIAZI |
| Name | The sixty signs |
| Kind | calendar |
| Count | 60 |
| Made of | `STEM` × 10, `BRANCH` × 12 |
| Cells cut | 60 cut of 120: a yang stem pairs with a yang branch only |
| Members | `甲子`, `乙丑`, `丙寅`, `丁卯`, `戊辰`, `己巳`, `庚午`, `辛未`, `壬申`, `癸酉`, `甲戌`, `乙亥`, `丙子`, `丁丑`, `戊寅`, `己卯`, `庚辰`, `辛巳`, `壬午`, `癸未`, `甲申`, `乙酉`, `丙戌`, `丁亥`, `戊子`, `己丑`, `庚寅`, `辛卯`, `壬辰`, `癸巳`, `甲午`, `乙未`, `丙申`, `丁酉`, `戊戌`, `己亥`, `庚子`, `辛丑`, `壬寅`, `癸卯`, `甲辰`, `乙巳`, `丙午`, `丁未`, `戊申`, `己酉`, `庚戌`, `辛亥`, `壬子`, `癸丑`, `甲寅`, `乙卯`, `丙辰`, `丁巳`, `戊午`, `己未`, `庚申`, `辛酉`, `壬戌`, `癸亥` |
| Basis | 六十甲子: stems and branches step together, so a year, a month, a day or an hour carries one of sixty signs. The year reading is written once a year sign. |
| Proof of the count | src/engine/calculator.js · HS:28. no list constant in code. The count is lcm(10, 12) = 60. VARY_CARDINALITY.annualPillar = 60. tpl_year holds written units for these year signs: (丁未, 丙午, 乙巳). Engine: dense run: 60 of 60 met as day, month, year and hour signs. calendar run: the sixty years 2024 to 2083 carry each sign once |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/JIAZI/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 3 of its 17 variables wait for content a ruling asks for (ASR-3 A, ruling 24).<br>`SPECIAL_FAMILY`: A calendar class, not a chart class: one sign is due each year, and three are written (乙巳 lived, 丙午, 丁未). Due next (ruling 37): by 4 February 2027 the Fire Horse year 丙午 in its lived form and the Fire Goat painting. By 1 July 2027 the Earth Monkey year 戊申, which the year switch offers from that day. Until each is written a reader who picks that year meets the page that says its reading is being written (almanac.year.unwritten). |
| Note | The contract file lists annualPillar 60 as available. No list of the sixty stands in code: the count is the least common multiple of 10 and 12. |

## Still to write (3)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`tpl_year · tease`](../../../../../by_variable/md/tpl_year.tease.md) | partial | 120 | 4 | 2 due each year (2 years written) | ruling 24 | Year teaser for the next tier |
| [`tpl_year · title.animal`](../../../../../by_variable/md/tpl_year.title.animal.md) | partial | 60 | 3 | 1 due each year (3 years written) | ruling 24 | Title of the animal section |
| [`image.year_sign`](../../../../../by_variable/md/image.year_sign.md) | partial | 60 | 1 | 1 due each year (1 year written) | ASR-3 A | Year sign painting |

## Variables homed here (5)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · tease`](../../../../../by_variable/md/tpl_year.tease.md) | Year teaser for the next tier | text.teaser | JIAZI × 60 | 2 | 1 | 120 | 4 | 2 due each year (2 years written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["tease.advisor.丁未"] and its family` | almanac.year.energy.signs, almanac.year.measures.open |
| [`tpl_year · title.animal`](../../../../../by_variable/md/tpl_year.title.animal.md) | Title of the animal section | text.vocab | JIAZI × 60 | 1 | 1 | 60 | 3 | 1 due each year (3 years written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["title.animal.丁未"] and its family` | almanac.year, almanac.year.energy.close, almanac.year.energy.signs, almanac.year.zodiac.animal, almanac.year.zodiac.open |

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.year_sign`](../../../../../by_variable/md/image.year_sign.md) | Year sign painting | image | JIAZI × 60 | 1 | 1 | 60 | 1 | 1 due each year (1 year written) | partial | picture files: `public/concept-arts/sections/yearsign_{el}_{animal}.png` | almanac.hub, almanac.year, almanac.year.unwritten, almanac.year.zodiac.open |

### Derived facts (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`derived.pillar_sign`](../../../../../by_variable/md/derived.pillar_sign.md) | The sign of a pillar, of the chart or of a date (its stem and branch) | derived | JIAZI × 60 | 1 | 1 | 0 | worked out |   | live | engine: `src/engine/almanac/index.js`, `periodOf` | almanac.day.cond.why.1 |
| [`derived.year_name`](../../../../../by_variable/md/derived.year_name.md) | Name of a year by its sign (The Fire Horse year, Fire Horse) | derived | JIAZI × 60 | 1 | 1 | 0 | worked out |   | live | engine: `src/engine/almanac/yearSign.js`, `yearSign().element and .animal` | almanac.year, almanac.year.unwritten, almanac.year.energy.close, almanac.year.energy.open, almanac.year.energy.portrait, almanac.year.energy.reactions and 9 more |

## Written again for each member of this class (12)

These variables are keyed by a chart class and are written once more for each year sign. Their units are the need of one sign.

| Variable | Name | Axis and count | Units a sign | Written | Signs written | Status |
|---|---|---|---|---|---|---|
| [`tpl_year · animal`](../../../../../by_variable/md/tpl_year.animal.md) | Year animal reading | LANDING × 25 (21 to write), each year sign | 25 | 42 | 丙午, 丁未 | live |
| [`tpl_year · closing`](../../../../../by_variable/md/tpl_year.closing.md) | Year closing line | POLE × 3, each year sign | 3 | 6 | 丙午, 丁未 | live |
| [`tpl_year · feel`](../../../../../by_variable/md/tpl_year.feel.md) | How the year feels | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 | 丙午, 丁未 | live |
| [`tpl_year · lived.animal`](../../../../../by_variable/md/tpl_year.lived.animal.md) | Year animal reading, lived form | LANDING × 25 (13 to write), each year sign | 25 | 13 | 乙巳 | live |
| [`tpl_year · lived.closing`](../../../../../by_variable/md/tpl_year.lived.closing.md) | Year closing line, lived form | POLE × 3, each year sign | 3 | 3 | 乙巳 | live |
| [`tpl_year · lived.feel`](../../../../../by_variable/md/tpl_year.lived.feel.md) | How the year felt, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 | 乙巳 | live |
| [`tpl_year · lived.makeup`](../../../../../by_variable/md/tpl_year.lived.makeup.md) | The year against your makeup, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 | 乙巳 | live |
| [`tpl_year · lived.mantra`](../../../../../by_variable/md/tpl_year.lived.mantra.md) | Year mantra, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 | 乙巳 | live |
| [`tpl_year · lived.seasons`](../../../../../by_variable/md/tpl_year.lived.seasons.md) | The seasons of the year, lived form | FAMILY·PERIOD·POLE × 13, each year sign | 13 | 13 | 乙巳 | live |
| [`tpl_year · makeup`](../../../../../by_variable/md/tpl_year.makeup.md) | The year against your makeup | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 | 丙午, 丁未 | live |
| [`tpl_year · mantra`](../../../../../by_variable/md/tpl_year.mantra.md) | Year mantra | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 | 丙午, 丁未 | live |
| [`tpl_year · seasons`](../../../../../by_variable/md/tpl_year.seasons.md) | The seasons of the year | FAMILY·PERIOD·POLE × 13, each year sign | 13 | 26 | 丙午, 丁未 | live |

## New since the Beta 1 design (5)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · tease`](../../../../../by_variable/md/tpl_year.tease.md) (text.teaser, partial): Year teaser for the next tier
- [`tpl_year · title.animal`](../../../../../by_variable/md/tpl_year.title.animal.md) (text.vocab, partial): Title of the animal section
- [`image.year_sign`](../../../../../by_variable/md/image.year_sign.md) (image, partial): Year sign painting
- [`derived.pillar_sign`](../../../../../by_variable/md/derived.pillar_sign.md) (derived, live): The sign of a pillar, of the chart or of a date (its stem and branch)
- [`derived.year_name`](../../../../../by_variable/md/derived.year_name.md) (derived, live): Name of a year by its sign (The Fire Horse year, Fire Horse)

## Obsolete here (0)

None.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.tease.template.json`](tpl_year.tease.template.json) | [`tpl_year · tease`](../../../../../by_variable/md/tpl_year.tease.md) | `JIAZI` | 120 | 4 | 0 | 116 | 0 |
| [`tpl_year.title.animal.template.json`](tpl_year.title.animal.template.json) | [`tpl_year · title.animal`](../../../../../by_variable/md/tpl_year.title.animal.md) | `JIAZI` | 60 | 3 | 0 | 57 | 0 |
| [`image.year_sign.template.json`](image.year_sign.template.json) | [`image.year_sign`](../../../../../by_variable/md/image.year_sign.md) | `JIAZI` | 60 | 1 | 0 | 59 | 0 |
| [`derived.pillar_sign.template.json`](derived.pillar_sign.template.json) | [`derived.pillar_sign`](../../../../../by_variable/md/derived.pillar_sign.md) | `JIAZI` | 60 | 0 | 60 | 0 | 0 |
| [`derived.year_name.template.json`](derived.year_name.template.json) | [`derived.year_name`](../../../../../by_variable/md/derived.year_name.md) | `JIAZI` | 60 | 0 | 60 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/JIAZI/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
