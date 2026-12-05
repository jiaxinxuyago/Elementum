# NEW AXIS, WRITTEN, NEEDS A HOME · DAY_SIGN × 8: The signs of a day's lead

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `DAY_SIGN`, shown as DAY_SIGN |
| Name | The signs of a day's lead |
| Kind | computed |
| Count | 8 |
| Members | `sign-bind`, `sign-clash`, `sign-frame`, `sign-harm`, `sign-punish`, `sign-repeat`, `sign-star`, `sign-void` |
| Basis | The eight icon signs of a day: six landings, a star day, a Void day. |
| Proof of the count | src/icons/readingIcons.js · READING_ICONS:26. 6 landing kinds + star + void. This is the icon list. The engine’s own class is LEAD_KIND |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/DAY_SIGN/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Keyed by a day's computed lead. |

## Variables homed here (1)

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.sign`](../../../../../by_variable/md/icon.sign.md) | Day sign | icon | DAY_SIGN × 8 | 1 | 1 | 8 | 8 | 0 | live | icons: `src/icons/readingIcons.js`, sign-bind, sign-clash, sign-frame, sign-harm, sign-punish, sign-repeat, sign-star, sign-void | almanac.day.sits.week, almanac.day.sits.work.land, almanac.month.sits.work.land, almanac.year.zodiac.months |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`icon.sign`](../../../../../by_variable/md/icon.sign.md) (icon, live): Day sign

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`icon.sign.template.json`](icon.sign.template.json) | [`icon.sign`](../../../../../by_variable/md/icon.sign.md) | `DAY_SIGN` | 8 | 8 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DAY_SIGN/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
