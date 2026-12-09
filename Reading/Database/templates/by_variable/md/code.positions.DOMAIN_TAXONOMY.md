# `code.positions.DOMAIN_TAXONOMY`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.positions.DOMAIN_TAXONOMY` |
| Name | Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth) |
| Type | text.vocab |
| Axis and count | DOMAIN × 8 |
| Axis | `DOMAIN`: The eight parts of life (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 8 |
| Written | 8 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/DOMAIN/domains.json`, key `name`. Also in: components/reading/domainsResolve.js:47 RULING (the eight names typed as keys: the ruling domains of each god, which give a seat its domains). components/reading/domainsResolve.js:102 DOMAIN_TAXONOMY (each page is built for a name of the list and matched against the seat domains by that name, then printed as it is: domain: d at :192, drawn by DepthViews.jsx) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: DOMAIN: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D). |
| Notes | The eight names are held in two tables. B26 S7 (8 December 2026): the words moved into the station file beside the card of DOMAIN (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: content/positions.js, DOMAIN_TAXONOMY. B26 G2 (9 December 2026): positions.js reads the content file through the loader, so its place has left source.also. Code places in other files are left, so the lock stays until their batches switch them. B26 G3 (9 December 2026): the Almanac pages print the name of a part of life through the content file (almanacWords.js domainWord). The engine keeps the name as its key (engine_keys). B26 G5 (9 December 2026): the screens of J1 and J2 read these words from the content file (the last code places left source.also), so the lock came off. B26 M2 (9 December 2026, the check of wave 2, S1): the names are still the keys domainsResolve.js matches the seats by and prints, so an edit in the md twin would break the domain pages. The two places are in source.also and the lock is back as main held it. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.type`: Next card: claim of the Domains reading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the one or two parts of life
- `guidance.chapters.board`: Where it lands board: part-of-life names - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free, all shown)
- `guidance.domain.decade`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from advisor). When: fills the slot {domain}
- `guidance.domain.decade`: Empty tab line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from advisor). When: fills the slot {domain}
- `guidance.domain.how`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.how`: Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.how`: Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.locked`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.locked`: Lock line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.locked`: Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.locked`: Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.open`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.open`: Eyebrow: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.open`: Intro: how many seats rule it and where - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.domain.seats`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: fills the slot {domain}
- `guidance.domain.seats`: Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: fills the slot {domain}
- `guidance.domain.seats`: Gap row - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: fills the slot {domain}
- `guidance.domain.seats`: Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: fills the slot {domain}
- `guidance.domain.year`: Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from advisor). When: fills the slot {domain}
- `guidance.domain.year`: Empty tab line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from advisor). When: fills the slot {domain}
- `guidance.domains`: Scroll: domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free)
- `guidance.domains`: Scroll: read button - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: fills the slot {domain}
- `guidance.hub`: Scene headline - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free, singleton). When: Domains: the one or two domain names
- `almanac.day.sits.lands`: Top two parts of life: name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker)
- `almanac.day.sits.lands`: The other parts of life, named in a line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: slots: the names of the parts of life
- `almanac.month`: Tile "Where it lands": headline - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: slots: the one or two parts of life that carry the most weight
- `almanac.month`: Tile "Where it lands": name of each part of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free)
- `almanac.month.lands.domains`: Part of life: name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker)
- `almanac.month.lands.domains`: The other parts of life, named in a line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker). When: slots: the names of the parts of life
- `almanac.month.lands.open`: Headline of where the month lands - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free). When: slots: the one or two parts of life that carry the most weight
- `almanac.month.lands.open`: Six parts of life: name of each part of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free)
- `almanac.year`: Measures tile: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free)
- `almanac.year.measures.domain`: Part guide: parts of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker)
- `almanac.year.measures.open`: Six strokes: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from free)
- `almanac.year.measures.open`: Other parts list: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker)
- `almanac.year.measures.open`: Quiet and also touched line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 (text.vocab, from seeker)

## Members of DOMAIN × 8

One row a member.

| Member | State |
|---|---|
| `Career` | written |
| `Wealth` | written |
| `Love` | written |
| `Family` | written |
| `Social` | written |
| `Health` | written |
| `Mind` | written |
| `Growth` | written |
