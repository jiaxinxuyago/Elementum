# NEW AXIS, WRITTEN, NEEDS A HOME · POLE × 3: Grow, release, keep

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `POLE`, shown as POLE |
| Name | Grow, release, keep |
| Kind | primitive |
| Count | 3 |
| Members | `grow`, `release`, `keep` |
| Other keys for a member | `grow` = catalyst. `release` = friction. `keep` = balanced, even |
| Basis | 喜忌: what the chart does with an energy. It grows what helps the Day Master (喜), releases what weighs on it (忌), and keeps an energy that is even. |
| Proof of the count | src/content/ladder.js · LADDER_TRY_POLE:318. LADDER_TRY_POLE maps catalyst to grow, friction to release, balanced to keep. Aliases (ruling 20): catalyst = grow, friction = release, balanced = even = keep |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Part of | `FAMILY_POLE`, `FAMILY_PERIOD_POLE`, `TURN_KIND_POLE` |

## Variables homed here (4)

### Text (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · closing`](../../../../../by_variable/md/tpl_year.closing.md) | Year closing line | text.reading | POLE × 3, each year sign | 1 | 1 | 3 | 6 over 2 year signs | one sign a year (2 of 60 written) | live | station: `TEMPLATED/tpl_year.json`, key `units["closing.丁未.even"] and its family` | almanac.year.energy.close |
| [`tpl_year · lived.closing`](../../../../../by_variable/md/tpl_year.lived.closing.md) | Year closing line, lived form | text.reading | POLE × 3, each year sign | 1 | 1 | 3 | 3 over 1 year sign | one sign a year (1 of 60 written) | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.closing.乙巳.even"] and its family` | almanac.year.energy.close |
| [`code.MergedViews.pillOf`](../../../../../by_variable/md/code.MergedViews.pillOf.md) | Role word of an energy (Grow, Release, Keep) | text.vocab | POLE × 3 | 1 | 1 | 3 | 3 | 0 | live | code: `src/components/journey/MergedViews.jsx`, pillOf. Also in: components/journey/WheelMotion.jsx:69 VERB (the same three words for the wheel). components/journey/JourneyStage.jsx:515 to 518 (the result pill) | reading.catalogue, reading.daymaster.five, reading.energy, reading.energy.fn.remedy, reading.energy.fn.where, reading.sheet |
| [`code.AlmanacViews.energy_row`](../../../../../by_variable/md/code.AlmanacViews.energy_row.md) | Energy row of a period (the element, the element under it, the function, and what the reader does with it) | text.template | POLE × 3 | 1 | 1 | 3 | 3 | 0 | live | code: `src/components/dashboard/almanac/AlmanacViews.jsx`, Workings · the two rows | almanac.day.sits.work.energy, almanac.month.sits.work.energy |

## New since the Beta 1 design (4)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · closing`](../../../../../by_variable/md/tpl_year.closing.md) (text.reading, live): Year closing line
- [`tpl_year · lived.closing`](../../../../../by_variable/md/tpl_year.lived.closing.md) (text.reading, live): Year closing line, lived form
- [`code.MergedViews.pillOf`](../../../../../by_variable/md/code.MergedViews.pillOf.md) (text.vocab, live): Role word of an energy (Grow, Release, Keep)
- [`code.AlmanacViews.energy_row`](../../../../../by_variable/md/code.AlmanacViews.energy_row.md) (text.template, live): Energy row of a period (the element, the element under it, the function, and what the reader does with it)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/POLE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
