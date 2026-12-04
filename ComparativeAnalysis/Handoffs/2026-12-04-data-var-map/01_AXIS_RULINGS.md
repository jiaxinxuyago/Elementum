# The data variable map: the director's rulings on axes and classes

Date 2026-12-04. The owner gave leave to decide axis and classification questions without asking ("no need for me to approve each axis or classification decisions, go ahead with your most recommended and reasonable choices"). These rulings answer the thirteen open questions of the Phase 1B inventory (`work/1b/SUMMARY.md` section 8) and fix the rules the map is built by. Every builder applies them. Each ruling that creates a new axis or a special family is flagged in the map, so the owner sees it.

## A. The three numbers of a variable

A variable has three numbers, never mixed:
- **count**: the variants in its axis family. This is the number of archetypes that must each have their own content. It is what `[AXIS] × [Count]` shows.
- **forms**: the lines one variant holds for different moments or tiers of the same archetype (a tense: lived, now, coming, ahead. A depth: teaser and full). A form is not an archetype.
- **alternates**: interchangeable versions of the same line (a, b), written so a daily reader does not meet the same sentence. An alternate is not an archetype.

`units = count × forms × alternates`, less the cells the engine cannot reach. The map records all three and the units. Tense and the a and b variants (question 5) are therefore forms and alternates, not axes.

## B. Rulings on the thirteen questions

1. **The seat class.** The axis is `GOD_POSITION`, GOD × POSITION, 70 (ten gods by seven seats. The day stem is the Day Master and holds no god). The seat fields that only the switch-off screens draw (reading, domain_readings, relations, turn_catalyst, turn_friction, shadow_line, health_line) go to the obsolete section with the status `written_no_page`, flagged `NO_DOOR` for the owner: the content is written and the new design has no page that opens it.
2. **CONDITION.** Two axes, as the code has them: `CONDITION` × 3 (Overfueled, Balanced, Underfueled) and `REMEDY` × 2 (Channel, Refill). The station folder CONDITION holds both and keeps its name. The map records the folder for each.
3. **FAMILY.** One axis, `FAMILY` × 5, named "Function" in display, since the app calls the five ten-god families the five functions. Member ids: body, mind, expression, action, order. Each member lists its aliases, so every key set in the code resolves to it: body = self = own = 比劫. mind = resource = seal = feeds you = 印. expression = output = you feed = 食傷. action = wealth = you shape = 財. order = officer = shapes you = 官殺. An energy's relation to the Day Master is this same class, seen from the Day Master. The folder FUNCTION_METRICS is keyed by FAMILY.
4. **The yin lines.** `ELEMENT_PAIR` stays 25 (the Day Master's element by the energy's element). A yin line is a sparse override inside a pair, written only where the reading differs (the corpus rule), not a second axis. The scroll strips are a different class: `STEM_ELEMENT`, STEM × ELEMENT, 50 (one painting for each Day Master and each energy). It has no station folder: `NEW_AXIS`.
5. **Tense and a, b.** Forms and alternates. See A.
6. **ENERGY_STATE.** One axis, `ENERGY_STATE` × 7, as the Almanac engine computes it (how a period's energy stands to the chart: four states for another element, three for the core's own). It is a computed class, a join of POLE, VOLUME and CONDITION: `NEW_AXIS` and `SPECIAL_FAMILY`.
7. **The year.** The year sign's axis is `JIAZI` × 60 (the sixty stem-branch signs). It is a calendar class, not a chart class: one sign is needed each year, three are written (乙巳 lived, 丙午, 丁未). `NEW_AXIS` and `SPECIAL_FAMILY` (calendar, grows one a year). The year's own classes are separate axes, each proven from the engine: `ANIMAL` × 12, `YEAR_REACTION` × 14, `WORLD_YEAR` × 9, `HEXAGRAM` × 64 (each with its six lines as forms) and `TRIGRAM` × 8. All `NEW_AXIS`.
8. **Compatibility.** Four classes, each its own axis: the pair's reading by `ELEMENT_PAIR_UNORDERED` × 15 (the owner's ruling CBR-4 A), its teaser by `PAIR_RELATION` × 5, its measures by `PAIR_MEASURE` × 7 with their outcomes, and its painting by the pair's picture class (count from the files and the code). Every one is `SPECIAL_FAMILY`: its home is two charts at once.
9. **The grain of a measure line.** The mark and the line are two variables. The mark is a `metric`: its outcomes are `LEVEL` × 5, or `THREAD_STAND` × 5 for a thread. The written line is `text.reading` at the grain the owner ruled (CBR-1 A) and the corpus used: a level measure's line by `LEVEL_BAND` × 3 (low, middle, high), a function trait's line also by `POLE` × 2 (so 6 a trait, as the 60 retired drafts were), a thread's line by its 3 stands. Compound axes are named by the measure family: `FUNCTION_MEASURE_BAND`, `DAY_MEASURE_BAND`, `PAIR_MEASURE_BAND`, `DOMAIN_MEASURE_BAND`. All `NEW_AXIS` and `SPECIAL_FAMILY` (keyed by a computed outcome).
10. **The Blueprint.** The season is `STEM_MONTH`, STEM × the month's BRANCH, 120: the classical table of each Day Master in each month (調候). The structure is `STRUCTURE` × 11 with its status as a form (3), plus what breaks it. Phase 2 counts the cells the engine can reach by running it over a large set of charts, and that number is the count. Until then it carries `COUNT_UNPROVEN`. Both `NEW_AXIS`.
11. **Written and unread.** Content that is written and that no page of the new design draws goes to the obsolete section with the status `written_no_page` and the flag `NO_DOOR`: k2_overview, structural_interaction, face_teaser, the legacy card tables and the like. The Self-Report goes there as `parked_by_ruling` (GD14: no door, code stays). What only the switch-off screens draw (the Elemental Draw and the older reading screens) goes there as `old_design_only`, to be deleted on release.
12. **Text with no station file.** The Codex entries, the daily guidance lines, PERSONA_READING, the measure fact sentences and the other code tables that the new design draws ARE variables of the map, with `source: code` and the flag `NOT_IN_STATION`. The rule since 2026-11-29 is that every line a reader sees comes from the station. This task records where each must go. It does not move text out of code tonight (that changes app code and reading files other sessions are writing).
13. **STEM_BAND_PATTERN × 150.** Obsolete: the folder is held and empty, no pattern grain is left in code, and nothing reads it. It is listed in the obsolete section and flagged `AXIS_CHANGED`, because REA_01 and REA_03 still name it. The contract file `src/contract/archetypeSchema.js` describes the legacy model. The generated map module replaces it as the source of axes. The file itself is app code and is left in place, listed as legacy.

