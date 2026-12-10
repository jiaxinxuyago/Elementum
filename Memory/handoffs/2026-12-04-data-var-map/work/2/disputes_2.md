# Builder 2P2: disputes and notes for the merge (guidance.*, codex.*)

Date 2026-12-04. Each case gives the base row, what the code does, and how the field is bound in `pages_2.json`. Paths are under `Elementum_App/src/`.

## A. Disputes with the base

1. **`code.CodexScreen.ENTRIES`: 5 parts an entry, not 3. 40 units, not 24.**
   Base: CODEX_ENTRY × 8, forms 3 (title, sign, body), units 24.
   Code: `components/dashboard/CodexScreen.jsx`:29 to 127. Each of the eight entries holds `title`, `hanzi`, `def` and a `body` of two paragraphs. Lines 203 and 206 to 231 draw the definition and the two paragraphs as three blocks, and the two paragraphs alone are blurred for Free on the five Seeker entries. So an entry has 5 written parts and the table 40 units (8 titles, 8 signs, 8 definitions, 16 paragraphs).
   Bound: three fields on `codex.entry` and `codex.hub` (title and sign, definition, explanation), all to this variable at CODEX_ENTRY × 8. The line "In your chart" is a second variable, `code.CodexScreen.ref` (7 sentences, none for the Void entry), in `vars_needed_2.json`.

2. **`code.depthResolve.GLOSS` is not drawn by any page.**
   Base: live, "printed inside reading lines", read by "the labels of Domains and the Blueprint".
   Code: `components/reading/depthResolve.js`:43 defines it and lines 232, 280, 298, 299 and 387 are its only readers. Each use sits inside the second argument of `unit(key, draft)`, the draft line that stands in for a unit that is not written (line 67). The labels are built from `persona()` alone. Every unit is written and the engine run drew no draft (`work/2/base/counts.md`, section 1). So no reader sees a gloss today.
   Bound: no field. It belongs with the fallbacks that cannot show today (as `GOD.adj_catalyst`), or in the obsolete list. `STAR_GLOSS` (line 44) is the same kind of table and is not in the base.

3. **`metric.lift.step`: its axis PERIOD (day, month, year) does not hold what Life Chapters measures.**
   Base: PERIOD × 3, with the note "Life Chapters reads it for a decade too".
   Code: `components/reading/chaptersResolve.js`:63 takes `liftOf` of a gate's own pillar (a chapter), line 85 of each decade's pillar, line 173 of each year, and line 193 of each lived year. `ChaptersViews.jsx`:57, 262, 277 and 304 draw all four. A chapter and a decade are not members of PERIOD.
   Bound: the lift fields of `guidance.chapters.*` draw `metric.lift.step` at PERIOD × 3, as the base has it. The merge should either widen the set (chapter, decade, year, month, day) or say on the variable that the measure is taken of any pillar set against the chart, with LIFT × 5 as its outcome.

4. **`image.stem_seal` is drawn for any stem, not only the Day Master.**
   Base: name "Day Master seal", STEM × 10.
   Code: `components/journey/BlueprintFigures.jsx`:147 draws `StemSeal` for each stem the birth season asks for (one to five, from `SEASON_TABLE`). The axis and count are right. The name is too narrow.
   Bound: `guidance.blueprint.season`, "Season figure: seals of the stems asked for", to `image.stem_seal` × 10.

5. **`code.positions.GATES`: more than three spellings of a gate reach the page.**
   Base: GATE × 4, forms 3 (gate name, chapter name, part of life).
   Code: the short chapter word (Early, Rising, Home, Late) at `DepthViews.jsx`:26 and `GuidanceHub.jsx`:47. The age span in four spellings: `GATE_AGES` and `GATE_AGES_WORDED` (`DepthViews.jsx`:27 and 29), `GATE_SPAN` (`domainsResolve.js`:43) and `AGE_SPAN` (`ChaptersViews.jsx`:211). The chapter name is also spelled in `chaptersResolve.js`:26 and `depthResolve.js`:34.
   Bound: names and short words to `code.positions.GATES`. The age span of a chapter page to a new id, `code.ChaptersViews.AGE_SPAN` (GATE × 4). On the life line all four spans show at once, so they are labels there. The merge may fold the span into GATES as a fourth form.

6. **The Mentor is sent more code text than the base lists (ruling 16).**
   `components/dashboard/consultantPayload.js`:
   - line 106 sends `bestHours`, which is `ELEMENT_HOURS` of `content/dailyGuidance.js`:141 (five elements, three windows each, a time and a line: 30 units). Not in the base. Added as `code.dailyGuidance.ELEMENT_HOURS`.
   - line 76 sends `identity.archetypeLabel` of `STEM_CARD_DATA` (the polarity, element and archetype name in one string). The base files the table's other fields as `written_no_page` and names `elementIntro` as the one live field. `archetypeLabel` is a second field that reaches the Mentor. It is joined from facts the map already holds, so no variable was added. The obsolete row should say so.
   - line 149 sends `DM_READING[stem]` from `content/reading/readingContent.js`:14, a table in code that holds the same words as the station's `STEM.dm_claims` and `STEM.dm_mechanism`. The field binds the two station ids. If the code copy and the station ever differ, the Mentor reads the code copy.
   - line 162 sends the composed Self-Report for a reader who owns one (ruling 22). Not bound, noted on the field.

