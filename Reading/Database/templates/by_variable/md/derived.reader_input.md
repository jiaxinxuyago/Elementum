# `derived.reader_input`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `derived.reader_input` |
| Name | What the reader typed or picked (birth year, month, day, hour, city, delivery time) |
| Type | derived |
| Axis and count | no axis |
| Forms | 1 |
| Alternates | 1 |
| Units | 0 |
| Written | worked out |
| Status | live |
| Lives today | code: `src/store/chartContext.jsx`, birthData |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | A free value, never written. The picker shows the whole range and the reader picks one. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `firstrun.step1`: Year wheel: the year picked - derived.reader_input - no axis (derived, from free)
- `firstrun.step2`: Month wheel: the month picked - derived.reader_input - no axis (derived, from free)
- `firstrun.step3`: Day wheel: the day picked - derived.reader_input - no axis (derived, from free)
- `firstrun.step4`: Hour wheel: the hour picked - derived.reader_input - no axis (derived, from free)
- `firstrun.step5`: City box: what the reader typed - derived.reader_input - no axis (derived, from free)
- `firstrun.step7a`: Delivery time: the time picked - derived.reader_input - no axis (derived, from free)
- `guidance.mentor`: Conversation: your messages - derived.reader_input - no axis (derived, from free)
- `compat.add.current`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.current`: Their seat: birth date - derived.reader_input - no axis (derived, from free)
- `compat.add.current`: Their seat: birth hour - derived.reader_input - no axis (derived, from free)
- `compat.add.date`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.date`: Date wheels: the day, month and year picked - derived.reader_input - no axis (derived, from free)
- `compat.add.gender`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.gender`: Their seat: birth date - derived.reader_input - no axis (derived, from free)
- `compat.add.gender`: Their seat: birth hour - derived.reader_input - no axis (derived, from free)
- `compat.add.hour`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.hour`: Their seat: birth date - derived.reader_input - no axis (derived, from free)
- `compat.add.hour`: Their seat: birth hour - derived.reader_input - no axis (derived, from free)
- `compat.add.hour`: Hour wheel: the hour picked - derived.reader_input - no axis (derived, from free)
- `compat.add.hourwindow`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.hourwindow`: Their seat: birth date - derived.reader_input - no axis (derived, from free)
- `compat.add.hourwindow`: Their seat: birth hour - derived.reader_input - no axis (derived, from free)
- `compat.add.name`: Their seat: name - derived.reader_input - no axis (derived, from free)
- `compat.add.name`: Name field: what the reader typed - derived.reader_input - no axis (derived, from free)
- `compat.door`: Person tile: eyebrow (their name, their sign, their seat in the circle) - derived.reader_input - no axis (derived, from free). When: the name typed, or "Them"
- `compat.fit.open`: Eyebrow: the two of you and the two elements - derived.reader_input - no axis (derived, from free). When: their name in lower case, or "them"
- `compat.meas.open`: Eyebrow: the two of you and the two elements - derived.reader_input - no axis (derived, from free). When: their name in lower case, or "them"
- `compat.reveal`: Them: name - derived.reader_input - no axis (derived, from free)
- `profile`: Birth data: date, time and true solar time - derived.reader_input - no axis (derived, from free, singleton)
- `profile`: Birth data: location - derived.reader_input - no axis (derived, from free, singleton)
- `profile`: Daily reading: delivery time - derived.reader_input - no axis (derived, from free)

## Members

No axis: a free number, date or fact. Nothing is written for it.
