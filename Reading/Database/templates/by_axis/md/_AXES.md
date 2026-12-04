# The axis catalogue in the station: every class, what exists and what is new

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

The map holds 133 axes. 122 are live and 11 are obsolete. 101 are new: the new design draws content keyed by them and the station never named them.

| State | What it means | Axes |
|---|---|---|
| EXISTS | The class has station files: a folder of its own, or a named place inside one. The card is in the `README.md` of that folder. | 13 |
| NEW, to write | A new class with content a ruling asks for that is not written. The work to plan. Section 1. | 11 |
| NEW, to home | A new class whose content is written and drawn. It needs a name and a home, and no writing. Section 2. | 76 |
| NEW, part or set | A part of a compound or a set of outcomes. It needs a name in the catalogue and nothing else. Section 3. | 14 |
| named, no folder | A form, a tier or a plain set the documents already name. Nothing to create. | 8 |
| OBSOLETE | No page of the new design reads it. Kept for reference. Section 5. | 11 |

A new axis with no folder has its card under `_NEW_AXES/`, in one of three folders by what it still needs. A new axis whose content already sits in the files of a coarser folder has its card inside that folder's `README.md`, under "Classes held inside this folder".

## 1. New axes with content still to write (11)

| Axis | Count | Kind | Variables | What waits | Card |
|---|---|---|---|---|---|
| `GOD_DOMAIN_PERIOD_SIDE` God by part of life, helping or heavy | 60 | compound | 3 | `tpl_almanac · GOD · month_line` (planned, CBR-2 A): 60 of 60 units missing | [GOD/](GOD/README.md) |
| `FAMILY_ENERGY_STATE` Function by the state of its energy | 17 | computed | 12 | `tpl_almanac · ENERGY · day_portrait` (planned, UX7 A): 34 of 34 units missing<br>`tpl_almanac · ENERGY · month_portrait` (planned, UX7 A): 34 of 34 units missing | [_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/](_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/README.md) |
| `DAY_MEASURE` The five day measures | 5 | primitive | 5 | `MEASURES.day_ask` (planned, CBR-1 A): 5 of 5 units missing | [_NEW_AXES/1_TO_WRITE/DAY_MEASURE/](_NEW_AXES/1_TO_WRITE/DAY_MEASURE/README.md) |
| `PAIR_MEASURE` The seven pair measures | 7 | pair | 5 | `MEASURES.pair_ask` (planned, CBR-1 A): 7 of 7 units missing | [_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/](_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/README.md) |
| `DOMAIN_MEASURE` The three measures of a part of life | 3 | primitive | 2 | `MEASURES.domain_ask` (planned, CBR-1 A): 3 of 3 units missing | [_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/](_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/README.md) |
| `FUNCTION_MEASURE_BAND` Function measure by band (and side, for a trait) | 75 | computed | 1 | `MEASURES.function_line` (planned, CBR-1 A): 75 of 75 units missing | [_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/README.md) |
| `DAY_MEASURE_BAND` Day measure by band | 15 | computed | 1 | `MEASURES.day_line` (planned, CBR-1 A): 30 of 30 units missing | [_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/README.md) |
| `PAIR_MEASURE_BAND` Pair measure by band | 21 | pair | 1 | `MEASURES.pair_line` (planned, CBR-1 A): 21 of 21 units missing | [_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/README.md) |
| `DOMAIN_MEASURE_BAND` Domain measure by band | 9 | computed | 1 | `MEASURES.domain_line` (planned, CBR-1 A): 9 of 9 units missing | [_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/README.md) |
| `JIAZI` The sixty signs | 60 | calendar | 5 | `tpl_year · tease` (partial, ruling 24): 116 of 120 units missing<br>`tpl_year · title.animal` (partial, ruling 24): 57 of 60 units missing<br>`image.year_sign` (partial, ASR-3 A): 59 of 60 units missing<br>12 more variables are written again for each member of this class, one a year: see the card | [_NEW_AXES/1_TO_WRITE/JIAZI/](_NEW_AXES/1_TO_WRITE/JIAZI/README.md) |
| `WORLD_YEAR` The years with a world hexagram | 9 | calendar | 5 | `tpl_year · lived.world` (partial, ruling 24): 80 of 90 units missing<br>`tpl_year · lived.worldname` (partial, ruling 24): 8 of 9 units missing<br>`tpl_year · world` (partial, ruling 24): 70 of 90 units missing<br>`tpl_year · worldname` (partial, ruling 24): 7 of 9 units missing | [_NEW_AXES/1_TO_WRITE/WORLD_YEAR/](_NEW_AXES/1_TO_WRITE/WORLD_YEAR/README.md) |

## 2. New axes that are written and need only a name and a home (76)

