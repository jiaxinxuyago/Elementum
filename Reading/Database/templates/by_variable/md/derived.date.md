# `derived.date`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `derived.date` |
| Name | A calendar year or a date worked from the chart or the clock |
| Type | derived |
| Axis and count | no axis |
| Forms | 1 |
| Alternates | 1 |
| Units | 0 |
| Written | worked out |
| Status | live |
| Lives today | code: `src/components/reading/chaptersResolve.js`, resolveEnergyChapters · startYear, fromYear, years |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | A free number. One id for a year or a date wherever a page prints one. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.board`: Years of this decade: year - derived.date - no axis (derived, from free)
- `guidance.chapters.board`: Decade label - derived.date - no axis (derived, from free). When: its first year
- `guidance.chapters.board`: Lock line of the years - derived.date - no axis (derived, from free). When: this year and the last year shown
- `guidance.chapters.chapter`: Chapter age span and status - derived.date - no axis (derived, from free). When: the year a coming chapter starts
- `guidance.chapters.chapter`: Decade label - derived.date - no axis (derived, from free). When: its first year
- `guidance.chapters.decade`: Year card: head - derived.date - no axis (derived, from advisor)
- `guidance.chapters.decade`: Years of this decade: year - derived.date - no axis (derived, from free)
- `guidance.chapters.decade`: Lock line of the years - derived.date - no axis (derived, from free). When: this year and the last year shown
- `guidance.chapters.decade`: Seek: which decade brings it - derived.date - no axis (derived, from seeker). When: the first year of that decade
- `guidance.chapters.decade`: Decade label - derived.date - no axis (derived, from free). When: its first year
- `guidance.chapters.gap`: Chapter age span and status - derived.date - no axis (derived, from free). When: the year a coming chapter starts
- `guidance.chapters.gap`: Decade label - derived.date - no axis (derived, from free). When: its first year
- `guidance.chapters.sections`: Years of this decade: year - derived.date - no axis (derived, from seeker)
- `guidance.chapters.sections`: Lock line of the years - derived.date - no axis (derived, from seeker). When: this year and the last year shown
- `guidance.chapters.sections`: Seek: which decade brings it - derived.date - no axis (derived, from seeker). When: the first year of that decade
- `guidance.chapters.years`: Year card: head - derived.date - no axis (derived, from advisor)
- `guidance.chapters.years`: Years of this decade: year - derived.date - no axis (derived, from advisor)
- `guidance.domain.decade`: Decade heading - derived.date - no axis (derived, from advisor). When: the years of the decade
- `guidance.domain.how`: Seat: chapter, ages and tense - derived.date - no axis (derived, from seeker). When: the year a coming chapter starts
- `guidance.domain.locked`: Seat list: chapter, ages and tense - derived.date - no axis (derived, from free). When: the year a coming chapter starts
- `guidance.domain.seats`: Seat: chapter, ages and tense - derived.date - no axis (derived, from seeker). When: the year a coming chapter starts
- `guidance.domain.year`: Year heading - derived.date - no axis (derived, from advisor). When: the year
- `guidance.mentor`: Mentor context (sent to the model, never drawn) - derived.date - no axis (derived, from advisor). When: today, the month, the year and the twelve months of the year, with the level of each
- `guidance.stars.close`: Lock line of the guests your years bring - derived.date - no axis (derived, from free). When: the first and the last year
- `guidance.stars.guests`: Guest: where it sits or when it comes - derived.date - no axis (derived, from free, singleton). When: a year
- `guidance.stars.open`: Who is here: star names - derived.date - no axis (derived, from free, singleton). When: a guest on its way: the years of its decade
- `guidance.stars.years`: Year guest: the years it visits - derived.date - no axis (derived, from advisor)
- `almanac.day`: Header: eyebrow (the date and the element of the day) - derived.date - no axis (derived, from free)
- `almanac.day.cond.open`: Eyebrow: the date and the element of the day - derived.date - no axis (derived, from free)
- `almanac.day.sits.lands`: Eyebrow: the date and the element of the day - derived.date - no axis (derived, from seeker)
- `almanac.day.sits.open`: Eyebrow: the date and the element of the day - derived.date - no axis (derived, from free)
- `almanac.day.sits.week`: Eyebrow: the date and the element of the day - derived.date - no axis (derived, from seeker)
- `almanac.day.sits.week`: Days to plan around: date - derived.date - no axis (derived, from advisor)
- `almanac.hub`: Day tile: eyebrow (the date and the element of the day) - derived.date - no axis (derived, from free)
- `almanac.hub`: Month tile: eyebrow (the dates of the month) - derived.date - no axis (derived, from free)
- `almanac.hub`: Decade tile: the years of the decade - derived.date - no axis (derived, from free)
- `almanac.month`: Header: eyebrow (the date and the element of the month) - derived.date - no axis (derived, from free)
- `almanac.month.lands.open`: Eyebrow: the date and the element of the month - derived.date - no axis (derived, from free)
- `almanac.month.sits.behind`: Eyebrow: the date and the element of the month - derived.date - no axis (derived, from seeker)
- `almanac.month.sits.behind`: Days to plan around this month: date - derived.date - no axis (derived, from seeker)
- `almanac.month.sits.open`: Eyebrow: the date and the element of the month - derived.date - no axis (derived, from free)
- `almanac.year`: Zodiac tile: dates of the year - derived.date - no axis (derived, from free)
- `almanac.year.unwritten`: Dates of the year - derived.date - no axis (derived, from free)
- `almanac.year.energy.open`: Dates of the year - derived.date - no axis (derived, from free)
- `almanac.year.measures.open`: Dates of the year - derived.date - no axis (derived, from free)
- `almanac.year.zodiac.months`: Month strip: month letter - derived.date - no axis (derived, from advisor)
- `almanac.year.zodiac.months`: What lies ahead: date - derived.date - no axis (derived, from advisor)
- `almanac.year.zodiac.open`: Dates of the year - derived.date - no axis (derived, from free)
- `almanac.year.zodiac.open`: Lunar year line - derived.date - no axis (derived, from free)
- `almanac.year.zodiac.turns`: Turning point: dates - derived.date - no axis (derived, from seeker)

## Members

No axis: a free number, date or fact. Nothing is written for it.
<!-- view seal 8c9d91021b0a fa24e3b08814e3b05da0e3b02cb2e3b08c83419909acc0ad66ba324f0ad3574d2787c54e4c7858483c7f62bc465ce3b0ecafe3b007d7e3b087cb66e23a38670dcb57e6f78a0798210a1baaa7c1cf57f082e000b5f6526844055640938ff322f1fc660facce9f000de6a08e6bf09279a16228cfc3e0b94fb73f1b3cbe94bd04fff77009d9d0fc26c797738ba028ac7f04addca7e1fc3d80736d86d695e3b049efe3b01d96e3b0 -->
