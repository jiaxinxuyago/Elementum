# expression — Expression  ·  FUNCTION_METRICS archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/FUNCTION_METRICS/Expression.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> DRAFT 2026-10-14: the fifteen metrics and their lines were agreed with the owner in session (the names, the three-bar balance, the style bars with no better end) and wired into the app on the owner's "start writing and map those into our app artifact and station database"; every gloss line stays provisional until the owner reads it in the app and rules it, line by line, as with every other field. RETIRED 2026-10-15: the owner ruled the level glosses unnecessary (the labels explain themselves, as the MBTI metrics do; a line per level is a reading of the person, which the ledger owns); the seventy-five lines moved to retired_gloss, the bars render static.

| | |
|---|---|
| **axis** | FUNCTION_METRICS |
| **key** | expression |
| **canonical name** | Expression |
| **construct** | THE FUNCTION METRICS (owner 2026-10-14, step 2 of the owner's order for The Function section; REA_19): three bars per function on the energy page between the definition and the chips. Two TRAIT bars, one per god of the family, each with a fixed everyday label (the words other astrology and personality apps use) and a height from that god's share of the chart; one STYLE bar with two plain ends and no better end, tilted by the energy's balance against the core. No gloss line per level (owner 2026-10-15: the labels explain themselves; the level glosses retired to retired_gloss). Each bar carries one fixed ask line, the metric defined in one plain question, backlogged for the glossary and not rendered for now. Derived, never written per chart: the engine computes the levels (Elementum_App/src/engine/functionMetrics.js), the words come from this file. |
| **sources** | REA_19 Function Metrics (the derivation and the scale) · REA_02 §5f (the five functions and their families) · the owner's rulings of 2026-10-14 (three bars; two trait bars from the ten-god distribution; the style bar with no better end) |

## Reading words (editable)

| Key | Words |
|---|---|
| `function` · read-only | expression |
| `gods[0]` · read-only | 食神 |
| `gods[1]` · read-only | 伤官 |
| `element_note` · read-only | the fed element; the style bar reads its volume |
| `bars[0].key` · read-only | warmth |
| `bars[0].label` | Warmth |
| `bars[0].god` · read-only | 食神 |
| `bars[0].persona` | The Artisan |
| `bars[0].ask` | how much of you comes out as care |
| `bars[1].key` · read-only | creativity |
| `bars[1].label` | Creativity |
| `bars[1].god` · read-only | 伤官 |
| `bars[1].persona` | The Virtuoso |
| `bars[1].ask` | how much of you comes out as the new idea or the sharp line |
| `bars[2].key` · read-only | reserved_expressive |
| `bars[2].label` | Reserved · Expressive |
| `bars[2].style` · read-only | `true` |
| `bars[2].ends[0]` | Reserved |
| `bars[2].ends[1]` | Expressive |
| `bars[2].ask` | how much of what is inside shows on the outside |
| `Expression.warmth.low.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.warmth.low.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.warmth.mid.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.warmth.mid.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.warmth.high.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.warmth.high.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.low.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.low.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.mid.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.mid.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.high.grow` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.creativity.high.release` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.reserved_expressive.low` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.reserved_expressive.mid` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `Expression.reserved_expressive.high` · read-only | (to write, MEASURES.function_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (15 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `Expression.warmth.low.grow` | MEASURES.function_line | Expression.warmth.low.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.warmth.low.release` | MEASURES.function_line | Expression.warmth.low.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.warmth.mid.grow` | MEASURES.function_line | Expression.warmth.mid.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.warmth.mid.release` | MEASURES.function_line | Expression.warmth.mid.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.warmth.high.grow` | MEASURES.function_line | Expression.warmth.high.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.warmth.high.release` | MEASURES.function_line | Expression.warmth.high.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.low.grow` | MEASURES.function_line | Expression.creativity.low.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.low.release` | MEASURES.function_line | Expression.creativity.low.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.mid.grow` | MEASURES.function_line | Expression.creativity.mid.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.mid.release` | MEASURES.function_line | Expression.creativity.mid.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.high.grow` | MEASURES.function_line | Expression.creativity.high.grow | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.creativity.high.release` | MEASURES.function_line | Expression.creativity.high.release | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.reserved_expressive.low` | MEASURES.function_line | Expression.reserved_expressive.low | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.reserved_expressive.mid` | MEASURES.function_line | Expression.reserved_expressive.mid | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
| `Expression.reserved_expressive.high` | MEASURES.function_line | Expression.reserved_expressive.high | empty | Its draft lies in retired_gloss.lines of this file (owner CBR-1 A revives the 75 drafts). Nothing is copied here. |
