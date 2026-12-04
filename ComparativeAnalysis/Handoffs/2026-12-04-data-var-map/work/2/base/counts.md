# Phase 2A: the counts, proven by running the engine

Date 2026-12-04. Every number here comes from a run of the app's own modules under `Elementum_App/src/`. Nothing in the app, the station or the documents was changed. The scripts are in `scripts/`, and `scripts/build_all.sh` rebuilds every file of this folder from the runs.

## 1. The runs

| Run | Script | Charts | What it covers | Errors |
|---|---|---|---|---|
| main | `count_engine.mjs 1940 2010 out full` | 42,600 | Births 1940 to 2010: every month, the 24 hours of one day a month, both genders, and 1,704 cast with no hour. Every resolver of the new design: journey model, seats, Domains, Blueprint, Life Chapters, Stars, the Almanac day, month, year and hub, the year reading for 2025, 2026 and 2027, the year sign for 2024 to 2032, the day measures, and each chart paired with another for the pair measures | 0 |
| young | the same script, 2011 to 2024 | 8,400 | Readers under sixteen today, who read the child and coming forms | 0 |
| dense | `count_engine.mjs 1940 2010 out dense` | 337,129 | Every day of 1940 to 2010 at the twelve double-hours and once with no hour (25,933). Chart-only counts: structure, season, roles, amounts, seats, stars, function measures | 0 |
| calendar | `count_calendar.mjs 1940 2010 out` | 20,448 | Each chart against the sixty years 2024 to 2083 (every year sign once), the twelve years 2024 to 2035 in full, 36 months, and the 365 days from 2026-02-04 | 0 |

How a cell is counted. A page model is walked and every unit it carries is read by its key, with its draft mark. The year reading returns no key, so `content/year.js` is wrapped in memory at load time and every key it is asked for is recorded (the file on disk is not touched). `compatArt` sits in a .jsx file that imports a build-time module, so its four lines are read as text and run as they stand. The age of a reader is taken on 2026-12-04.

Draft lines. Over the main and young runs no page asked for a unit that is not written. The only keys asked for and absent are 33 lived.title keys, which `yearResolve.js`:32 probes before it falls back to the shared title.

## 2. STRUCTURE, its status and what breaks it (ruling 10)

| Count | Number | Proof |
|---|---|---|
| Structures | 11 of 11 | dense run |
| Structure by status | 28 of 33 | dense run. Never met: 偏印 broken, 建禄 broken, 月刃 broken, 月劫 broken, 正印 broken. `stateV2` (chartDepth.js) returns no broken state for these five |
| Structure by status by breaker | 55 | dense run. Main run: 54 |
| Structure states, with the path that formed them | 87 | dense run. Main run: 85. The code allows 88. Not met: 偏财 formed none |
| Status notes asked for | 86 | dense run. Each is written. Asked for and not written: 0 |
| Status notes written | 116 | station. 86 met, 30 never met: 19 are notes by function for the older rules, which the live rules never read, and 11 are structure notes that a path note always replaces |
| Breakers | 16 of 16 | dense run |
| Paths | 12 of 12 | dense run |
| Rules that name a structure | 9 of 9 | dense run |

The count of the axis STRUCTURE_STATE is 87. The rarest state met was 正财, formed, none, in 3 charts of 337,129. The status rides inside the cell: a breaker fixes whether a structure is strained or broken, so status and breaker do not multiply. COUNT_UNPROVEN is dropped.

## 3. The Blueprint's season table (STEM_MONTH)

120 of 120 cells met in the dense run and 120 of 120 in the main run. The rarest cell holds 2,698 charts. A season asks a chart for 1, 2, 3, 4, 5 stems. The god a season asks for is met in all 30 cells of GOD by shown, rooted, hidden. COUNT_UNPROVEN is dropped.

## 4. The rows work/1b left open (a reader exists and no walk drew it)

