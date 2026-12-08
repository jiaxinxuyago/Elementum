# body — Body  ·  FUNCTION_METRICS archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/FUNCTION_METRICS/Body.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> DRAFT 2026-10-14: the fifteen metrics and their lines were agreed with the owner in session (the names, the three-bar balance, the style bars with no better end) and wired into the app on the owner's "start writing and map those into our app artifact and station database"; every gloss line stays provisional until the owner reads it in the app and rules it, line by line, as with every other field. RETIRED 2026-10-15: the owner ruled the level glosses unnecessary (the labels explain themselves, as the MBTI metrics do; a line per level is a reading of the person, which the ledger owns); the seventy-five lines moved to retired_gloss, the bars render static.

| | |
|---|---|
| **axis** | FUNCTION_METRICS |
| **key** | body |
| **canonical name** | Body |
| **construct** | THE FUNCTION METRICS (owner 2026-10-14, step 2 of the owner's order for The Function section; REA_19): three bars per function on the energy page between the definition and the chips. Two TRAIT bars, one per god of the family, each with a fixed everyday label (the words other astrology and personality apps use) and a height from that god's share of the chart; one STYLE bar with two plain ends and no better end, tilted by the energy's balance against the core. No gloss line per level (owner 2026-10-15: the labels explain themselves; the level glosses retired to retired_gloss). Each bar carries one fixed ask line, the metric defined in one plain question, backlogged for the glossary and not rendered for now. Derived, never written per chart: the engine computes the levels (Elementum_App/src/engine/functionMetrics.js), the words come from this file. |
| **sources** | REA_19 Function Metrics (the derivation and the scale) · REA_02 §5f (the five functions and their families) · the owner's rulings of 2026-10-14 (three bars; two trait bars from the ten-god distribution; the style bar with no better end) |

## Reading words (editable)

| Key | Words |
|---|---|
| `function` · read-only | body |
| `gods[0]` · read-only | 比肩 |
| `gods[1]` · read-only | 劫财 |
| `element_note` · read-only | the core element itself; the style bar reads the core band |
| `bars[0].key` · read-only | independence |
| `bars[0].label` | Independence |
| `bars[0].god` · read-only | 比肩 |
| `bars[0].persona` | The Twin |
| `bars[0].ask` | how much you handle on your own |
| `bars[1].key` · read-only | competitiveness |
| `bars[1].label` | Competitiveness |
| `bars[1].god` · read-only | 劫财 |
| `bars[1].persona` | The Rival |
| `bars[1].ask` | how much a rival sharpens you |
| `bars[2].key` · read-only | solo_team |
| `bars[2].label` | Solo · Team |
| `bars[2].style` · read-only | `true` |
| `bars[2].ends[0]` | Team |
| `bars[2].ends[1]` | Solo |
| `bars[2].ask` | whether your strength runs best alone or beside people |
| `Body.independence.low.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.independence.low.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.independence.mid.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.independence.mid.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.independence.high.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.independence.high.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.low.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.low.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.mid.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.mid.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.high.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.competitiveness.high.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.solo_team.low` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.solo_team.mid` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Body.solo_team.high` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (15 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `Body.independence.low.grow` | MEASURES.function_line | Body.independence.low.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.low.release` | MEASURES.function_line | Body.independence.low.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.mid.grow` | MEASURES.function_line | Body.independence.mid.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.mid.release` | MEASURES.function_line | Body.independence.mid.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.high.grow` | MEASURES.function_line | Body.independence.high.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.independence.high.release` | MEASURES.function_line | Body.independence.high.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.low.grow` | MEASURES.function_line | Body.competitiveness.low.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.low.release` | MEASURES.function_line | Body.competitiveness.low.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.mid.grow` | MEASURES.function_line | Body.competitiveness.mid.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.mid.release` | MEASURES.function_line | Body.competitiveness.mid.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.high.grow` | MEASURES.function_line | Body.competitiveness.high.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.competitiveness.high.release` | MEASURES.function_line | Body.competitiveness.high.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.low` | MEASURES.function_line | Body.solo_team.low | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.mid` | MEASURES.function_line | Body.solo_team.mid | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Body.solo_team.high` | MEASURES.function_line | Body.solo_team.high | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