7. **`POSITION.term` is built in code. The station copy is not read.**
   Base: source station, `POSITION/*.json · candidates.term`, live.
   Code: `components/reading/positionsResolve.js`:59 sets `term: positionTerm(persona, slot)`, and `content/positions.js`:47 builds it: "{persona} at the {gate}" for a stem seat, "{persona} inside the {gate}" for a branch seat. The persona is `TG_PERSONA[god]`. `POSITION_READINGS[id].term` is never read for it. Line 60 builds `termZh` the same way (`positionZh`, line 49), which is `POSITION.term_zh`.
   This is the case of ruling 21: a line built in code that has a station twin. The 70 names are the product of GOD × 10 and POSITION × 7, so the axis and count stand.
   Bound: the seat names of `guidance.domain.how`, `.seats` and `.locked` to `POSITION.term` at GOD_POSITION × 70. The merge should set its source to code and add NOT_IN_STATION, or bind the name to `GOD.persona_name` and `code.positions.GATES` with a template.

## B. Where the census was wrong, and the true source (for the checker)

- `div.dp-life` reads "Weight" as its measure on five pages. It is the life line: the reader's age on the four chapters (`DepthViews.jsx`:82 to 103). Bound to `derived.age`.
- `guidance.blueprint.runs`, "Missing." (given `ROLE_CFG`): a fixed lead, `DepthViews.jsx`:507.
- `guidance.stars.guests`, the lines "Year Gate · Early Chapter" (given `POSITION.gate`): `gateWhere`, `depthResolve.js`:106, from the gate and chapter names. Bound to `code.depthResolve.star_where` and `code.positions.GATES`.
- `guidance.domain.seats` and `.locked`, "The Magistrate and the Artisan in your Year Gate" (given `FUNCTION_METRICS.bars` or `GOD.persona_name`): `depthResolve.js`:362, two persona names and a gate name.
- `codex.entry`, "Generating: Wood feeds Fire..." and "Active in your chart: ..." (given `ELEMENT_PAIR.head_yin` and `GOD.persona_name`): `CodexScreen.jsx`:59 and 79. The second fills persona names into a code sentence.
- `guidance.chapters.*`, the favours "dabbling" and "Listening first" (CODE-BUILT or UNPROVEN): halves of a `tpl_chapters · ENERGY · favours` unit, split at the bar (`chaptersResolve.js`:48).
- Lock lines classed LABEL that carry a slot: the years lock of Life Chapters (`ChaptersViews.jsx`:278) and of Stars (`DepthViews.jsx`:403). Both are fields.
- Not in the census: the seat pips on the eight domain scrolls (`DepthViews.jsx`:180), drawn by a style colour. Added as a field of `guidance.domains`. The line on what protects a structure (`depthResolve.js`:260) was met on no walked chart and the engine run drew all 12 units. Added as a field of `guidance.blueprint.structure`.

## C. Judgement calls for the director

1. **A set shown whole.** The five element names under the share figure, and the eight marks and names of the Life Chapters board, never change with the chart. Every member shows at once. They are bound as fields (`text.vocab`, `icon`) with a note, so the set and its count show in the map. The other home is `fixed`.
2. **Lines that carry the page's own domain name.** "Read Career", "The domains · Career", "Your Career decade by decade opens with Advisor." and five more vary with the page's domain, not with the chart. They are one variable, `code.DepthViews.domain_frames`, with the domain name as its slot, and are bound as fields. The other home is `fixed` with the slot shown as {domain}.
3. **Slot words held in code.** `FAMILY_NOUN` (5), `shareWords` (4), `WHEN` (7), `LAND_VERB` (6), `FN_WORD` (5), `OWN` (8) and the label templates of the Blueprint, Domains, Life Chapters and Stars are reader text that lives in code. Each is a variable in `vars_needed_2.json` with NOT_IN_STATION. Three have no axis in the base and are filed at TEMPLATED × 1 with their phrases as forms (`shareWords`, `WHEN`, and the Blueprint label templates).
4. **The planned measure lines of a domain.** `MEASURES.domain_line` and `MEASURES.domain_ask` (CBR-1 A) are bound to two fields of `guidance.domain.open` that have no slot yet. Today each measure row ends on a cue word.
5. **The cue word of "This year".** `DepthViews.jsx`:218 holds its own copy of Quiet, Open, Tested, Mixed. It is bound to builder 4's `code.AlmanacViews.CUE` at builder 3's proposed axis DOMAIN_STATE × 4.
6. **One page template, many blocks.** FitPages lays Life Chapters, Stars, a domain and the Blueprint into pages by the height of the screen. The eight `guidance.chapters.*` templates therefore share their blocks: a decade row can fall on four of them. Each record lists the blocks the walk met on that template, with one field definition used for a block wherever it falls.
7. **Singletons on reading pages.** On the three catalogue pages (`guidance.hub`, `guidance.domains`, `codex.hub`) singleton marks the reader's own chart data. On reading pages it is also set on the chart's own facts (the pillars, the structure's name, a chapter's energy), which a designer may want to tell apart from written lines.
8. **The Mentor's consent card and context row name the Energy Manual**, which has no door in the new design (`AIConsultantScreen.jsx`:97 and 257). Labels, not data. Named for the owner.

## D. Ids shared with other builders

- Declared here and bound by others: `code.archetypeSchema.ELEMENTS` (builder 1), `derived.age` and `derived.date` (builder 4).
- Declared by others and bound here: `code.k2.K2_FUNCTIONS`, `derived.percent_of_chart`, `derived.reader_input` (builder 1), `code.AlmanacViews.CUE`, `derived.element_colour` (builder 4), the axis DOMAIN_STATE (builder 3).
- Likely twins to fold at the merge: `code.JourneyStage.v5Next` (here, `JourneyStage.jsx`:596) and `code.DomainsViews.claim` (builder 1, `DomainsViews.jsx`:72) both say which parts of life carry the most weight, from two code lines. The name of a part of life is `code.positions.DOMAIN_TAXONOMY` here.