## C. Flags

`NEW_AXIS`, `SPECIAL_FAMILY`, `COUNT_UNPROVEN`, `AXIS_CHANGED` (brief, section 4b), and two more from the inventory:
- `NO_DOOR`: written content that no page of the new design opens.
- `NOT_IN_STATION`: text a reader sees that lives in code and has no station file.

## D. Naming

- An axis id is UPPER_SNAKE. A compound joins its parts with `_` in the id and `·` in display (`ELEMENT_GOD`, shown `ELEMENT·GOD`). The station's folder names are kept where a folder exists. The folder POSITION is the axis `GOD_POSITION`. The folder TG_PATTERN is the axis `TG_PAIRING` (nine named classical pairings of gods), so it is never again confused with the contract's five chart patterns, which are obsolete.
- A variable id carries its axis when a key name is shared across axes (the station has six such names): `<AXIS>.<key>` is the full id everywhere, as the inventory already writes it (`CONDITION.term`, `POSITION.term`).
- One order for ELEMENT in the map: wood, fire, earth, metal, water (the generating cycle). The wheel's own drawing order is a layout fact, not the taxonomy.
- DOMAIN is the 8 live parts of life. The contract's 4 and the Self-Report's 5 are obsolete lists.
- TIER is free, seeker, advisor.

## E. Rulings added after the buddy checks of Phase 1 (2026-12-04, 09:10 UTC)

14. **decade_lines is live.** The second walk drew it (a domain page, the By decade tab, Advisor). It is taken out of ruling 11's list.
15. **Keys are not content.** A station field that only steers a lookup (an id, a tag list, a note the code never prints) has the status `key`. It is not a variable of the map and not obsolete. It is listed once, in a short table of keys in the variables file (`keys`), so nobody writes content for it. `STEM.door_note` is a key. `POSITION.domains` is content: the Birth chart prints it.
16. **Text the Mentor is given.** `RELATIONS`, `PERSONA_READING` and any other code table that is sent to the Mentor as context and never drawn is a live variable (`source.kind: code`, `NOT_IN_STATION`), bound to one field of `guidance.mentor` named "Mentor context (sent to the model, never drawn)". A code table with no importer at all (`PERSONA_DOMAINS`, `ENERGY_CONTENT`, `RIBBON_INTRO`, `DM_READING_FALLBACK`) goes to the obsolete list as `written_no_page`, `lives_in` its code path.
17. **A template keyed by two levels is a compound.** Its axis is the compound of both levels and its count is the product less the cells that do not exist (`tpl_ladder · in_you` is FAMILY·VOLUME 25, `nature_pair` is ELEMENT_PAIR less the five same pairs, 20). Where the second level is a fixed set of parts of one reading (heading, body, try) it is a form, not an axis: `tpl_ladder · condition` is CONDITION 3 with 3 forms, `tpl_compat · pairs` is ELEMENT_PAIR_UNORDERED 15 with 3 forms.
18. **A yes needs a reader.** A row whose only evidence of being drawn is one or two matched strings stands as live only with a reader named on a switch-on page.
19. **The older year page.** `AlmanacYearB1` is what the new year page falls back to when the picked year has no reading. It is recorded as pages of its own (`almanac.year.fallback.*`) and flagged for the owner in the report: from 4 February 2027 a reader can meet the older layout through the year switch.
20. **POLE and the side of a period.** The axis POLE has three members: grow, release, keep. Aliases: catalyst = grow, friction = release, balanced = even = keep (what the reader does with an energy of the chart). helping and heavy are a different class: `PERIOD_SIDE` × 2, the side a decade's, year's or day's energy takes for this chart (helping when its element is one the chart grows, or the core of an Underfueled chart. heavy otherwise: `domainsResolve.js`:72, `almanacResolve.js`:102). It is the coarse grain of ENERGY_STATE and content is keyed by it (`GOD.decade_lines`), so it is an axis, computed: `SPECIAL_FAMILY`, and `NEW_AXIS` if REA_01 does not name it.