| Row | Result | Proof |
|---|---|---|
| `tpl_depth · TEMPLATED · rescue` | Drawn. 12 of 12 keys met | main run: 5,447 of 42,600 charts read a rescue line. Live |
| `tpl_depth · TEMPLATED · bridge` | 1 of 2 drawn | main run: bridge.season_structure for 7,108 charts. No code builds bridge.season_breaker |
| `tpl_depth · TEMPLATED · season_need` | Never drawn. Moved to the obsolete list | no file builds the key `TEMPLATED tpl_depth · season_need.none`. 0 of 51,000 charts |
| `tpl_year · title.meet` | Drawn. 4 of 4 met | main run, the year pages of 2026 and 2027. Live |
| `tpl_almanac · ENERGY · year` | Never drawn. Stays a variable with a note | the Life Chapters unit of the same key is read first (`almanacResolve.js` energyLine). 0 of 42,600 year pages |
| `tpl_depth · TEMPLATED · year_bond` | Never drawn. Stays a variable with a note | work/1b had it as drawn. It is a fallback under the Life Chapters landing line, which is always written. 0 of 51,000 year pages |
| `GOD.adj_catalyst`, `GOD.adj_friction` | Cannot show today. Stay variables with a note | a fallback for a cell of adj_chips with no chips, and all 50 cells have chips |
| `tpl_depth · TEMPLATED · seat` (heavy decade bow) | Drawn | calendar run: 947 of 5112 charts |

## 5. ENERGY_STATE and the classes of a period

ENERGY_STATE: 7 of 7 states met for a day, a month and a year. By function: 17 cells for a day, 17 for a month, 17 for a year. The station writes 19 a period. The two never met are mind.even and order.even: in a Balanced chart the officer and resource elements are the two the chart grows (`calculator.js` CATALYST_MAP), so they are never even. The count of FAMILY_ENERGY_STATE is 17.

Function by grow, release, even for a period: 13 cells (15 less the same two).

What leads a day: 12 kinds and 37 leads in full (24 landings, the marks birthday, gate, month, year, the star days taohua, tiande, tianyi, yima, yuede, return, turned, Void, quiet). A new decade never leads: it falls on the birthday and the birthday mark comes first. What leads a month or a year: 6 kinds (bind, clash, frame, harm, punish, quiet). A repeat scores 20 to 26 and the lead line is 30.

Loudness: a day 1, 2, 3, 4, 5. A month 1, 2, 3, 4. Lift: steps 0, 1, 2, 3, 4. Ground: 5 of 5.

## 6. The year

YEAR_REACTION: 14 of 14 reactions met. By the function of the year's god: 22 cells. By strength: 42. The station writes 44. Never met: react.bijie_bang.self.strong, react.yangren_qisha.officer.weak (羊刃驾杀 needs a strong Day Master and 比劫帮身 a weak one).

The year sign by its lead landing, over the sixty signs: 1,180 of 1,500 cells, from 13 to 21 a sign. The written signs: 乙巳 13 of 25, 丙午 21, 丁未 21. A sign's energy cells: 17. Its seasons cells: 13. Its closing cells: 3.

Stars that arrive with a year: 18 of 19 (魁罡 is read from the day pillar). Landings of any rank: 24 of 24. God by part of life: 30 of 80. Meetings: 4 of 4. Animals: 12 of 12. Hexagram lines: 384 of 384. Turning months by side: 9 of 9. Lunar New Year: both sides met.

## 7. The pair

The picture class: `compatArt` over all 25 ordered pairs of elements gives 11 pictures (1 same, 5 feeding, 5 checking). 11 are on disk. The main run met 11. COUNT_UNPROVEN is dropped: COMPAT_ART is 11.

Unordered element pairs: 15 of 15. Relations: 5 of 5. Ties: 7 of 7. Pair measures: 35 of 35 measure by level cells. The ring number: 17 of 21 values met, 54 to 86.

## 8. Compounds: the product, the cells cut, the cells met

