# NEW AXIS, WRITTEN, NEEDS A HOME · LEAD_KIND × 12: What leads a period

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LEAD_KIND`, shown as LEAD_KIND |
| Name | What leads a period |
| Kind | computed |
| Count | 12 |
| Members | `clash`, `punish`, `harm`, `bind`, `frame`, `repeat`, `star`, `void`, `return`, `turned`, `mark`, `quiet` |
| Basis | What leads a day: one of the six landings, a star day, a Void day (空亡), the day pillar returning (伏吟) or turned over (反吟), a calendar mark, or nothing. |
| Proof of the count | src/engine/almanac/index.js · RARITY:47. 12 for a day. A month or a year takes 8 of them (clash, punish, harm, bind, frame, repeat, void, quiet). Engine: calendar run: 12 of 12 met for a day, 6 for a month and for a year (the five landings that can lead, and quiet) |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/LEAD_KIND/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from a period against the chart. |
| Part of | `PERIOD_LEAD` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.almanac.RARITY`](../../../../../by_variable/md/code.almanac.RARITY.md) | How often a lead comes round (every 12 days, once a year, once in 12 years) | text.vocab | LEAD_KIND × 12 (11 to write) | 3 | 1 | 27 | 27 | 0 | live | engine: `src/engine/almanac/index.js`, `RARITY and RARITY_EXACT` | almanac.day.sits.work.land, almanac.month.sits.work.land |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.almanac.RARITY`](../../../../../by_variable/md/code.almanac.RARITY.md) (text.vocab, live): How often a lead comes round (every 12 days, once a year, once in 12 years)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.almanac.RARITY.template.json`](code.almanac.RARITY.template.json) | [`code.almanac.RARITY`](../../../../../by_variable/md/code.almanac.RARITY.md) | `LEAD_KIND` | 36 | 25 | 0 | 0 | 11 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LEAD_KIND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
