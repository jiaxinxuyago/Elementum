# The axis catalogue in the station: every class, what exists and what is new

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

The map holds 133 axes. 122 are live and 11 are obsolete. 101 are new: the new design draws content keyed by them and the station never named them.

| State | What it means | Axes |
|---|---|---|
| EXISTS | The class has station files: a folder of its own, or a named place inside one. The card is in the `README.md` of that folder. | 14 |
| NEW, to write | A new class with content a ruling asks for that is not written. The work to plan. Section 1. | 11 |
| NEW, to home | A new class whose content is written and drawn. It needs a name and a home, and no writing. Section 2. | 76 |
| NEW, part or set | A part of a compound or a set of outcomes. It needs a name in the catalogue and nothing else. Section 3. | 14 |
| named, no folder | A form, the alternate or no axis at all. Not a class of archetypes, so it has no folder. Section 7 has a line for each. | 7 |
| OBSOLETE | No page of the new design reads it. Kept for reference. Section 5. | 11 |

A new axis with no folder has its card under `00_NEW_AXES/`, in one of three folders by what it still needs. A new axis whose content already sits in the files of a coarser folder has its card inside that folder's `README.md`, under "Classes held inside this folder".

## 1. New axes with content still to write (11)

| Axis | Count | Kind | Variables | What waits | Card |
|---|---|---|---|---|---|
| `GOD_DOMAIN_PERIOD_SIDE` God by part of life, helping or heavy | 60 | compound | 3 | `tpl_almanac · GOD · month_line` (planned, CBR-2 A): 60 of 60 units missing | [GOD/](GOD/README.md) |
| `FAMILY_ENERGY_STATE` Function by the state of its energy | 17 | computed | 12 | `tpl_almanac · ENERGY · day_portrait` (planned, UX7 A): 34 of 34 units missing<br>`tpl_almanac · ENERGY · month_portrait` (planned, UX7 A): 34 of 34 units missing | [00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/README.md) |
| `DAY_MEASURE` The five day measures | 5 | primitive | 5 | `MEASURES.day_ask` (planned, CBR-1 A): 5 of 5 units missing | [00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/README.md) |
| `PAIR_MEASURE` The seven pair measures | 7 | pair | 5 | `MEASURES.pair_ask` (planned, CBR-1 A): 7 of 7 units missing | [00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/README.md) |
| `DOMAIN_MEASURE` The three measures of a part of life | 3 | primitive | 2 | `MEASURES.domain_ask` (planned, CBR-1 A): 3 of 3 units missing | [00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/README.md) |
| `FUNCTION_MEASURE_BAND` Function measure by band (and side, for a trait) | 75 | computed | 1 | `MEASURES.function_line` (planned, CBR-1 A): 75 of 75 units missing | [00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/README.md) |
| `DAY_MEASURE_BAND` Day measure by band | 15 | computed | 1 | `MEASURES.day_line` (planned, CBR-1 A): 30 of 30 units missing | [00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/README.md) |
| `PAIR_MEASURE_BAND` Pair measure by band | 21 | pair | 1 | `MEASURES.pair_line` (planned, CBR-1 A): 21 of 21 units missing | [00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/README.md) |
| `DOMAIN_MEASURE_BAND` Domain measure by band | 9 | computed | 1 | `MEASURES.domain_line` (planned, CBR-1 A): 9 of 9 units missing | [00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/README.md) |
| `JIAZI` The sixty signs | 60 | calendar | 5 | `tpl_year · tease` (partial, ruling 24): 116 of 120 units missing<br>`tpl_year · title.animal` (partial, ruling 24): 57 of 60 units missing<br>`image.year_sign` (partial, ASR-3 A): 59 of 60 units missing<br>12 more variables are written again for each member of this class, one a year: see the card | [00_NEW_AXES/1_TO_WRITE/JIAZI/](00_NEW_AXES/1_TO_WRITE/JIAZI/README.md) |
| `WORLD_YEAR` The years with a world hexagram | 9 | calendar | 5 | `tpl_year · lived.world` (partial, ruling 24): 80 of 90 units missing<br>`tpl_year · lived.worldname` (partial, ruling 24): 8 of 9 units missing<br>`tpl_year · world` (partial, ruling 24): 70 of 90 units missing<br>`tpl_year · worldname` (partial, ruling 24): 7 of 9 units missing | [00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/README.md) |

## 2. New axes that are written and need only a name and a home (76)