## F. After the third check of the inventory (2026-12-04, 09:25 UTC)

The third check (`work/1b/QA3.md`) left two fields wrong in `work/1b`. They are not fixed there. Phase 2A applies them as it builds the base, and the Phase 2 check tests both:
- `GOD.decade_lines`: DOMAIN × 7 (3 a god) · PERIOD_SIDE × 2, forms TENSE × 2. Not POLE.
- `STEM_CARD_DATA · identity.elementIntro`: `mentor_context`, live, `NOT_IN_STATION` (STEM × 10, a punch and an expand line each. `consultantPayload.js`:148). The table's other legacy fields stay `written_no_page`.

21. **A sentence written in JSX that has a station twin.** `tpl_hour_chip` and `tpl_relation_row` are drawn from JSX, and the station holds each in older words that no code reads. The field's variable is the station id (`tpl_hour_chip`, `tpl_relation_row`), live, with `source.kind: code`, the flag `NOT_IN_STATION` and a note that names the station twin as the home the code must come to read. The twin is not obsolete. The share card line (`tpl_share_coreline`) is drawn nowhere: obsolete, `written_no_page`.
22. **The Self-Report and the Mentor.** `tpl_self_report` stays `parked_by_ruling` in the obsolete list (GD14). Its row notes that a reader who owns one still has it sent to the Mentor (`consultantPayload.js`:162).
23. **Sets used as tags.** Every set a tag names is in `axes.json`: the six the third check lists (STRENGTH_TEST_OUTCOME, TEST_RESULT, ROLE_STATE, BRIDGE, PRESENCE, NEED_STATE) and every compound id (FAMILY_VOLUME and the rest), each with count, parts and proof.

## G. After the second check of the census (2026-12-04, 10:00 UTC)

24. **The older year page is a safety net, not a page of the map.** `AlmanacYearB2.jsx`:101 draws the older layout (`Fallback`, AlmanacYearB1) when the picked year has no reading or the model fails. With today's clock every year the switch offers has a reading, so no reader meets it. From 4 February 2027 the switch's year before (the Fire Horse year in its lived form) and year after (the Earth Monkey year) have none, and a Seeker or Advisor lands on the older layout. This replaces ruling 19: the five `almanac.year.fallback.*` ids go to the obsolete list as `old_design_only`, with one row a card shape, and are not bound field by field. The map records the true need on the year's variables: the year sign class is `JIAZI`, one sign and one lived form a year, and the flag note on `JIAZI` says what is due by 4 February 2027. The report to the owner names it as a defect to rule on.
25. **A field seen on one date or one input.** The 38 LABEL fields the second check lists as data (`work/1a/QA2.md`, note 3) are data. Bind each from the code line the check names.

## H. After the director's review of the base (2026-12-04, 10:04 UTC)

