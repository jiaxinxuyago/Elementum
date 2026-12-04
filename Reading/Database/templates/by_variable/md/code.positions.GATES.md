# `code.positions.GATES`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.positions.GATES` |
| Name | Name of a gate, of its chapter, and its part of life |
| Type | text.vocab |
| Axis and count | GATE × 4 |
| Axis | `GATE`: The four gates (life chapters) (primitive) |
| Forms | 4 (`PART`) |
| Alternates | 1 |
| Units | 16 |
| Written | 16 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/content/positions.js`, GATES, CHAPTERS, and GATE_LIFE in engine/almanac/index.js. Also in: components/journey/DepthViews.jsx:26 (the short chapter word). components/journey/GuidanceHub.jsx:47 (the short chapter word). components/journey/DepthViews.jsx:27 and 29 GATE_AGES, GATE_AGES_WORDED (the age span). components/reading/domainsResolve.js:43 GATE_SPAN (the age span). components/journey/ChaptersViews.jsx:211 AGE_SPAN (the age span). components/reading/chaptersResolve.js:26 (the chapter name). components/reading/depthResolve.js:34 (the chapter name) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: GATE: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Four forms a gate: gate name, chapter name, part of life, age span. The age span is typed in four spellings and the chapter name in three files. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Bond: label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)
- `guidance.chapters.board`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.chapter`: Chapter name - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION)
- `guidance.chapters.chapter`: Chapter age span and status - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.decade`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.decade`: Year card: landing label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION). When: the gate name
- `guidance.chapters.gap`: Chapter name - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION)
- `guidance.chapters.gap`: Chapter age span and status - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.open`: Claim headline - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION). When: the chapter name
- `guidance.chapters.sections`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.years`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.years`: Year card: landing label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION). When: the gate name
- `guidance.domain.how`: Seat: name - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.how`: Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: the chapter name
- `guidance.domain.locked`: Seat list: name - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.locked`: Seat list: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the chapter name
- `guidance.domain.open`: Intro: how many seats rule it and where - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the chapter names
- `guidance.domain.seats`: Seat: name - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.seats`: Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: the chapter name
- `guidance.domains`: Next card: headline of Your life chapters - code.positions.GATES - GATE × 4 (text.vocab, from free, NEW_AXIS, NOT_IN_STATION). When: the chapter name
- `guidance.hub`: Life Chapters scene: the chapter you are in - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)
- `guidance.hub`: Scene headline - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION). When: Life Chapters: the chapter name
- `guidance.stars.guests`: Guest: where it sits or when it comes - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION). When: the gate and chapter names
- `guidance.stars.guests`: Guest reading: gate label - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NEW_AXIS, NOT_IN_STATION). When: the gate and chapter names
- `almanac.day.sits.work.land`: Landing clause - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION). When: slots: the gate name and what the gate stands for
- `almanac.month.sits.work.land`: Landing clause - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION). When: slots: the gate name and what the gate stands for
- `almanac.year.zodiac.months`: What lies ahead: line - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NEW_AXIS, NOT_IN_STATION)
- `profile.chart`: Seat row: seat name - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION). When: the gate name the code joins in

## Members of GATE × 4

One row a member.

| Member | Name | State |
|---|---|---|
| `year` | Year Gate · The Early Chapter | written |
| `month` | Month Gate · The Rising Chapter | written |
| `day` | Day Gate · The Home Chapter | written |
| `hour` | Hour Gate · The Late Chapter | written |