| Axis | Count | Cut | Engine |
|---|---|---|---|
| STEM_BAND | 30 | none | not run: the count is read from the station keys or the code table |
| ELEMENT_GOD | 50 | none | not run: the count is read from the station keys or the code table |
| ELEMENT_PAIR | 25 | none | not run: the count is read from the station keys or the code table |
| GOD_POSITION | 70 | none | not run: the count is read from the station keys or the code table |
| ELEMENT_PAIR_OTHER | 20 | 5 cut: the five same pairs have no relation to name | not run: the count is read from the station keys or the code table |
| ELEMENT_GOD_POLE | 100 | none | dense run: 100 of 100 cells met (ELEMENT_GOD·POLE, catalyst and friction) |
| ELEMENT_PAIR_CARRY_STATE | 115 | 85 cut of 200: 35 cells do not exist (unrooted is the core's alone, and wide, missing and spared belong to another element), and the 50 catalyst and friction cells have no reader (journeyData.js stateTurn reads six states) | dense run: 115 of 115 cells met |
| STEM_ELEMENT | 50 | none | dense run: 50 of 50 cells met |
| ELEMENT_POLARITY | 10 | none | not run: the count is read from the station keys or the code table |
| STEM_MONTH | 120 | none | main run: 120 of 120 cells met. dense run: 120 of 120, the rarest cell 2,698 charts |
| GOD_DOMAIN | 30 | 50 cut of 80: a god rules three of the eight parts of life | calendar run: 30 of 30 cells met |
| GOD_DOMAIN_PERIOD_SIDE | 60 | none | main run: all 120 decade lines met (60 cells in two tenses), and all 120 day and month pairs |
| GOD_POSITION_DOMAIN | 160 | 400 cut of 560: a seat rules two or three of the eight parts of life (POSITION.domains holds 160 names) | not run: the count is read from the station keys or the code table |
| TG_PAIRING_DOMAIN | 18 | 54 cut of 72: a pairing targets one to three parts of life | not run: the count is read from the station keys or the code table |
| STAR_GATE | 68 | 8 cut of 76: 魁罡 is read from the day pillar alone, 空亡 never falls on the Day Gate, and 孤辰, 寡宿, 红鸾, 天喜 are read from the year branch and never sit on it | main and young runs: 68 of 68 cells met |
| GOD_SHOWN | 30 | none | dense run: 30 of 30 cells met (and 10 absent cells, which read no line) |
| GOD_SEEN_KIND | 20 | none | not run: the count is read from the station keys or the code table |
| DOMAIN_GATE | 21 | 11 cut of 32: seven parts of life by three gates are written | not run: the count is read from the station keys or the code table |
| FAMILY_VOLUME | 25 | none | dense run: 25 of 25 cells met |
| FAMILY_LEVEL_BAND | 15 | none | dense run: 15 of 15 cells met |
| FAMILY_POLE | 15 | none | dense run: 15 of 15 cells met (keep in a Balanced chart only) |
| FAMILY_BRIDGE | 10 | none | dense run: 10 of 10 cells met |
| FAMILY_DIRECTION | 10 | none | not run: the count is read from the station keys or the code table |
| FAMILY_GATE_DIRECTION | 40 | none | main and young runs: all 100 written units met |
| FAMILY_DOMAIN_DIRECTION | 80 | none | main run: 80 of 80 chapter lines met |
| CONDITION_FAMILY | 12 | 3 cut of 15: the core (Body) reads tpl_now_line · core | dense run: 12 of 12 cells met |
| FAMILY_ENERGY_STATE | 17 | 18 cut of 35: Body takes only the three core states and the others never take them (16), and Mind and Order are never even (2). In a Balanced chart the officer and resource elements are the two the chart grows (calculator.js CATALYST_MAP) | main run and calendar run: 17 cells met for a day, a month and a year. The station writes 19 a period |
| FAMILY_PERIOD_POLE | 13 | 2 cut of 15: Mind and Order are never even | calendar run: 13 cells met for a day and for a year |
| GROUND_DIRECTION | 10 | none | not run: the count is read from the station keys or the code table |
| STRUCTURE_STATE | 87 | the full product is 11 × 3 × 16 × 13. The code allows 88 states and the run met 87 | dense run, 337,129 charts: 87 states met (55 by structure, status and breaker). The code allows one more, a Horizon structure formed with nothing against it and no helper, which was not met. Main run, 42,600 charts: 85 |
| BOND_GATE_SET | 41 | 25 cut of 66: a two-branch bond joins two gates, a frame or a three-way punishment joins up to four | not run: the count is read from the station keys or the code table |
| YEAR_REACTION_FAMILY | 22 | 48 cut of 70: each reaction belongs to one or two functions of the year's god | main and calendar runs: 22 of 22 met |
| YEAR_REACTION_FAMILY_STRENGTH | 42 | 2 cut of 44: 羊刃驾杀 needs a strong Day Master and 比劫帮身 a weak one | main and calendar runs: 42 met. The station writes 44 |
| TURN_KIND_POLE | 9 | none | calendar run: 9 of 9 met |
| EVENT_KIND_GATE | 24 | none | calendar run: 24 of 24 met as the lead of a day. A month or a year leads with 20 (a repeat scores under the lead line) and lands all 24 |
| PERIOD_LEAD | 37 | a new decade never leads (the birthday mark of the same day comes first), and 文昌, 红鸾 score under the lead line | main and calendar runs: 37 met |
| FUNCTION_MEASURE | 15 | none | not run: the count is read from the station keys or the code table |
| DOMAIN_MEASURE | 3 | none | not run: the count is read from the station keys or the code table |
| FUNCTION_MEASURE_BAND | 75 | 15 cut of 90: the five style threads are not written by side | dense run: 75 of 75 cells met |
| DAY_MEASURE_BAND | 15 | none | main run: 25 of 25 measure by level cells met, so all 15 bands |
| PAIR_MEASURE_BAND | 21 | none | main run: 35 of 35 measure by level cells met, so all 21 bands |
| DOMAIN_MEASURE_BAND | 9 | none | main run: weight met at 1 to 5, how it comes at 1 to 5 and not shown |
| JIAZI | 60 | 60 cut of 120: a yang stem pairs with a yang branch only | dense run: 60 of 60 met as day, month, year and hour signs. calendar run: the sixty years 2024 to 2083 carry each sign once |
| JIAZI_LANDING | 1,180 | 320 cut of 1,500 (60 signs by 24 landings and none): a repeat never leads a year, and each branch has landings another outranks (a Snake year leads with 13 of 25) | calendar run, 20,448 charts over the sixty years 2024 to 2083: 1,180 cells met, 13 to 21 a sign |
| JIAZI_FAMILY_ENERGY_STATE | 1,020 | none | calendar run: 17 cells a sign, 1,020 over the sixty |
| JIAZI_FAMILY_PERIOD_POLE | 780 | none | calendar run: 13 cells a sign, 780 over the sixty |
| JIAZI_POLE | 180 | none | calendar run: 3 cells a sign, 180 over the sixty |
| ELEMENT_PAIR_UNORDERED | 15 | 10 cut of 25: a pair reads the same in either order | main run: 15 of 15 met |
| COMPAT_ART | 11 | 14 cut of 25: the five same pairs share one painting, and a feeding or checking pair shares one in either order | compatArt run over all 25 ordered pairs: 11 pictures, 11 on disk. main run: 11 met |

## 9. Measures

Function measures: 73 of 75 measure by level cells met. Not met: Body.solo_team at level 1, Body.solo_team at level 4. All 75 cells of the written grain (band, and side for a trait) are met. Day measures: 25 of 25. Domain measures: weight 1, 2, 3, 4, 5. How it comes 1 to 5 and not shown. Parts of life with no seat: Growth, Health, Mind, Social, Wealth. Strength score: 0, 1, 2, 3, 4, 5, 6, 7. Stars in a chart: 0 to 14. Life stages: 12 of 12.

## 10. Chart classes

| Class | Met | Of |
|---|---|---|
| STEM | 10 | 10 |
| STEM_BAND | 30 | 30 |
| STEM_MONTH | 120 | 120 |
| JIAZI.day | 60 | 60 |
| JIAZI.year | 60 | 60 |
| JIAZI.month | 60 | 60 |
| JIAZI.hour | 60 | 60 |
| VOLUME | 5 | 5 |
| FAMILY_VOLUME | 25 | 25 |
| FAMILY_LEVEL_BAND | 15 | 15 |
| FAMILY_POLE | 15 | 15 |
| FAMILY_BRIDGE | 10 | 10 |
| CONDITION_FAMILY | 12 | 12 |
| ELEMENT_PAIR | 25 | 25 |
| STEM_ELEMENT | 50 | 50 |
| ELEMENT_GOD | 50 | 50 |
| ELEMENT_GOD·POLE (catalyst, friction) | 100 | 100 |
| GOD_POSITION | 70 | 70 |
| STAR.natal | 19 | 19 |

The core's own element is met at all five amounts (absent, abundant, dominant, present, thin). The rarest Day Master by condition cell holds 797 charts of 337,129. The engine gives three first roles (core, catalyst, friction).

## 11. Written units the engine cannot reach

33 variables hold 321 written units that no chart reaches. Each is named in the notes of its variable.

| Variable | Units | Why |
|---|---|---|
| `ELEMENT_PAIR.carry` | 100 | Two lines a cell: the clause and the remedy. The station also holds 50 catalyst and friction cells (100 lines) that no code reads: journeyData.js stateTurn reads six states. |
| `ELEMENT_PAIR.carry_yin` | 37 | A sparse override, written only where the yin Day Master reads differently (ruling 4): 8 cells and 16 lines can be read. 25 more cells (37 lines) sit under catalyst and friction, which no code reads. |
| `tpl_depth · TEMPLATED · bond` | 37 | Units as counted: 98 met of 135 written. A bond that dates a change reads lived, coming or past by the reader's age. 37 base lines are never read because both their tense lines are written. One line reads when no hard bond sits between the gates |
| `tpl_depth · STRUCTURE · status` | 30 | Units 86: the notes the engine asked for over 337,129 charts (87 states, two of which read one note). The station writes 116. 19 are notes by function for the older rules, which the live rules never read, and 11 are structure notes that a path note always repl |
| `tpl_stars · STAR · reading` | 18 | Units 172 met of 190 written. The 18 hour.lived lines are never read: the Hour Gate has no end. A Year Gate line is never coming. |
| `tpl_year · lived.animal` | 12 | The lived form of tpl_year · animal. Written for 乙巳: 13 lines the engine can reach and 12 it cannot (in a Snake year a bind and a harm are always outranked by a punish, and a repeat never leads) |
| `tpl_chapters · ENERGY · decade` | 10 | Fourteen forms a cell: lived, coming and early in a and b, now, early.now for a reader under sixteen, late by tense in a and b, late.now, and teen. The ten early.b lines were not met in 51,000 charts: they need two decades that both begin by age 10 and share a |
| `tpl_chapters · ENERGY · favours` | 10 | Units 70, not 80: no god rules Love and a decade has no gate, so the ten Love lines are written and never met. |
| `tpl_year · animal` | 8 | Written for 丙午 and 丁未: 42 lines the engine can reach and 8 it cannot (a repeat never leads a year) |
| `tpl_chapters · TEMPLATED · land` | 6 | Units as counted: 60 met of 66 written. 24 base lines, 18 early lines for a year lived under sixteen, 12 late lines, and b alternates. Six punish alternates (b and late.b) were not met in 51,000 charts |
| `tpl_almanac · ENERGY · day` | 4 | The station also writes mind.even and order.even in a and b (4 lines). The engine never reaches them. |
| `tpl_almanac · ENERGY · month` | 4 | The yin month of a pair reads the b line. The station also writes mind.even and order.even (4 lines), which the engine never reaches |
| `tpl_chapters · ENERGY · year` | 4 | The second year of a pair reads the b line. The station also writes mind.even and order.even (4 lines), which the engine never reaches |
| `tpl_year · feel` | 4 | Written for 丙午 and 丁未: 17 lines a sign the engine can reach and 2 a sign it cannot (mind.even, order.even). |
| `tpl_year · makeup` | 4 | Written for 丙午 and 丁未, as tpl_year · feel. |
| `tpl_year · mantra` | 4 | Written for 丙午 and 丁未, as tpl_year · feel. |
| `tpl_year · seasons` | 4 | Written for 丙午 and 丁未: 13 lines a sign the engine can reach and 2 a sign it cannot. |
| `tpl_almanac · TEMPLATED · head` | 3 | Units as counted: 49. Two halves joined by the code. The energy half is keyed by FAMILY_PERIOD_POLE (13 met, 15 written). The lead half is keyed by the lead: 24 landings, 4 marks (5 written), 5 star days, return, turned, Void. A quiet period has no second half |
| `tpl_almanac · ENERGY · year` | 2 | reader_exists_not_drawn: almanacResolve.js energyLine reads the Life Chapters unit of the same key first (tpl_chapters · ENERGY · year), and that unit is always written. main run: 0 of 42,600 year pages drew this copy. |
| `tpl_year · lived.feel` | 2 | The lived form of tpl_year · feel. Written for 乙巳. |
| `tpl_year · lived.makeup` | 2 | The lived form of tpl_year · makeup. Written for 乙巳. |
| `tpl_year · lived.mantra` | 2 | The lived form of tpl_year · mantra. Written for 乙巳. |
| `tpl_year · lived.react` | 2 | The lived form of tpl_year · react. The same two lines cannot occur |
| `tpl_year · lived.seasons` | 2 | The lived form of tpl_year · seasons. Written for 乙巳. |
| `tpl_year · react` | 2 | The station writes 44. 羊刃驾杀 for a weak Day Master and 比劫帮身 for a strong one cannot occur |
| `tpl_almanac · TEMPLATED · mark` | 1 | Units 4, not 5: a new decade falls on the birthday and the birthday mark leads, so mark.decade is written and never met. |
| `tpl_chapters · TEMPLATED · ground` | 1 | Units 39 of 40: ground.matches.grow.lived.b was not met in 51,000 charts |
| `tpl_depth · TEMPLATED · bridge` | 1 | Settled by the engine: bridge.season_structure was drawn for 7,108 of 42,600 charts. bridge.season_breaker is written and no code builds its key. |
| `tpl_year · lived.star` | 1 | The lived form of tpl_year · star. 魁罡 never arrives. |
| `tpl_year · lived.title.star` | 1 | A sparse override: 9 titles have a lived form of their own, 魁罡 among them, which never arrives. |
| `tpl_year · star` | 1 | Units 18, not 19: 魁罡 is read from the day pillar and never arrives with a year (calendar run: 18 stars met over sixty years). |
| `tpl_year · title.domain` | 1 | Units 7, not 8: no god rules Love, so its title is written and never met. |
| `tpl_year · title.star` | 1 | 魁罡 never arrives. |

## 12. Not settled

- One structure state the code allows was not met in 337,129 charts (a Horizon structure, formed, nothing against it, no helper named). It reads a note that is written.
- The 23 units marked not met in 51,000 charts (ten early.b decade lines, six punish alternates of the year landing, one ground alternate, and the like) could be met by a rare chart. They are counted out of the units and named in the notes.
- The sentence counts of the measure facts (142 for a day, 53 for a pair) are the audit's. They carry COUNT_UNPROVEN.
- The grain of the Free portrait of a day and of a month (UX7 A) is not ruled. The 34 units each are a proposal and carry COUNT_UNPROVEN.
