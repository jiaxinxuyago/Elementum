# `code.DepthViews.domain_frames`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.DepthViews.domain_frames` |
| Name | Lines of a domain page that carry the domain's name (eyebrow, door, lock lines, empty tab lines) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 11 (`PART`) |
| Alternates | 1 |
| Units | 11 |
| Written | 11 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_domains.json`, key `frames`. Also in: components/journey/DepthViews.jsx:268 (DomainPaper: eyebrow. The app reads this code copy until its B26 batch switches the screen.). components/journey/DepthViews.jsx:240 Door (DomainPaper: door). components/journey/DepthViews.jsx:258 Lock (DomainPaper: seats_lock). components/journey/DepthViews.jsx:281 lockPage (DomainPaper: decade_lock and decade_none). components/journey/DepthViews.jsx:282 lockPage (DomainPaper: year_lock and year_none). components/journey/DepthViews.jsx:182 (DomainScrolls: read). components/journey/DepthViews.jsx:293 (DomainReadingCards, the live page: eyebrow_caps). components/journey/DepthViews.jsx:315 (DomainReadingCards: seat_lock). components/journey/DepthViews.jsx:318 Lock (DomainReadingCards: seats_lock). components/journey/DepthViews.jsx:322 (DomainReadingCards: door, with " ›" after it). components/journey/DepthViews.jsx:327 (DomainReadingCards: decade_none). components/journey/DepthViews.jsx:329 Lock (DomainReadingCards: decade_lock). components/journey/DepthViews.jsx:333 (DomainReadingCards: year_none). components/journey/DepthViews.jsx:335 Lock (DomainReadingCards: year_lock). components/journey/JourneyStage.jsx:1619 (back, the domain view). components/journey/JourneyStage.jsx:1674 (back, the domain page) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The station holds the words since B26 S3 (8 December 2026), TEMPLATED/tpl_domains.json, candidates.frames. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file. |
| Notes | Nine interface sentences with one slot, the domain name. They vary with the page's domain only. B26 S3 (8 December 2026): the words moved into the station, read from the code: 11 units, each a form (back, decade_lock, decade_none, door, eyebrow, eyebrow_caps, read, seat_lock, seats_lock, year_lock, year_none). Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/journey/DepthViews.jsx (DomainPaper). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.decade`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)
- `guidance.domain.decade`: Empty tab line - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)
- `guidance.domain.how`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.how`: Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.locked`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.locked`: Lock line - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.locked`: Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.open`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.open`: Eyebrow: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.domain.seats`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `guidance.domain.seats`: Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `guidance.domain.year`: Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)
- `guidance.domain.year`: Empty tab line - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)
- `guidance.domains`: Scroll: read button - code.DepthViews.domain_frames - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_domains.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_domains.md`](../../by_axis/md/TEMPLATED/tpl_domains.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
