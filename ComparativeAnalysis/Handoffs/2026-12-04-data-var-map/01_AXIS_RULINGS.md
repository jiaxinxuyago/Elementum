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
11. **Written and unread.** Content that is written and that no page of the new design draws goes to the obsolete section with the status `written_no_page` and the flag `NO_DOOR`: k2_overview, structural_interaction, decade_lines, face_teaser, the legacy card tables and the like. The Self-Report goes there as `parked_by_ruling` (GD14: no door, code stays). What only the switch-off screens draw (the Elemental Draw and the older reading screens) goes there as `old_design_only`, to be deleted on release.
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
