# `code.positions.GATES`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.positions.GATES` |
| Name | Words of a gate: its name, the name of its chapter, its part of life and its ages, in every spelling the app prints |
| Type | text.vocab |
| Axis and count | GATE × 4 |
| Axis | `GATE`: The four gates (life chapters) (primitive) |
| Forms | 10 (`PART`) |
| Alternates | 1 |
| Units | 40 |
| Written | 40 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/GATE/gates.json`, key `gate`. Also in: content/positions.js:12 GATES (name. The app reads this code copy until its B26 batch switches the screen.). engine/depth/chartDepth.js:25 GATE_OF (name, the same four words). components/reading/chaptersResolve.js:27 GATE_NAME (name, the same four words). components/journey/DomainsViews.jsx:23 GATE_NAME (name, the same four words). content/positions.js:18 CHAPTERS (chapter). components/reading/chaptersResolve.js:26 CHAPTER (chapter_short). components/reading/depthResolve.js:34 CHAPTER (chapter_short, the same four words). components/journey/DepthViews.jsx:26 GATE_NAME (chapter_word). components/journey/GuidanceHub.jsx:47 (chapter_word, the same four words in the strip of the four chapters). components/journey/GuidanceHub.jsx:40 (chapter_word, the four words in the regular expression that reads the word out of a chapter name, and Rising when the name holds none). components/journey/ChaptersViews.jsx:145 (chapter_word, the four words in the regular expression that reads the word out of a chapter name). components/journey/ChaptersViews.jsx:208 (chapter_word, the four words in the regular expression that reads the word out of a chapter name). engine/almanac/index.js:32 GATE_LIFE (life). components/reading/depthResolve.js:54 GATE_LIFE (life_draft). components/reading/domainsResolve.js:45 GATE_SPAN (age_span). components/journey/DepthViews.jsx:27 GATE_AGES (age_span_dash). components/journey/DepthViews.jsx:29 GATE_AGES_WORDED (age_span_worded). components/journey/ChaptersViews.jsx:211 AGE_SPAN (age_span_head) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Four forms a gate: gate name, chapter name, part of life, age span. The age span is typed in four spellings and the chapter name in three files. B26 S7 (8 December 2026): the words moved into the station file beside the card of GATE (owner Q34), read from the code by script, never retyped. Forms 10 (PART), units 40 (the map counted forms 4, units 16): each spelling the code types is a unit of its own. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: content/positions.js, GATES, CHAPTERS, and GATE_LIFE in engine/almanac/index.js. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Bond: label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION)
- `guidance.chapters.board`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.chapter`: Chapter name - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION)
- `guidance.chapters.chapter`: Chapter age span and status - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.decade`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.decade`: Year card: landing label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION). When: the gate name
- `guidance.chapters.gap`: Chapter name - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION)
- `guidance.chapters.gap`: Chapter age span and status - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.open`: Claim headline - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NOT_IN_STATION). When: the chapter name
- `guidance.chapters.sections`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.years`: Chapter name and age span (running head) - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION). When: the age span of the chapter
- `guidance.chapters.years`: Year card: landing label - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION). When: the gate name
- `guidance.domain.how`: Seat: name - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.how`: Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: the chapter name
- `guidance.domain.locked`: Seat list: name - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.locked`: Seat list: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the chapter name
- `guidance.domain.open`: Intro: how many seats rule it and where - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the chapter names
- `guidance.domain.seats`: Seat: name - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: two seats in one gate: the gate name
- `guidance.domain.seats`: Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: the chapter name
- `guidance.domains`: Next card: headline of Your life chapters - code.positions.GATES - GATE × 4 (text.vocab, from free, NOT_IN_STATION). When: the chapter name
- `guidance.hub`: Life Chapters scene: the chapter you are in - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NOT_IN_STATION)
- `guidance.hub`: Scene headline - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NOT_IN_STATION). When: Life Chapters: the chapter name
- `guidance.stars.guests`: Guest: where it sits or when it comes - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NOT_IN_STATION). When: the gate and chapter names
- `guidance.stars.guests`: Guest reading: gate label - code.positions.GATES - GATE × 4 (text.vocab, from seeker, NOT_IN_STATION). When: the gate and chapter names
- `almanac.day.sits.work.land`: Landing clause - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the gate name and what the gate stands for
- `almanac.month.sits.work.land`: Landing clause - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the gate name and what the gate stands for
- `almanac.year.zodiac.months`: What lies ahead: line - code.positions.GATES - GATE × 4 (text.vocab, from advisor, NOT_IN_STATION)
- `profile.chart`: Seat row: seat name - code.positions.GATES - GATE × 4 (text.vocab, from free, singleton, NOT_IN_STATION). When: the gate name the code joins in

## Members of GATE × 4

One row a member.

| Member | Name | State |
|---|---|---|
| `year` | Year Gate · The Early Chapter | written |
| `month` | Month Gate · The Rising Chapter | written |
| `day` | Day Gate · The Home Chapter | written |
| `hour` | Hour Gate · The Late Chapter | written |
