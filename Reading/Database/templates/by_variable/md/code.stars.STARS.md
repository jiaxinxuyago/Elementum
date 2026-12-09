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
| Lives today | station: `00_NAMED/STAR/stars.json`, key `name`. Also in: engine/depth/stars.js:27 STARS (en and zh of 17 stars. The app reads this code copy until its B26 batch switches the screen.). engine/depth/stars.js:66 DAY_PILLAR_STARS (kuigang). engine/depth/stars.js:104 kongwang (starsOf: the zh and en of the Empty Seat typed again where the engine builds the star of a chart). engine/depth/stars.js:115 kongwang (arrivingStars: the zh and en of the Empty Seat typed again where the engine builds an arriving star) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | B26 S6 (8 December 2026): the words moved into the station file beside the card of STAR (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/depth/stars.js, STARS[].en, STARS[].zh, DAY_PILLAR_STARS, and STAR_NAME in depthResolve.js. R3 mend (8 December 2026): engine/depth/stars.js:104 and 115 added to source.also, the Empty Seat typed again where the engine builds the star. B26 G2 (9 December 2026): depthResolve.js reads the content file through the loader, so its place has left source.also. Code places in other files are left, so the lock stays until their batches switch them. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.decade`: Year card: arriving stars - code.stars.STARS - STAR × 19 (text.vocab, from advisor)
- `guidance.chapters.years`: Year card: arriving stars - code.stars.STARS - STAR × 19 (text.vocab, from advisor)
- `guidance.hub`: Stars scene: first guests and how many more - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton)
- `guidance.stars.guests`: Guest: name and Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton)
- `guidance.stars.open`: Who is here: star names - code.stars.STARS - STAR × 19 (text.vocab, from free, singleton)
- `guidance.stars.years`: Year guest: name and Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from advisor)
- `almanac.year.zodiac.stars`: Star heading: Chinese name - code.stars.STARS - STAR × 19 (text.vocab, from seeker)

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
