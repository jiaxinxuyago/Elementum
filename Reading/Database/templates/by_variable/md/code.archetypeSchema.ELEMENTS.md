# `code.archetypeSchema.ELEMENTS`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.archetypeSchema.ELEMENTS` |
| Name | Name of an element (Wood, Fire, Earth, Metal, Water) |
| Type | text.vocab |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/contract/archetypeSchema.js`, ELEMENTS. Also in: components/journey/journeyData.js:29 EL_NAME (what the reading pages print). engine/calculator.js:32 STEM_ELEM (what the Almanac reads) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | One id for the name of an element wherever a page prints it. Builder 1 binds the same id. The same five words are spelled in several files (journeyData.js EL_NAME, BlueprintFigures.jsx NAME, depthResolve.js STEM_EL). The five names are held in three tables. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.naming`: Five energies: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `revelation.story.energy`: Energy kicker: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `revelation.story.energy`: Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the element
- `revelation.story.model`: Energy row: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `revelation.story.rx`: Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}, the energy to grow first
- `revelation.story.rx`: Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `revelation.story.who`: Core energy kicker - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.catalogue`: Type line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: fills {El} inside the needs clause
- `reading.catalogue`: Circle tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.daymaster.five`: Energy row: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.daymaster.sign`: Core energy kicker - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.daymaster.type`: Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.daymaster.type`: Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.dm.core`: Core energy: element name and character - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION)
- `reading.dm.core`: Core energy: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.dm.energies`: Start line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.dm.energies`: Release and grow line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {ease} and {seek}, lists of element names
- `reading.dm.energies`: Energy row: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.dm.run`: Run headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {Core}
- `reading.dm.run`: Codex: which element is Body and which is Mind - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills both slots
- `reading.dm.run`: Codex: score line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {Core} inside the reason
- `reading.dm.run`: Codex: test row, the line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {MonthEl} and {Core}
- `reading.dm.type`: Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.dm.type`: Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.energy`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy`: Pager: the energy before and the energy after - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy`: Energy tile: element name and character - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION)
- `reading.energy`: Energy tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.energy`: Energy tile: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.energy`: Function tile: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: fills the element
- `reading.energy.fn.keywords`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.fn.measures`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.fn.open`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.fn.open`: Title - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: fills the element
- `reading.energy.fn.remedy`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.fn.where`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.hold`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.nature`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.nature`: Nature card: eyebrow - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.nature`: Nature card: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.energy.own.nature`: Nature card: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.energy.own.why`: Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.why`: Mechanism: heading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.energy.own.why`: Across your chart: heading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `reading.energy.own.why`: When it comes and when it returns: note line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.share`: Five energies: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION)
- `reading.sheet`: Sheet head: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills {El}
- `reading.sheet`: Sheet head: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `reading.sheet`: Card: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the element
- `guidance.blueprint.runs`: Share figure: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, all shown, NOT_IN_STATION)
- `guidance.blueprint.runs`: Strongest energies line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slots {a} and {b}
- `guidance.blueprint.season`: Season and structure bridge line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot {element}
- `guidance.blueprint.structure`: Why this structure - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot {element}
- `guidance.chapters.board`: Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION)
- `guidance.chapters.board`: Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.board`: Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el} and {g}
- `guidance.chapters.board`: Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.board`: Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.board`: Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.board`: Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the year's element
- `guidance.chapters.chapter`: Chapter energy: element name over its ground - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION)
- `guidance.chapters.chapter`: Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION)
- `guidance.chapters.chapter`: Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.chapter`: Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el} and {g}
- `guidance.chapters.chapter`: Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.chapter`: Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.decade`: Year card: head - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for the year's element
- `guidance.chapters.decade`: Year card: new decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for the new decade's element
- `guidance.chapters.decade`: Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.decade`: Working with it line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.decade`: Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.decade`: Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the year's element
- `guidance.chapters.decade`: Year card: energy line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.decade`: Seek: element and function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, singleton, NOT_IN_STATION)
- `guidance.chapters.decade`: Seek: which decade brings it - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.decade`: Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.decade`: Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.decade`: Decade ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el} and {g}
- `guidance.chapters.decade`: Underneath heading of the decade - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION)
- `guidance.chapters.gap`: Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.gap`: Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.open`: Claim headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: fills the slot for the chapter's and the decade's element
- `guidance.chapters.open`: Age line: element name of each decade - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION)
- `guidance.chapters.sections`: Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.sections`: Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for the year's element
- `guidance.chapters.sections`: Working with it line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.sections`: Seek: element and function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, singleton, NOT_IN_STATION)
- `guidance.chapters.sections`: Seek: which decade brings it - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for the element
- `guidance.chapters.sections`: Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION)
- `guidance.chapters.sections`: Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el}
- `guidance.chapters.sections`: Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: fills the slot for {el} and {g}
- `guidance.chapters.years`: Year card: head - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for the year's element
- `guidance.chapters.years`: Year card: new decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for the new decade's element
- `guidance.chapters.years`: Year card: energy line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: fills the slot for {el}
- `codex.entry`: In your chart line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: the element names
- `codex.hub`: In your chart line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: the element names
- `almanac.day`: Header: eyebrow (the date and the element of the day) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the day's stem
- `almanac.day`: Header: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.day.cond.open`: Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the day's stem
- `almanac.day.cond.why.1`: Facts each measure was read from - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slot: the Day Master's element
- `almanac.day.cond.why.2`: Facts each measure was read from - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slot: the Day Master's element
- `almanac.day.sits.lands`: Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: the element of the day's stem
- `almanac.day.sits.open`: Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the day's stem
- `almanac.day.sits.week`: Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: the element of the day's stem
- `almanac.day.sits.week`: Days to plan around: headline of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.day.sits.work.energy`: Energy rows: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the element of the stem and of the branch
- `almanac.day.sits.work.energy`: Energy line of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slot {el}
- `almanac.day.sits.work.energy`: Ground line (the energy under it) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots {g} and {e}
- `almanac.day.sits.work.land`: Landing clause - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the two elements
- `almanac.hub`: Day tile: eyebrow (the date and the element of the day) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the day's stem
- `almanac.hub`: Day tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.hub`: Month tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.hub`: Year tile: eyebrow (the element of the year) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the year's stem
- `almanac.hub`: Year tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.month`: Header: eyebrow (the date and the element of the month) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the month's stem
- `almanac.month`: Header: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.month.lands.open`: Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the month's stem
- `almanac.month.sits.behind`: Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: the element of the month's stem
- `almanac.month.sits.behind`: Days to plan around this month: headline of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from seeker, NOT_IN_STATION). When: slot {el}: the element of the period
- `almanac.month.sits.open`: Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the element of the month's stem
- `almanac.month.sits.work.energy`: Energy rows: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the element of the stem and of the branch
- `almanac.month.sits.work.energy`: Energy line of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slot {el}
- `almanac.month.sits.work.energy`: Ground line (the energy under it) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots {g} and {e}
- `almanac.month.sits.work.five`: Birth season line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the elements asked for
- `almanac.month.sits.work.land`: Landing clause - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: slots: the two elements
- `almanac.year`: Energy tile: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `almanac.year.unwritten`: Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `almanac.year.energy.open`: Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION)
- `almanac.year.energy.portrait`: What you are made of: paragraph - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: the slots {dm} and {top}
- `almanac.year.zodiac.months`: What lies ahead: line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION)
- `compat.door`: Add tile: who the reader's chart looks for - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: slot {El}: the element the chart needs
- `compat.fit.open`: Eyebrow: the two of you and the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.template, from free, NOT_IN_STATION). When: the elements of the two Day Masters
- `compat.fit.reading`: Teaser of the pair (Free) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.vocab, from free, NOT_IN_STATION). When: slots {You} and {They}: the two elements
- `compat.meas.open`: Eyebrow: the two of you and the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.template, from free, NOT_IN_STATION). When: the elements of the two Day Masters
- `compat.reveal`: Bond: the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 (text.template, from free, NOT_IN_STATION). When: the elements of the two Day Masters

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | written |
| `fire` | written |
| `earth` | written |
| `metal` | written |
| `water` | written |
<!-- view seal f2e8cc1ecf49 ef7fe3b08814e3b05da0e3b02cb2e3b08c83419938c1cd79e2301b5316f50ad3574d500faaf58d4d4c7895483c7fccdd6f5ee3b0ecafe3b007d7e3b0b777055e23a1a5d930a62b5d989fe0eae192c54d3853cbfa28536b6fb12d0a18c69b9b1115b65705341b041582acd917f7514342ec5dc20b9efeabfb54700ca90c0c1dc89974246667caf6bf2f0c87cef6b76a4ecf830607163b9896c8fe914cb65fd05cb2edc46cabc82d96c6e0fbeabfd0af3e831d4132789c78c2fce1ae162bc55dada2d3beb5c6bb799c687053b00544e7cff04bb9b2ebe585afe06c93934fca0cc86a2064eb74b4b2aca9bf44830163ec2793ff4f92677fcdfc63fe16770521e0dc761d10dc3f991e75c0e54e5d5838031a28e303a1e2990df36786d5770bec369f42926fdca8c018548119d73f9059db73e574ad8dd96813acd3388f4e978c01eff23cd9a6a342f583a97ae3b04320e3b0e3dae3b0479c4199d078e223276e3c949887e3b0 -->
