# `code.stars.STARS`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.stars.STARS` |
| Name | Name of a star (Chinese and English) |
| Type | text.vocab |
| Axis and count | STAR × 19 |
| Axis | `STAR`: The nineteen stars (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 38 |
| Written | 38 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/engine/depth/stars.js`, STARS[].en, STARS[].zh, DAY_PILLAR_STARS, and STAR_NAME in depthResolve.js |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: STAR: No folder in the station and no name in REA_01. To home: 8 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.decade`: Year card: arriving stars - code.stars.STARS - STAR × 19 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)
- `guidance.chapters.years`: Year card: arriving stars - code.stars.STARS - STAR × 19 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)
- `guidance.hub`: Stars scene: first guests and how many more - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.stars.guests`: Guest: name and Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.stars.open`: Who is here: star names - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.stars.years`: Year guest: name and Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)
- `almanac.year.zodiac.stars`: Star heading: Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION)

## Members of STAR × 19

One row a member.

| Member | State |
|---|---|
| `tianyi` | written |
| `wenchang` | written |
| `tiande` | written |
| `yuede` | written |
| `lu` | written |
| `jinyu` | written |
| `jiangxing` | written |
| `hongluan` | written |
| `tianxi` | written |
| `huagai` | written |
| `yima` | written |
| `taohua` | written |
| `yangren` | written |
| `jiesha` | written |
| `wangshen` | written |
| `guchen` | written |
| `guasu` | written |
| `kuigang` | written |
| `kongwang` | written |
