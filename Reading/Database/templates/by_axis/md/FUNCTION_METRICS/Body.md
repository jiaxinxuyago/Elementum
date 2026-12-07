# body — Body  ·  FUNCTION_METRICS archetype

> **GENERATED from the by_axis JSON — do not hand-edit.** Edit the JSON (or request the change), then re-run `node tools/build-template-twins.mjs`.
>
> DRAFT 2026-10-14: the fifteen metrics and their lines were agreed with the owner in session (the names, the three-bar balance, the style bars with no better end) and wired into the app on the owner's "start writing and map those into our app artifact and station database"; every gloss line stays provisional until the owner reads it in the app and rules it, line by line, as with every other field. RETIRED 2026-10-15: the owner ruled the level glosses unnecessary (the labels explain themselves, as the MBTI metrics do; a line per level is a reading of the person, which the ledger owns); the seventy-five lines moved to retired_gloss, the bars render static.

| | |
|---|---|
| **axis** | FUNCTION_METRICS |
| **key** | body |
| **canonical name** | Body |
| **construct** | THE FUNCTION METRICS (owner 2026-10-14, step 2 of the owner's order for The Function section; REA_19): three bars per function on the energy page between the definition and the chips. Two TRAIT bars, one per god of the family, each with a fixed everyday label (the words other astrology and personality apps use) and a height from that god's share of the chart; one STYLE bar with two plain ends and no better end, tilted by the energy's balance against the core. No gloss line per level (owner 2026-10-15: the labels explain themselves; the level glosses retired to retired_gloss). Each bar carries one fixed ask line, the metric defined in one plain question, backlogged for the glossary and not rendered for now. Derived, never written per chart: the engine computes the levels (Elementum_App/src/engine/functionMetrics.js), the words come from this file. |
| **sources** | REA_19 Function Metrics (the derivation and the scale) · REA_02 §5f (the five functions and their families) · the owner's rulings of 2026-10-14 (three bars; two trait bars from the ten-god distribution; the style bar with no better end) |

## Candidate variables

| Variable | Value |
|---|---|
| `function` | body |
| `gods` | 比肩 · 劫财 |
| `element_note` | the core element itself; the style bar reads the core band |
| `bars[0].key` | independence |
| `bars[0].label` | Independence |
| `bars[0].god` | 比肩 |
| `bars[0].persona` | The Twin |
| `bars[0].ask` | how much you handle on your own |
| `bars[1].key` | competitiveness |
| `bars[1].label` | Competitiveness |
| `bars[1].god` | 劫财 |
| `bars[1].persona` | The Rival |
| `bars[1].ask` | how much a rival sharpens you |
| `bars[2].key` | solo_team |
| `bars[2].label` | Solo · Team |
| `bars[2].style` | true |
| `bars[2].ends` | Team · Solo |
| `bars[2].ask` | whether your strength runs best alone or beside people |

## To write (15 empty marked slots, never shown to a reader)

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36). A row marked unreachable is a cell no chart reaches: do not write it.

| Slot | Variable | Member | State | Value | Why |
|---|---|---|---|---|---|
| `Body.independence.low.grow` | MEASURES.function_line | Body.independence.low.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.low.release` | MEASURES.function_line | Body.independence.low.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.mid.grow` | MEASURES.function_line | Body.independence.mid.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.mid.release` | MEASURES.function_line | Body.independence.mid.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.high.grow` | MEASURES.function_line | Body.independence.high.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.high.release` | MEASURES.function_line | Body.independence.high.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.low.grow` | MEASURES.function_line | Body.competitiveness.low.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.low.release` | MEASURES.function_line | Body.competitiveness.low.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.mid.grow` | MEASURES.function_line | Body.competitiveness.mid.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.mid.release` | MEASURES.function_line | Body.competitiveness.mid.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.high.grow` | MEASURES.function_line | Body.competitiveness.high.grow | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.high.release` | MEASURES.function_line | Body.competitiveness.high.release | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.low` | MEASURES.function_line | Body.solo_team.low | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.mid` | MEASURES.function_line | Body.solo_team.mid | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.high` | MEASURES.function_line | Body.solo_team.high | empty | *(unauthored)* | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
