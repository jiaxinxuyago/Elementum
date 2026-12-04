# NEW AXIS, WRITTEN, NEEDS A HOME · BRANCH × 12: The twelve branches

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `BRANCH`, shown as BRANCH |
| Name | The twelve branches |
| Kind | primitive |
| Count | 12 |
| Members | `子`, `丑`, `寅`, `卯`, `辰`, `巳`, `午`, `未`, `申`, `酉`, `戌`, `亥` |
| Basis | 地支: the twelve earthly branches. Every pillar stands on one, and the month branch sets the season of birth. |
| Proof of the count | src/engine/calculator.js · EB:29. YEAR_ANIMAL (engine/almanac/yearSign.js) names the 12 animals |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Part of | `STEM_MONTH`, `JIAZI` |
| Note | Keyed alone by the hour finder's twelve hours (code.ChartResonanceScreen.HOURS). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.ChartResonanceScreen.HOURS`](../../../../../by_variable/md/code.ChartResonanceScreen.HOURS.md) | The twelve branch hours of the hour finder (sign, animal, clock window) | text.vocab | BRANCH × 12 | 3 | 1 | 36 | 36 | 0 | live | code: `src/components/dashboard/ChartResonanceScreen.jsx`, HOURS | profile.hour.result |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.ChartResonanceScreen.HOURS`](../../../../../by_variable/md/code.ChartResonanceScreen.HOURS.md) (text.vocab, live): The twelve branch hours of the hour finder (sign, animal, clock window)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/BRANCH/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
