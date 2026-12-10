# A home for the 76 written axes: the proposal

2026-12-04. The owner ruled (Q8): "A row in REA_01, content stays". This is the list of rows, for the owner to read before they go in.

## What happens when the owner says yes

1. Each axis below gets one named row in `Reading/Documents/REA_01_Archetype_System.md`, in a new table under the taxonomy section, grouped as here. The row is the last column of each table: the name of the class, its count, and where its content lives.
2. No content moves. No station file and no code changes. Each axis keeps its card under `by_axis/json/`.
3. The flag `NEW_AXIS` comes off these 76 axes, their variables and their fields, because each now has a name and a home. The new axes of the map drop from 101 to 25: the 11 with content still to write and the 14 that are parts.
4. The 76 cards move out of the folder of axes that need a home and sit beside the others, marked as named in REA_01.

Counts: plain classes of the chart 16, compounds of two or three classes 21, outcomes the engine works out 30, classes of the calendar 4, classes of two charts 5.

## Plain classes of the chart (16)

| Axis | Count | What it is | Variables | Fields | Where its content lives today | The row for REA_01 |
|---|---|---|---|---|---|---|
| `POLARITY` | 2 | Yang and yin | 2 (1 icon, 1 text) | 6 | the icon set, code (`ProfileScreen.jsx`) | `POLARITY` × 2: Yang and yin. Primitive. |
| `BRANCH` | 12 | The twelve branches | 1 (1 text) | 4 | code (`ChartResonanceScreen.jsx`) | `BRANCH` × 12: The twelve branches. Primitive. |
| `POLE` | 3 | Grow, release, keep | 4 (4 text) | 11 | `TEMPLATED/tpl_year.json`, code (`MergedViews.jsx`), code (`AlmanacViews.jsx`) | `POLE` × 3: Grow, release, keep. Primitive. |
| `DIRECTION` | 2 | Grow or release | 1 (1 icon) | 21 | the icon set | `DIRECTION` × 2: Grow or release. Primitive. |
| `VOLUME` | 5 | How much of an energy | 1 (1 text) | 1 | `TEMPLATED/tpl_now_line.json` | `VOLUME` × 5: How much of an energy. Primitive. |
| `GATE` | 4 | The four gates (life chapters) | 7 (5 text, 1 image, 1 metric) | 35 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json`, picture files, code (`positions.js`), the engine (worked out) | `GATE` × 4: The four gates (life chapters). Primitive. |
| `DOMAIN` | 8 | The eight parts of life | 12 (8 text, 2 metric, 1 icon, 1 image) | 74 | `TEMPLATED/tpl_domains.json`, `TEMPLATED/tpl_year.json`, the engine (worked out), the icon set, picture files and more | `DOMAIN` × 8: The eight parts of life. Primitive. |
| `STAR` | 19 | The nineteen stars | 8 (8 text) | 13 | `TEMPLATED/tpl_stars.json`, `TEMPLATED/tpl_year.json`, code (`depthResolve.js`), code (`stars.js`) | `STAR` × 19: The nineteen stars. Primitive. |
| `STAR_KIND` | 2 | Helping and testing stars | 1 (1 text) | 1 | `TEMPLATED/tpl_stars.json` | `STAR_KIND` × 2: Helping and testing stars. Primitive. |
| `STAR_FAMILY` | 8 | The painting families of the stars | 1 (1 image) | 2 | picture files | `STAR_FAMILY` × 8: The painting families of the stars. Primitive. |
| `STRUCTURE` | 11 | The eleven structures | 2 (2 text) | 6 | `TEMPLATED/tpl_depth.json`, code (`chartDepth.js`) | `STRUCTURE` × 11: The eleven structures. Primitive. |
| `STRUCTURE_STATUS` | 3 | Formed, strained, broken | 1 (1 text) | 1 | code (`depthResolve.js`) | `STRUCTURE_STATUS` × 3: Formed, strained, broken. Primitive. |
| `BOND` | 6 | The bonds between branches | 2 (2 text) | 2 | code (`depthResolve.js`), code (`BlueprintFigures.jsx`) | `BOND` × 6: The bonds between branches. Primitive. |
| `LIFE_STAGE` | 12 | The twelve life stages | 1 (1 text) | 2 | code (`dayMetrics.js`) | `LIFE_STAGE` × 12: The twelve life stages. Primitive. |
| `CHART` | 1 | The whole chart | 7 (7 metric) | 17 | the engine (worked out), code (`chaptersResolve.js`), code (`depthResolve.js`), code (`RunSequence.jsx`), code (`almanacResolve.js`) | `CHART` × 1: The whole chart. Primitive. |
| `CODEX_ENTRY` | 8 | The entries of the Codex | 3 (3 text) | 10 | code (`CodexScreen.jsx`), code (`AlmanacViews.jsx`) | `CODEX_ENTRY` × 8: The entries of the Codex. Primitive. |

## Compounds of two or three classes (21)

| Axis | Count | What it is | Variables | Fields | Where its content lives today | The row for REA_01 |
|---|---|---|---|---|---|---|
| `ELEMENT_PAIR_OTHER` | 20 | Two different elements, in order | 1 (1 text) | 3 | `TEMPLATED/tpl_ladder.json` | `ELEMENT_PAIR_OTHER` × 20: Two different elements, in order of ELEMENT by ELEMENT. Compound. |
| `ELEMENT·GOD·DIRECTION` | 100 | God by Day Master element, to grow or to release | 2 (2 text) | 7 | inside the folder `ELEMENT_GOD`, `ELEMENT_GOD/*.json` | `ELEMENT·GOD·DIRECTION` × 100: God by Day Master element, to grow or to release of ELEMENT by GOD by DIRECTION. Compound. |
| `ELEMENT·PAIR·CARRY_STATE` | 115 | Element pair by carry state | 2 (2 text) | 1 | inside the folder `ELEMENT_PAIR`, `ELEMENT_PAIR/*.json` | `ELEMENT·PAIR·CARRY_STATE` × 115: Element pair by carry state of ELEMENT·PAIR by CARRY_STATE. Compound. |
| `STEM·ELEMENT` | 50 | Day Master by energy element | 1 (1 image) | 11 | picture files | `STEM·ELEMENT` × 50: Day Master by energy element of STEM by ELEMENT. Compound. |
| `ELEMENT·POLARITY` | 10 | Element by polarity | 1 (1 image) | 7 | picture files | `ELEMENT·POLARITY` × 10: Element by polarity of ELEMENT by POLARITY. Compound. |
| `STEM·MONTH` | 120 | Day Master by birth month | 2 (1 text, 1 derived) | 2 | `TEMPLATED/tpl_depth.json`, the engine (worked out) | `STEM·MONTH` × 120: Day Master by birth month of STEM by BRANCH. Compound. |
| `GOD·DOMAIN` | 30 | God by the part of life it rules | 3 (3 text) | 2 | `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | `GOD·DOMAIN` × 30: God by the part of life it rules of GOD by DOMAIN. Compound. |
| `GOD·POSITION·DOMAIN` | 160 | Seat by the part of life it rules | 1 (1 text) | 5 | inside the folder `POSITION`, `POSITION/*.json` | `GOD·POSITION·DOMAIN` × 160: Seat by the part of life it rules of GOD·POSITION by DOMAIN. Compound. |
| `TG_PAIRING·DOMAIN` | 18 | Pairing by the part of life it touches | 1 (1 text) | 1 | inside the folder `TG_PATTERN`, `TG_PATTERN/*.json` | `TG_PAIRING·DOMAIN` × 18: Pairing by the part of life it touches of TG_PAIRING by DOMAIN. Compound. |
| `STAR·GATE` | 68 | Star by the gate it sits in | 1 (1 text) | 1 | `TEMPLATED/tpl_stars.json` | `STAR·GATE` × 68: Star by the gate it sits in of STAR by GATE. Compound. |
| `GOD·SHOWN` | 30 | God by how it shows | 1 (1 text) | 1 | `TEMPLATED/tpl_depth.json` | `GOD·SHOWN` × 30: God by how it shows of GOD by SHOWN. Compound. |
| `GOD·SEEN_KIND` | 20 | God seen plainly or carried inside | 1 (1 text) | 2 | `TEMPLATED/tpl_depth.json` | `GOD·SEEN_KIND` × 20: God seen plainly or carried inside of GOD by SEEN_KIND. Compound. |
| `DOMAIN·GATE` | 21 | Part of life by a gate with no seat for it | 1 (1 text) | 1 | `TEMPLATED/tpl_domains.json` | `DOMAIN·GATE` × 21: Part of life by a gate with no seat for it of DOMAIN by GATE. Compound. |
| `FAMILY·VOLUME` | 25 | Function by amount | 1 (1 text) | 2 | `TEMPLATED/tpl_ladder.json` | `FAMILY·VOLUME` × 25: Function by amount of FAMILY by VOLUME. Compound. |
| `FAMILY·LEVEL_BAND` | 15 | Function by low, middle, high | 1 (1 text) | 2 | `TEMPLATED/tpl_ladder.json` | `FAMILY·LEVEL_BAND` × 15: Function by low, middle, high of FAMILY by LEVEL_BAND. Compound. |
| `FAMILY·POLE` | 15 | Function by grow, release, keep | 1 (1 text) | 6 | `TEMPLATED/tpl_ladder.json` | `FAMILY·POLE` × 15: Function by grow, release, keep of FAMILY by POLE. Compound. |
| `FAMILY·BRIDGE` | 10 | Function by a bridging case | 1 (1 text) | 6 | `TEMPLATED/tpl_ladder.json` | `FAMILY·BRIDGE` × 10: Function by a bridging case of FAMILY by BRIDGE. Compound. |
| `FAMILY·DIRECTION` | 10 | Function by grow or release | 3 (3 text) | 8 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json` | `FAMILY·DIRECTION` × 10: Function by grow or release of FAMILY by DIRECTION. Compound. |
| `FAMILY·GATE·DIRECTION` | 40 | Function by gate, to grow or to release | 1 (1 text) | 4 | `TEMPLATED/tpl_chapters.json` | `FAMILY·GATE·DIRECTION` × 40: Function by gate, to grow or to release of FAMILY by GATE by DIRECTION. Compound. |
| `FAMILY·DOMAIN·DIRECTION` | 80 | Function by part of life, to grow or to release | 2 (2 text) | 6 | `TEMPLATED/tpl_chapters.json` | `FAMILY·DOMAIN·DIRECTION` × 80: Function by part of life, to grow or to release of FAMILY by DOMAIN by DIRECTION. Compound. |
| `CONDITION·FAMILY` | 12 | Condition by function (not the core) | 1 (1 text) | 1 | `TEMPLATED/tpl_now_line.json` | `CONDITION·FAMILY` × 12: Condition by function (not the core) of CONDITION by FAMILY. Compound. |

## Outcomes the engine works out (30)

| Axis | Count | What it is | Variables | Fields | Where its content lives today | The row for REA_01 |
|---|---|---|---|---|---|---|
| `HEXAGRAM` | 64 | The sixty-four hexagrams | 4 (3 text, 1 metric) | 5 | `TEMPLATED/tpl_year.json`, the engine (worked out), code (`heluo.js`) | `HEXAGRAM` × 64: The sixty-four hexagrams. Computed. |
| `LEVEL` | 5 | The five levels of a measure | 1 (1 text) | 3 | code (`MetricBars.jsx`) | `LEVEL` × 5: The five levels of a measure. Computed. |
| `THREAD_STAND` | 5 | The five stands on a thread | 1 (1 text) | 1 | code (`CompatB1.jsx`) | `THREAD_STAND` × 5: The five stands on a thread. Computed. |
| `LIFT` | 5 | The lift of a period | 1 (1 text) | 7 | code (`almanacResolve.js`) | `LIFT` × 5: The lift of a period. Computed. |
| `FAMILY·PERIOD·POLE` | 13 | Function of a period's energy by grow, release, even | 3 (3 text) | 8 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json` | `FAMILY·PERIOD·POLE` × 13: Function of a period's energy by grow, release, even of FAMILY by POLE. Computed. |
| `GROUND` | 5 | The ground under a period's energy | 1 (1 text) | 2 | `TEMPLATED/tpl_almanac.json` | `GROUND` × 5: The ground under a period's energy. Computed. |
| `GROUND·DIRECTION` | 10 | Ground by grow or release | 1 (1 text) | 4 | `TEMPLATED/tpl_chapters.json` | `GROUND·DIRECTION` × 10: Ground by grow or release of GROUND by DIRECTION. Computed. |
| `NEED_STATE` | 7 | What the chart needs | 1 (1 text) | 2 | `TEMPLATED/tpl_type.json` | `NEED_STATE` × 7: What the chart needs. Computed. |
| `BRIDGE` | 2 | The two bridging cases | 1 (1 text) | 5 | `TEMPLATED/tpl_ladder.json` | `BRIDGE` × 2: The two bridging cases. Computed. |
| `STRENGTH_TEST_OUTCOME` | 4 | The outcomes of the strength score | 1 (1 text) | 1 | `TEMPLATED/tpl_codex_tests.json` | `STRENGTH_TEST_OUTCOME` × 4: The outcomes of the strength score. Computed. |
| `TEST_RESULT` | 3 | The result of one strength test | 3 (3 text) | 1 | `TEMPLATED/tpl_codex_tests.json` | `TEST_RESULT` × 3: The result of one strength test. Computed. |
| `STRUCTURE_RULE` | 9 | The rule that named the structure | 1 (1 text) | 1 | `TEMPLATED/tpl_depth.json` | `STRUCTURE_RULE` × 9: The rule that named the structure. Computed. |
| `STRUCTURE_STATE` | 87 | The state of a structure | 1 (1 text) | 1 | `TEMPLATED/tpl_depth.json` | `STRUCTURE_STATE` × 87: The state of a structure of STRUCTURE by STRUCTURE_STATUS by BREAKER by BREAKER_DETAIL. Computed. |
| `SHOWN` | 3 | Shown, rooted, hidden | 1 (1 text) | 2 | code (`depthResolve.js`) | `SHOWN` × 3: Shown, rooted, hidden. Computed. |
| `BOND·GATE_SET` | 41 | Bond by the gates it joins | 1 (1 text) | 1 | `TEMPLATED/tpl_depth.json` | `BOND·GATE_SET` × 41: Bond by the gates it joins of BOND by GATE_SET. Computed. |
| `YEAR_REACTION` | 14 | The reactions of a year | 1 (1 text) | 1 | code (`yearReactions.js`) | `YEAR_REACTION` × 14: The reactions of a year. Computed. |
| `YEAR_REACTION·FAMILY` | 22 | Reaction by the function of the year's god | 2 (2 text) | 2 | `TEMPLATED/tpl_year.json` | `YEAR_REACTION·FAMILY` × 22: Reaction by the function of the year's god of YEAR_REACTION by FAMILY. Computed. |
| `YEAR_REACTION·FAMILY·STRENGTH` | 42 | Reaction by function and strength | 2 (2 text) | 1 | `TEMPLATED/tpl_year.json` | `YEAR_REACTION·FAMILY·STRENGTH` × 42: Reaction by function and strength of YEAR_REACTION·FAMILY by STRENGTH. Computed. |
| `MEET_KIND` | 4 | Rare meetings of a year sign | 4 (4 text) | 3 | `TEMPLATED/tpl_year.json` | `MEET_KIND` × 4: Rare meetings of a year sign. Computed. |
| `TURN_KIND·POLE` | 9 | Turning month by grow, release, even | 2 (2 text) | 1 | `TEMPLATED/tpl_year.json` | `TURN_KIND·POLE` × 9: Turning month by grow, release, even of TURN_KIND by POLE. Computed. |
| `DOMAIN_STATE` | 4 | How a period touches a part of life | 1 (1 text) | 8 | code (`AlmanacViews.jsx`) | `DOMAIN_STATE` × 4: How a period touches a part of life. Computed. |
| `EVENT_KIND` | 6 | The six landings | 2 (2 text) | 5 | code (`chaptersResolve.js`), code (`index.js`) | `EVENT_KIND` × 6: The six landings. Computed. |
| `EVENT_KIND·GATE` | 24 | Landing by the gate it lands on | 6 (6 text) | 10 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json`, `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | `EVENT_KIND·GATE` × 24: Landing by the gate it lands on of EVENT_KIND by GATE. Computed. |
| `LANDING` | 25 | The lead landing of a period, or none | 2 (2 text) | 1 | `TEMPLATED/tpl_year.json` | `LANDING` × 25: The lead landing of a period, or none of EVENT_KIND·GATE. Computed. |
| `LEAD_KIND` | 12 | What leads a period | 1 (1 text) | 2 | the engine (worked out) | `LEAD_KIND` × 12: What leads a period. Computed. |
| `PILLAR_ECHO` | 2 | The reader's own day comes back | 1 (1 text) | 2 | `TEMPLATED/tpl_almanac.json` | `PILLAR_ECHO` × 2: The reader's own day comes back. Computed. |
| `PERIOD_LEAD` | 37 | The lead of a period, in full | 1 (1 text) | 7 | `TEMPLATED/tpl_almanac.json` | `PERIOD_LEAD` × 37: The lead of a period, in full of LEAD_KIND by GATE by MARK by STAR_DAY. Computed. |
| `MARK` | 5 | The marks of a reader's calendar | 2 (2 text) | 2 | `TEMPLATED/tpl_almanac.json` | `MARK` × 5: The marks of a reader's calendar. Computed. |
| `STAR_DAY` | 8 | The stars of a passing day | 1 (1 text) | 2 | `TEMPLATED/tpl_almanac.json` | `STAR_DAY` × 8: The stars of a passing day. Computed. |
| `DAY_SIGN` | 8 | The signs of a day's lead | 1 (1 icon) | 4 | the icon set | `DAY_SIGN` × 8: The signs of a day's lead. Computed. |

## Classes of the calendar (4)

| Axis | Count | What it is | Variables | Fields | Where its content lives today | The row for REA_01 |
|---|---|---|---|---|---|---|
| `ANIMAL` | 12 | The twelve animals | 1 (1 text) | 1 | code (`yearSign.js`) | `ANIMAL` × 12: The twelve animals. Calendar. |
| `PERIOD` | 3 | Day, month, year | 2 (2 metric) | 9 | the engine (worked out) | `PERIOD` × 3: Day, month, year. Calendar. |
| `TIME_SPAN` | 5 | Chapter, decade, year, month, day | 1 (1 metric) | 18 | the engine (worked out) | `TIME_SPAN` × 5: Chapter, decade, year, month, day. Calendar. |
| `LUNAR_SIDE` | 2 | Lunar New Year before or after 立春 | 2 (2 text) | 1 | `TEMPLATED/tpl_year.json` | `LUNAR_SIDE` × 2: Lunar New Year before or after 立春. Calendar. |

## Classes of two charts (5)

| Axis | Count | What it is | Variables | Fields | Where its content lives today | The row for REA_01 |
|---|---|---|---|---|---|---|
| `TIE` | 7 | How two branches stand | 1 (1 text) | 3 | code (`compatMetrics.js`) | `TIE` × 7: How two branches stand. Pair. |
| `ELEMENT_PAIR_UNORDERED` | 15 | Two Day Master elements, in either order | 1 (1 text) | 11 | `TEMPLATED/tpl_compat.json` | `ELEMENT_PAIR_UNORDERED` × 15: Two Day Master elements, in either order of ELEMENT by ELEMENT. Pair. |
| `PAIR_RELATION` | 5 | How one element stands to the other | 2 (2 text) | 3 | `TEMPLATED/tpl_compat.json`, code (`CompatB1.jsx`) | `PAIR_RELATION` × 5: How one element stands to the other. Pair. |
| `COMPAT_ART` | 11 | The picture class of a pair | 1 (1 image) | 4 | picture files | `COMPAT_ART` × 11: The picture class of a pair of ELEMENT by ELEMENT. Pair. |
| `PAIR` | 1 | The pair of charts | 2 (2 metric) | 4 | the engine (worked out) | `PAIR` × 1: The pair of charts. Pair. |

## What is not in this list

- The 11 new axes with content still to write stay flagged until their content is written: FUNCTION_MEASURE·BAND, GOD·DOMAIN·PERIOD_SIDE, PAIR_MEASURE·BAND, FAMILY·ENERGY_STATE, DAY_MEASURE·BAND, DOMAIN_MEASURE·BAND, PAIR_MEASURE, DAY_MEASURE, DOMAIN_MEASURE, JIAZI, WORLD_YEAR.
- The 14 parts and sets of outcomes need a name in the catalogue only, which REA_03 already gives them.
