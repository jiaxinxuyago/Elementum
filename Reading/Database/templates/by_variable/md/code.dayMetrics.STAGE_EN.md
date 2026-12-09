# `code.dayMetrics.STAGE_EN`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.dayMetrics.STAGE_EN` |
| Name | English word of a life stage, printed in the facts of a day measure |
| Type | text.vocab |
| Axis and count | LIFE_STAGE × 12 |
| Axis | `LIFE_STAGE`: The twelve life stages (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 12 |
| Written | 12 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/LIFE_STAGE/life_stages.json`, key `name_en` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | B26 S6 (8 December 2026): the words moved into the station file beside the card of LIFE_STAGE (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/dayMetrics.js, STAGE_EN. B26 G4 (9 December 2026): engine/dayMetrics.js reads it from the content file through the door of the dev only part (readingContentDev.js), inside dayMetrics() only: its one reader in the app is the day page of the design pass (AlmanacDayB1.jsx), which the live build drops, so the live build holds neither the call nor the part. The twelve stages stay in the engine as keys (STAGES, STAGE_V). No code copy is left, so the lock is off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.why.1`: Facts each measure was read from - code.dayMetrics.STAGE_EN - LIFE_STAGE × 12 (text.vocab, from advisor). When: slot: the stage of the Day Master on the day's branch
- `almanac.day.cond.why.2`: Facts each measure was read from - code.dayMetrics.STAGE_EN - LIFE_STAGE × 12 (text.vocab, from advisor). When: slot: the stage of the Day Master on the day's branch

## Members of LIFE_STAGE × 12

One row a member.

| Member | State |
|---|---|
| `长生` | written |
| `沐浴` | written |
| `冠带` | written |
| `临官` | written |
| `帝旺` | written |
| `衰` | written |
| `病` | written |
| `死` | written |
| `墓` | written |
| `绝` | written |
| `胎` | written |
| `养` | written |