| Axis | Count | Kind | Variables | Where the content lives today | Card |
|---|---|---|---|---|---|
| `POLARITY` Yang and yin | 2 | primitive | 2 | the icon set, code | [00_NEW_AXES/2_TO_HOME/POLARITY/](00_NEW_AXES/2_TO_HOME/POLARITY/README.md) |
| `BRANCH` The twelve branches | 12 | primitive | 1 | code | [00_NEW_AXES/2_TO_HOME/BRANCH/](00_NEW_AXES/2_TO_HOME/BRANCH/README.md) |
| `POLE` Grow, release, keep | 3 | primitive | 4 | `TEMPLATED/tpl_year.json`, code | [00_NEW_AXES/2_TO_HOME/POLE/](00_NEW_AXES/2_TO_HOME/POLE/README.md) |
| `DIRECTION` Grow or release | 2 | primitive | 1 | the icon set | [00_NEW_AXES/2_TO_HOME/DIRECTION/](00_NEW_AXES/2_TO_HOME/DIRECTION/README.md) |
| `VOLUME` How much of an energy | 5 | primitive | 1 | `TEMPLATED/tpl_now_line.json` | [00_NEW_AXES/2_TO_HOME/VOLUME/](00_NEW_AXES/2_TO_HOME/VOLUME/README.md) |
| `GATE` The four gates (life chapters) | 4 | primitive | 7 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json`, picture files, code, the engine (computed) | [00_NEW_AXES/2_TO_HOME/GATE/](00_NEW_AXES/2_TO_HOME/GATE/README.md) |
| `DOMAIN` The eight parts of life | 8 | primitive | 12 | `TEMPLATED/tpl_domains.json`, `TEMPLATED/tpl_year.json`, the engine (computed), the icon set, picture files, code | [00_NEW_AXES/2_TO_HOME/DOMAIN/](00_NEW_AXES/2_TO_HOME/DOMAIN/README.md) |
| `STAR` The nineteen stars | 19 | primitive | 8 | `TEMPLATED/tpl_stars.json`, `TEMPLATED/tpl_year.json`, code | [00_NEW_AXES/2_TO_HOME/STAR/](00_NEW_AXES/2_TO_HOME/STAR/README.md) |
| `STAR_KIND` Helping and testing stars | 2 | primitive | 1 | `TEMPLATED/tpl_stars.json` | [00_NEW_AXES/2_TO_HOME/STAR_KIND/](00_NEW_AXES/2_TO_HOME/STAR_KIND/README.md) |
| `STAR_FAMILY` The painting families of the stars | 8 | primitive | 1 | picture files | [00_NEW_AXES/2_TO_HOME/STAR_FAMILY/](00_NEW_AXES/2_TO_HOME/STAR_FAMILY/README.md) |
| `STRUCTURE` The eleven structures | 11 | primitive | 2 | `TEMPLATED/tpl_depth.json`, code | [00_NEW_AXES/2_TO_HOME/STRUCTURE/](00_NEW_AXES/2_TO_HOME/STRUCTURE/README.md) |
| `STRUCTURE_STATUS` Formed, strained, broken | 3 | primitive | 1 | code | [00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/README.md) |
| `BOND` The bonds between branches | 6 | primitive | 2 | code | [00_NEW_AXES/2_TO_HOME/BOND/](00_NEW_AXES/2_TO_HOME/BOND/README.md) |
| `LIFE_STAGE` The twelve life stages | 12 | primitive | 1 | code | [00_NEW_AXES/2_TO_HOME/LIFE_STAGE/](00_NEW_AXES/2_TO_HOME/LIFE_STAGE/README.md) |
| `HEXAGRAM` The sixty-four hexagrams | 64 | computed | 4 | `TEMPLATED/tpl_year.json`, the engine (computed), code | [00_NEW_AXES/2_TO_HOME/HEXAGRAM/](00_NEW_AXES/2_TO_HOME/HEXAGRAM/README.md) |
| `ELEMENT_PAIR_OTHER` Two different elements, in order | 20 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/README.md) |
| `ELEMENT_GOD_DIRECTION` God by Day Master element, to grow or to release | 100 | compound | 2 | `ELEMENT_GOD/*.json` | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| `ELEMENT_PAIR_CARRY_STATE` Element pair by carry state | 115 | compound | 2 | `ELEMENT_PAIR/*.json` | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| `STEM_ELEMENT` Day Master by energy element | 50 | compound | 1 | picture files | [00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/](00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/README.md) |
| `ELEMENT_POLARITY` Element by polarity | 10 | compound | 1 | picture files | [00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/](00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/README.md) |
| `STEM_MONTH` Day Master by birth month | 120 | compound | 2 | `TEMPLATED/tpl_depth.json`, the engine (computed) | [00_NEW_AXES/2_TO_HOME/STEM_MONTH/](00_NEW_AXES/2_TO_HOME/STEM_MONTH/README.md) |
| `GOD_DOMAIN` God by the part of life it rules | 30 | compound | 3 | `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/](00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/README.md) |
| `GOD_POSITION_DOMAIN` Seat by the part of life it rules | 160 | compound | 1 | `POSITION/*.json` | [POSITION/](POSITION/README.md) |
| `TG_PAIRING_DOMAIN` Pairing by the part of life it touches | 18 | compound | 1 | `TG_PATTERN/*.json` | [TG_PATTERN/](TG_PATTERN/README.md) |
| `STAR_GATE` Star by the gate it sits in | 68 | compound | 1 | `TEMPLATED/tpl_stars.json` | [00_NEW_AXES/2_TO_HOME/STAR_GATE/](00_NEW_AXES/2_TO_HOME/STAR_GATE/README.md) |
| `GOD_SHOWN` God by how it shows | 30 | compound | 1 | `TEMPLATED/tpl_depth.json` | [00_NEW_AXES/2_TO_HOME/GOD_SHOWN/](00_NEW_AXES/2_TO_HOME/GOD_SHOWN/README.md) |
| `GOD_SEEN_KIND` God seen plainly or carried inside | 20 | compound | 1 | `TEMPLATED/tpl_depth.json` | [00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/](00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/README.md) |
| `DOMAIN_GATE` Part of life by a gate with no seat for it | 21 | compound | 1 | `TEMPLATED/tpl_domains.json` | [00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/](00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/README.md) |
| `FAMILY_VOLUME` Function by amount | 25 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/](00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/README.md) |
| `FAMILY_LEVEL_BAND` Function by low, middle, high | 15 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/](00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/README.md) |
| `FAMILY_POLE` Function by grow, release, keep | 15 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_POLE/](00_NEW_AXES/2_TO_HOME/FAMILY_POLE/README.md) |
| `FAMILY_BRIDGE` Function by a bridging case | 10 | compound | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/](00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/README.md) |
| `FAMILY_DIRECTION` Function by grow or release | 10 | compound | 3 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/README.md) |
| `FAMILY_GATE_DIRECTION` Function by gate, to grow or to release | 40 | compound | 1 | `TEMPLATED/tpl_chapters.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/README.md) |
| `FAMILY_DOMAIN_DIRECTION` Function by part of life, to grow or to release | 80 | compound | 2 | `TEMPLATED/tpl_chapters.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/README.md) |
| `CONDITION_FAMILY` Condition by function (not the core) | 12 | compound | 1 | `TEMPLATED/tpl_now_line.json` | [00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/](00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/README.md) |
| `LEVEL` The five levels of a measure | 5 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/LEVEL/](00_NEW_AXES/2_TO_HOME/LEVEL/README.md) |
| `THREAD_STAND` The five stands on a thread | 5 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/THREAD_STAND/](00_NEW_AXES/2_TO_HOME/THREAD_STAND/README.md) |
| `LIFT` The lift of a period | 5 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/LIFT/](00_NEW_AXES/2_TO_HOME/LIFT/README.md) |
| `FAMILY_PERIOD_POLE` Function of a period's energy by grow, release, even | 13 | computed | 3 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/](00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/README.md) |
| `GROUND` The ground under a period's energy | 5 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [00_NEW_AXES/2_TO_HOME/GROUND/](00_NEW_AXES/2_TO_HOME/GROUND/README.md) |
| `GROUND_DIRECTION` Ground by grow or release | 10 | computed | 1 | `TEMPLATED/tpl_chapters.json` | [00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/](00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/README.md) |
| `NEED_STATE` What the chart needs | 7 | computed | 1 | `TEMPLATED/tpl_type.json` | [00_NEW_AXES/2_TO_HOME/NEED_STATE/](00_NEW_AXES/2_TO_HOME/NEED_STATE/README.md) |
| `BRIDGE` The two bridging cases | 2 | computed | 1 | `TEMPLATED/tpl_ladder.json` | [00_NEW_AXES/2_TO_HOME/BRIDGE/](00_NEW_AXES/2_TO_HOME/BRIDGE/README.md) |
| `STRENGTH_TEST_OUTCOME` The outcomes of the strength score | 4 | computed | 1 | `TEMPLATED/tpl_codex_tests.json` | [00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/](00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/README.md) |
| `TEST_RESULT` The result of one strength test | 3 | computed | 3 | `TEMPLATED/tpl_codex_tests.json` | [00_NEW_AXES/2_TO_HOME/TEST_RESULT/](00_NEW_AXES/2_TO_HOME/TEST_RESULT/README.md) |
| `STRUCTURE_RULE` The rule that named the structure | 9 | computed | 1 | `TEMPLATED/tpl_depth.json` | [00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/](00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/README.md) |
| `STRUCTURE_STATE` The state of a structure | 87 | computed | 1 | `TEMPLATED/tpl_depth.json` | [00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/README.md) |
| `SHOWN` Shown, rooted, hidden | 3 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/SHOWN/](00_NEW_AXES/2_TO_HOME/SHOWN/README.md) |
| `BOND_GATE_SET` Bond by the gates it joins | 41 | computed | 1 | `TEMPLATED/tpl_depth.json` | [00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/](00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/README.md) |
| `YEAR_REACTION` The reactions of a year | 14 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION/README.md) |
| `YEAR_REACTION_FAMILY` Reaction by the function of the year's god | 22 | computed | 2 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/README.md) |
| `YEAR_REACTION_FAMILY_STRENGTH` Reaction by function and strength | 42 | computed | 2 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/README.md) |
| `MEET_KIND` Rare meetings of a year sign | 4 | computed | 4 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/MEET_KIND/](00_NEW_AXES/2_TO_HOME/MEET_KIND/README.md) |
| `TURN_KIND_POLE` Turning month by grow, release, even | 9 | computed | 2 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/](00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/README.md) |
| `DOMAIN_STATE` How a period touches a part of life | 4 | computed | 1 | code | [00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/](00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/README.md) |
| `EVENT_KIND` The six landings | 6 | computed | 2 | code | [00_NEW_AXES/2_TO_HOME/EVENT_KIND/](00_NEW_AXES/2_TO_HOME/EVENT_KIND/README.md) |
| `EVENT_KIND_GATE` Landing by the gate it lands on | 24 | computed | 6 | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json`, `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/README.md) |
| `LANDING` The lead landing of a period, or none | 25 | computed | 2 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/LANDING/](00_NEW_AXES/2_TO_HOME/LANDING/README.md) |
| `LEAD_KIND` What leads a period | 12 | computed | 1 | the engine (computed) | [00_NEW_AXES/2_TO_HOME/LEAD_KIND/](00_NEW_AXES/2_TO_HOME/LEAD_KIND/README.md) |
| `PILLAR_ECHO` The reader's own day comes back | 2 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/](00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/README.md) |
| `PERIOD_LEAD` The lead of a period, in full | 37 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/](00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/README.md) |
| `MARK` The marks of a reader's calendar | 5 | computed | 2 | `TEMPLATED/tpl_almanac.json` | [00_NEW_AXES/2_TO_HOME/MARK/](00_NEW_AXES/2_TO_HOME/MARK/README.md) |
| `STAR_DAY` The stars of a passing day | 8 | computed | 1 | `TEMPLATED/tpl_almanac.json` | [00_NEW_AXES/2_TO_HOME/STAR_DAY/](00_NEW_AXES/2_TO_HOME/STAR_DAY/README.md) |
| `DAY_SIGN` The signs of a day's lead | 8 | computed | 1 | the icon set | [00_NEW_AXES/2_TO_HOME/DAY_SIGN/](00_NEW_AXES/2_TO_HOME/DAY_SIGN/README.md) |
| `TIE` How two branches stand | 7 | pair | 1 | code | [00_NEW_AXES/2_TO_HOME/TIE/](00_NEW_AXES/2_TO_HOME/TIE/README.md) |
| `ANIMAL` The twelve animals | 12 | calendar | 1 | code | [00_NEW_AXES/2_TO_HOME/ANIMAL/](00_NEW_AXES/2_TO_HOME/ANIMAL/README.md) |
| `PERIOD` Day, month, year | 3 | calendar | 2 | the engine (computed) | [00_NEW_AXES/2_TO_HOME/PERIOD/](00_NEW_AXES/2_TO_HOME/PERIOD/README.md) |
| `TIME_SPAN` Chapter, decade, year, month, day | 5 | calendar | 1 | the engine (computed) | [00_NEW_AXES/2_TO_HOME/TIME_SPAN/](00_NEW_AXES/2_TO_HOME/TIME_SPAN/README.md) |
| `LUNAR_SIDE` Lunar New Year before or after 立春 | 2 | calendar | 2 | `TEMPLATED/tpl_year.json` | [00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/](00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/README.md) |
| `ELEMENT_PAIR_UNORDERED` Two Day Master elements, in either order | 15 | pair | 1 | `TEMPLATED/tpl_compat.json` | [00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/README.md) |
| `PAIR_RELATION` How one element stands to the other | 5 | pair | 2 | `TEMPLATED/tpl_compat.json`, code | [00_NEW_AXES/2_TO_HOME/PAIR_RELATION/](00_NEW_AXES/2_TO_HOME/PAIR_RELATION/README.md) |
| `COMPAT_ART` The picture class of a pair | 11 | pair | 1 | picture files | [00_NEW_AXES/2_TO_HOME/COMPAT_ART/](00_NEW_AXES/2_TO_HOME/COMPAT_ART/README.md) |
| `CHART` The whole chart | 1 | primitive | 7 | the engine (computed), code | [00_NEW_AXES/2_TO_HOME/CHART/](00_NEW_AXES/2_TO_HOME/CHART/README.md) |
| `PAIR` The pair of charts | 1 | pair | 2 | the engine (computed) | [00_NEW_AXES/2_TO_HOME/PAIR/](00_NEW_AXES/2_TO_HOME/PAIR/README.md) |
| `CODEX_ENTRY` The entries of the Codex | 8 | primitive | 3 | code | [00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/](00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/README.md) |

## 3. New axes that are parts or sets (14)

| Axis | Count | Kind | Part of | Card |
|---|---|---|---|---|
| `STRENGTH` Strong or weak | 2 | primitive | `YEAR_REACTION_FAMILY_STRENGTH` | [00_NEW_AXES/3_PART_ONLY/STRENGTH/](00_NEW_AXES/3_PART_ONLY/STRENGTH/README.md) |
| `ROLE` The role of an energy | 5 | primitive | a set of outcomes | [00_NEW_AXES/3_PART_ONLY/ROLE/](00_NEW_AXES/3_PART_ONLY/ROLE/README.md) |
| `TRIGRAM` The eight trigrams | 8 | primitive | a set of outcomes | [00_NEW_AXES/3_PART_ONLY/TRIGRAM/](00_NEW_AXES/3_PART_ONLY/TRIGRAM/README.md) |
| `LEVEL_BAND` Low, middle, high | 3 | computed | `FAMILY_LEVEL_BAND`, `FUNCTION_MEASURE_BAND`, `DAY_MEASURE_BAND`, `PAIR_MEASURE_BAND`, `DOMAIN_MEASURE_BAND` | [00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/](00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/README.md) |
| `ENERGY_STATE` The state of a period's energy | 7 | computed | `FAMILY_ENERGY_STATE` | [00_NEW_AXES/3_PART_ONLY/ENERGY_STATE/](00_NEW_AXES/3_PART_ONLY/ENERGY_STATE/README.md) |
| `PERIOD_SIDE` A period that helps or weighs | 2 | computed | `GOD_DOMAIN_PERIOD_SIDE` | [00_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/](00_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/README.md) |
| `CARRY_STATE` The carry states of an energy | 8 | computed | `ELEMENT_PAIR_CARRY_STATE` | [00_NEW_AXES/3_PART_ONLY/CARRY_STATE/](00_NEW_AXES/3_PART_ONLY/CARRY_STATE/README.md) |
| `BREAKER` What breaks or strains a structure | 16 | computed | `STRUCTURE_STATE` | [00_NEW_AXES/3_PART_ONLY/BREAKER/](00_NEW_AXES/3_PART_ONLY/BREAKER/README.md) |
| `BREAKER_DETAIL` The path that formed a structure | 12 | computed | `STRUCTURE_STATE` | [00_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/](00_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/README.md) |
| `SEEN_KIND` Seen plainly or carried inside | 2 | computed | `GOD_SEEN_KIND` | [00_NEW_AXES/3_PART_ONLY/SEEN_KIND/](00_NEW_AXES/3_PART_ONLY/SEEN_KIND/README.md) |
| `GATE_SET` The gates a bond joins | 11 | computed | `BOND_GATE_SET` | [00_NEW_AXES/3_PART_ONLY/GATE_SET/](00_NEW_AXES/3_PART_ONLY/GATE_SET/README.md) |
| `TURN_KIND` The three turning months of a year | 3 | computed | `TURN_KIND_POLE` | [00_NEW_AXES/3_PART_ONLY/TURN_KIND/](00_NEW_AXES/3_PART_ONLY/TURN_KIND/README.md) |
| `SOLAR_TERM` The twelve month-opening terms | 12 | calendar | a set of outcomes | [00_NEW_AXES/3_PART_ONLY/SOLAR_TERM/](00_NEW_AXES/3_PART_ONLY/SOLAR_TERM/README.md) |
| `STAR_ARRIVAL_PERIOD` A star that arrives with a decade or a year | 2 | calendar | a set of outcomes | [00_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/](00_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/README.md) |

## 4. Every axis in taxonomy order (133)

| # | Axis | Name | Count | Kind | State | Variables | Other flags | Folder and card |
|---|---|---|---|---|---|---|---|---|
| 1 | `ELEMENT` | The five elements | 5 | primitive | EXISTS | 14 |   | [ELEMENT/](ELEMENT/README.md) |
| 2 | `POLARITY` | Yang and yin | 2 | primitive | NEW, to home | 2 |   | [00_NEW_AXES/2_TO_HOME/POLARITY/](00_NEW_AXES/2_TO_HOME/POLARITY/README.md) |
| 3 | `STEM` | The ten Day Masters | 10 | primitive | EXISTS | 17 |   | [STEM/](STEM/README.md) |
| 4 | `BRANCH` | The twelve branches | 12 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/BRANCH/](00_NEW_AXES/2_TO_HOME/BRANCH/README.md) |
| 5 | `GOD` | The ten gods | 10 | primitive | EXISTS | 6 |   | [GOD/](GOD/README.md) |
| 6 | `FAMILY` | Function (the five families of the ten gods) | 5 | primitive | EXISTS | 14 | AXIS_CHANGED | [FAMILY/](FAMILY/README.md) |
| 7 | `CONDITION` | The condition of the Day Master | 3 | primitive | EXISTS | 10 | AXIS_CHANGED | [CONDITION/](CONDITION/README.md) |
| 8 | `REMEDY` | The remedy | 2 | primitive | EXISTS, held in CONDITION | 2 | AXIS_CHANGED | [CONDITION/](CONDITION/README.md) |
| 9 | `STRENGTH` | Strong or weak | 2 | primitive | NEW, part or set | 0 |   | [00_NEW_AXES/3_PART_ONLY/STRENGTH/](00_NEW_AXES/3_PART_ONLY/STRENGTH/README.md) |
| 10 | `POLE` | Grow, release, keep | 3 | primitive | NEW, to home | 4 |   | [00_NEW_AXES/2_TO_HOME/POLE/](00_NEW_AXES/2_TO_HOME/POLE/README.md) |
| 11 | `DIRECTION` | Grow or release | 2 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/DIRECTION/](00_NEW_AXES/2_TO_HOME/DIRECTION/README.md) |
| 12 | `ROLE` | The role of an energy | 5 | primitive | NEW, part or set | 0 |   | [00_NEW_AXES/3_PART_ONLY/ROLE/](00_NEW_AXES/3_PART_ONLY/ROLE/README.md) |
| 13 | `VOLUME` | How much of an energy | 5 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/VOLUME/](00_NEW_AXES/2_TO_HOME/VOLUME/README.md) |
| 14 | `POSITION` | The seven seats | 7 | primitive | EXISTS, held in POSITION | 1 |   | [POSITION/](POSITION/README.md) |
| 15 | `GATE` | The four gates (life chapters) | 4 | primitive | NEW, to home | 7 |   | [00_NEW_AXES/2_TO_HOME/GATE/](00_NEW_AXES/2_TO_HOME/GATE/README.md) |
| 16 | `DOMAIN` | The eight parts of life | 8 | primitive | NEW, to home | 12 | AXIS_CHANGED | [00_NEW_AXES/2_TO_HOME/DOMAIN/](00_NEW_AXES/2_TO_HOME/DOMAIN/README.md) |
| 17 | `STAR` | The nineteen stars | 19 | primitive | NEW, to home | 8 |   | [00_NEW_AXES/2_TO_HOME/STAR/](00_NEW_AXES/2_TO_HOME/STAR/README.md) |
| 18 | `STAR_KIND` | Helping and testing stars | 2 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/STAR_KIND/](00_NEW_AXES/2_TO_HOME/STAR_KIND/README.md) |
| 19 | `STAR_FAMILY` | The painting families of the stars | 8 | primitive | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/STAR_FAMILY/](00_NEW_AXES/2_TO_HOME/STAR_FAMILY/README.md) |
| 20 | `STRUCTURE` | The eleven structures | 11 | primitive | NEW, to home | 2 |   | [00_NEW_AXES/2_TO_HOME/STRUCTURE/](00_NEW_AXES/2_TO_HOME/STRUCTURE/README.md) |
| 21 | `STRUCTURE_STATUS` | Formed, strained, broken | 3 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/README.md) |
| 22 | `BOND` | The bonds between branches | 6 | primitive | NEW, to home | 2 |   | [00_NEW_AXES/2_TO_HOME/BOND/](00_NEW_AXES/2_TO_HOME/BOND/README.md) |
| 23 | `TG_PAIRING` | The nine pairings of gods | 9 | primitive | EXISTS | 4 | AXIS_CHANGED | [TG_PATTERN/](TG_PATTERN/README.md) |
| 24 | `LIFE_STAGE` | The twelve life stages | 12 | primitive | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/LIFE_STAGE/](00_NEW_AXES/2_TO_HOME/LIFE_STAGE/README.md) |
| 25 | `TRIGRAM` | The eight trigrams | 8 | primitive | NEW, part or set | 0 |   | [00_NEW_AXES/3_PART_ONLY/TRIGRAM/](00_NEW_AXES/3_PART_ONLY/TRIGRAM/README.md) |
| 26 | `HEXAGRAM` | The sixty-four hexagrams | 64 | computed | NEW, to home | 4 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/HEXAGRAM/](00_NEW_AXES/2_TO_HOME/HEXAGRAM/README.md) |
| 27 | `STEM_BAND` | Day Master by condition | 30 | compound | EXISTS | 1 |   | [STEM_BAND/](STEM_BAND/README.md) |
| 28 | `ELEMENT_GOD` | God by the Day Master's element | 50 | compound | EXISTS | 2 |   | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| 29 | `ELEMENT_PAIR` | Day Master element by energy element | 25 | compound | EXISTS | 8 |   | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| 30 | `GOD_POSITION` | God by seat | 70 | compound | EXISTS | 3 | AXIS_CHANGED | [POSITION/](POSITION/README.md) |
| 31 | `ELEMENT_PAIR_OTHER` | Two different elements, in order | 20 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/README.md) |
| 32 | `ELEMENT_GOD_DIRECTION` | God by Day Master element, to grow or to release | 100 | compound | NEW, to home, held in ELEMENT_GOD | 2 |   | [ELEMENT_GOD/](ELEMENT_GOD/README.md) |
| 33 | `ELEMENT_PAIR_CARRY_STATE` | Element pair by carry state | 115 | compound | NEW, to home, held in ELEMENT_PAIR | 2 | SPECIAL_FAMILY | [ELEMENT_PAIR/](ELEMENT_PAIR/README.md) |
| 34 | `STEM_ELEMENT` | Day Master by energy element | 50 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/](00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/README.md) |
| 35 | `ELEMENT_POLARITY` | Element by polarity | 10 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/](00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/README.md) |
| 36 | `STEM_MONTH` | Day Master by birth month | 120 | compound | NEW, to home | 2 |   | [00_NEW_AXES/2_TO_HOME/STEM_MONTH/](00_NEW_AXES/2_TO_HOME/STEM_MONTH/README.md) |
| 37 | `GOD_DOMAIN` | God by the part of life it rules | 30 | compound | NEW, to home | 3 |   | [00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/](00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/README.md) |
| 38 | `GOD_DOMAIN_PERIOD_SIDE` | God by part of life, helping or heavy | 60 | compound | NEW, to write, held in GOD | 3 | SPECIAL_FAMILY | [GOD/](GOD/README.md) |
| 39 | `GOD_POSITION_DOMAIN` | Seat by the part of life it rules | 160 | compound | NEW, to home, held in POSITION | 1 |   | [POSITION/](POSITION/README.md) |
| 40 | `TG_PAIRING_DOMAIN` | Pairing by the part of life it touches | 18 | compound | NEW, to home, held in TG_PATTERN | 1 |   | [TG_PATTERN/](TG_PATTERN/README.md) |
| 41 | `STAR_GATE` | Star by the gate it sits in | 68 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/STAR_GATE/](00_NEW_AXES/2_TO_HOME/STAR_GATE/README.md) |
| 42 | `GOD_SHOWN` | God by how it shows | 30 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/GOD_SHOWN/](00_NEW_AXES/2_TO_HOME/GOD_SHOWN/README.md) |
| 43 | `GOD_SEEN_KIND` | God seen plainly or carried inside | 20 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/](00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/README.md) |
| 44 | `DOMAIN_GATE` | Part of life by a gate with no seat for it | 21 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/](00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/README.md) |
| 45 | `FAMILY_VOLUME` | Function by amount | 25 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/](00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/README.md) |
| 46 | `FAMILY_LEVEL_BAND` | Function by low, middle, high | 15 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/](00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/README.md) |
| 47 | `FAMILY_POLE` | Function by grow, release, keep | 15 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/FAMILY_POLE/](00_NEW_AXES/2_TO_HOME/FAMILY_POLE/README.md) |
| 48 | `FAMILY_BRIDGE` | Function by a bridging case | 10 | compound | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/](00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/README.md) |
| 49 | `FAMILY_DIRECTION` | Function by grow or release | 10 | compound | NEW, to home | 3 |   | [00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/README.md) |
| 50 | `FAMILY_GATE_DIRECTION` | Function by gate, to grow or to release | 40 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/README.md) |
| 51 | `FAMILY_DOMAIN_DIRECTION` | Function by part of life, to grow or to release | 80 | compound | NEW, to home | 2 |   | [00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/](00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/README.md) |
| 52 | `CONDITION_FAMILY` | Condition by function (not the core) | 12 | compound | NEW, to home | 1 |   | [00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/](00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/README.md) |
| 53 | `LEVEL` | The five levels of a measure | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/LEVEL/](00_NEW_AXES/2_TO_HOME/LEVEL/README.md) |
| 54 | `LEVEL_BAND` | Low, middle, high | 3 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/](00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/README.md) |
| 55 | `THREAD_STAND` | The five stands on a thread | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/THREAD_STAND/](00_NEW_AXES/2_TO_HOME/THREAD_STAND/README.md) |
| 56 | `LIFT` | The lift of a period | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/LIFT/](00_NEW_AXES/2_TO_HOME/LIFT/README.md) |
| 57 | `ENERGY_STATE` | The state of a period's energy | 7 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/ENERGY_STATE/](00_NEW_AXES/3_PART_ONLY/ENERGY_STATE/README.md) |
| 58 | `FAMILY_ENERGY_STATE` | Function by the state of its energy | 17 | computed | NEW, to write | 12 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/README.md) |
| 59 | `FAMILY_PERIOD_POLE` | Function of a period's energy by grow, release, even | 13 | computed | NEW, to home | 3 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/](00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/README.md) |
| 60 | `PERIOD_SIDE` | A period that helps or weighs | 2 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/](00_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/README.md) |
| 61 | `GROUND` | The ground under a period's energy | 5 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/GROUND/](00_NEW_AXES/2_TO_HOME/GROUND/README.md) |
| 62 | `GROUND_DIRECTION` | Ground by grow or release | 10 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/](00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/README.md) |
| 63 | `CARRY_STATE` | The carry states of an energy | 8 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/CARRY_STATE/](00_NEW_AXES/3_PART_ONLY/CARRY_STATE/README.md) |
| 64 | `NEED_STATE` | What the chart needs | 7 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/NEED_STATE/](00_NEW_AXES/2_TO_HOME/NEED_STATE/README.md) |
| 65 | `BRIDGE` | The two bridging cases | 2 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/BRIDGE/](00_NEW_AXES/2_TO_HOME/BRIDGE/README.md) |
| 66 | `STRENGTH_TEST_OUTCOME` | The outcomes of the strength score | 4 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/](00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/README.md) |
| 67 | `TEST_RESULT` | The result of one strength test | 3 | computed | NEW, to home | 3 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/TEST_RESULT/](00_NEW_AXES/2_TO_HOME/TEST_RESULT/README.md) |
| 68 | `STRUCTURE_RULE` | The rule that named the structure | 9 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/](00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/README.md) |
| 69 | `BREAKER` | What breaks or strains a structure | 16 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/BREAKER/](00_NEW_AXES/3_PART_ONLY/BREAKER/README.md) |
| 70 | `BREAKER_DETAIL` | The path that formed a structure | 12 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/](00_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/README.md) |
| 71 | `STRUCTURE_STATE` | The state of a structure | 87 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/README.md) |
| 72 | `SHOWN` | Shown, rooted, hidden | 3 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/SHOWN/](00_NEW_AXES/2_TO_HOME/SHOWN/README.md) |
| 73 | `SEEN_KIND` | Seen plainly or carried inside | 2 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/SEEN_KIND/](00_NEW_AXES/3_PART_ONLY/SEEN_KIND/README.md) |
| 74 | `GATE_SET` | The gates a bond joins | 11 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/GATE_SET/](00_NEW_AXES/3_PART_ONLY/GATE_SET/README.md) |
| 75 | `BOND_GATE_SET` | Bond by the gates it joins | 41 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/](00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/README.md) |
| 76 | `YEAR_REACTION` | The reactions of a year | 14 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION/README.md) |
| 77 | `YEAR_REACTION_FAMILY` | Reaction by the function of the year's god | 22 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/README.md) |
| 78 | `YEAR_REACTION_FAMILY_STRENGTH` | Reaction by function and strength | 42 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/README.md) |
| 79 | `MEET_KIND` | Rare meetings of a year sign | 4 | computed | NEW, to home | 4 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/MEET_KIND/](00_NEW_AXES/2_TO_HOME/MEET_KIND/README.md) |
| 80 | `TURN_KIND` | The three turning months of a year | 3 | computed | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/TURN_KIND/](00_NEW_AXES/3_PART_ONLY/TURN_KIND/README.md) |
| 81 | `TURN_KIND_POLE` | Turning month by grow, release, even | 9 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/](00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/README.md) |
| 82 | `DOMAIN_STATE` | How a period touches a part of life | 4 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/](00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/README.md) |
| 83 | `EVENT_KIND` | The six landings | 6 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/EVENT_KIND/](00_NEW_AXES/2_TO_HOME/EVENT_KIND/README.md) |
| 84 | `EVENT_KIND_GATE` | Landing by the gate it lands on | 24 | computed | NEW, to home | 6 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/README.md) |
| 85 | `LANDING` | The lead landing of a period, or none | 25 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/LANDING/](00_NEW_AXES/2_TO_HOME/LANDING/README.md) |
| 86 | `LEAD_KIND` | What leads a period | 12 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/LEAD_KIND/](00_NEW_AXES/2_TO_HOME/LEAD_KIND/README.md) |
| 87 | `PILLAR_ECHO` | The reader's own day comes back | 2 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/](00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/README.md) |
| 88 | `PERIOD_LEAD` | The lead of a period, in full | 37 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/](00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/README.md) |
| 89 | `MARK` | The marks of a reader's calendar | 5 | computed | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/MARK/](00_NEW_AXES/2_TO_HOME/MARK/README.md) |
| 90 | `STAR_DAY` | The stars of a passing day | 8 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/STAR_DAY/](00_NEW_AXES/2_TO_HOME/STAR_DAY/README.md) |
| 91 | `DAY_SIGN` | The signs of a day's lead | 8 | computed | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/DAY_SIGN/](00_NEW_AXES/2_TO_HOME/DAY_SIGN/README.md) |
| 92 | `TIE` | How two branches stand | 7 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/TIE/](00_NEW_AXES/2_TO_HOME/TIE/README.md) |
| 93 | `FUNCTION_MEASURE` | The fifteen function measures | 15 | primitive | EXISTS | 2 |   | [FUNCTION_METRICS/](FUNCTION_METRICS/README.md) |
| 94 | `DAY_MEASURE` | The five day measures | 5 | primitive | NEW, to write | 5 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/README.md) |
| 95 | `PAIR_MEASURE` | The seven pair measures | 7 | pair | NEW, to write | 5 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/README.md) |
| 96 | `DOMAIN_MEASURE` | The three measures of a part of life | 3 | primitive | NEW, to write | 2 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/README.md) |
| 97 | `FUNCTION_MEASURE_BAND` | Function measure by band (and side, for a trait) | 75 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/README.md) |
| 98 | `DAY_MEASURE_BAND` | Day measure by band | 15 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/README.md) |
| 99 | `PAIR_MEASURE_BAND` | Pair measure by band | 21 | pair | NEW, to write | 1 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/README.md) |
| 100 | `DOMAIN_MEASURE_BAND` | Domain measure by band | 9 | computed | NEW, to write | 1 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/README.md) |
| 101 | `JIAZI` | The sixty signs | 60 | calendar | NEW, to write | 5 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/JIAZI/](00_NEW_AXES/1_TO_WRITE/JIAZI/README.md) |
| 102 | `ANIMAL` | The twelve animals | 12 | calendar | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/ANIMAL/](00_NEW_AXES/2_TO_HOME/ANIMAL/README.md) |
| 103 | `WORLD_YEAR` | The years with a world hexagram | 9 | calendar | NEW, to write | 5 | SPECIAL_FAMILY | [00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/README.md) |
| 104 | `SOLAR_TERM` | The twelve month-opening terms | 12 | calendar | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/SOLAR_TERM/](00_NEW_AXES/3_PART_ONLY/SOLAR_TERM/README.md) |
| 105 | `PERIOD` | Day, month, year | 3 | calendar | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/PERIOD/](00_NEW_AXES/2_TO_HOME/PERIOD/README.md) |
| 106 | `TIME_SPAN` | Chapter, decade, year, month, day | 5 | calendar | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/TIME_SPAN/](00_NEW_AXES/2_TO_HOME/TIME_SPAN/README.md) |
| 107 | `STAR_ARRIVAL_PERIOD` | A star that arrives with a decade or a year | 2 | calendar | NEW, part or set | 0 | SPECIAL_FAMILY | [00_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/](00_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/README.md) |
| 108 | `LUNAR_SIDE` | Lunar New Year before or after 立春 | 2 | calendar | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/](00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/README.md) |
| 109 | `ELEMENT_PAIR_UNORDERED` | Two Day Master elements, in either order | 15 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/README.md) |
| 110 | `PAIR_RELATION` | How one element stands to the other | 5 | pair | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/PAIR_RELATION/](00_NEW_AXES/2_TO_HOME/PAIR_RELATION/README.md) |
| 111 | `COMPAT_ART` | The picture class of a pair | 11 | pair | NEW, to home | 1 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/COMPAT_ART/](00_NEW_AXES/2_TO_HOME/COMPAT_ART/README.md) |
| 112 | `TENSE` | Tense | 3 | form | named, no folder | 0 |   | no card |
| 113 | `HEXAGRAM_LINE` | The six lines of a hexagram | 6 | form | named, no folder | 0 |   | no card |
| 114 | `WORLD_PART` | The ten parts of the world reading | 10 | form | named, no folder | 0 |   | no card |
| 115 | `PART` | The parts of one reading | 0 | form | named, no folder | 0 |   | no card |
| 116 | `TIER` | The three tiers | 3 | form | named, no folder | 0 |   | no card |
| 117 | `ALTERNATE` | Alternates a, b and c | 3 | alternate | named, no folder | 0 |   | no card |
| 118 | `TEMPLATED` | Written once | 1 | primitive | EXISTS | 75 | AXIS_CHANGED | [TEMPLATED/](TEMPLATED/README.md) |
| 119 | `CHART` | The whole chart | 1 | primitive | NEW, to home | 7 |   | [00_NEW_AXES/2_TO_HOME/CHART/](00_NEW_AXES/2_TO_HOME/CHART/README.md) |
| 120 | `PAIR` | The pair of charts | 1 | pair | NEW, to home | 2 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/PAIR/](00_NEW_AXES/2_TO_HOME/PAIR/README.md) |
| 121 | `NONE` | No class | 0 | primitive | named, no folder | 12 |   | no card |
| 122 | `CODEX_ENTRY` | The entries of the Codex | 8 | primitive | NEW, to home | 3 | SPECIAL_FAMILY | [00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/](00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/README.md) |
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

| Folder | Its own axis | Other classes held inside | Card |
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
| `POSITION/` | `GOD_POSITION` × 70 | `POSITION` × 7, `GOD_POSITION_DOMAIN` × 160 | [README.md](POSITION/README.md) |
| `FUNCTION_METRICS/` | `FUNCTION_MEASURE` × 15 |   | [README.md](FUNCTION_METRICS/README.md) |
| `TEMPLATED/` | `TEMPLATED` × 1 |   | [README.md](TEMPLATED/README.md) |
| `STEM_BAND_PATTERN/` | `STEM_BAND_PATTERN` × 150 (obsolete) |   | [README.md](STEM_BAND_PATTERN/README.md) |

## 7. Every live axis: folder, members, templates and slots (122)

Every live axis that is a class of archetypes has a folder: 115 of 115. The other 7 are forms, the alternate and no axis, which are not classes and have a line here and no folder. The members of 121 of the 122 live axes are listed in `datamap/axes.json`. Not listed: `PART`.

Every variable has one placeholder template, a JSON file named after the variable, in the folder of its axis. A template holds one slot for every member, form and alternate. The columns count those slots by state.

| State of a slot | What it means |
|---|---|
| Pointed at | The line is written and lives elsewhere today: a station file, a file of code, the icon set or a picture file. The slot names the file and the key. The template holds no copy of the words. |
| Worked out | The engine works the value out, or it is a fact of the chart. Nothing is ever written. |
| To write | Nothing is written yet. The slot is empty and a writer fills it. Section 10 counts the ones filled so far. |
| Unreachable | No line is due: the cell cannot occur, or no reader reaches it. Counted, so that the sums reconcile. |

| # | Axis | Kind | Folder | Members | Variables | Templates | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ELEMENT` | primitive | `ELEMENT/` | listed (5) | 14 | 14 | 95 | 65 | 30 | 0 | 0 |
| 2 | `POLARITY` | primitive | `00_NEW_AXES/2_TO_HOME/POLARITY/` | listed (2) | 2 | 2 | 4 | 4 | 0 | 0 | 0 |
| 3 | `STEM` | primitive | `STEM/` | listed (10) | 17 | 17 | 543 | 533 | 10 | 0 | 0 |
| 4 | `BRANCH` | primitive | `00_NEW_AXES/2_TO_HOME/BRANCH/` | listed (12) | 1 | 1 | 36 | 36 | 0 | 0 | 0 |
| 5 | `GOD` | primitive | `GOD/` | listed (10) | 6 | 6 | 140 | 140 | 0 | 0 | 0 |
| 6 | `FAMILY` | primitive | `FAMILY/` | listed (5) | 14 | 14 | 115 | 112 | 0 | 0 | 3 |
| 7 | `CONDITION` | primitive | `CONDITION/` | listed (3) | 10 | 10 | 90 | 88 | 0 | 0 | 2 |
| 8 | `REMEDY` | primitive | `CONDITION/` | listed (2) | 2 | 2 | 4 | 4 | 0 | 0 | 0 |
| 9 | `STRENGTH` | primitive | `00_NEW_AXES/3_PART_ONLY/STRENGTH/` | listed (2) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 10 | `POLE` | primitive | `00_NEW_AXES/2_TO_HOME/POLE/` | listed (3) | 4 | 4 | 21 | 15 | 0 | 6 | 0 |
| 11 | `DIRECTION` | primitive | `00_NEW_AXES/2_TO_HOME/DIRECTION/` | listed (2) | 1 | 1 | 2 | 2 | 0 | 0 | 0 |
| 12 | `ROLE` | primitive | `00_NEW_AXES/3_PART_ONLY/ROLE/` | listed (5) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 13 | `VOLUME` | primitive | `00_NEW_AXES/2_TO_HOME/VOLUME/` | listed (5) | 1 | 1 | 5 | 5 | 0 | 0 | 0 |
| 14 | `POSITION` | primitive | `POSITION/` | listed (7) | 1 | 1 | 7 | 7 | 0 | 0 | 0 |
| 15 | `GATE` | primitive | `00_NEW_AXES/2_TO_HOME/GATE/` | listed (4) | 7 | 7 | 40 | 36 | 4 | 0 | 0 |
| 16 | `DOMAIN` | primitive | `00_NEW_AXES/2_TO_HOME/DOMAIN/` | listed (8) | 12 | 12 | 112 | 74 | 16 | 0 | 22 |
| 17 | `STAR` | primitive | `00_NEW_AXES/2_TO_HOME/STAR/` | listed (19) | 8 | 8 | 228 | 214 | 0 | 0 | 14 |
| 18 | `STAR_KIND` | primitive | `00_NEW_AXES/2_TO_HOME/STAR_KIND/` | listed (2) | 1 | 1 | 4 | 4 | 0 | 0 | 0 |
| 19 | `STAR_FAMILY` | primitive | `00_NEW_AXES/2_TO_HOME/STAR_FAMILY/` | listed (8) | 1 | 1 | 8 | 8 | 0 | 0 | 0 |
| 20 | `STRUCTURE` | primitive | `00_NEW_AXES/2_TO_HOME/STRUCTURE/` | listed (11) | 2 | 2 | 33 | 33 | 0 | 0 | 0 |
| 21 | `STRUCTURE_STATUS` | primitive | `00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/` | listed (3) | 1 | 1 | 3 | 3 | 0 | 0 | 0 |
| 22 | `BOND` | primitive | `00_NEW_AXES/2_TO_HOME/BOND/` | listed (6) | 2 | 2 | 12 | 12 | 0 | 0 | 0 |
| 23 | `TG_PAIRING` | primitive | `TG_PATTERN/` | listed (9) | 4 | 4 | 36 | 36 | 0 | 0 | 0 |
| 24 | `LIFE_STAGE` | primitive | `00_NEW_AXES/2_TO_HOME/LIFE_STAGE/` | listed (12) | 1 | 1 | 12 | 12 | 0 | 0 | 0 |
| 25 | `TRIGRAM` | primitive | `00_NEW_AXES/3_PART_ONLY/TRIGRAM/` | listed (8) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 26 | `HEXAGRAM` | computed | `00_NEW_AXES/2_TO_HOME/HEXAGRAM/` | listed (64) | 4 | 4 | 960 | 576 | 384 | 0 | 0 |
| 27 | `STEM_BAND` | compound | `STEM_BAND/` | listed (30) | 1 | 1 | 30 | 30 | 0 | 0 | 0 |
| 28 | `ELEMENT_GOD` | compound | `ELEMENT_GOD/` | listed (50) | 2 | 2 | 300 | 250 | 0 | 50 | 0 |
| 29 | `ELEMENT_PAIR` | compound | `ELEMENT_PAIR/` | listed (25) | 8 | 8 | 475 | 446 | 0 | 0 | 29 |
| 30 | `GOD_POSITION` | compound | `POSITION/` | listed (70) | 3 | 3 | 350 | 300 | 0 | 0 | 50 |
| 31 | `ELEMENT_PAIR_OTHER` | compound | `00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/` | listed (20) | 1 | 1 | 20 | 20 | 0 | 0 | 0 |
| 32 | `ELEMENT_GOD_DIRECTION` | compound | `ELEMENT_GOD/` | listed (100) | 2 | 2 | 1,600 | 1,600 | 0 | 0 | 0 |
| 33 | `ELEMENT_PAIR_CARRY_STATE` | compound | `ELEMENT_PAIR/` | listed (115) | 2 | 2 | 597 | 383 | 0 | 0 | 214 |
| 34 | `STEM_ELEMENT` | compound | `00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/` | listed (50) | 1 | 1 | 50 | 50 | 0 | 0 | 0 |
| 35 | `ELEMENT_POLARITY` | compound | `00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/` | listed (10) | 1 | 1 | 10 | 10 | 0 | 0 | 0 |
| 36 | `STEM_MONTH` | compound | `00_NEW_AXES/2_TO_HOME/STEM_MONTH/` | listed (120) | 2 | 2 | 240 | 120 | 120 | 0 | 0 |
| 37 | `GOD_DOMAIN` | compound | `00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/` | listed (30) | 3 | 3 | 90 | 90 | 0 | 0 | 0 |
| 38 | `GOD_DOMAIN_PERIOD_SIDE` | compound | `GOD/` | listed (60) | 3 | 3 | 300 | 240 | 0 | 60 | 0 |
| 39 | `GOD_POSITION_DOMAIN` | compound | `POSITION/` | listed (160) | 1 | 1 | 800 | 620 | 0 | 0 | 180 |
| 40 | `TG_PAIRING_DOMAIN` | compound | `TG_PATTERN/` | listed (18) | 1 | 1 | 18 | 18 | 0 | 0 | 0 |
| 41 | `STAR_GATE` | compound | `00_NEW_AXES/2_TO_HOME/STAR_GATE/` | listed (68) | 1 | 1 | 204 | 190 | 0 | 0 | 14 |
| 42 | `GOD_SHOWN` | compound | `00_NEW_AXES/2_TO_HOME/GOD_SHOWN/` | listed (30) | 1 | 1 | 30 | 30 | 0 | 0 | 0 |
| 43 | `GOD_SEEN_KIND` | compound | `00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/` | listed (20) | 1 | 1 | 20 | 20 | 0 | 0 | 0 |
| 44 | `DOMAIN_GATE` | compound | `00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/` | listed (21) | 1 | 1 | 21 | 21 | 0 | 0 | 0 |
| 45 | `FAMILY_VOLUME` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/` | listed (25) | 1 | 1 | 25 | 25 | 0 | 0 | 0 |
| 46 | `FAMILY_LEVEL_BAND` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/` | listed (15) | 1 | 1 | 15 | 15 | 0 | 0 | 0 |
| 47 | `FAMILY_POLE` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_POLE/` | listed (15) | 1 | 1 | 15 | 15 | 0 | 0 | 0 |
| 48 | `FAMILY_BRIDGE` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/` | listed (10) | 1 | 1 | 10 | 10 | 0 | 0 | 0 |
| 49 | `FAMILY_DIRECTION` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/` | listed (10) | 3 | 3 | 200 | 160 | 0 | 0 | 40 |
| 50 | `FAMILY_GATE_DIRECTION` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/` | listed (40) | 1 | 1 | 160 | 110 | 0 | 0 | 50 |
| 51 | `FAMILY_DOMAIN_DIRECTION` | compound | `00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/` | listed (80) | 2 | 2 | 160 | 160 | 0 | 0 | 0 |
| 52 | `CONDITION_FAMILY` | compound | `00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/` | listed (12) | 1 | 1 | 12 | 12 | 0 | 0 | 0 |
| 53 | `LEVEL` | computed | `00_NEW_AXES/2_TO_HOME/LEVEL/` | listed (5) | 1 | 1 | 5 | 5 | 0 | 0 | 0 |
| 54 | `LEVEL_BAND` | computed | `00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/` | listed (3) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 55 | `THREAD_STAND` | computed | `00_NEW_AXES/2_TO_HOME/THREAD_STAND/` | listed (5) | 1 | 1 | 5 | 5 | 0 | 0 | 0 |
| 56 | `LIFT` | computed | `00_NEW_AXES/2_TO_HOME/LIFT/` | listed (5) | 1 | 1 | 5 | 5 | 0 | 0 | 0 |
| 57 | `ENERGY_STATE` | computed | `00_NEW_AXES/3_PART_ONLY/ENERGY_STATE/` | listed (7) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 58 | `FAMILY_ENERGY_STATE` | computed | `00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/` | listed (17) | 12 | 12 | 512 | 342 | 0 | 170 | 0 |
| 59 | `FAMILY_PERIOD_POLE` | computed | `00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/` | listed (13) | 3 | 3 | 86 | 60 | 0 | 26 | 0 |
| 60 | `PERIOD_SIDE` | computed | `00_NEW_AXES/3_PART_ONLY/PERIOD_SIDE/` | listed (2) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 61 | `GROUND` | computed | `00_NEW_AXES/2_TO_HOME/GROUND/` | listed (5) | 1 | 1 | 5 | 5 | 0 | 0 | 0 |
| 62 | `GROUND_DIRECTION` | computed | `00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/` | listed (10) | 1 | 1 | 60 | 44 | 0 | 0 | 16 |
| 63 | `CARRY_STATE` | computed | `00_NEW_AXES/3_PART_ONLY/CARRY_STATE/` | listed (8) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 64 | `NEED_STATE` | computed | `00_NEW_AXES/2_TO_HOME/NEED_STATE/` | listed (7) | 1 | 1 | 7 | 7 | 0 | 0 | 0 |
| 65 | `BRIDGE` | computed | `00_NEW_AXES/2_TO_HOME/BRIDGE/` | listed (2) | 1 | 1 | 2 | 2 | 0 | 0 | 0 |
| 66 | `STRENGTH_TEST_OUTCOME` | computed | `00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/` | listed (4) | 1 | 1 | 4 | 4 | 0 | 0 | 0 |
| 67 | `TEST_RESULT` | computed | `00_NEW_AXES/2_TO_HOME/TEST_RESULT/` | listed (3) | 3 | 3 | 9 | 7 | 0 | 0 | 2 |
| 68 | `STRUCTURE_RULE` | computed | `00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/` | listed (9) | 1 | 1 | 9 | 9 | 0 | 0 | 0 |
| 69 | `BREAKER` | computed | `00_NEW_AXES/3_PART_ONLY/BREAKER/` | listed (16) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 70 | `BREAKER_DETAIL` | computed | `00_NEW_AXES/3_PART_ONLY/BREAKER_DETAIL/` | listed (12) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 71 | `STRUCTURE_STATE` | computed | `00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/` | listed (87) | 1 | 1 | 116 | 116 | 0 | 0 | 0 |
| 72 | `SHOWN` | computed | `00_NEW_AXES/2_TO_HOME/SHOWN/` | listed (3) | 1 | 1 | 12 | 12 | 0 | 0 | 0 |
| 73 | `SEEN_KIND` | computed | `00_NEW_AXES/3_PART_ONLY/SEEN_KIND/` | listed (2) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 74 | `GATE_SET` | computed | `00_NEW_AXES/3_PART_ONLY/GATE_SET/` | listed (11) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 75 | `BOND_GATE_SET` | computed | `00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/` | listed (41) | 1 | 1 | 138 | 134 | 0 | 0 | 4 |
| 76 | `YEAR_REACTION` | computed | `00_NEW_AXES/2_TO_HOME/YEAR_REACTION/` | listed (14) | 1 | 1 | 14 | 13 | 0 | 0 | 1 |
| 77 | `YEAR_REACTION_FAMILY` | computed | `00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/` | listed (22) | 2 | 2 | 44 | 33 | 0 | 0 | 11 |
| 78 | `YEAR_REACTION_FAMILY_STRENGTH` | computed | `00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/` | listed (42) | 2 | 2 | 88 | 88 | 0 | 0 | 0 |
| 79 | `MEET_KIND` | computed | `00_NEW_AXES/2_TO_HOME/MEET_KIND/` | listed (4) | 4 | 4 | 16 | 16 | 0 | 0 | 0 |
| 80 | `TURN_KIND` | computed | `00_NEW_AXES/3_PART_ONLY/TURN_KIND/` | listed (3) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 81 | `TURN_KIND_POLE` | computed | `00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/` | listed (9) | 2 | 2 | 18 | 18 | 0 | 0 | 0 |
| 82 | `DOMAIN_STATE` | computed | `00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/` | listed (4) | 1 | 1 | 4 | 4 | 0 | 0 | 0 |
| 83 | `EVENT_KIND` | computed | `00_NEW_AXES/2_TO_HOME/EVENT_KIND/` | listed (6) | 2 | 2 | 18 | 14 | 0 | 0 | 4 |
| 84 | `EVENT_KIND_GATE` | computed | `00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/` | listed (24) | 6 | 6 | 288 | 189 | 0 | 0 | 99 |
| 85 | `LANDING` | computed | `00_NEW_AXES/2_TO_HOME/LANDING/` | listed (25) | 2 | 2 | 125 | 75 | 0 | 50 | 0 |
| 86 | `LEAD_KIND` | computed | `00_NEW_AXES/2_TO_HOME/LEAD_KIND/` | listed (12) | 1 | 1 | 36 | 25 | 0 | 0 | 11 |
| 87 | `PILLAR_ECHO` | computed | `00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/` | listed (2) | 1 | 1 | 2 | 2 | 0 | 0 | 0 |
| 88 | `PERIOD_LEAD` | computed | `00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/` | listed (37) | 1 | 1 | 38 | 37 | 0 | 0 | 1 |
| 89 | `MARK` | computed | `00_NEW_AXES/2_TO_HOME/MARK/` | listed (5) | 2 | 2 | 10 | 10 | 0 | 0 | 0 |
| 90 | `STAR_DAY` | computed | `00_NEW_AXES/2_TO_HOME/STAR_DAY/` | listed (8) | 1 | 1 | 8 | 5 | 0 | 0 | 3 |
| 91 | `DAY_SIGN` | computed | `00_NEW_AXES/2_TO_HOME/DAY_SIGN/` | listed (8) | 1 | 1 | 8 | 8 | 0 | 0 | 0 |
| 92 | `TIE` | pair | `00_NEW_AXES/2_TO_HOME/TIE/` | listed (7) | 1 | 1 | 7 | 7 | 0 | 0 | 0 |
| 93 | `FUNCTION_MEASURE` | primitive | `FUNCTION_METRICS/` | listed (15) | 2 | 2 | 75 | 50 | 15 | 0 | 10 |
| 94 | `DAY_MEASURE` | primitive | `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/` | listed (5) | 5 | 5 | 30 | 16 | 5 | 5 | 4 |
| 95 | `PAIR_MEASURE` | pair | `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/` | listed (7) | 5 | 5 | 42 | 23 | 7 | 7 | 5 |
| 96 | `DOMAIN_MEASURE` | primitive | `00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/` | listed (3) | 2 | 2 | 6 | 0 | 3 | 3 | 0 |
| 97 | `FUNCTION_MEASURE_BAND` | computed | `00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/` | listed (75) | 1 | 1 | 75 | 0 | 0 | 75 | 0 |
| 98 | `DAY_MEASURE_BAND` | computed | `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/` | listed (15) | 1 | 1 | 30 | 0 | 0 | 30 | 0 |
| 99 | `PAIR_MEASURE_BAND` | pair | `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/` | listed (21) | 1 | 1 | 21 | 0 | 0 | 21 | 0 |
| 100 | `DOMAIN_MEASURE_BAND` | computed | `00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/` | listed (9) | 1 | 1 | 9 | 0 | 0 | 9 | 0 |
| 101 | `JIAZI` | calendar | `00_NEW_AXES/1_TO_WRITE/JIAZI/` | listed (60) | 5 | 5 | 360 | 8 | 120 | 232 | 0 |
| 102 | `ANIMAL` | calendar | `00_NEW_AXES/2_TO_HOME/ANIMAL/` | listed (12) | 1 | 1 | 12 | 12 | 0 | 0 | 0 |
| 103 | `WORLD_YEAR` | calendar | `00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/` | listed (9) | 5 | 5 | 207 | 33 | 9 | 165 | 0 |
| 104 | `SOLAR_TERM` | calendar | `00_NEW_AXES/3_PART_ONLY/SOLAR_TERM/` | listed (12) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 105 | `PERIOD` | calendar | `00_NEW_AXES/2_TO_HOME/PERIOD/` | listed (3) | 2 | 2 | 6 | 0 | 6 | 0 | 0 |
| 106 | `TIME_SPAN` | calendar | `00_NEW_AXES/2_TO_HOME/TIME_SPAN/` | listed (5) | 1 | 1 | 5 | 0 | 5 | 0 | 0 |
| 107 | `STAR_ARRIVAL_PERIOD` | calendar | `00_NEW_AXES/3_PART_ONLY/STAR_ARRIVAL_PERIOD/` | listed (2) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 108 | `LUNAR_SIDE` | calendar | `00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/` | listed (2) | 2 | 2 | 4 | 4 | 0 | 0 | 0 |
| 109 | `ELEMENT_PAIR_UNORDERED` | pair | `00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/` | listed (15) | 1 | 1 | 45 | 45 | 0 | 0 | 0 |
| 110 | `PAIR_RELATION` | pair | `00_NEW_AXES/2_TO_HOME/PAIR_RELATION/` | listed (5) | 2 | 2 | 15 | 15 | 0 | 0 | 0 |
| 111 | `COMPAT_ART` | pair | `00_NEW_AXES/2_TO_HOME/COMPAT_ART/` | listed (11) | 1 | 1 | 11 | 11 | 0 | 0 | 0 |
| 112 | `TENSE` | form | none: a form, not a class | listed (3) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 113 | `HEXAGRAM_LINE` | form | none: a form, not a class | listed (6) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 114 | `WORLD_PART` | form | none: a form, not a class | listed (10) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 115 | `PART` | form | none: a form, not a class | not listed: named on each variable | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 116 | `TIER` | form | none: a form, not a class | listed (3) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 117 | `ALTERNATE` | alternate | none: an alternate, not a class | listed (3) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 118 | `TEMPLATED` | primitive | `TEMPLATED/` | listed (1) | 75 | 75 | 174 | 174 | 0 | 0 | 0 |
| 119 | `CHART` | primitive | `00_NEW_AXES/2_TO_HOME/CHART/` | listed (1) | 7 | 7 | 8 | 0 | 8 | 0 | 0 |
| 120 | `PAIR` | pair | `00_NEW_AXES/2_TO_HOME/PAIR/` | listed (1) | 2 | 2 | 2 | 0 | 2 | 0 | 0 |
| 121 | `NONE` | primitive | none: no axis. Its 12 templates are in `00_NO_AXIS/`, which is not an axis folder | no members: it ranges over no class | 12 | 12 | 12 | 0 | 12 | 0 | 0 |
| 122 | `CODEX_ENTRY` | primitive | `00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/` | listed (8) | 3 | 3 | 56 | 51 | 0 | 0 | 5 |

| Total | Axes | Templates | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| Every live axis | 122 | 359 | 11,166 | 8,707 | 756 | 909 | 794 |

## 8. Every template (359)

One row a variable, in the order of the map. 355 templates list their slots by member. 4 list them by station key, because the keys of the station do not spell the members of the axis (the last column says so).

| Variable | Type | Axis | Template | Slots | Pointed at | Worked out | To write | Unreachable | Slots listed |
|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.term` | text.vocab | `CONDITION` | [CONDITION.term.template.json](CONDITION/CONDITION.term.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.defline` | text.reading | `CONDITION` | [CONDITION.defline.template.json](CONDITION/CONDITION.defline.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.fold_verdict` | text.vocab | `CONDITION` | [CONDITION.fold_verdict.template.json](CONDITION/CONDITION.fold_verdict.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.reading` | text.reading | `CONDITION` | [CONDITION.reading.template.json](CONDITION/CONDITION.reading.template.json) | 57 | 55 | 0 | 0 | 2 | by member |
| `CONDITION.run_line` | text.template | `CONDITION` | [CONDITION.run_line.template.json](CONDITION/CONDITION.run_line.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.run_short` | text.reading | `CONDITION` | [CONDITION.run_short.template.json](CONDITION/CONDITION.run_short.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.run_headline` | text.template | `CONDITION` | [CONDITION.run_headline.template.json](CONDITION/CONDITION.run_headline.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `CONDITION.appr_tail` | text.reading | `REMEDY` | [CONDITION.appr_tail.template.json](CONDITION/CONDITION.appr_tail.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `ELEMENT_GOD.adj_chips` | text.vocab | `ELEMENT_GOD_DIRECTION` | [ELEMENT_GOD.adj_chips.template.json](ELEMENT_GOD/ELEMENT_GOD.adj_chips.template.json) | 300 | 300 | 0 | 0 | 0 | by member |
| `ELEMENT_GOD.fn_reading` | text.reading | `ELEMENT_GOD_DIRECTION` | [ELEMENT_GOD.fn_reading.template.json](ELEMENT_GOD/ELEMENT_GOD.fn_reading.template.json) | 1,300 | 1,300 | 0 | 0 | 0 | by member |
| `ELEMENT_GOD.edge` | text.reading | `ELEMENT_GOD` | [ELEMENT_GOD.edge.template.json](ELEMENT_GOD/ELEMENT_GOD.edge.template.json) | 250 | 250 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.mechanism` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.mechanism.template.json](ELEMENT_PAIR/ELEMENT_PAIR.mechanism.template.json) | 100 | 100 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.function` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.function.template.json](ELEMENT_PAIR/ELEMENT_PAIR.function.template.json) | 175 | 175 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.cta_verdict` | text.teaser | `ELEMENT_PAIR` | [ELEMENT_PAIR.cta_verdict.template.json](ELEMENT_PAIR/ELEMENT_PAIR.cta_verdict.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.carry` | text.reading | `ELEMENT_PAIR_CARRY_STATE` | [ELEMENT_PAIR.carry.template.json](ELEMENT_PAIR/ELEMENT_PAIR.carry.template.json) | 330 | 330 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.carry_yin` | text.reading | `ELEMENT_PAIR_CARRY_STATE` | [ELEMENT_PAIR.carry_yin.template.json](ELEMENT_PAIR/ELEMENT_PAIR.carry_yin.template.json) | 267 | 53 | 0 | 0 | 214 | by member |
| `ELEMENT_PAIR.mechanism_yin` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.mechanism_yin.template.json](ELEMENT_PAIR/ELEMENT_PAIR.mechanism_yin.template.json) | 75 | 46 | 0 | 0 | 29 | by member |
| `ELEMENT_PAIR.head` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.head.template.json](ELEMENT_PAIR/ELEMENT_PAIR.head.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.head_yin` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.head_yin.template.json](ELEMENT_PAIR/ELEMENT_PAIR.head_yin.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.story` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.story.template.json](ELEMENT_PAIR/ELEMENT_PAIR.story.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `ELEMENT_PAIR.story_yin` | text.reading | `ELEMENT_PAIR` | [ELEMENT_PAIR.story_yin.template.json](ELEMENT_PAIR/ELEMENT_PAIR.story_yin.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `FUNCTION_METRICS.bars` | text.vocab | `FUNCTION_MEASURE` | [FUNCTION_METRICS.bars.template.json](FUNCTION_METRICS/FUNCTION_METRICS.bars.template.json) | 60 | 50 | 0 | 0 | 10 | by member |
| `GOD.persona_name` | text.vocab | `GOD` | [GOD.persona_name.template.json](GOD/GOD.persona_name.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `GOD.adj_catalyst` | text.vocab | `GOD` | [GOD.adj_catalyst.template.json](GOD/GOD.adj_catalyst.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `GOD.adj_friction` | text.vocab | `GOD` | [GOD.adj_friction.template.json](GOD/GOD.adj_friction.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `GOD.decade_lines` | text.reading | `GOD_DOMAIN_PERIOD_SIDE` | [GOD.decade_lines.template.json](GOD/GOD.decade_lines.template.json) | 120 | 120 | 0 | 0 | 0 | by member |
| `POSITION.term` | text.vocab | `GOD_POSITION` | [POSITION.term.template.json](POSITION/POSITION.term.template.json) | 70 | 70 | 0 | 0 | 0 | by member |
| `POSITION.term_zh` | text.vocab | `GOD_POSITION` | [POSITION.term_zh.template.json](POSITION/POSITION.term_zh.template.json) | 70 | 70 | 0 | 0 | 0 | by member |
| `POSITION.slot_zh` | text.vocab | `POSITION` | [POSITION.slot_zh.template.json](POSITION/POSITION.slot_zh.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `POSITION.domains` | text.vocab | `GOD_POSITION` | [POSITION.domains.template.json](POSITION/POSITION.domains.template.json) | 210 | 160 | 0 | 0 | 50 | by member |
| `POSITION.domain_climb` | text.reading | `GOD_POSITION_DOMAIN` | [POSITION.domain_climb.template.json](POSITION/POSITION.domain_climb.template.json) | 800 | 620 | 0 | 0 | 180 | by member |
| `STEM.archetype_name` | text.vocab | `STEM` | [STEM.archetype_name.template.json](STEM/STEM.archetype_name.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.manifesto` | text.reading | `STEM` | [STEM.manifesto.template.json](STEM/STEM.manifesto.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.inscription` | text.reading | `STEM` | [STEM.inscription.template.json](STEM/STEM.inscription.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.stem_keywords` | text.vocab | `STEM` | [STEM.stem_keywords.template.json](STEM/STEM.stem_keywords.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `STEM.dm_claims` | text.reading | `STEM` | [STEM.dm_claims.template.json](STEM/STEM.dm_claims.template.json) | 20 | 20 | 0 | 0 | 0 | by member |
| `STEM.dm_mechanism` | text.reading | `STEM` | [STEM.dm_mechanism.template.json](STEM/STEM.dm_mechanism.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.gifts` | text.reading | `STEM` | [STEM.gifts.template.json](STEM/STEM.gifts.template.json) | 140 | 140 | 0 | 0 | 0 | by member |
| `STEM.shadows` | text.reading | `STEM` | [STEM.shadows.template.json](STEM/STEM.shadows.template.json) | 140 | 140 | 0 | 0 | 0 | by member |
| `STEM.yourNature_desc` | text.reading | `STEM` | [STEM.yourNature_desc.template.json](STEM/STEM.yourNature_desc.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.dm_overview` | text.reading | `STEM` | [STEM.dm_overview.template.json](STEM/STEM.dm_overview.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `STEM.ladder` | text.reading | `STEM` | [STEM.ladder.template.json](STEM/STEM.ladder.template.json) | 63 | 63 | 0 | 0 | 0 | by member |
| `STEM_BAND.yourNature_desc` | text.reading | `STEM_BAND` | [STEM_BAND.yourNature_desc.template.json](STEM_BAND/STEM_BAND.yourNature_desc.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `TG_PATTERN.name_zh` | text.vocab | `TG_PAIRING` | [TG_PATTERN.name_zh.template.json](TG_PATTERN/TG_PATTERN.name_zh.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `TG_PATTERN.name_en` | text.vocab | `TG_PAIRING` | [TG_PATTERN.name_en.template.json](TG_PATTERN/TG_PATTERN.name_en.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `TG_PATTERN.fused_line` | text.reading | `TG_PAIRING` | [TG_PATTERN.fused_line.template.json](TG_PATTERN/TG_PATTERN.fused_line.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `TG_PATTERN.domain_lines` | text.reading | `TG_PAIRING_DOMAIN` | [TG_PATTERN.domain_lines.template.json](TG_PATTERN/TG_PATTERN.domain_lines.template.json) | 18 | 18 | 0 | 0 | 0 | by member |
| `REMEDY.term` | text.vocab | `REMEDY` | [REMEDY.term.template.json](CONDITION/REMEDY.term.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_almanac · ENERGY · day` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_almanac.ENERGY.day.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_almanac.ENERGY.day.template.json) | 38 | 38 | 0 | 0 | 0 | by member |
| `tpl_almanac · ENERGY · month` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_almanac.ENERGY.month.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_almanac.ENERGY.month.template.json) | 38 | 38 | 0 | 0 | 0 | by member |
| `tpl_almanac · ENERGY · year` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_almanac.ENERGY.year.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_almanac.ENERGY.year.template.json) | 19 | 19 | 0 | 0 | 0 | by member |
| `tpl_almanac · GOD · favours` | text.reading | `GOD_DOMAIN_PERIOD_SIDE` | [tpl_almanac.GOD.favours.template.json](GOD/tpl_almanac.GOD.favours.template.json) | 120 | 120 | 0 | 0 | 0 | by member |
| `tpl_almanac · PUSH · clash` | text.template | `GATE` | [tpl_almanac.PUSH.clash.template.json](00_NEW_AXES/2_TO_HOME/GATE/tpl_almanac.PUSH.clash.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_almanac · PUSH · mark` | text.template | `MARK` | [tpl_almanac.PUSH.mark.template.json](00_NEW_AXES/2_TO_HOME/MARK/tpl_almanac.PUSH.mark.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_almanac · PUSH · punish` | text.template | `GATE` | [tpl_almanac.PUSH.punish.template.json](00_NEW_AXES/2_TO_HOME/GATE/tpl_almanac.PUSH.punish.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_almanac · PUSH · return` | text.template | `TEMPLATED` | [tpl_almanac.PUSH.return.template.json](TEMPLATED/tpl_almanac.PUSH.return.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_almanac · PUSH · turned` | text.template | `TEMPLATED` | [tpl_almanac.PUSH.turned.template.json](TEMPLATED/tpl_almanac.PUSH.turned.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_almanac · STAR · day` | text.reading | `STAR_DAY` | [tpl_almanac.STAR.day.template.json](00_NEW_AXES/2_TO_HOME/STAR_DAY/tpl_almanac.STAR.day.template.json) | 8 | 5 | 0 | 0 | 3 | by member |
| `tpl_almanac · TEMPLATED · echo` | text.reading | `GATE` | [tpl_almanac.TEMPLATED.echo.template.json](00_NEW_AXES/2_TO_HOME/GATE/tpl_almanac.TEMPLATED.echo.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · favours_land` | text.reading | `EVENT_KIND_GATE` | [tpl_almanac.TEMPLATED.favours_land.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_almanac.TEMPLATED.favours_land.template.json) | 24 | 24 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · ground` | text.reading | `GROUND` | [tpl_almanac.TEMPLATED.ground.template.json](00_NEW_AXES/2_TO_HOME/GROUND/tpl_almanac.TEMPLATED.ground.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · head.energy` | text.reading | `FAMILY_PERIOD_POLE` | [tpl_almanac.TEMPLATED.head.energy.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/tpl_almanac.TEMPLATED.head.energy.template.json) | 15 | 15 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · head.lead` | text.reading | `PERIOD_LEAD` | [tpl_almanac.TEMPLATED.head.lead.template.json](00_NEW_AXES/2_TO_HOME/PERIOD_LEAD/tpl_almanac.TEMPLATED.head.lead.template.json) | 38 | 37 | 0 | 0 | 1 | by member |
| `tpl_almanac · TEMPLATED · land` | text.reading | `EVENT_KIND_GATE` | [tpl_almanac.TEMPLATED.land.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_almanac.TEMPLATED.land.template.json) | 48 | 44 | 0 | 0 | 4 | by member |
| `tpl_almanac · TEMPLATED · land.void` | text.reading | `TEMPLATED` | [tpl_almanac.TEMPLATED.land.void.template.json](TEMPLATED/tpl_almanac.TEMPLATED.land.void.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · land.quiet` | text.reading | `TEMPLATED` | [tpl_almanac.TEMPLATED.land.quiet.template.json](TEMPLATED/tpl_almanac.TEMPLATED.land.quiet.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · mark` | text.reading | `MARK` | [tpl_almanac.TEMPLATED.mark.template.json](00_NEW_AXES/2_TO_HOME/MARK/tpl_almanac.TEMPLATED.mark.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · pillar` | text.reading | `PILLAR_ECHO` | [tpl_almanac.TEMPLATED.pillar.template.json](00_NEW_AXES/2_TO_HOME/PILLAR_ECHO/tpl_almanac.TEMPLATED.pillar.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · rule` | text.reading | `FAMILY_DIRECTION` | [tpl_almanac.TEMPLATED.rule.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/tpl_almanac.TEMPLATED.rule.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `tpl_almanac · TEMPLATED · rule.even` | text.reading | `TEMPLATED` | [tpl_almanac.TEMPLATED.rule.even.template.json](TEMPLATED/tpl_almanac.TEMPLATED.rule.even.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_chapters · ENERGY · chapter` | text.reading | `FAMILY_GATE_DIRECTION` | [tpl_chapters.ENERGY.chapter.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_GATE_DIRECTION/tpl_chapters.ENERGY.chapter.template.json) | 160 | 110 | 0 | 0 | 50 | by member |
| `tpl_chapters · ENERGY · chapter_domain` | text.reading | `FAMILY_DOMAIN_DIRECTION` | [tpl_chapters.ENERGY.chapter_domain.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/tpl_chapters.ENERGY.chapter_domain.template.json) | 80 | 80 | 0 | 0 | 0 | by member |
| `tpl_chapters · ENERGY · chapter_manual` | text.reading | `FAMILY_DIRECTION` | [tpl_chapters.ENERGY.chapter_manual.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/tpl_chapters.ENERGY.chapter_manual.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `tpl_chapters · ENERGY · decade` | text.reading | `FAMILY_DIRECTION` | [tpl_chapters.ENERGY.decade.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_DIRECTION/tpl_chapters.ENERGY.decade.template.json) | 180 | 140 | 0 | 0 | 40 | by member |
| `tpl_chapters · ENERGY · favours` | text.reading | `FAMILY_DOMAIN_DIRECTION` | [tpl_chapters.ENERGY.favours.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_DOMAIN_DIRECTION/tpl_chapters.ENERGY.favours.template.json) | 80 | 80 | 0 | 0 | 0 | by member |
| `tpl_chapters · ENERGY · year` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_chapters.ENERGY.year.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_chapters.ENERGY.year.template.json) | 76 | 76 | 0 | 0 | 0 | by member |
| `tpl_chapters · TEMPLATED · land` | text.reading | `EVENT_KIND_GATE` | [tpl_chapters.TEMPLATED.land.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_chapters.TEMPLATED.land.template.json) | 144 | 67 | 0 | 0 | 77 | by member |
| `tpl_chapters · TEMPLATED · ground` | text.reading | `GROUND_DIRECTION` | [tpl_chapters.TEMPLATED.ground.template.json](00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/tpl_chapters.TEMPLATED.ground.template.json) | 60 | 44 | 0 | 0 | 16 | by member |
| `tpl_codex_tests · score` | text.template | `TEMPLATED` | [tpl_codex_tests.score.template.json](TEMPLATED/tpl_codex_tests.score.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_codex_tests · reason` | text.template | `STRENGTH_TEST_OUTCOME` | [tpl_codex_tests.reason.template.json](00_NEW_AXES/2_TO_HOME/STRENGTH_TEST_OUTCOME/tpl_codex_tests.reason.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_codex_tests · season` | text.template | `TEST_RESULT` | [tpl_codex_tests.season.template.json](00_NEW_AXES/2_TO_HOME/TEST_RESULT/tpl_codex_tests.season.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `tpl_codex_tests · root` | text.template | `TEST_RESULT` | [tpl_codex_tests.root.template.json](00_NEW_AXES/2_TO_HOME/TEST_RESULT/tpl_codex_tests.root.template.json) | 3 | 2 | 0 | 0 | 1 | by member |
| `tpl_codex_tests · allies` | text.template | `TEST_RESULT` | [tpl_codex_tests.allies.template.json](00_NEW_AXES/2_TO_HOME/TEST_RESULT/tpl_codex_tests.allies.template.json) | 3 | 2 | 0 | 0 | 1 | by member |
| `tpl_compat · pairs` | text.reading | `ELEMENT_PAIR_UNORDERED` | [tpl_compat.pairs.template.json](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_UNORDERED/tpl_compat.pairs.template.json) | 45 | 45 | 0 | 0 | 0 | by member |
| `tpl_compat · teaser` | text.teaser | `PAIR_RELATION` | [tpl_compat.teaser.template.json](00_NEW_AXES/2_TO_HOME/PAIR_RELATION/tpl_compat.teaser.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_cycle_line · relation_labels` | text.vocab | `FAMILY` | [tpl_cycle_line.relation_labels.template.json](FAMILY/tpl_cycle_line.relation_labels.template.json) | 5 | 5 | 0 | 0 | 0 | by station key |
| `code.journeyData.REL_HEAD_FALLBACK` | text.template | `FAMILY` | [code.journeyData.REL_HEAD_FALLBACK.template.json](FAMILY/code.journeyData.REL_HEAD_FALLBACK.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_depth · GOD · missing` | text.reading | `GOD` | [tpl_depth.GOD.missing.template.json](GOD/tpl_depth.GOD.missing.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `tpl_depth · GOD · season_need` | text.reading | `GOD_SHOWN` | [tpl_depth.GOD.season_need.template.json](00_NEW_AXES/2_TO_HOME/GOD_SHOWN/tpl_depth.GOD.season_need.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `tpl_depth · GOD · seen` | text.reading | `GOD_SEEN_KIND` | [tpl_depth.GOD.seen.template.json](00_NEW_AXES/2_TO_HOME/GOD_SEEN_KIND/tpl_depth.GOD.seen.template.json) | 20 | 20 | 0 | 0 | 0 | by member |
| `tpl_depth · GOD · year_domain` | text.reading | `GOD_DOMAIN` | [tpl_depth.GOD.year_domain.template.json](00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/tpl_depth.GOD.year_domain.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `tpl_depth · SEASON · reading` | text.reading | `STEM_MONTH` | [tpl_depth.SEASON.reading.template.json](00_NEW_AXES/2_TO_HOME/STEM_MONTH/tpl_depth.SEASON.reading.template.json) | 120 | 120 | 0 | 0 | 0 | by member |
| `tpl_depth · STRUCTURE · reading` | text.reading | `STRUCTURE` | [tpl_depth.STRUCTURE.reading.template.json](00_NEW_AXES/2_TO_HOME/STRUCTURE/tpl_depth.STRUCTURE.reading.template.json) | 11 | 11 | 0 | 0 | 0 | by station key |
| `tpl_depth · STRUCTURE · status` | text.reading | `STRUCTURE_STATE` | [tpl_depth.STRUCTURE.status.template.json](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATE/tpl_depth.STRUCTURE.status.template.json) | 116 | 116 | 0 | 0 | 0 | by station key |
| `tpl_depth · TEMPLATED · bond` | text.reading | `BOND_GATE_SET` | [tpl_depth.TEMPLATED.bond.template.json](00_NEW_AXES/2_TO_HOME/BOND_GATE_SET/tpl_depth.TEMPLATED.bond.template.json) | 138 | 134 | 0 | 0 | 4 | by member |
| `tpl_depth · TEMPLATED · bond.none_hard` | text.reading | `TEMPLATED` | [tpl_depth.TEMPLATED.bond.none_hard.template.json](TEMPLATED/tpl_depth.TEMPLATED.bond.none_hard.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · bridge` | text.reading | `TEMPLATED` | [tpl_depth.TEMPLATED.bridge.template.json](TEMPLATED/tpl_depth.TEMPLATED.bridge.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · rescue` | text.template | `FAMILY` | [tpl_depth.TEMPLATED.rescue.template.json](FAMILY/tpl_depth.TEMPLATED.rescue.template.json) | 15 | 12 | 0 | 0 | 3 | by member |
| `tpl_depth · TEMPLATED · seat` | text.reading | `TEMPLATED` | [tpl_depth.TEMPLATED.seat.template.json](TEMPLATED/tpl_depth.TEMPLATED.seat.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · seen` | text.reading | `TEMPLATED` | [tpl_depth.TEMPLATED.seen.template.json](TEMPLATED/tpl_depth.TEMPLATED.seen.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · strongest` | text.template | `TEMPLATED` | [tpl_depth.TEMPLATED.strongest.template.json](TEMPLATED/tpl_depth.TEMPLATED.strongest.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · structure_rule` | text.template | `STRUCTURE_RULE` | [tpl_depth.TEMPLATED.structure_rule.template.json](00_NEW_AXES/2_TO_HOME/STRUCTURE_RULE/tpl_depth.TEMPLATED.structure_rule.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `tpl_depth · TEMPLATED · year_bond` | text.reading | `EVENT_KIND_GATE` | [tpl_depth.TEMPLATED.year_bond.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_depth.TEMPLATED.year_bond.template.json) | 24 | 6 | 0 | 0 | 18 | by member |
| `tpl_depth · TG_PATTERN · blueprint_line` | text.reading | `TG_PAIRING` | [tpl_depth.TG_PATTERN.blueprint_line.template.json](TG_PATTERN/tpl_depth.TG_PATTERN.blueprint_line.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `tpl_domains · domain_gaps` | text.reading | `DOMAIN_GATE` | [tpl_domains.domain_gaps.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN_GATE/tpl_domains.domain_gaps.template.json) | 21 | 21 | 0 | 0 | 0 | by member |
| `tpl_domains · domain_unruled` | text.reading | `DOMAIN` | [tpl_domains.domain_unruled.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_domains.domain_unruled.template.json) | 8 | 5 | 0 | 0 | 3 | by member |
| `tpl_domains · domain_unruled_headline` | text.reading | `DOMAIN` | [tpl_domains.domain_unruled_headline.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_domains.domain_unruled_headline.template.json) | 8 | 5 | 0 | 0 | 3 | by member |
| `tpl_domains · domain_waiting` | text.reading | `DOMAIN` | [tpl_domains.domain_waiting.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_domains.domain_waiting.template.json) | 8 | 7 | 0 | 0 | 1 | by member |
| `tpl_domains · domain_waiting_headline` | text.reading | `DOMAIN` | [tpl_domains.domain_waiting_headline.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_domains.domain_waiting_headline.template.json) | 8 | 7 | 0 | 0 | 1 | by member |
| `tpl_domains · domain_note` | text.reading | `DOMAIN` | [tpl_domains.domain_note.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_domains.domain_note.template.json) | 24 | 10 | 0 | 0 | 14 | by member |
| `tpl_hour_chip · pattern` | text.template | `TEMPLATED` | [tpl_hour_chip.pattern.template.json](TEMPLATED/tpl_hour_chip.pattern.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · naming_footnote` | text.reading | `TEMPLATED` | [tpl_ladder.naming_footnote.template.json](TEMPLATED/tpl_ladder.naming_footnote.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · model_heading` | text.reading | `TEMPLATED` | [tpl_ladder.model_heading.template.json](TEMPLATED/tpl_ladder.model_heading.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · model_close` | text.reading | `TEMPLATED` | [tpl_ladder.model_close.template.json](TEMPLATED/tpl_ladder.model_close.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · element_heading` | text.vocab | `ELEMENT` | [tpl_ladder.element_heading.template.json](ELEMENT/tpl_ladder.element_heading.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_ladder · function_plain` | text.vocab | `FAMILY` | [tpl_ladder.function_plain.template.json](FAMILY/tpl_ladder.function_plain.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_ladder · function_short` | text.vocab | `FAMILY` | [tpl_ladder.function_short.template.json](FAMILY/tpl_ladder.function_short.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_ladder · nature_pair` | text.reading | `ELEMENT_PAIR_OTHER` | [tpl_ladder.nature_pair.template.json](00_NEW_AXES/2_TO_HOME/ELEMENT_PAIR_OTHER/tpl_ladder.nature_pair.template.json) | 20 | 20 | 0 | 0 | 0 | by member |
| `tpl_ladder · in_you` | text.reading | `FAMILY_VOLUME` | [tpl_ladder.in_you.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_VOLUME/tpl_ladder.in_you.template.json) | 25 | 25 | 0 | 0 | 0 | by member |
| `tpl_ladder · notice` | text.reading | `FAMILY_LEVEL_BAND` | [tpl_ladder.notice.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_LEVEL_BAND/tpl_ladder.notice.template.json) | 15 | 15 | 0 | 0 | 0 | by member |
| `tpl_ladder · try` | text.reading | `FAMILY_POLE` | [tpl_ladder.try.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_POLE/tpl_ladder.try.template.json) | 15 | 15 | 0 | 0 | 0 | by member |
| `tpl_ladder · condition` | text.reading | `CONDITION` | [tpl_ladder.condition.template.json](CONDITION/tpl_ladder.condition.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `tpl_ladder · mode_plain` | text.vocab | `FAMILY` | [tpl_ladder.mode_plain.template.json](FAMILY/tpl_ladder.mode_plain.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_ladder · need_phrase` | text.vocab | `FAMILY` | [tpl_ladder.need_phrase.template.json](FAMILY/tpl_ladder.need_phrase.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_ladder · circle_close` | text.reading | `TEMPLATED` | [tpl_ladder.circle_close.template.json](TEMPLATED/tpl_ladder.circle_close.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · need_pattern` | text.template | `TEMPLATED` | [tpl_ladder.need_pattern.template.json](TEMPLATED/tpl_ladder.need_pattern.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_ladder · bridge` | text.reading | `BRIDGE` | [tpl_ladder.bridge.template.json](00_NEW_AXES/2_TO_HOME/BRIDGE/tpl_ladder.bridge.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_ladder · try_bridged` | text.reading | `FAMILY_BRIDGE` | [tpl_ladder.try_bridged.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_BRIDGE/tpl_ladder.try_bridged.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `tpl_now_line · fn_clause` | text.reading | `CONDITION_FAMILY` | [tpl_now_line.fn_clause.template.json](00_NEW_AXES/2_TO_HOME/CONDITION_FAMILY/tpl_now_line.fn_clause.template.json) | 12 | 12 | 0 | 0 | 0 | by member |
| `tpl_now_line · core` | text.reading | `CONDITION` | [tpl_now_line.core.template.json](CONDITION/tpl_now_line.core.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `tpl_now_line · volume_clause` | text.reading | `VOLUME` | [tpl_now_line.volume_clause.template.json](00_NEW_AXES/2_TO_HOME/VOLUME/tpl_now_line.volume_clause.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `tpl_relation_row · pattern` | text.template | `TEMPLATED` | [tpl_relation_row.pattern.template.json](TEMPLATED/tpl_relation_row.pattern.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_rx_ribbon · pattern` | text.template | `TEMPLATED` | [tpl_rx_ribbon.pattern.template.json](TEMPLATED/tpl_rx_ribbon.pattern.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_rx_ribbon · clauses` | text.template | `TEMPLATED` | [tpl_rx_ribbon.clauses.template.json](TEMPLATED/tpl_rx_ribbon.clauses.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_stars · STAR · arriving` | text.reading | `STAR` | [tpl_stars.STAR.arriving.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_stars.STAR.arriving.template.json) | 57 | 54 | 0 | 0 | 3 | by member |
| `tpl_stars · STAR · line` | text.reading | `STAR` | [tpl_stars.STAR.line.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_stars.STAR.line.template.json) | 38 | 37 | 0 | 0 | 1 | by member |
| `tpl_stars · STAR · reading` | text.reading | `STAR_GATE` | [tpl_stars.STAR.reading.template.json](00_NEW_AXES/2_TO_HOME/STAR_GATE/tpl_stars.STAR.reading.template.json) | 204 | 190 | 0 | 0 | 14 | by member |
| `tpl_stars · TEMPLATED · star_void` | text.reading | `STAR_KIND` | [tpl_stars.TEMPLATED.star_void.template.json](00_NEW_AXES/2_TO_HOME/STAR_KIND/tpl_stars.TEMPLATED.star_void.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_stars · TEMPLATED · star_void.own` | text.reading | `TEMPLATED` | [tpl_stars.TEMPLATED.star_void.own.template.json](TEMPLATED/tpl_stars.TEMPLATED.star_void.own.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_type · name` | text.template | `TEMPLATED` | [tpl_type.name.template.json](TEMPLATED/tpl_type.name.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_type · pattern` | text.template | `TEMPLATED` | [tpl_type.pattern.template.json](TEMPLATED/tpl_type.pattern.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_type · mode` | text.vocab | `FAMILY` | [tpl_type.mode.template.json](FAMILY/tpl_type.mode.template.json) | 5 | 5 | 0 | 0 | 0 | by station key |
| `tpl_type · needs` | text.template | `NEED_STATE` | [tpl_type.needs.template.json](00_NEW_AXES/2_TO_HOME/NEED_STATE/tpl_type.needs.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `tpl_type · circle` | text.template | `TEMPLATED` | [tpl_type.circle.template.json](TEMPLATED/tpl_type.circle.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `tpl_year · animal` | text.reading | `LANDING` | [tpl_year.animal.template.json](00_NEW_AXES/2_TO_HOME/LANDING/tpl_year.animal.template.json) | 75 | 50 | 0 | 25 | 0 | by member |
| `tpl_year · closing` | text.reading | `POLE` | [tpl_year.closing.template.json](00_NEW_AXES/2_TO_HOME/POLE/tpl_year.closing.template.json) | 9 | 6 | 0 | 3 | 0 | by member |
| `tpl_year · domain` | text.reading | `GOD_DOMAIN` | [tpl_year.domain.template.json](00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/tpl_year.domain.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `tpl_year · feel` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_year.feel.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.feel.template.json) | 55 | 38 | 0 | 17 | 0 | by member |
| `tpl_year · hex` | text.reading | `HEXAGRAM` | [tpl_year.hex.template.json](00_NEW_AXES/2_TO_HOME/HEXAGRAM/tpl_year.hex.template.json) | 448 | 448 | 0 | 0 | 0 | by member |
| `tpl_year · hex.none` | text.reading | `TEMPLATED` | [tpl_year.hex.none.template.json](TEMPLATED/tpl_year.hex.none.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · hexname` | text.vocab | `HEXAGRAM` | [tpl_year.hexname.template.json](00_NEW_AXES/2_TO_HOME/HEXAGRAM/tpl_year.hexname.template.json) | 64 | 64 | 0 | 0 | 0 | by member |
| `tpl_year · land` | text.reading | `EVENT_KIND_GATE` | [tpl_year.land.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_year.land.template.json) | 24 | 24 | 0 | 0 | 0 | by member |
| `tpl_year · lived.animal` | text.reading | `LANDING` | [tpl_year.lived.animal.template.json](00_NEW_AXES/2_TO_HOME/LANDING/tpl_year.lived.animal.template.json) | 50 | 25 | 0 | 25 | 0 | by member |
| `tpl_year · lived.closing` | text.reading | `POLE` | [tpl_year.lived.closing.template.json](00_NEW_AXES/2_TO_HOME/POLE/tpl_year.lived.closing.template.json) | 6 | 3 | 0 | 3 | 0 | by member |
| `tpl_year · lived.domain` | text.reading | `GOD_DOMAIN` | [tpl_year.lived.domain.template.json](00_NEW_AXES/2_TO_HOME/GOD_DOMAIN/tpl_year.lived.domain.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `tpl_year · lived.feel` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_year.lived.feel.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.lived.feel.template.json) | 36 | 19 | 0 | 17 | 0 | by member |
| `tpl_year · lived.land` | text.reading | `EVENT_KIND_GATE` | [tpl_year.lived.land.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND_GATE/tpl_year.lived.land.template.json) | 24 | 24 | 0 | 0 | 0 | by member |
| `tpl_year · lived.lunar` | text.template | `LUNAR_SIDE` | [tpl_year.lived.lunar.template.json](00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/tpl_year.lived.lunar.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_year · lived.makeup` | text.template | `FAMILY_ENERGY_STATE` | [tpl_year.lived.makeup.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.lived.makeup.template.json) | 36 | 19 | 0 | 17 | 0 | by member |
| `tpl_year · lived.mantra` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_year.lived.mantra.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.lived.mantra.template.json) | 36 | 19 | 0 | 17 | 0 | by member |
| `tpl_year · lived.meet` | text.reading | `MEET_KIND` | [tpl_year.lived.meet.template.json](00_NEW_AXES/2_TO_HOME/MEET_KIND/tpl_year.lived.meet.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_year · lived.react` | text.reading | `YEAR_REACTION_FAMILY_STRENGTH` | [tpl_year.lived.react.template.json](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/tpl_year.lived.react.template.json) | 44 | 44 | 0 | 0 | 0 | by member |
| `tpl_year · lived.seasons` | text.reading | `FAMILY_PERIOD_POLE` | [tpl_year.lived.seasons.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/tpl_year.lived.seasons.template.json) | 28 | 15 | 0 | 13 | 0 | by member |
| `tpl_year · lived.star` | text.reading | `STAR` | [tpl_year.lived.star.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_year.lived.star.template.json) | 19 | 19 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.feel` | text.vocab | `TEMPLATED` | [tpl_year.lived.title.feel.template.json](TEMPLATED/tpl_year.lived.title.feel.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.mantra` | text.vocab | `TEMPLATED` | [tpl_year.lived.title.mantra.template.json](TEMPLATED/tpl_year.lived.title.mantra.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.meet` | text.vocab | `MEET_KIND` | [tpl_year.lived.title.meet.template.json](00_NEW_AXES/2_TO_HOME/MEET_KIND/tpl_year.lived.title.meet.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.react` | text.vocab | `YEAR_REACTION_FAMILY` | [tpl_year.lived.title.react.template.json](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/tpl_year.lived.title.react.template.json) | 22 | 11 | 0 | 0 | 11 | by member |
| `tpl_year · lived.title.seasons` | text.vocab | `TEMPLATED` | [tpl_year.lived.title.seasons.template.json](TEMPLATED/tpl_year.lived.title.seasons.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.star` | text.vocab | `STAR` | [tpl_year.lived.title.star.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_year.lived.title.star.template.json) | 19 | 9 | 0 | 0 | 10 | by member |
| `tpl_year · lived.title.turn` | text.vocab | `TEMPLATED` | [tpl_year.lived.title.turn.template.json](TEMPLATED/tpl_year.lived.title.turn.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · lived.title.world` | text.vocab | `TEMPLATED` | [tpl_year.lived.title.world.template.json](TEMPLATED/tpl_year.lived.title.world.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `tpl_year · lived.turn` | text.reading | `TURN_KIND_POLE` | [tpl_year.lived.turn.template.json](00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/tpl_year.lived.turn.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `tpl_year · lived.world` | text.reading | `WORLD_YEAR` | [tpl_year.lived.world.template.json](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/tpl_year.lived.world.template.json) | 90 | 10 | 0 | 80 | 0 | by member |
| `tpl_year · lived.worldname` | text.vocab | `WORLD_YEAR` | [tpl_year.lived.worldname.template.json](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/tpl_year.lived.worldname.template.json) | 9 | 1 | 0 | 8 | 0 | by member |
| `tpl_year · lunar` | text.template | `LUNAR_SIDE` | [tpl_year.lunar.template.json](00_NEW_AXES/2_TO_HOME/LUNAR_SIDE/tpl_year.lunar.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `tpl_year · makeup` | text.template | `FAMILY_ENERGY_STATE` | [tpl_year.makeup.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.makeup.template.json) | 55 | 38 | 0 | 17 | 0 | by member |
| `tpl_year · mantra` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_year.mantra.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_year.mantra.template.json) | 55 | 38 | 0 | 17 | 0 | by member |
| `tpl_year · meet` | text.reading | `MEET_KIND` | [tpl_year.meet.template.json](00_NEW_AXES/2_TO_HOME/MEET_KIND/tpl_year.meet.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_year · react` | text.reading | `YEAR_REACTION_FAMILY_STRENGTH` | [tpl_year.react.template.json](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY_STRENGTH/tpl_year.react.template.json) | 44 | 44 | 0 | 0 | 0 | by member |
| `tpl_year · seasons` | text.reading | `FAMILY_PERIOD_POLE` | [tpl_year.seasons.template.json](00_NEW_AXES/2_TO_HOME/FAMILY_PERIOD_POLE/tpl_year.seasons.template.json) | 43 | 30 | 0 | 13 | 0 | by member |
| `tpl_year · star` | text.reading | `STAR` | [tpl_year.star.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_year.star.template.json) | 19 | 19 | 0 | 0 | 0 | by member |
| `tpl_year · tease` | text.teaser | `JIAZI` | [tpl_year.tease.template.json](00_NEW_AXES/1_TO_WRITE/JIAZI/tpl_year.tease.template.json) | 120 | 4 | 0 | 116 | 0 | by member |
| `tpl_year · title.animal` | text.vocab | `JIAZI` | [tpl_year.title.animal.template.json](00_NEW_AXES/1_TO_WRITE/JIAZI/tpl_year.title.animal.template.json) | 60 | 3 | 0 | 57 | 0 | by member |
| `tpl_year · title.domain` | text.vocab | `DOMAIN` | [tpl_year.title.domain.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/tpl_year.title.domain.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `tpl_year · title.feel` | text.vocab | `TEMPLATED` | [tpl_year.title.feel.template.json](TEMPLATED/tpl_year.title.feel.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.hex` | text.vocab | `TEMPLATED` | [tpl_year.title.hex.template.json](TEMPLATED/tpl_year.title.hex.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.hexline` | text.vocab | `TEMPLATED` | [tpl_year.title.hexline.template.json](TEMPLATED/tpl_year.title.hexline.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.land` | text.vocab | `GATE` | [tpl_year.title.land.template.json](00_NEW_AXES/2_TO_HOME/GATE/tpl_year.title.land.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_year · title.makeup` | text.vocab | `TEMPLATED` | [tpl_year.title.makeup.template.json](TEMPLATED/tpl_year.title.makeup.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.mantra` | text.vocab | `TEMPLATED` | [tpl_year.title.mantra.template.json](TEMPLATED/tpl_year.title.mantra.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.meet` | text.vocab | `MEET_KIND` | [tpl_year.title.meet.template.json](00_NEW_AXES/2_TO_HOME/MEET_KIND/tpl_year.title.meet.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `tpl_year · title.react` | text.vocab | `YEAR_REACTION_FAMILY` | [tpl_year.title.react.template.json](00_NEW_AXES/2_TO_HOME/YEAR_REACTION_FAMILY/tpl_year.title.react.template.json) | 22 | 22 | 0 | 0 | 0 | by member |
| `tpl_year · title.seasons` | text.vocab | `TEMPLATED` | [tpl_year.title.seasons.template.json](TEMPLATED/tpl_year.title.seasons.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.star` | text.vocab | `STAR` | [tpl_year.title.star.template.json](00_NEW_AXES/2_TO_HOME/STAR/tpl_year.title.star.template.json) | 19 | 19 | 0 | 0 | 0 | by member |
| `tpl_year · title.turn` | text.vocab | `TEMPLATED` | [tpl_year.title.turn.template.json](TEMPLATED/tpl_year.title.turn.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `tpl_year · title.world` | text.vocab | `TEMPLATED` | [tpl_year.title.world.template.json](TEMPLATED/tpl_year.title.world.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `tpl_year · turn` | text.reading | `TURN_KIND_POLE` | [tpl_year.turn.template.json](00_NEW_AXES/2_TO_HOME/TURN_KIND_POLE/tpl_year.turn.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `tpl_year · world` | text.reading | `WORLD_YEAR` | [tpl_year.world.template.json](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/tpl_year.world.template.json) | 90 | 20 | 0 | 70 | 0 | by member |
| `tpl_year · worldname` | text.vocab | `WORLD_YEAR` | [tpl_year.worldname.template.json](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/tpl_year.worldname.template.json) | 9 | 2 | 0 | 7 | 0 | by member |
| `metric.function_measure.level` | metric | `FUNCTION_MEASURE` | [metric.function_measure.level.template.json](FUNCTION_METRICS/metric.function_measure.level.template.json) | 15 | 0 | 15 | 0 | 0 | by member |
| `metric.day_measure.level` | metric | `DAY_MEASURE` | [metric.day_measure.level.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/metric.day_measure.level.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.pair_measure.level` | metric | `PAIR_MEASURE` | [metric.pair_measure.level.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/metric.pair_measure.level.template.json) | 7 | 0 | 7 | 0 | 0 | by member |
| `metric.domain_measure.level` | metric | `DOMAIN_MEASURE` | [metric.domain_measure.level.template.json](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/metric.domain_measure.level.template.json) | 3 | 0 | 3 | 0 | 0 | by member |
| `metric.pair_ring.number` | metric | `PAIR` | [metric.pair_ring.number.template.json](00_NEW_AXES/2_TO_HOME/PAIR/metric.pair_ring.number.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.element_share.percent` | metric | `ELEMENT` | [metric.element_share.percent.template.json](ELEMENT/metric.element_share.percent.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.volume.band` | metric | `ELEMENT` | [metric.volume.band.template.json](ELEMENT/metric.volume.band.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.role.pole` | metric | `ELEMENT` | [metric.role.pole.template.json](ELEMENT/metric.role.pole.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.condition.band` | metric | `CHART` | [metric.condition.band.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.condition.band.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.dm_strength.score` | metric | `CHART` | [metric.dm_strength.score.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.dm_strength.score.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.lift.step` | metric | `TIME_SPAN` | [metric.lift.step.template.json](00_NEW_AXES/2_TO_HOME/TIME_SPAN/metric.lift.step.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.loudness.level` | metric | `PERIOD` | [metric.loudness.level.template.json](00_NEW_AXES/2_TO_HOME/PERIOD/metric.loudness.level.template.json) | 3 | 0 | 3 | 0 | 0 | by member |
| `metric.parts_of_life.level` | metric | `DOMAIN` | [metric.parts_of_life.level.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/metric.parts_of_life.level.template.json) | 8 | 0 | 8 | 0 | 0 | by member |
| `metric.period_keywords.words` | metric | `PERIOD` | [metric.period_keywords.words.template.json](00_NEW_AXES/2_TO_HOME/PERIOD/metric.period_keywords.words.template.json) | 3 | 0 | 3 | 0 | 0 | by member |
| `metric.star_count.number` | metric | `CHART` | [metric.star_count.number.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.star_count.number.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.decade_strip.position` | metric | `CHART` | [metric.decade_strip.position.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.decade_strip.position.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.blueprint_figures.marks` | metric | `CHART` | [metric.blueprint_figures.marks.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.blueprint_figures.marks.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `metric.year_hexagram.reader` | metric | `HEXAGRAM` | [metric.year_hexagram.reader.template.json](00_NEW_AXES/2_TO_HOME/HEXAGRAM/metric.year_hexagram.reader.template.json) | 384 | 0 | 384 | 0 | 0 | by member |
| `metric.year_hexagram.world` | metric | `WORLD_YEAR` | [metric.year_hexagram.world.template.json](00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/metric.year_hexagram.world.template.json) | 9 | 0 | 9 | 0 | 0 | by member |
| `derived.birth_chart` | derived | `NONE` | [derived.birth_chart.template.json](00_NO_AXIS/derived.birth_chart.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `MEASURES.function_line` | text.reading | `FUNCTION_MEASURE_BAND` | [MEASURES.function_line.template.json](00_NEW_AXES/1_TO_WRITE/FUNCTION_MEASURE_BAND/MEASURES.function_line.template.json) | 75 | 0 | 0 | 75 | 0 | by member |
| `MEASURES.day_line` | text.reading | `DAY_MEASURE_BAND` | [MEASURES.day_line.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/MEASURES.day_line.template.json) | 30 | 0 | 0 | 30 | 0 | by member |
| `MEASURES.pair_line` | text.reading | `PAIR_MEASURE_BAND` | [MEASURES.pair_line.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/MEASURES.pair_line.template.json) | 21 | 0 | 0 | 21 | 0 | by member |
| `MEASURES.domain_line` | text.reading | `DOMAIN_MEASURE_BAND` | [MEASURES.domain_line.template.json](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/MEASURES.domain_line.template.json) | 9 | 0 | 0 | 9 | 0 | by member |
| `MEASURES.day_ask` | text.reading | `DAY_MEASURE` | [MEASURES.day_ask.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/MEASURES.day_ask.template.json) | 5 | 0 | 0 | 5 | 0 | by member |
| `MEASURES.pair_ask` | text.reading | `PAIR_MEASURE` | [MEASURES.pair_ask.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/MEASURES.pair_ask.template.json) | 7 | 0 | 0 | 7 | 0 | by member |
| `MEASURES.domain_ask` | text.reading | `DOMAIN_MEASURE` | [MEASURES.domain_ask.template.json](00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/MEASURES.domain_ask.template.json) | 3 | 0 | 0 | 3 | 0 | by member |
| `tpl_almanac · GOD · month_line` | text.reading | `GOD_DOMAIN_PERIOD_SIDE` | [tpl_almanac.GOD.month_line.template.json](GOD/tpl_almanac.GOD.month_line.template.json) | 60 | 0 | 0 | 60 | 0 | by member |
| `ELEMENT_GOD.edge_latent` | text.reading | `ELEMENT_GOD` | [ELEMENT_GOD.edge_latent.template.json](ELEMENT_GOD/ELEMENT_GOD.edge_latent.template.json) | 50 | 0 | 0 | 50 | 0 | by member |
| `tpl_almanac · ENERGY · day_portrait` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_almanac.ENERGY.day_portrait.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_almanac.ENERGY.day_portrait.template.json) | 34 | 0 | 0 | 34 | 0 | by member |
| `tpl_almanac · ENERGY · month_portrait` | text.reading | `FAMILY_ENERGY_STATE` | [tpl_almanac.ENERGY.month_portrait.template.json](00_NEW_AXES/1_TO_WRITE/FAMILY_ENERGY_STATE/tpl_almanac.ENERGY.month_portrait.template.json) | 34 | 0 | 0 | 34 | 0 | by member |
| `icon.el` | icon | `ELEMENT` | [icon.el.template.json](ELEMENT/icon.el.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `icon.fn` | icon | `FAMILY` | [icon.fn.template.json](FAMILY/icon.fn.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `icon.dom` | icon | `DOMAIN` | [icon.dom.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/icon.dom.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `icon.dm-measure` | icon | `DAY_MEASURE` | [icon.dm-measure.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/icon.dm-measure.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `icon.cm` | icon | `PAIR_MEASURE` | [icon.cm.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/icon.cm.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `icon.ic-condition` | icon | `CONDITION` | [icon.ic-condition.template.json](CONDITION/icon.ic-condition.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `icon.ar` | icon | `DIRECTION` | [icon.ar.template.json](00_NEW_AXES/2_TO_HOME/DIRECTION/icon.ar.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `icon.sign` | icon | `DAY_SIGN` | [icon.sign.template.json](00_NEW_AXES/2_TO_HOME/DAY_SIGN/icon.sign.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `icon.inline-el` | icon | `ELEMENT` | [icon.inline-el.template.json](ELEMENT/icon.inline-el.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `icon.inline-yy` | icon | `POLARITY` | [icon.inline-yy.template.json](00_NEW_AXES/2_TO_HOME/POLARITY/icon.inline-yy.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `image.dm_painting` | image | `STEM` | [image.dm_painting.template.json](STEM/image.dm_painting.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `image.dm_stage` | image | `STEM` | [image.dm_stage.template.json](STEM/image.dm_stage.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `image.stem_seal` | image | `STEM` | [image.stem_seal.template.json](STEM/image.stem_seal.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `image.stem_medallion` | image | `STEM` | [image.stem_medallion.template.json](STEM/image.stem_medallion.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `image.scroll_strip` | image | `STEM_ELEMENT` | [image.scroll_strip.template.json](00_NEW_AXES/2_TO_HOME/STEM_ELEMENT/image.scroll_strip.template.json) | 50 | 50 | 0 | 0 | 0 | by member |
| `image.energy_hero` | image | `ELEMENT_POLARITY` | [image.energy_hero.template.json](00_NEW_AXES/2_TO_HOME/ELEMENT_POLARITY/image.energy_hero.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `image.domain` | image | `DOMAIN` | [image.domain.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/image.domain.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `image.star_family` | image | `STAR_FAMILY` | [image.star_family.template.json](00_NEW_AXES/2_TO_HOME/STAR_FAMILY/image.star_family.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `image.life_chapter` | image | `GATE` | [image.life_chapter.template.json](00_NEW_AXES/2_TO_HOME/GATE/image.life_chapter.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `image.compat` | image | `COMPAT_ART` | [image.compat.template.json](00_NEW_AXES/2_TO_HOME/COMPAT_ART/image.compat.template.json) | 11 | 11 | 0 | 0 | 0 | by member |
| `image.year_element` | image | `ELEMENT` | [image.year_element.template.json](ELEMENT/image.year_element.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `image.year_sign` | image | `JIAZI` | [image.year_sign.template.json](00_NEW_AXES/1_TO_WRITE/JIAZI/image.year_sign.template.json) | 60 | 1 | 0 | 59 | 0 | by member |
| `image.dot_sign` | image | `ELEMENT` | [image.dot_sign.template.json](ELEMENT/image.dot_sign.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.CodexScreen.ENTRIES` | text.reading | `CODEX_ENTRY` | [code.CodexScreen.ENTRIES.template.json](00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/code.CodexScreen.ENTRIES.template.json) | 40 | 40 | 0 | 0 | 0 | by member |
| `code.journeyData.words_sheet` | text.reading | `TEMPLATED` | [code.journeyData.words_sheet.template.json](TEMPLATED/code.journeyData.words_sheet.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `code.depthResolve.GLOSS` | text.vocab | `GOD` | [code.depthResolve.GLOSS.template.json](GOD/code.depthResolve.GLOSS.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `code.depthResolve.STAR_GLOSS` | text.vocab | `STAR` | [code.depthResolve.STAR_GLOSS.template.json](00_NEW_AXES/2_TO_HOME/STAR/code.depthResolve.STAR_GLOSS.template.json) | 19 | 19 | 0 | 0 | 0 | by member |
| `code.dayMetrics.STAGE_EN` | text.vocab | `LIFE_STAGE` | [code.dayMetrics.STAGE_EN.template.json](00_NEW_AXES/2_TO_HOME/LIFE_STAGE/code.dayMetrics.STAGE_EN.template.json) | 12 | 12 | 0 | 0 | 0 | by member |
| `code.dayMetrics.facts` | text.template | `DAY_MEASURE` | [code.dayMetrics.facts.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/code.dayMetrics.facts.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.compatMetrics.facts` | text.template | `PAIR_MEASURE` | [code.compatMetrics.facts.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/code.compatMetrics.facts.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `code.CompatB1.WHERE` | text.vocab | `THREAD_STAND` | [code.CompatB1.WHERE.template.json](00_NEW_AXES/2_TO_HOME/THREAD_STAND/code.CompatB1.WHERE.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.almanacResolve.LIFT_WORD` | text.vocab | `LIFT` | [code.almanacResolve.LIFT_WORD.template.json](00_NEW_AXES/2_TO_HOME/LIFT/code.almanacResolve.LIFT_WORD.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.compatMetrics.TIE_WORD` | text.vocab | `TIE` | [code.compatMetrics.TIE_WORD.template.json](00_NEW_AXES/2_TO_HOME/TIE/code.compatMetrics.TIE_WORD.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `code.MetricBars.stand_words` | text.template | `LEVEL` | [code.MetricBars.stand_words.template.json](00_NEW_AXES/2_TO_HOME/LEVEL/code.MetricBars.stand_words.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.chartDepth.STRUCTURE_NAME` | text.vocab | `STRUCTURE` | [code.chartDepth.STRUCTURE_NAME.template.json](00_NEW_AXES/2_TO_HOME/STRUCTURE/code.chartDepth.STRUCTURE_NAME.template.json) | 22 | 22 | 0 | 0 | 0 | by member |
| `code.stars.STARS` | text.vocab | `STAR` | [code.stars.STARS.template.json](00_NEW_AXES/2_TO_HOME/STAR/code.stars.STARS.template.json) | 38 | 38 | 0 | 0 | 0 | by member |
| `code.positions.GATES` | text.vocab | `GATE` | [code.positions.GATES.template.json](00_NEW_AXES/2_TO_HOME/GATE/code.positions.GATES.template.json) | 16 | 16 | 0 | 0 | 0 | by member |
| `code.depthResolve.stars_claim` | text.template | `TEMPLATED` | [code.depthResolve.stars_claim.template.json](TEMPLATED/code.depthResolve.stars_claim.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.chaptersResolve.claim` | text.template | `TEMPLATED` | [code.chaptersResolve.claim.template.json](TEMPLATED/code.chaptersResolve.claim.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.dailyGuidance.RELATIONS` | text.reading | `FAMILY` | [code.dailyGuidance.RELATIONS.template.json](FAMILY/code.dailyGuidance.RELATIONS.template.json) | 40 | 40 | 0 | 0 | 0 | by member |
| `code.facesContent.PERSONA_READING` | text.reading | `GOD` | [code.facesContent.PERSONA_READING.template.json](GOD/code.facesContent.PERSONA_READING.template.json) | 50 | 50 | 0 | 0 | 0 | by member |
| `code.archetypeSource.STEM_CARD_DATA.elementIntro` | text.reading | `STEM` | [code.archetypeSource.STEM_CARD_DATA.elementIntro.template.json](STEM/code.archetypeSource.STEM_CARD_DATA.elementIntro.template.json) | 20 | 20 | 0 | 0 | 0 | by member |
| `derived.reader_input` | derived | `NONE` | [derived.reader_input.template.json](00_NO_AXIS/derived.reader_input.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `derived.place_search` | derived | `NONE` | [derived.place_search.template.json](00_NO_AXIS/derived.place_search.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.k2.K2_FUNCTIONS` | text.vocab | `FAMILY` | [code.k2.K2_FUNCTIONS.template.json](FAMILY/code.k2.K2_FUNCTIONS.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `derived.percent_of_chart` | derived | `NONE` | [derived.percent_of_chart.template.json](00_NO_AXIS/derived.percent_of_chart.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `derived.dm_name` | derived | `STEM` | [derived.dm_name.template.json](STEM/derived.dm_name.template.json) | 10 | 0 | 10 | 0 | 0 | by member |
| `derived.dm_strength_tests` | derived | `NONE` | [derived.dm_strength_tests.template.json](00_NO_AXIS/derived.dm_strength_tests.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.MergedViews.pillOf` | text.vocab | `POLE` | [code.MergedViews.pillOf.template.json](00_NEW_AXES/2_TO_HOME/POLE/code.MergedViews.pillOf.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.journeyData.EL_HZ` | text.vocab | `ELEMENT` | [code.journeyData.EL_HZ.template.json](ELEMENT/code.journeyData.EL_HZ.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `metric.intake_spend.percent` | metric | `CHART` | [metric.intake_spend.percent.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.intake_spend.percent.template.json) | 2 | 0 | 2 | 0 | 0 | by member |
| `code.RunSequence.body_mind_line` | text.template | `TEMPLATED` | [code.RunSequence.body_mind_line.template.json](TEMPLATED/code.RunSequence.body_mind_line.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.DomainsViews.claim` | text.template | `TEMPLATED` | [code.DomainsViews.claim.template.json](TEMPLATED/code.DomainsViews.claim.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `metric.relation.family` | metric | `ELEMENT` | [metric.relation.family.template.json](ELEMENT/metric.relation.family.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `code.EnergyJourney.RelationMark` | text.template | `FAMILY` | [code.EnergyJourney.RelationMark.template.json](FAMILY/code.EnergyJourney.RelationMark.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.journeyData.mechTitle` | text.template | `TEMPLATED` | [code.journeyData.mechTitle.template.json](TEMPLATED/code.journeyData.mechTitle.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `code.V5Views.AcrossChart` | text.template | `TEMPLATED` | [code.V5Views.AcrossChart.template.json](TEMPLATED/code.V5Views.AcrossChart.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `derived.reader_progress` | derived | `NONE` | [derived.reader_progress.template.json](00_NO_AXIS/derived.reader_progress.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.archetypeSchema.ELEMENTS` | text.vocab | `ELEMENT` | [code.archetypeSchema.ELEMENTS.template.json](ELEMENT/code.archetypeSchema.ELEMENTS.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.positions.DOMAIN_TAXONOMY` | text.vocab | `DOMAIN` | [code.positions.DOMAIN_TAXONOMY.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/code.positions.DOMAIN_TAXONOMY.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `code.depthResolve.statusLabel` | text.vocab | `STRUCTURE_STATUS` | [code.depthResolve.statusLabel.template.json](00_NEW_AXES/2_TO_HOME/STRUCTURE_STATUS/code.depthResolve.statusLabel.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.depthResolve.rescue_label` | text.template | `TEMPLATED` | [code.depthResolve.rescue_label.template.json](TEMPLATED/code.depthResolve.rescue_label.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.depthResolve.missing_label` | text.template | `TEMPLATED` | [code.depthResolve.missing_label.template.json](TEMPLATED/code.depthResolve.missing_label.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `code.depthResolve.need_label` | text.template | `SHOWN` | [code.depthResolve.need_label.template.json](00_NEW_AXES/2_TO_HOME/SHOWN/code.depthResolve.need_label.template.json) | 12 | 12 | 0 | 0 | 0 | by member |
| `derived.season_cell` | derived | `STEM_MONTH` | [derived.season_cell.template.json](00_NEW_AXES/2_TO_HOME/STEM_MONTH/derived.season_cell.template.json) | 120 | 0 | 120 | 0 | 0 | by member |
| `code.depthResolve.bond_label` | text.template | `BOND` | [code.depthResolve.bond_label.template.json](00_NEW_AXES/2_TO_HOME/BOND/code.depthResolve.bond_label.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `code.BlueprintFigures.TIE_ZH` | text.vocab | `BOND` | [code.BlueprintFigures.TIE_ZH.template.json](00_NEW_AXES/2_TO_HOME/BOND/code.BlueprintFigures.TIE_ZH.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `derived.age` | derived | `NONE` | [derived.age.template.json](00_NO_AXIS/derived.age.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `derived.date` | derived | `NONE` | [derived.date.template.json](00_NO_AXIS/derived.date.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.chaptersResolve.FN_WORD` | text.vocab | `FAMILY` | [code.chaptersResolve.FN_WORD.template.json](FAMILY/code.chaptersResolve.FN_WORD.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.chaptersResolve.decade_label` | text.template | `TEMPLATED` | [code.chaptersResolve.decade_label.template.json](TEMPLATED/code.chaptersResolve.decade_label.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.ChaptersViews.year_head` | text.template | `TEMPLATED` | [code.ChaptersViews.year_head.template.json](TEMPLATED/code.ChaptersViews.year_head.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `code.ChaptersViews.years_lock` | text.template | `TEMPLATED` | [code.ChaptersViews.years_lock.template.json](TEMPLATED/code.ChaptersViews.years_lock.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.chaptersResolve.LAND_VERB` | text.vocab | `EVENT_KIND` | [code.chaptersResolve.LAND_VERB.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND/code.chaptersResolve.LAND_VERB.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `code.chaptersResolve.brings` | text.template | `TEMPLATED` | [code.chaptersResolve.brings.template.json](TEMPLATED/code.chaptersResolve.brings.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `metric.chapter_board.weight` | metric | `DOMAIN` | [metric.chapter_board.weight.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/metric.chapter_board.weight.template.json) | 8 | 0 | 8 | 0 | 0 | by member |
| `code.depthResolve.domain_intro` | text.template | `TEMPLATED` | [code.depthResolve.domain_intro.template.json](TEMPLATED/code.depthResolve.domain_intro.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.DepthViews.seatHead` | text.template | `TEMPLATED` | [code.DepthViews.seatHead.template.json](TEMPLATED/code.DepthViews.seatHead.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.depthResolve.seat_meta` | text.template | `TEMPLATED` | [code.depthResolve.seat_meta.template.json](TEMPLATED/code.depthResolve.seat_meta.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.depthResolve.gap_label` | text.template | `TEMPLATED` | [code.depthResolve.gap_label.template.json](TEMPLATED/code.depthResolve.gap_label.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.depthResolve.period_label` | text.template | `TEMPLATED` | [code.depthResolve.period_label.template.json](TEMPLATED/code.depthResolve.period_label.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `code.domainsResolve.notes` | text.template | `TEMPLATED` | [code.domainsResolve.notes.template.json](TEMPLATED/code.domainsResolve.notes.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `code.domainsResolve.OWN` | text.vocab | `DOMAIN` | [code.domainsResolve.OWN.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN/code.domainsResolve.OWN.template.json) | 8 | 8 | 0 | 0 | 0 | by member |
| `code.DepthViews.domain_frames` | text.template | `TEMPLATED` | [code.DepthViews.domain_frames.template.json](TEMPLATED/code.DepthViews.domain_frames.template.json) | 9 | 9 | 0 | 0 | 0 | by member |
| `code.JourneyStage.v5Next` | text.template | `TEMPLATED` | [code.JourneyStage.v5Next.template.json](TEMPLATED/code.JourneyStage.v5Next.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.depthResolve.star_where` | text.template | `TEMPLATED` | [code.depthResolve.star_where.template.json](TEMPLATED/code.depthResolve.star_where.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `code.DepthViews.stars_years_lock` | text.template | `TEMPLATED` | [code.DepthViews.stars_years_lock.template.json](TEMPLATED/code.DepthViews.stars_years_lock.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `derived.mentor_reply` | derived | `NONE` | [derived.mentor_reply.template.json](00_NO_AXIS/derived.mentor_reply.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.dailyGuidance.ELEMENT_HOURS` | text.vocab | `ELEMENT` | [code.dailyGuidance.ELEMENT_HOURS.template.json](ELEMENT/code.dailyGuidance.ELEMENT_HOURS.template.json) | 30 | 30 | 0 | 0 | 0 | by member |
| `code.CodexScreen.ref` | text.template | `CODEX_ENTRY` | [code.CodexScreen.ref.template.json](00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/code.CodexScreen.ref.template.json) | 8 | 7 | 0 | 0 | 1 | by member |
| `code.depthResolve.FAMILY_NOUN` | text.vocab | `FAMILY` | [code.depthResolve.FAMILY_NOUN.template.json](FAMILY/code.depthResolve.FAMILY_NOUN.template.json) | 5 | 5 | 0 | 0 | 0 | by member |
| `code.depthResolve.shareWords` | text.vocab | `TEMPLATED` | [code.depthResolve.shareWords.template.json](TEMPLATED/code.depthResolve.shareWords.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `code.depthResolve.WHEN` | text.vocab | `TEMPLATED` | [code.depthResolve.WHEN.template.json](TEMPLATED/code.depthResolve.WHEN.template.json) | 7 | 7 | 0 | 0 | 0 | by member |
| `code.dayMetrics.labels` | text.vocab | `DAY_MEASURE` | [code.dayMetrics.labels.template.json](00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/code.dayMetrics.labels.template.json) | 10 | 6 | 0 | 0 | 4 | by member |
| `code.compatMetrics.labels` | text.vocab | `PAIR_MEASURE` | [code.compatMetrics.labels.template.json](00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/code.compatMetrics.labels.template.json) | 14 | 9 | 0 | 0 | 5 | by member |
| `code.almanac.RARITY` | text.vocab | `LEAD_KIND` | [code.almanac.RARITY.template.json](00_NEW_AXES/2_TO_HOME/LEAD_KIND/code.almanac.RARITY.template.json) | 36 | 25 | 0 | 0 | 11 | by member |
| `code.AlmanacViews.CODEX_NOTE` | text.vocab | `CODEX_ENTRY` | [code.AlmanacViews.CODEX_NOTE.template.json](00_NEW_AXES/2_TO_HOME/CODEX_ENTRY/code.AlmanacViews.CODEX_NOTE.template.json) | 8 | 4 | 0 | 0 | 4 | by member |
| `code.CompatB1.TIE` | text.vocab | `PAIR_RELATION` | [code.CompatB1.TIE.template.json](00_NEW_AXES/2_TO_HOME/PAIR_RELATION/code.CompatB1.TIE.template.json) | 10 | 10 | 0 | 0 | 0 | by member |
| `code.AlmanacDayB1.condition_head` | text.template | `TEMPLATED` | [code.AlmanacDayB1.condition_head.template.json](TEMPLATED/code.AlmanacDayB1.condition_head.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `code.CompatB1.measuresHead` | text.template | `TEMPLATED` | [code.CompatB1.measuresHead.template.json](TEMPLATED/code.CompatB1.measuresHead.template.json) | 6 | 6 | 0 | 0 | 0 | by member |
| `code.almanacResolve.landing_clause` | text.template | `TEMPLATED` | [code.almanacResolve.landing_clause.template.json](TEMPLATED/code.almanacResolve.landing_clause.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.AlmanacViews.energy_row` | text.template | `POLE` | [code.AlmanacViews.energy_row.template.json](00_NEW_AXES/2_TO_HOME/POLE/code.AlmanacViews.energy_row.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.AlmanacViews.also_touched` | text.template | `TEMPLATED` | [code.AlmanacViews.also_touched.template.json](TEMPLATED/code.AlmanacViews.also_touched.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.AlmanacMonthB1.landHead` | text.template | `TEMPLATED` | [code.AlmanacMonthB1.landHead.template.json](TEMPLATED/code.AlmanacMonthB1.landHead.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.AlmanacViews.season_month_line` | text.template | `TEMPLATED` | [code.AlmanacViews.season_month_line.template.json](TEMPLATED/code.AlmanacViews.season_month_line.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.AlmanacDayB1.void_line` | text.reading | `TEMPLATED` | [code.AlmanacDayB1.void_line.template.json](TEMPLATED/code.AlmanacDayB1.void_line.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `metric.period_landing.gates` | metric | `GATE` | [metric.period_landing.gates.template.json](00_NEW_AXES/2_TO_HOME/GATE/metric.period_landing.gates.template.json) | 4 | 0 | 4 | 0 | 0 | by member |
| `metric.period_mix.adds` | metric | `ELEMENT` | [metric.period_mix.adds.template.json](ELEMENT/metric.period_mix.adds.template.json) | 5 | 0 | 5 | 0 | 0 | by member |
| `metric.season_month.state` | metric | `CHART` | [metric.season_month.state.template.json](00_NEW_AXES/2_TO_HOME/CHART/metric.season_month.state.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `derived.pillar_sign` | derived | `JIAZI` | [derived.pillar_sign.template.json](00_NEW_AXES/1_TO_WRITE/JIAZI/derived.pillar_sign.template.json) | 60 | 0 | 60 | 0 | 0 | by member |
| `derived.circle_seat` | derived | `NONE` | [derived.circle_seat.template.json](00_NO_AXIS/derived.circle_seat.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `metric.pair_relation.tie` | metric | `PAIR` | [metric.pair_relation.tie.template.json](00_NEW_AXES/2_TO_HOME/PAIR/metric.pair_relation.tie.template.json) | 1 | 0 | 1 | 0 | 0 | by member |
| `derived.year_name` | derived | `JIAZI` | [derived.year_name.template.json](00_NEW_AXES/1_TO_WRITE/JIAZI/derived.year_name.template.json) | 60 | 0 | 60 | 0 | 0 | by member |
| `code.yearSign.YEAR_ANIMAL` | text.vocab | `ANIMAL` | [code.yearSign.YEAR_ANIMAL.template.json](00_NEW_AXES/2_TO_HOME/ANIMAL/code.yearSign.YEAR_ANIMAL.template.json) | 12 | 12 | 0 | 0 | 0 | by member |
| `code.AlmanacViews.CUE` | text.vocab | `DOMAIN_STATE` | [code.AlmanacViews.CUE.template.json](00_NEW_AXES/2_TO_HOME/DOMAIN_STATE/code.AlmanacViews.CUE.template.json) | 4 | 4 | 0 | 0 | 0 | by member |
| `code.yearReactions.REACTION_ID` | text.vocab | `YEAR_REACTION` | [code.yearReactions.REACTION_ID.template.json](00_NEW_AXES/2_TO_HOME/YEAR_REACTION/code.yearReactions.REACTION_ID.template.json) | 14 | 13 | 0 | 0 | 1 | by member |
| `code.almanac.BOND_KIND` | text.vocab | `EVENT_KIND` | [code.almanac.BOND_KIND.template.json](00_NEW_AXES/2_TO_HOME/EVENT_KIND/code.almanac.BOND_KIND.template.json) | 12 | 8 | 0 | 0 | 4 | by member |
| `code.heluo.GRID` | text.vocab | `HEXAGRAM` | [code.heluo.GRID.template.json](00_NEW_AXES/2_TO_HOME/HEXAGRAM/code.heluo.GRID.template.json) | 64 | 64 | 0 | 0 | 0 | by member |
| `code.almanacResolve.ahead` | text.template | `TEMPLATED` | [code.almanacResolve.ahead.template.json](TEMPLATED/code.almanacResolve.ahead.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.AlmanacYearB2.lock_whole_year` | text.template | `TEMPLATED` | [code.AlmanacYearB2.lock_whole_year.template.json](TEMPLATED/code.AlmanacYearB2.lock_whole_year.template.json) | 1 | 1 | 0 | 0 | 0 | by member |
| `code.ProfileScreen.energy_current` | text.vocab | `POLARITY` | [code.ProfileScreen.energy_current.template.json](00_NEW_AXES/2_TO_HOME/POLARITY/code.ProfileScreen.energy_current.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `derived.true_solar_time` | derived | `NONE` | [derived.true_solar_time.template.json](00_NO_AXIS/derived.true_solar_time.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `derived.account_email` | derived | `NONE` | [derived.account_email.template.json](00_NO_AXIS/derived.account_email.template.json) | 1 | 0 | 1 | 0 | 0 | no axis |
| `code.ChartResonanceScreen.HOURS` | text.vocab | `BRANCH` | [code.ChartResonanceScreen.HOURS.template.json](00_NEW_AXES/2_TO_HOME/BRANCH/code.ChartResonanceScreen.HOURS.template.json) | 36 | 36 | 0 | 0 | 0 | by member |
| `code.ChartResonanceScreen.ROUNDS` | text.vocab | `TEMPLATED` | [code.ChartResonanceScreen.ROUNDS.template.json](TEMPLATED/code.ChartResonanceScreen.ROUNDS.template.json) | 15 | 15 | 0 | 0 | 0 | by member |
| `code.ChartResonanceScreen.confNote` | text.reading | `TEMPLATED` | [code.ChartResonanceScreen.confNote.template.json](TEMPLATED/code.ChartResonanceScreen.confNote.template.json) | 3 | 3 | 0 | 0 | 0 | by member |
| `code.ChartResonanceScreen.result_templates` | text.template | `TEMPLATED` | [code.ChartResonanceScreen.result_templates.template.json](TEMPLATED/code.ChartResonanceScreen.result_templates.template.json) | 2 | 2 | 0 | 0 | 0 | by member |
| `derived.element_colour` | derived | `ELEMENT` | [derived.element_colour.template.json](ELEMENT/derived.element_colour.template.json) | 5 | 0 | 5 | 0 | 0 | by member |

## 9. The sums of the slots against the numbers of the map

The slots are counted from the templates. The numbers of the map are summed from `datamap/variables.json`. Each line says how the two meet.

| What | The templates | The map | How they meet |
|---|---|---|---|
| Templates | 359 | 359 variables | One template a variable. |
| Slots pointed at | 8,707 | 8,562 written and 327 written and out of reach: 8,889 | -182, in 6 variables listed below (-182). |
| Slots to write | 909 | 725 units missing: 328 on chart classes (the number REA_03 prints) and 397 on the 7 variables keyed by a year (JIAZI, WORLD_YEAR), where one year is due each year. And 184 units of the year sign due next on the 12 variables written again for each year sign, 戊申 (92 units on 6 variables) and the lived form of 丙午 (92 units on 6 variables). 909 in all | Equal. |
| Slots worked out | 756 | 489 units of 26 metrics, never written. 17 derived facts, which have no units | 489 slots of metrics, one a unit. 267 slots of derived facts, one a member, or one for a fact with no axis. |
| Slots unreachable | 794 | not a number of the map | The cells of members by forms by alternates for which no line is due. They are the cells cut under `units`, less the lines the station writes for them all the same, which are pointed at and marked out of reach. For text held in code they are the cells the map names under `cells_with_no_line`. |
| Every slot | 11,166 | 10,643 cells (members by forms by alternates, summed) | More slots than cells: a line written again for each year sign has a slot for each sign written and for the sign due next, a cell that holds several lines has a slot for each, and a fact with no axis has one slot. |

### The 6 variables where the slots are not the numbers of the map

| Variable | Pointed at | The map: written | Difference | To write | The map: missing | Difference | Why |
|---|---|---|---|---|---|---|---|
| `code.dayMetrics.facts` | 5 | 142 | -137 | 0 | 0 | 0 | The map counts 142 lines, and the template points at 5 cells: a cell holds more than one line, or a line sits beside the table. The lines sit in code, so the template has one slot a cell. 142 sentences counted by the audit of 2026-12-03 over 2,000 days. Not recounted: COUNT_UNPROVEN. |
| `code.compatMetrics.facts` | 7 | 53 | -46 | 0 | 0 | 0 | The map counts 53 lines, and the template points at 7 cells: a cell holds more than one line, or a line sits beside the table. The lines sit in code, so the template has one slot a cell. 53 sentences counted by the audit of 2026-12-03 over 1,797 pairs. Not recounted: COUNT_UNPROVEN. |
| `code.depthResolve.need_label` | 12 | 10 | +2 | 0 | 0 | 0 | The template points at 12 cells and the map counts 10 lines: cells share a line, or a line is not keyed by the member. The lines sit in code, so the map does not name the cells. 10 of 12: three state words, five rank words and two absent lines. The rank words and the absent lines are not keyed by the state. |
| `code.BlueprintFigures.TIE_ZH` | 6 | 4 | +2 | 0 | 0 | 0 | The template points at 6 cells and the map counts 4 lines: cells share a line, or a line is not keyed by the member. The lines sit in code, so the map does not name the cells. 4 signs over 6 kinds: bind and frame share 合, punish and selfpunish share 刑. |
| `code.dayMetrics.labels` | 6 | 7 | -1 | 0 | 0 | 0 | The map counts 7 lines, and the template points at 6 cells: a cell holds more than one line, or a line sits beside the table. The lines sit in code, so the template has one slot a cell. 7 of 10: five names and the two ends of the one thread. |
| `code.almanac.RARITY` | 25 | 27 | -2 | 0 | 0 | 0 | The map counts 27 lines, and the template points at 25 cells: a cell holds more than one line, or a line sits beside the table. The lines sit in code, so the template has one slot a cell. Units as counted: 27. RARITY holds 25 phrases (11 for a day, 7 for a month, 7 for a year, 7 of them distinct) and RARITY_EXACT holds 2 more for an exact return of the pillar. A quiet period has none. |

Sum of the differences: pointed at -182, to write 0.

## 10. Slots a writer has filled

A writer fills the value of an empty slot in a template. This section counts them on every run of the tool. `--check` does not compare it, so a filled slot never fails the check.

<!-- GENERATED:datamap:filled START -->

Filled: 0 of 909 slots to write. Still empty: 909.

<!-- GENERATED:datamap:filled END -->
