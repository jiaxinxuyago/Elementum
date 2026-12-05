# NEW AXIS, WRITTEN, NEEDS A HOME · MEET_KIND × 4: Rare meetings of a year sign

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `MEET_KIND`, shown as MEET_KIND |
| Name | Rare meetings of a year sign |
| Kind | computed |
| Count | 4 |
| Members | `birth_same`, `day_opposed`, `day_same`, `decade_same` |
| Basis | The year's sign repeats the day pillar (伏吟), opposes it (反吟, 天克地冲), repeats the decade's pillar, or repeats the sign of the birth year. |
| Proof of the count | src/content/year.js · YEAR_UNITS:3. read from the keys meet.<kind>. engine/almanac/yearSign.js builds them. Engine: main run: 4 of 4 met |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/MEET_KIND/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from the year's sign against the chart. |

## Variables homed here (4)

### Text (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · lived.meet`](../../../../../by_variable/md/tpl_year.lived.meet.md) | Rare meeting reading, lived form | text.reading | MEET_KIND × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.meet.birth_same"] and its family` | almanac.year.zodiac.meetings |
| [`tpl_year · lived.title.meet`](../../../../../by_variable/md/tpl_year.lived.title.meet.md) | Title of a meeting section, lived form | text.vocab | MEET_KIND × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.title.meet.birth_same"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.meetings |
| [`tpl_year · meet`](../../../../../by_variable/md/tpl_year.meet.md) | Rare meeting reading | text.reading | MEET_KIND × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["meet.birth_same"] and its family` | almanac.year.zodiac.meetings |
| [`tpl_year · title.meet`](../../../../../by_variable/md/tpl_year.title.meet.md) | Title of a meeting section | text.vocab | MEET_KIND × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["title.meet.birth_same"] and its family` | almanac.year.zodiac.open, almanac.year.zodiac.meetings |

## New since the Beta 1 design (4)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · lived.meet`](../../../../../by_variable/md/tpl_year.lived.meet.md) (text.reading, live): Rare meeting reading, lived form
- [`tpl_year · lived.title.meet`](../../../../../by_variable/md/tpl_year.lived.title.meet.md) (text.vocab, live): Title of a meeting section, lived form
- [`tpl_year · meet`](../../../../../by_variable/md/tpl_year.meet.md) (text.reading, live): Rare meeting reading
- [`tpl_year · title.meet`](../../../../../by_variable/md/tpl_year.title.meet.md) (text.vocab, live): Title of a meeting section

## Obsolete here (0)

None.

## Placeholder templates in this folder (4)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.lived.meet.template.json`](tpl_year.lived.meet.template.json) | [`tpl_year · lived.meet`](../../../../../by_variable/md/tpl_year.lived.meet.md) | `MEET_KIND` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_year.lived.title.meet.template.json`](tpl_year.lived.title.meet.template.json) | [`tpl_year · lived.title.meet`](../../../../../by_variable/md/tpl_year.lived.title.meet.md) | `MEET_KIND` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_year.meet.template.json`](tpl_year.meet.template.json) | [`tpl_year · meet`](../../../../../by_variable/md/tpl_year.meet.md) | `MEET_KIND` | 4 | 4 | 0 | 0 | 0 |
| [`tpl_year.title.meet.template.json`](tpl_year.title.meet.template.json) | [`tpl_year · title.meet`](../../../../../by_variable/md/tpl_year.title.meet.md) | `MEET_KIND` | 4 | 4 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/MEET_KIND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