26. **A line written again for each year sign: the `per` model.** The count of a variable is the number of chart archetypes that each need their own line. A year sign is not a chart archetype: it is the calendar, and one sign is due a year. So a variable keyed by a year sign AND a chart class has `axis` = the chart class and `count` = its count (FAMILY_ENERGY_STATE 17, FAMILY_PERIOD_POLE 13, POLE 3, EVENT_KIND_GATE with none 25), and three more keys: `per: "JIAZI"`, `per_count: 60`, `per_written` (the signs written today, with their names in `notes`). `units` is the need of ONE sign (count × forms × alternates). `written` is counted over every sign written. It is shown as `FAMILY·ENERGY_STATE × 17, each year sign`. The compound ids JIAZI_LANDING, JIAZI_FAMILY_ENERGY_STATE, JIAZI_FAMILY_PERIOD_POLE and JIAZI_POLE are not axes of the catalogue. They stay as `aliases` so older bindings resolve. A variable keyed by the year sign alone (the sign's name, its tease, its painting) keeps `axis: JIAZI`, count 60, with the note that one is due a year. The landing's reach differs by sign (13 to 21 of 25): that goes in `notes`.
27. **STRUCTURE_STATE × 87 stands.** It replaces the reading of ruling 10 that made the status a form: a breaker fixes the status, so the two do not multiply. The engine met 87 of the 88 states the code allows.
28. **DIRECTION.** DIRECTION × 2 (grow, release) is POLE without keep, used where no line is written or drawn for an energy held even. The compound of ELEMENT, GOD and DIRECTION is named `ELEMENT_GOD_DIRECTION` (100), not ELEMENT_GOD_POLE.
29. **Three tiers of a new axis.** Ninety-four axes have no folder and no name in REA_01, because the `TEMPLATED` folder and the code have held their content without naming the class. Every `NEW_AXIS` axis carries `new_axis_tier`, and every output lists the three apart:
   - `to_write`: a ruling asks for content keyed by this class that is not written. The owner's action list.
   - `to_home`: its content is written and drawn. It lives inside a `TEMPLATED` file or in code and needs only a name and a home.
   - `part_only`: no variable is keyed by it alone. It is a part of a compound or a set of outcomes.
30. **The Free portrait of a day and a month (UX7 A).** Its grain is FAMILY_ENERGY_STATE 17, two paragraphs, after the year's Free portrait. It is the director's proposal and is listed with the judgement calls for the owner.

## I. Rulings on the page builders' disputes (2026-12-04, from 10:20 UTC)

On `work/2/disputes_4.md` (the year, the profile, the upgrade sheet):
31. Accepted as the code reads: BRANCH × 12 (the hour finder's twelve hours), ANIMAL × 12, YEAR_REACTION × 14 and EVENT_KIND × 6 are each keyed alone by code text, and HEXAGRAM has a Chinese name on the page. Their variables join the base with `NOT_IN_STATION`, and the tier of each axis is set again by script at the merge.
32. `metric.year_sign.figure` becomes two metrics: `metric.year_hexagram.reader` (HEXAGRAM × 64, one of six lines marked, needs the birth hour) and `metric.year_hexagram.world` (WORLD_YEAR × 9, entered by hand, ends in 2032).
33. The seat names (`POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`) are built in code and the station keys are unread twins: ruling 21 applies (`source.kind: code`, `NOT_IN_STATION`, the twin named as the home).
34. The meetings section of the year's zodiac reading is a page template of its own, `almanac.year.zodiac.meetings`, `from_code: true`, on MEET_KIND × 4.
35. A line written once for every reader has the axis `TEMPLATED` × 1. Its versions by an outcome of the flow (the hour finder's three confidence lines) are forms.
36. A catalogue with no singleton shows every field in the dev bar.
37. Ruling 24, corrected: the Fire Horse year's lived form is due by 4 February 2027. The year after is offered from 1 July, so the Earth Monkey year is due by 1 July 2027. The Fire Goat painting is due by 4 February 2027.
38. Every builder's "For the owner" list (defects and contradictions met on the way) is gathered at the merge into one list, `work/2/FOUND_ON_THE_WAY.md`, each with its code line. None is fixed in this task.

On `work/2/disputes_1.md` (first run, the revelation, the reading):
39. Accepted as the code reads, A1 to A11: the relation caption is JSX text (`code.EnergyJourney.RelationMark`, FAMILY × 5, `NOT_IN_STATION`). The three keywords come from `ELEMENT_GOD.fn_reading` and `ELEMENT_GOD.adj_chips` is a second copy that never shows: it stays a variable with that note and goes on the found-on-the-way list as a duplicate to settle. The two measure families the inventory missed join the base. The code copies of station text (the welcome screen's ten names, the wheel's embedded dots, the upgrade sheet's ten names) are named on their variables and on the found-on-the-way list.
40. One chart or two. The five ties of an energy to the Day Master are FAMILY. PAIR_RELATION × 5 is kept for the tie between two Day Masters.
41. **`CHART` × 1.** A measure or a fact of the whole chart that has one value a reader (the condition dial, the strength score, takes in and spends) has the axis `CHART`, count 1, with its outcomes named (`CONDITION` 3 and so on). `TEMPLATED` × 1 is kept for text written once for every reader. The merge moves the chart-level metrics from TEMPLATED to CHART.
42. Two keys join the shape of `pages.json`: a page-level `note`, and `all_shown: true` on a field that shows the whole set to every reader whatever the chart (the ten plates of the welcome screen, the five signs of the loading screen, the six hour windows). Such a field is bound to its variable so the variable lists the page, and the dev bar marks it "all shown".
43. Singleton is set wherever the reader's own identity is drawn, on reading pages too (the builder's call C6).