| Axis | Count | Kind | Variables | Where the content lives today | Card |
|---|---|---|---|---|---|
| `POLARITY` Yang and yin | 2 | primitive | 2 | the icon set, code | [_NEW_AXES/2_TO_HOME/POLARITY/](_NEW_AXES/2_TO_HOME/POLARITY/README.md) |
| `BRANCH` The twelve branches | 12 | primitive | 1 | code | [_NEW_AXES/2_TO_HOME/BRANCH/](_NEW_AXES/2_TO_HOME/BRANCH/README.md) |
| `POLE` Grow, release, keep | 3 | primitive | 4 | `TEMPLATED/tpl_year.json`, code | [_NEW_AXES/2_TO_HOME/POLE/](_NEW_AXES/2_TO_HOME/POLE/README.md) |
| `DIRECTION` Grow or release | 2 | primitive | 1 | the icon set | [_NEW_AXES/2_TO_HOME/DIRECTION/](_NEW_AXES/2_TO_HOME/DIRECTION/README.md) |
| `VOLUME` How much of an energy | 5 | primitive | 1 | `TEMPLATED/tpl_now_line.json` | [_NEW_AXES/2_TO_HOME/VOLUME/](_NEW_AXES/2_TO_HOME/VOLUME/README.md) |
| `GATE` The four gates (life chapters) | 4 | primitive | 7 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json`, picture files, code, the engine (computed) | [_NEW_AXES/2_TO_HOME/GATE/](_NEW_AXES/2_TO_HOME/GATE/README.md) |
| `DOMAIN` The eight parts of life | 8 | primitive | 12 | `TEMPLATED/tpl_domains.json`, `TEMPLATED/tpl_year.json`, the engine (computed), the icon set, picture files, code | [_NEW_AXES/2_TO_HOME/DOMAIN/](_NEW_AXES/2_TO_HOME/DOMAIN/README.md) |
| `STAR` The nineteen stars | 19 | primitive | 8 | `TEMPLATED/tpl_stars.json`, `TEMPLATED/tpl_year.json`, code | [_NEW_AXES/2_TO_HOME/STAR/](_NEW_AXES/2_TO_HOME/STAR/README.md) |
| `STAR_KIND` Helping and testing stars | 2 | primitive | 1 | `TEMPLATED/tpl_stars.json` | [_NEW_AXES/2_TO_HOME/STAR_KIND/](_NEW_AXES/2_TO_HOME/STAR_KIND/README.md) |
| `STAR_FAMILY` The painting families of the stars | 8 | primitive | 1 | picture files | [_NEW_AXES/2_TO_HOME/STAR_FAMILY/](_NEW_AXES/2_TO_HOME/STAR_FAMILY/README.md) |
| `STRUCTURE` The eleven structures | 11 | primitive | 2 | `TEMPLATED/tpl_depth.json`, code | [_NEW_AXES/2_TO_HOME/STRUCTURE/](_NEW_AXES/2_TO_HOME/STRUCTURE/README.md) |
| `STRUCTURE_STATUS` Formed, strained, broken | 3 | primitive | 1 | code | [_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/](_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/README.md) |
| `BOND` The bonds between branches | 6 | primitive | 2 | code | [_NEW_AXES/2_TO_HOME/BOND/](_NEW_AXES/2_TO_HOME/BOND/README.md) |
| `LIFE_STAGE` The twelve life stages | 12 | primitive | 1 | code | [_NEW_AXES/2_TO_HOME/LIFE_STAGE/](_NEW_AXES/2_TO_HOME/LIFE_STAGE/README.md) |
| `HEXAGRAM` The sixty-four hexagrams | 64 | computed | 4 | `TEMPLATED/tpl_year.json`, the engine (computed), code | [_NEW_AXES/2_TO_HOME/HEXAGRAM/](_NEW_AXES/2_TO_HOME/HEXAGRAM/README.md) |
| `ELEMENT_PAIR_OTHER` Two different elements, in order | 20 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/](_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/README.md) |
| `ELEMENT_GOD_DIRECTION` God by Day Master element, to grow or to release | 100 | compound | 2 | `ELEMENT_GOD/*.json` | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| `ELEMENT_PAIR_CARRY_STATE` Element pair by carry state | 115 | compound | 2 | `ELEMENT_PAIR/*.json` | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| `STEM_ELEMENT` Day Master by energy element | 50 | compound | 1 | picture files | [_NEW_AXES/2_TO_HOME/STEM_ELEMENT/](_NEW_AXES/2_TO_HOME/STEM_ELEMENT/README.md) |
| `ELEMENT_POLARITY` Element by polarity | 10 | compound | 1 | picture files | [_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/](_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/README.md) |
| `STEM_MONTH` Day Master by birth month | 120 | compound | 2 | `TEMPLATED/tpl_depth.json`, the engine (computed) | [_NEW_AXES/2_TO_HOME/STEM_MONTH/](_NEW_AXES/2_TO_HOME/STEM_MONTH/README.md) |
| `GOD_DOMAIN` God by the part of life it rules | 30 | compound | 3 | `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/GOD_DOMAIN/](_NEW_AXES/2_TO_HOME/GOD_DOMAIN/README.md) |
| `GOD_POSITION_DOMAIN` Seat by the part of life it rules | 160 | compound | 1 | `POSITION/*.json` | [POSITION/](POSITION/README.md) |
| `TG_PAIRING_DOMAIN` Pairing by the part of life it touches | 18 | compound | 1 | `TG_PATTERN/*.json` | [TG_PATTERN/](TG_PATTERN/README.md) |
| `STAR_GATE` Star by the gate it sits in | 68 | compound | 1 | `TEMPLATED/tpl_stars.json` | [_NEW_AXES/2_TO_HOME/STAR_GATE/](_NEW_AXES/2_TO_HOME/STAR_GATE/README.md) |
| `GOD_SHOWN` God by how it shows | 30 | compound | 1 | `TEMPLATED/tpl_depth.json` | [_NEW_AXES/2_TO_HOME/GOD_SHOWN/](_NEW_AXES/2_TO_HOME/GOD_SHOWN/README.md) |
| `GOD_SEEN_KIND` God seen plainly or carried inside | 20 | compound | 1 | `TEMPLATED/tpl_depth.json` | [_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/](_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/README.md) |
| `DOMAIN_GATE` Part of life by a gate with no seat for it | 21 | compound | 1 | `TEMPLATED/tpl_domains.json` | [_NEW_AXES/2_TO_HOME/DOMAIN_GATE/](_NEW_AXES/2_TO_HOME/DOMAIN_GATE/README.md) |
| `FAMILY_VOLUME` Function by amount | 25 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/](_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/README.md) |
| `FAMILY_LEVEL_BAND` Function by low, middle, high | 15 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/](_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/README.md) |
| `FAMILY_POLE` Function by grow, release, keep | 15 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/FAMILY_POLE/](_NEW_AXES/2_TO_HOME/FAMILY_POLE/README.md) |
| `FAMILY_BRIDGE` Function by a bridging case | 10 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/](_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/README.md) |
| `FAMILY_DIRECTION` Function by grow or release | 10 | compound | 3 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json` | [_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/README.md) |
| `FAMILY_GATE_DIRECTION` Function by gate, to grow or to release | 40 | compound | 1 | `TEMPLATED/tpl_chapters.json` | [_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/README.md) |
| `FAMILY_DOMAIN_DIRECTION` Function by part of life, to grow or to release | 80 | compound | 2 | `TEMPLATED/tpl_chapters.json` | [_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/README.md) |
| `CONDITION_FAMILY` Condition by function (not the core) | 12 | compound | 1 | `TEMPLATED/tpl_now_line.json` | [_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/](_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/README.md) |
| `LEVEL` The five levels of a measure | 5 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/LEVEL/](_NEW_AXES/2_TO_HOME/LEVEL/README.md) |
| `THREAD_STAND` The five stands on a thread | 5 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/THREAD_STAND/](_NEW_AXES/2_TO_HOME/THREAD_STAND/README.md) |
| `LIFT` The lift of a period | 5 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/LIFT/](_NEW_AXES/2_TO_HOME/LIFT/README.md) |
| `FAMILY_PERIOD_POLE` Function of a period's energy by grow, release, even | 13 | computed | 3 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/](_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/README.md) |
| `GROUND` The ground under a period's energy | 5 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [_NEW_AXES/2_TO_HOME/GROUND/](_NEW_AXES/2_TO_HOME/GROUND/README.md) |
| `GROUND_DIRECTION` Ground by grow or release | 10 | computed | 1 | `TEMPLATED/tpl_chapters.json` | [_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/](_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/README.md) |
| `NEED_STATE` What the chart needs | 7 | computed | 1 | `TEMPLATED/tpl_type.json` | [_NEW_AXES/2_TO_HOME/NEED_STATE/](_NEW_AXES/2_TO_HOME/NEED_STATE/README.md) |
| `BRIDGE` The two bridging cases | 2 | computed | 1 | `TEMPLATED/tpl_ladder.json` | [_NEW_AXES/2_TO_HOME/BRIDGE/](_NEW_AXES/2_TO_HOME/BRIDGE/README.md) |
| `STRENGTH_TEST_OUTCOME` The outcomes of the strength score | 4 | computed | 1 | `TEMPLATED/tpl_codex_tests.json` | [_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/](_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/README.md) |
| `TEST_RESULT` The result of one strength test | 3 | computed | 3 | `TEMPLATED/tpl_codex_tests.json` | [_NEW_AXES/2_TO_HOME/TEST_RESULT/](_NEW_AXES/2_TO_HOME/TEST_RESULT/README.md) |
| `STRUCTURE_RULE` The rule that named the structure | 9 | computed | 1 | `TEMPLATED/tpl_depth.json` | [_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/](_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/README.md) |
| `STRUCTURE_STATE` The state of a structure | 87 | computed | 1 | `TEMPLATED/tpl_depth.json` | [_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/](_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/README.md) |
| `SHOWN` Shown, rooted, hidden | 3 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/SHOWN/](_NEW_AXES/2_TO_HOME/SHOWN/README.md) |
| `BOND_GATE_SET` Bond by the gates it joins | 41 | computed | 1 | `TEMPLATED/tpl_depth.json` | [_NEW_AXES/2_TO_HOME/BOND_GATE_SET/](_NEW_AXES/2_TO_HOME/BOND_GATE_SET/README.md) |
| `YEAR_REACTION` The reactions of a year | 14 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/YEAR_REACTION/](_NEW_AXES/2_TO_HOME/YEAR_REACTION/README.md) |
| `YEAR_REACTION_FAMILY` Reaction by the function of the year's god | 22 | computed | 2 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/](_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/README.md) |
| `YEAR_REACTION_FAMILY_STRENGTH` Reaction by function and strength | 42 | computed | 2 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/](_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/README.md) |
| `MEET_KIND` Rare meetings of a year sign | 4 | computed | 4 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/MEET_KIND/](_NEW_AXES/2_TO_HOME/MEET_KIND/README.md) |
| `TURN_KIND_POLE` Turning month by grow, release, even | 9 | computed | 2 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/](_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/README.md) |
| `DOMAIN_STATE` How a period touches a part of life | 4 | computed | 1 | code | [_NEW_AXES/2_TO_HOME/DOMAIN_STATE/](_NEW_AXES/2_TO_HOME/DOMAIN_STATE/README.md) |
| `EVENT_KIND` The six landings | 6 | computed | 2 | code | [_NEW_AXES/2_TO_HOME/EVENT_KIND/](_NEW_AXES/2_TO_HOME/EVENT_KIND/README.md) |
| `EVENT_KIND_GATE` Landing by the gate it lands on | 24 | computed | 6 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json`, `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/](_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/README.md) |
| `LANDING` The lead landing of a period, or none | 25 | computed | 2 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/LANDING/](_NEW_AXES/2_TO_HOME/LANDING/README.md) |
| `LEAD_KIND` What leads a period | 12 | computed | 1 | the engine (computed) | [_NEW_AXES/2_TO_HOME/LEAD_KIND/](_NEW_AXES/2_TO_HOME/LEAD_KIND/README.md) |
| `PILLAR_ECHO` The reader's own day comes back | 2 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [_NEW_AXES/2_TO_HOME/PILLAR_ECHO/](_NEW_AXES/2_TO_HOME/PILLAR_ECHO/README.md) |
| `PERIOD_LEAD` The lead of a period, in full | 37 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [_NEW_AXES/2_TO_HOME/PERIOD_LEAD/](_NEW_AXES/2_TO_HOME/PERIOD_LEAD/README.md) |
| `MARK` The marks of a reader's calendar | 5 | computed | 2 | `TEMPLATED/tpl_almanac.json` | [_NEW_AXES/2_TO_HOME/MARK/](_NEW_AXES/2_TO_HOME/MARK/README.md) |
| `STAR_DAY` The stars of a passing day | 8 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [_NEW_AXES/2_TO_HOME/STAR_DAY/](_NEW_AXES/2_TO_HOME/STAR_DAY/README.md) |
| `DAY_SIGN` The signs of a day's lead | 8 | computed | 1 | the icon set | [_NEW_AXES/2_TO_HOME/DAY_SIGN/](_NEW_AXES/2_TO_HOME/DAY_SIGN/README.md) |
| `TIE` How two branches stand | 7 | pair | 1 | code | [_NEW_AXES/2_TO_HOME/TIE/](_NEW_AXES/2_TO_HOME/TIE/README.md) |
| `ANIMAL` The twelve animals | 12 | calendar | 1 | code | [_NEW_AXES/2_TO_HOME/ANIMAL/](_NEW_AXES/2_TO_HOME/ANIMAL/README.md) |
| `PERIOD` Day, month, year | 3 | calendar | 2 | the engine (computed) | [_NEW_AXES/2_TO_HOME/PERIOD/](_NEW_AXES/2_TO_HOME/PERIOD/README.md) |
| `TIME_SPAN` Chapter, decade, year, month, day | 5 | calendar | 1 | the engine (computed) | [_NEW_AXES/2_TO_HOME/TIME_SPAN/](_NEW_AXES/2_TO_HOME/TIME_SPAN/README.md) |
| `LUNAR_SIDE` Lunar New Year before or after 立春 | 2 | calendar | 2 | `TEMPLATED/tpl_year.json` | [_NEW_AXES/2_TO_HOME/LUNAR_SIDE/](_NEW_AXES/2_TO_HOME/LUNAR_SIDE/README.md) |
| `ELEMENT_PAIR_UNORDERED` Two Day Master elements, in either order | 15 | pair | 1 | `TEMPLATED/tpl_compat.json` | [_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/](_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/README.md) |
| `PAIR_RELATION` How one element stands to the other | 5 | pair | 2 | `TEMPLATED/tpl_compat.json`, code | [_NEW_AXES/2_TO_HOME/PAIR_RELATION/](_NEW_AXES/2_TO_HOME/PAIR_RELATION/README.md) |
| `COMPAT_ART` The picture class of a pair | 11 | pair | 1 | picture files | [_NEW_AXES/2_TO_HOME/COMPAT_ART/](_NEW_AXES/2_TO_HOME/COMPAT_ART/README.md) |
| `CHART` The whole chart | 1 | primitive | 7 | the engine (computed), code | [_NEW_AXES/2_TO_HOME/CHART/](_NEW_AXES/2_TO_HOME/CHART/README.md) |
| `PAIR` The pair of charts | 1 | pair | 2 | the engine (computed) | [_NEW_AXES/2_TO_HOME/PAIR/](_NEW_AXES/2_TO_HOME/PAIR/README.md) |
| `CODEX_ENTRY` The entries of the Codex | 8 | primitive | 3 | code | [_NEW_AXES/2_TO_HOME/CODEX_ENTRY/](_NEW_AXES/2_TO_HOME/CODEX_ENTRY/README.md) |

## 3. New axes that are parts or sets (14)

| Axis | Count | Kind | Part of | Card |
|---|---|---|---|---|
| `STRENGTH` Strong or weak | 2 | primitive | `YEAR_REACTION_FAMILY_STRENGTH` | [_NEW_AXES/3_PART_ONLY/STRENGTH/](_NEW_AXES/3_PART_ONLY/STRENGTH/README.md) |
| `ROLE` The role of an energy | 5 | primitive | a set of outcomes | [_NEW_AXES/3_PART_ONLY/ROLE/](_NEW_AXES/3_PART_ONLY/ROLE/README.md) |
| `TRIGRAM` The eight trigrams | 8 | primitive | a set of outcomes | [_NEW_AXES/3_PART_ONLY/TRIGRAM/](_NEW_AXES/3_PART_ONLY/TRIGRAM/README.md) |
| `LEVEL_BAND` Low, middle, high | 3 | computed | `FAMILY_LEVEL_BAND`, `FUNCTION_MEASURE_BAND`, `DAY_MEASURE_BAND`, `PAIR_MEASURE_BAND`, `DOMAIN_MEASURE_BAND` | [_NEW_AXES/3_PART_ONLY/LEVEL_BAND/](_NEW_AXES/3_PART_ONLY/LEVEL_BAND/README.md) |
| `ENERGY_STATE` The state of a period's energy | 7 | computed | `FAMILY_ENERGY_STATE` | [_NEW_AXES/3_PART_ONLY/ENERGY_STATE/](_NEW_AXES/3_PART_ONLY/ENERGY_STATE/README.md) |
| `PERIOD_SIDE` A period that helps or weighs | 2 | computed | `GOD_DOMAIN_PERIOD_SIDE` | [_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/](_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/README.md) |
| `CARRY_STATE` The carry states of an energy | 8 | computed | `ELEMENT_PAIR_CARRY_STATE` | [_NEW_AXES/3_PART_ONLY/CARRY_STATE/](_NEW_AXES/3_PART_ONLY/CARRY_STATE/README.md) |
| `BREAKER` What breaks or strains a structure | 16 | computed | `STRUCTURE_STATE` | [_NEW_AXES/3_PART_ONLY/BREAKER/](_NEW_AXES/3_PART_ONLY/BREAKER/README.md) |
| `BREAKER_DETAIL` The path that formed a structure | 12 | computed | `STRUCTURE_STATE` | [_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/](_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/README.md) |
| `SEEN_KIND` Seen plainly or carried inside | 2 | computed | `GOD_SEEN_KIND` | [_NEW_AXES/3_PART_ONLY/SEEN_KIND/](_NEW_AXES/3_PART_ONLY/SEEN_KIND/README.md) |
| `GATE_SET` The gates a bond joins | 11 | computed | `BOND_GATE_SET` | [_NEW_AXES/3_PART_ONLY/GATE_SET/](_NEW_AXES/3_PART_ONLY/GATE_SET/README.md) |
| `TURN_KIND` The three turning months of a year | 3 | computed | `TURN_KIND_POLE` | [_NEW_AXES/3_PART_ONLY/TURN_KIND/](_NEW_AXES/3_PART_ONLY/TURN_KIND/README.md) |
| `SOLAR_TERM` The twelve month-opening terms | 12 | calendar | a set of outcomes | [_NEW_AXES/3_PART_ONLY/SOLAR_TERM/](_NEW_AXES/3_PART_ONLY/SOLAR_TERM/README.md) |
| `STAR_ARRIVAL_PERIOD` A star that arrives with a decade or a year | 2 | calendar | a set of outcomes | [_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/](_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/README.md) |

## 4. Every axis in taxonomy order (133)

| # | Axis | Name | Count | Kind | State | Variables | Other flags | Folder and card |
|---|---|---|---|---|---|---|---|---|
| 1 | `ELEMENT` | The five elements | 5 | primitive | EXISTS | 14 |   | [ELEMENT/](ELEMENT/README.md) |
| 2 | `POLARITY` | Yang and yin | 2 | primitive | NEW, to home | 2 |   | [_NEW_AXES/2_TO_HOME/POLARITY/](_NEW_AXES/2_TO_HOME/POLARITY/README.md) |
| 3 | `STEM` | The ten Day Masters | 10 | primitive | EXISTS | 17 |   | [STEM/](STEM/README.md) |
| 4 | `BRANCH` | The twelve branches | 12 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/BRANCH/](_NEW_AXES/2_TO_HOME/BRANCH/README.md) |
| 5 | `GOD` | The ten gods | 10 | primitive | EXISTS | 6 |   | [GOD/](GOD/README.md) |
| 6 | `FAMILY` | Function (the five families of the ten gods) | 5 | primitive | EXISTS | 14 | AXIS_CHANGED | [FAMILY/](FAMILY/README.md) |
| 7 | `CONDITION` | The condition of the Day Master | 3 | primitive | EXISTS | 10 | AXIS_CHANGED | [CONDITION/](CONDITION/README.md) |
| 8 | `REMEDY` | The remedy | 2 | primitive | EXISTS, held in CONDITION | 2 | AXIS_CHANGED | [CONDITION/](CONDITION/README.md) |
| 9 | `STRENGTH` | Strong or weak | 2 | primitive | NEW, part or set | 0 |   | [_NEW_AXES/3_PART_ONLY/STRENGTH/](_NEW_AXES/3_PART_ONLY/STRENGTH/README.md) |
| 10 | `POLE` | Grow, release, keep | 3 | primitive | NEW, to home | 4 |   | [_NEW_AXES/2_TO_HOME/POLE/](_NEW_AXES/2_TO_HOME/POLE/README.md) |
| 11 | `DIRECTION` | Grow or release | 2 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/DIRECTION/](_NEW_AXES/2_TO_HOME/DIRECTION/README.md) |
| 12 | `ROLE` | The role of an energy | 5 | primitive | NEW, part or set | 0 |   | [_NEW_AXES/3_PART_ONLY/ROLE/](_NEW_AXES/3_PART_ONLY/ROLE/README.md) |
| 13 | `VOLUME` | How much of an energy | 5 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/VOLUME/](_NEW_AXES/2_TO_HOME/VOLUME/README.md) |
| 14 | `POSITION` | The seven seats | 7 | primitive | named, no folder | 1 |   | no card |
| 15 | `GATE` | The four gates (life chapters) | 4 | primitive | NEW, to home | 7 |   | [_NEW_AXES/2_TO_HOME/GATE/](_NEW_AXES/2_TO_HOME/GATE/README.md) |
| 16 | `DOMAIN` | The eight parts of life | 8 | primitive | NEW, to home | 12 | AXIS_CHANGED | [_NEW_AXES/2_TO_HOME/DOMAIN/](_NEW_AXES/2_TO_HOME/DOMAIN/README.md) |
| 17 | `STAR` | The nineteen stars | 19 | primitive | NEW, to home | 8 |   | [_NEW_AXES/2_TO_HOME/STAR/](_NEW_AXES/2_TO_HOME/STAR/README.md) |
| 18 | `STAR_KIND` | Helping and testing stars | 2 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/STAR_KIND/](_NEW_AXES/2_TO_HOME/STAR_KIND/README.md) |
| 19 | `STAR_FAMILY` | The painting families of the stars | 8 | primitive | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/STAR_FAMILY/](_NEW_AXES/2_TO_HOME/STAR_FAMILY/README.md) |
| 20 | `STRUCTURE` | The eleven structures | 11 | primitive | NEW, to home | 2 |   | [_NEW_AXES/2_TO_HOME/STRUCTURE/](_NEW_AXES/2_TO_HOME/STRUCTURE/README.md) |
| 21 | `STRUCTURE_STATUS` | Formed, strained, broken | 3 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/](_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/README.md) |
| 22 | `BOND` | The bonds between branches | 6 | primitive | NEW, to home | 2 |   | [_NEW_AXES/2_TO_HOME/BOND/](_NEW_AXES/2_TO_HOME/BOND/README.md) |
| 23 | `TG_PAIRING` | The nine pairings of gods | 9 | primitive | EXISTS | 4 | AXIS_CHANGED | [TG_PATTERN/](TG_PATTERN/README.md) |
| 24 | `LIFE_STAGE` | The twelve life stages | 12 | primitive | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/LIFE_STAGE/](_NEW_AXES/2_TO_HOME/LIFE_STAGE/README.md) |
| 25 | `TRIGRAM` | The eight trigrams | 8 | primitive | NEW, part or set | 0 |   | [_NEW_AXES/3_PART_ONLY/TRIGRAM/](_NEW_AXES/3_PART_ONLY/TRIGRAM/README.md) |
| 26 | `HEXAGRAM` | The sixty-four hexagrams | 64 | computed | NEW, to home | 4 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/HEXAGRAM/](_NEW_AXES/2_TO_HOME/HEXAGRAM/README.md) |
| 27 | `STEM_BAND` | Day Master by condition | 30 | compound | EXISTS | 1 |   | [STEM_BAND/](STEM_BAND/README.md) |
| 28 | `ELEMENT_GOD` | God by the Day Master's element | 50 | compound | EXISTS | 2 |   | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| 29 | `ELEMENT_PAIR` | Day Master element by energy element | 25 | compound | EXISTS | 8 |   | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| 30 | `GOD_POSITION` | God by seat | 70 | compound | EXISTS | 3 | AXIS_CHANGED | [POSITION/](POSITION/README.md) |
| 31 | `ELEMENT_PAIR_OTHER` | Two different elements, in order | 20 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/](_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/README.md) |
| 32 | `ELEMENT_GOD_DIRECTION` | God by Day Master element, to grow or to release | 100 | compound | NEW, to home, held in ELEMENT_GOD | 2 |   | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| 33 | `ELEMENT_PAIR_CARRY_STATE` | Element pair by carry state | 115 | compound | NEW, to home, held in ELEMENT_PAIR | 2 | SPECIAL_FAMILY | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| 34 | `STEM_ELEMENT` | Day Master by energy element | 50 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/STEM_ELEMENT/](_NEW_AXES/2_TO_HOME/STEM_ELEMENT/README.md) |
| 35 | `ELEMENT_POLARITY` | Element by polarity | 10 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/](_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/README.md) |
| 36 | `STEM_MONTH` | Day Master by birth month | 120 | compound | NEW, to home | 2 |   | [_NEW_AXES/2_TO_HOME/STEM_MONTH/](_NEW_AXES/2_TO_HOME/STEM_MONTH/README.md) |
| 37 | `GOD_DOMAIN` | God by the part of life it rules | 30 | compound | NEW, to home | 3 |   | [_NEW_AXES/2_TO_HOME/GOD_DOMAIN/](_NEW_AXES/2_TO_HOME/GOD_DOMAIN/README.md) |
| 38 | `GOD_DOMAIN_PERIOD_SIDE` | God by part of life, helping or heavy | 60 | compound | NEW, to write, held in GOD | 3 | SPECIAL_FAMILY | [GOD/](GOD/README.md) |
| 39 | `GOD_POSITION_DOMAIN` | Seat by the part of life it rules | 160 | compound | NEW, to home, held in POSITION | 1 |   | [POSITION/](POSITION/README.md) |
| 40 | `TG_PAIRING_DOMAIN` | Pairing by the part of life it touches | 18 | compound | NEW, to home, held in TG_PATTERN | 1 |   | [TG_PATTERN/](TG_PATTERN/README.md) |
| 41 | `STAR_GATE` | Star by the gate it sits in | 68 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/STAR_GATE/](_NEW_AXES/2_TO_HOME/STAR_GATE/README.md) |
| 42 | `GOD_SHOWN` | God by how it shows | 30 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/GOD_SHOWN/](_NEW_AXES/2_TO_HOME/GOD_SHOWN/README.md) |
| 43 | `GOD_SEEN_KIND` | God seen plainly or carried inside | 20 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/](_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/README.md) |
| 44 | `DOMAIN_GATE` | Part of life by a gate with no seat for it | 21 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/DOMAIN_GATE/](_NEW_AXES/2_TO_HOME/DOMAIN_GATE/README.md) |
| 45 | `FAMILY_VOLUME` | Function by amount | 25 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/](_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/README.md) |
| 46 | `FAMILY_LEVEL_BAND` | Function by low, middle, high | 15 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/](_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/README.md) |
| 47 | `FAMILY_POLE` | Function by grow, release, keep | 15 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/FAMILY_POLE/](_NEW_AXES/2_TO_HOME/FAMILY_POLE/README.md) |
| 48 | `FAMILY_BRIDGE` | Function by a bridging case | 10 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/](_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/README.md) |
| 49 | `FAMILY_DIRECTION` | Function by grow or release | 10 | compound | NEW, to home | 3 |   | [_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/README.md) |
| 50 | `FAMILY_GATE_DIRECTION` | Function by gate, to grow or to release | 40 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/README.md) |
| 51 | `FAMILY_DOMAIN_DIRECTION` | Function by part of life, to grow or to release | 80 | compound | NEW, to home | 2 |   | [_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/](_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/README.md) |
| 52 | `CONDITION_FAMILY` | Condition by function (not the core) | 12 | compound | NEW, to home | 1 |   | [_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/](_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/README.md) |
| 53 | `LEVEL` | The five levels of a measure | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/LEVEL/](_NEW_AXES/2_TO_HOME/LEVEL/README.md) |
| 54 | `LEVEL_BAND` | Low, middle, high | 3 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/LEVEL_BAND/](_NEW_AXES/3_PART_ONLY/LEVEL_BAND/README.md) |
| 55 | `THREAD_STAND` | The five stands on a thread | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/THREAD_STAND/](_NEW_AXES/2_TO_HOME/THREAD_STAND/README.md) |
| 56 | `LIFT` | The lift of a period | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/LIFT/](_NEW_AXES/2_TO_HOME/LIFT/README.md) |
| 57 | `ENERGY_STATE` | The state of a period's energy | 7 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/ENERGY_STATE/](_NEW_AXES/3_PART_ONLY/ENERGY_STATE/README.md) |
| 58 | `FAMILY_ENERGY_STATE` | Function by the state of its energy | 17 | computed | NEW, to write | 12 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/](_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/README.md) |
| 59 | `FAMILY_PERIOD_POLE` | Function of a period's energy by grow, release, even | 13 | computed | NEW, to home | 3 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/](_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/README.md) |
| 60 | `PERIOD_SIDE` | A period that helps or weighs | 2 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/](_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/README.md) |
| 61 | `GROUND` | The ground under a period's energy | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/GROUND/](_NEW_AXES/2_TO_HOME/GROUND/README.md) |
| 62 | `GROUND_DIRECTION` | Ground by grow or release | 10 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/](_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/README.md) |
| 63 | `CARRY_STATE` | The carry states of an energy | 8 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/CARRY_STATE/](_NEW_AXES/3_PART_ONLY/CARRY_STATE/README.md) |
| 64 | `NEED_STATE` | What the chart needs | 7 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/NEED_STATE/](_NEW_AXES/2_TO_HOME/NEED_STATE/README.md) |
| 65 | `BRIDGE` | The two bridging cases | 2 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/BRIDGE/](_NEW_AXES/2_TO_HOME/BRIDGE/README.md) |
| 66 | `STRENGTH_TEST_OUTCOME` | The outcomes of the strength score | 4 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/](_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/README.md) |
| 67 | `TEST_RESULT` | The result of one strength test | 3 | computed | NEW, to home | 3 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/TEST_RESULT/](_NEW_AXES/2_TO_HOME/TEST_RESULT/README.md) |
| 68 | `STRUCTURE_RULE` | The rule that named the structure | 9 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/](_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/README.md) |
| 69 | `BREAKER` | What breaks or strains a structure | 16 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/BREAKER/](_NEW_AXES/3_PART_ONLY/BREAKER/README.md) |
| 70 | `BREAKER_DETAIL` | The path that formed a structure | 12 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/](_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/README.md) |
| 71 | `STRUCTURE_STATE` | The state of a structure | 87 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/](_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/README.md) |
| 72 | `SHOWN` | Shown, rooted, hidden | 3 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/SHOWN/](_NEW_AXES/2_TO_HOME/SHOWN/README.md) |
| 73 | `SEEN_KIND` | Seen plainly or carried inside | 2 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/SEEN_KIND/](_NEW_AXES/3_PART_ONLY/SEEN_KIND/README.md) |
| 74 | `GATE_SET` | The gates a bond joins | 11 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/GATE_SET/](_NEW_AXES/3_PART_ONLY/GATE_SET/README.md) |
| 75 | `BOND_GATE_SET` | Bond by the gates it joins | 41 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/BOND_GATE_SET/](_NEW_AXES/2_TO_HOME/BOND_GATE_SET/README.md) |
| 76 | `YEAR_REACTION` | The reactions of a year | 14 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/YEAR_REACTION/](_NEW_AXES/2_TO_HOME/YEAR_REACTION/README.md) |
| 77 | `YEAR_REACTION_FAMILY` | Reaction by the function of the year's god | 22 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/](_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/README.md) |
| 78 | `YEAR_REACTION_FAMILY_STRENGTH` | Reaction by function and strength | 42 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/](_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/README.md) |
| 79 | `MEET_KIND` | Rare meetings of a year sign | 4 | computed | NEW, to home | 4 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/MEET_KIND/](_NEW_AXES/2_TO_HOME/MEET_KIND/README.md) |
| 80 | `TURN_KIND` | The three turning months of a year | 3 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/TURN_KIND/](_NEW_AXES/3_PART_ONLY/TURN_KIND/README.md) |
| 81 | `TURN_KIND_POLE` | Turning month by grow, release, even | 9 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/](_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/README.md) |
| 82 | `DOMAIN_STATE` | How a period touches a part of life | 4 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/DOMAIN_STATE/](_NEW_AXES/2_TO_HOME/DOMAIN_STATE/README.md) |
| 83 | `EVENT_KIND` | The six landings | 6 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/EVENT_KIND/](_NEW_AXES/2_TO_HOME/EVENT_KIND/README.md) |
| 84 | `EVENT_KIND_GATE` | Landing by the gate it lands on | 24 | computed | NEW, to home | 6 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/](_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/README.md) |
| 85 | `LANDING` | The lead landing of a period, or none | 25 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/LANDING/](_NEW_AXES/2_TO_HOME/LANDING/README.md) |
| 86 | `LEAD_KIND` | What leads a period | 12 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/LEAD_KIND/](_NEW_AXES/2_TO_HOME/LEAD_KIND/README.md) |
| 87 | `PILLAR_ECHO` | The reader's own day comes back | 2 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/PILLAR_ECHO/](_NEW_AXES/2_TO_HOME/PILLAR_ECHO/README.md) |
| 88 | `PERIOD_LEAD` | The lead of a period, in full | 37 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/PERIOD_LEAD/](_NEW_AXES/2_TO_HOME/PERIOD_LEAD/README.md) |
| 89 | `MARK` | The marks of a reader's calendar | 5 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/MARK/](_NEW_AXES/2_TO_HOME/MARK/README.md) |
| 90 | `STAR_DAY` | The stars of a passing day | 8 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/STAR_DAY/](_NEW_AXES/2_TO_HOME/STAR_DAY/README.md) |
| 91 | `DAY_SIGN` | The signs of a day's lead | 8 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/DAY_SIGN/](_NEW_AXES/2_TO_HOME/DAY_SIGN/README.md) |
| 92 | `TIE` | How two branches stand | 7 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/TIE/](_NEW_AXES/2_TO_HOME/TIE/README.md) |
| 93 | `FUNCTION_MEASURE` | The fifteen function measures | 15 | primitive | EXISTS | 2 |   | [FUNCTION_METRICS/](FUNCTION_METRICS/README.md) |
| 94 | `DAY_MEASURE` | The five day measures | 5 | primitive | NEW, to write | 5 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/DAY_MEASURE/](_NEW_AXES/1_TO_WRITE/DAY_MEASURE/README.md) |
| 95 | `PAIR_MEASURE` | The seven pair measures | 7 | pair | NEW, to write | 5 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/](_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/README.md) |
| 96 | `DOMAIN_MEASURE` | The three measures of a part of life | 3 | primitive | NEW, to write | 2 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/](_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/README.md) |
| 97 | `FUNCTION_MEASURE_BAND` | Function measure by band (and side, for a trait) | 75 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/README.md) |
| 98 | `DAY_MEASURE_BAND` | Day measure by band | 15 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/README.md) |
| 99 | `PAIR_MEASURE_BAND` | Pair measure by band | 21 | pair | NEW, to write | 1 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/README.md) |
| 100 | `DOMAIN_MEASURE_BAND` | Domain measure by band | 9 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/](_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/README.md) |
| 101 | `JIAZI` | The sixty signs | 60 | calendar | NEW, to write | 5 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/JIAZI/](_NEW_AXES/1_TO_WRITE/JIAZI/README.md) |
| 102 | `ANIMAL` | The twelve animals | 12 | calendar | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/ANIMAL/](_NEW_AXES/2_TO_HOME/ANIMAL/README.md) |
| 103 | `WORLD_YEAR` | The years with a world hexagram | 9 | calendar | NEW, to write | 5 | SPECIAL_FAMILY | [_NEW_AXES/1_TO_WRITE/WORLD_YEAR/](_NEW_AXES/1_TO_WRITE/WORLD_YEAR/README.md) |
| 104 | `SOLAR_TERM` | The twelve month-opening terms | 12 | calendar | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/SOLAR_TERM/](_NEW_AXES/3_PART_ONLY/SOLAR_TERM/README.md) |
| 105 | `PERIOD` | Day, month, year | 3 | calendar | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/PERIOD/](_NEW_AXES/2_TO_HOME/PERIOD/README.md) |
| 106 | `TIME_SPAN` | Chapter, decade, year, month, day | 5 | calendar | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/TIME_SPAN/](_NEW_AXES/2_TO_HOME/TIME_SPAN/README.md) |
| 107 | `STAR_ARRIVAL_PERIOD` | A star that arrives with a decade or a year | 2 | calendar | NEW, part or set | 0 | SPECIAL_FAMILY | [_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/](_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/README.md) |
| 108 | `LUNAR_SIDE` | Lunar New Year before or after 立春 | 2 | calendar | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/LUNAR_SIDE/](_NEW_AXES/2_TO_HOME/LUNAR_SIDE/README.md) |
| 109 | `ELEMENT_PAIR_UNORDERED` | Two Day Master elements, in either order | 15 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/](_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/README.md) |
| 110 | `PAIR_RELATION` | How one element stands to the other | 5 | pair | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/PAIR_RELATION/](_NEW_AXES/2_TO_HOME/PAIR_RELATION/README.md) |
| 111 | `COMPAT_ART` | The picture class of a pair | 11 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/COMPAT_ART/](_NEW_AXES/2_TO_HOME/COMPAT_ART/README.md) |
| 112 | `TENSE` | Tense | 3 | form | named, no folder | 0 |   | no card |
| 113 | `HEXAGRAM_LINE` | The six lines of a hexagram | 6 | form | named, no folder | 0 |   | no card |
| 114 | `WORLD_PART` | The ten parts of the world reading | 10 | form | named, no folder | 0 |   | no card |
| 115 | `PART` | The parts of one reading | 0 | form | named, no folder | 0 |   | no card |
| 116 | `TIER` | The three tiers | 3 | form | named, no folder | 0 |   | no card |
| 117 | `ALTERNATE` | Alternates a and b | 2 | alternate | named, no folder | 0 |   | no card |
| 118 | `TEMPLATED` | Written once | 1 | primitive | EXISTS | 75 | AXIS_CHANGED | [TEMPLATED/](TEMPLATED/README.md) |
| 119 | `CHART` | The whole chart | 1 | primitive | NEW, to home | 7 |   | [_NEW_AXES/2_TO_HOME/CHART/](_NEW_AXES/2_TO_HOME/CHART/README.md) |
| 120 | `PAIR` | The pair of charts | 1 | pair | NEW, to home | 2 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/PAIR/](_NEW_AXES/2_TO_HOME/PAIR/README.md) |
| 121 | `NONE` | No class | 0 | primitive | named, no folder | 12 |   | no card |
| 122 | `CODEX_ENTRY` | The entries of the Codex | 8 | primitive | NEW, to home | 3 | SPECIAL_FAMILY | [_NEW_AXES/2_TO_HOME/CODEX_ENTRY/](_NEW_AXES/2_TO_HOME/CODEX_ENTRY/README.md) |
| 123 | `STEM_BAND_PATTERN` | Day Master by condition by chart pattern | 150 | compound | OBSOLETE | 0 | AXIS_CHANGED | [STEM_BAND_PATTERN/](STEM_BAND_PATTERN/README.md) |
| 124 | `CHART_PATTERN` | The five chart patterns of the contract | 5 | primitive | OBSOLETE | 0 | AXIS_CHANGED | no card |
| 125 | `SCHEMA_LIFE_DOMAIN` | The four life domains of the contract | 4 | primitive | OBSOLETE | 0 | AXIS_CHANGED | no card |
| 126 | `SELF_REPORT_CHAPTER` | The five chapters of the Self-Report | 5 | primitive | OBSOLETE | 0 |   | no card |
| 127 | `SELF_REPORT_DOMAIN` | The five domains of the Self-Report | 5 | primitive | OBSOLETE | 0 |   | no card |
| 128 | `SELF_REPORT_CHAPTER_ELEMENT` | Self-Report chapter by element | 25 | compound | OBSOLETE | 0 |   | no card |
| 129 | `SELF_REPORT_DOMAIN_ELEMENT` | Self-Report domain by element | 25 | compound | OBSOLETE | 0 |   | no card |
| 130 | `DRAW_DECK` | The five decks of the Elemental Draw | 5 | primitive | OBSOLETE | 0 |   | no card |
| 131 | `ROLE_STATE` | The role states of the older lines | 8 | computed | OBSOLETE | 0 |   | no card |
| 132 | `PRESENCE` | The presence frames | 4 | computed | OBSOLETE | 0 |   | no card |
| 133 | `SEASON_JOB` | What the season's stem does | 6 | computed | OBSOLETE | 0 |   | no card |

## 5. Obsolete axes (11)

| Axis | Name | Count | Why | Card |
|---|---|---|---|---|
| `STEM_BAND_PATTERN` | Day Master by condition by chart pattern | 150 | REA_01 and REA_03 still name STEM·BAND·PATTERN ×150. The folder is held and empty, no pattern grain is left in code and nothing reads it (ruling 13). | [STEM_BAND_PATTERN/](STEM_BAND_PATTERN/README.md) |
| `CHART_PATTERN` | The five chart patterns of the contract | 5 | The contract file calls it tgPattern ×5. No content is keyed by it. It is not TG_PAIRING. | no card |
| `SCHEMA_LIFE_DOMAIN` | The four life domains of the contract | 4 | The contract file gives lifeDomain 4. The engine has DOMAIN 8. | no card |
| `SELF_REPORT_CHAPTER` | The five chapters of the Self-Report | 5 | Parked by ruling GD14: the Self-Report has no door. | no card |
| `SELF_REPORT_DOMAIN` | The five domains of the Self-Report | 5 | Parked by ruling GD14. | no card |
| `SELF_REPORT_CHAPTER_ELEMENT` | Self-Report chapter by element | 25 | Parked by ruling GD14. | no card |
| `SELF_REPORT_DOMAIN_ELEMENT` | Self-Report domain by element | 25 | Parked by ruling GD14. | no card |
| `DRAW_DECK` | The five decks of the Elemental Draw | 5 | Drawn only where the design switch is off. To be deleted on release. | no card |
| `ROLE_STATE` | The role states of the older lines | 8 | Used only by two templates that no page of the new design draws (ruling 23). | no card |
| `PRESENCE` | The presence frames | 4 | Empty in the station and read by nothing (ruling 23). | no card |
| `SEASON_JOB` | What the season's stem does | 6 | 18 units are written by this set and no resolver builds their keys. main run: 0 of 18 met. | no card |

## 6. The station folders (13)

The folders that hold station files, and the axes of the map each one holds.

| Folder | Its own axis | Finer classes held inside | Card |
|---|---|---|---|
| `ELEMENT/` | `ELEMENT` × 5 |   | [README.md](ELEMENT/README.md) |
| `STEM/` | `STEM` × 10 |   | [README.md](STEM/README.md) |
| `GOD/` | `GOD` × 10 | `GOD_DOMAIN_PERIOD_SIDE` × 60 | [README.md](GOD/README.md) |
| `FAMILY/` | `FAMILY` × 5 |   | [README.md](FAMILY/README.md) |
| `CONDITION/` | `CONDITION` × 3 | `REMEDY` × 2 | [README.md](CONDITION/README.md) |
| `TG_PATTERN/` | `TG_PAIRING` × 9 | `TG_PAIRING_DOMAIN` × 18 | [README.md](TG_PATTERN/README.md) |
| `STEM_BAND/` | `STEM_BAND` × 30 |   | [README.md](STEM_BAND/README.md) |
| `ELEMENT_GOD/` | `ELEMENT_GOD` × 50 | `ELEMENT_GOD_DIRECTION` × 100 | [README.md](ELEMENT_GOD/README.md) |
| `ELEMENT_PAIR/` | `ELEMENT_PAIR` × 25 | `ELEMENT_PAIR_CARRY_STATE` × 115 | [README.md](ELEMENT_PAIR/README.md) |
| `POSITION/` | `GOD_POSITION` × 70 | `GOD_POSITION_DOMAIN` × 160 | [README.md](POSITION/README.md) |
| `FUNCTION_METRICS/` | `FUNCTION_MEASURE` × 15 |   | [README.md](FUNCTION_METRICS/README.md) |
| `TEMPLATED/` | `TEMPLATED` × 1 |   | [README.md](TEMPLATED/README.md) |
| `STEM_BAND_PATTERN/` | `STEM_BAND_PATTERN` × 150 (obsolete) |   | [README.md](STEM_BAND_PATTERN/README.md) |
