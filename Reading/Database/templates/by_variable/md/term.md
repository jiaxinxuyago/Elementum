# `term`  ·  by-variable comparison

> **GENERATED from the by_axis JSON — do not hand-edit.** Edit the JSON (or request the change), then re-run `node tools/build-template-twins.mjs`.
>
> GENERATED comparative pivot of the by_axis station (registry fields only; __ore and TEMPLATED excluded). Truth = by_axis/json — edit there, then re-run node tools/build-template-twins.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `POSITION.term` | `POSITION.term` | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | AXIS_CHANGED, NOT_IN_STATION |
| `CONDITION.term` | `CONDITION.term` | text.vocab | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | AXIS_CHANGED |
| `CONDITION.term` | `REMEDY.term` | text.vocab | REMEDY × 2 | 1 | 1 | 2 | 2 | 0 | live | AXIS_CHANGED |

Fields that draw `POSITION.term`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `guidance.domain.how`: Seat: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from seeker). When: one seat in the gate
- `guidance.domain.locked`: Seat list: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from free). When: one seat in the gate
- `guidance.domain.seats`: Seat: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from seeker). When: one seat in the gate
- `profile.chart`: Seat row: seat name - POSITION.term - GOD·POSITION × 70 (text.vocab, from free)

Note: Built in code: {persona} at the {gate} for a stem seat, {persona} inside the {gate} for a branch seat. Slots: GOD.persona_name and code.positions.GATES. The station twin is not obsolete.

Fields that draw `CONDITION.term`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `reading.catalogue`: Words note: condition chip - CONDITION.term - CONDITION × 3 (text.vocab, from free)
- `reading.dm.condition`: Headline: what the condition means - CONDITION.term - CONDITION × 3 (text.vocab, from free)
- `reading.dm.run`: Condition pill: name - CONDITION.term - CONDITION × 3 (text.vocab, from free)
- `reading.dm.run`: Codex: score line - CONDITION.term - CONDITION × 3 (text.vocab, from free). When: fills {Condition}
- `reading.share`: Card: condition pill, name - CONDITION.term - CONDITION × 3 (text.vocab, from free)
- `reading.wordsheet`: Chip: the condition word - CONDITION.term - CONDITION × 3 (text.vocab, from free)

Note: The folder also holds the two remedy names under the same key. They are the variable REMEDY.term (ruling 2).

Fields that draw `REMEDY.term`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `reading.wordsheet`: Body: the condition word - REMEDY.term - REMEDY × 2 (text.vocab, from free). When: the remedy verb in small letters inside that clause

Note: The remedy half of the station key CONDITION.term: the folder CONDITION holds the two remedy files beside the three conditions (ruling 2).

<!-- GENERATED:datamap:variable END -->

## POSITION (×70)

| Archetype | Key | Value |
|---|---|---|
| **The Twin at the Year Gate** | 比肩在年干 | The Twin at the Year Gate |
| **The Twin inside the Year Gate** | 比肩在年支 | The Twin inside the Year Gate |
| **The Twin at the Month Gate** | 比肩在月干 | The Twin at the Month Gate |
| **The Twin inside the Month Gate** | 比肩在月支 | The Twin inside the Month Gate |
| **The Twin inside the Day Gate** | 比肩在日支 | The Twin inside the Day Gate |
| **The Twin at the Hour Gate** | 比肩在时干 | The Twin at the Hour Gate |
| **The Twin inside the Hour Gate** | 比肩在时支 | The Twin inside the Hour Gate |
| **The Rival at the Year Gate** | 劫财在年干 | The Rival at the Year Gate |
| **The Rival inside the Year Gate** | 劫财在年支 | The Rival inside the Year Gate |
| **The Rival at the Month Gate** | 劫财在月干 | The Rival at the Month Gate |
| **The Rival inside the Month Gate** | 劫财在月支 | The Rival inside the Month Gate |
| **The Rival inside the Day Gate** | 劫财在日支 | The Rival inside the Day Gate |
| **The Rival at the Hour Gate** | 劫财在时干 | The Rival at the Hour Gate |
| **The Rival inside the Hour Gate** | 劫财在时支 | The Rival inside the Hour Gate |
| **The Artisan at the Year Gate** | 食神在年干 | The Artisan at the Year Gate |
| **The Artisan inside the Year Gate** | 食神在年支 | The Artisan inside the Year Gate |
| **The Artisan at the Month Gate** | 食神在月干 | The Artisan at the Month Gate |
| **The Artisan inside the Month Gate** | 食神在月支 | The Artisan inside the Month Gate |
| **The Artisan inside the Day Gate** | 食神在日支 | The Artisan inside the Day Gate |
| **The Artisan at the Hour Gate** | 食神在时干 | The Artisan at the Hour Gate |
| **The Artisan inside the Hour Gate** | 食神在时支 | The Artisan inside the Hour Gate |
| **The Virtuoso at the Year Gate** | 伤官在年干 | The Virtuoso at the Year Gate |
| **The Virtuoso inside the Year Gate** | 伤官在年支 | The Virtuoso inside the Year Gate |
| **The Virtuoso at the Month Gate** | 伤官在月干 | The Virtuoso at the Month Gate |
| **The Virtuoso inside the Month Gate** | 伤官在月支 | The Virtuoso inside the Month Gate |
| **The Virtuoso inside the Day Gate** | 伤官在日支 | The Virtuoso inside the Day Gate |
| **The Virtuoso at the Hour Gate** | 伤官在时干 | The Virtuoso at the Hour Gate |
| **The Virtuoso inside the Hour Gate** | 伤官在时支 | The Virtuoso inside the Hour Gate |
| **The Horizon at the Year Gate** | 偏财在年干 | The Horizon at the Year Gate |
| **The Horizon inside the Year Gate** | 偏财在年支 | The Horizon inside the Year Gate |
| **The Horizon at the Month Gate** | 偏财在月干 | The Horizon at the Month Gate |
| **The Horizon inside the Month Gate** | 偏财在月支 | The Horizon inside the Month Gate |
| **The Horizon inside the Day Gate** | 偏财在日支 | The Horizon inside the Day Gate |
| **The Horizon at the Hour Gate** | 偏财在时干 | The Horizon at the Hour Gate |
| **The Horizon inside the Hour Gate** | 偏财在时支 | The Horizon inside the Hour Gate |
| **The Steward at the Year Gate** | 正财在年干 | The Steward at the Year Gate |
| **The Steward inside the Year Gate** | 正财在年支 | The Steward inside the Year Gate |
| **The Steward at the Month Gate** | 正财在月干 | The Steward at the Month Gate |
| **The Steward inside the Month Gate** | 正财在月支 | The Steward inside the Month Gate |
| **The Steward inside the Day Gate** | 正财在日支 | The Steward inside the Day Gate |
| **The Steward at the Hour Gate** | 正财在时干 | The Steward at the Hour Gate |
| **The Steward inside the Hour Gate** | 正财在时支 | The Steward inside the Hour Gate |
| **The General at the Year Gate** | 七杀在年干 | The General at the Year Gate |
| **The General inside the Year Gate** | 七杀在年支 | The General inside the Year Gate |
| **The General at the Month Gate** | 七杀在月干 | The General at the Month Gate |
| **The General inside the Month Gate** | 七杀在月支 | The General inside the Month Gate |
| **The General inside the Day Gate** | 七杀在日支 | The General inside the Day Gate |
| **The General at the Hour Gate** | 七杀在时干 | The General at the Hour Gate |
| **The General inside the Hour Gate** | 七杀在时支 | The General inside the Hour Gate |
| **The Magistrate at the Year Gate** | 正官在年干 | The Magistrate at the Year Gate |
| **The Magistrate inside the Year Gate** | 正官在年支 | The Magistrate inside the Year Gate |
| **The Magistrate at the Month Gate** | 正官在月干 | The Magistrate at the Month Gate |
| **The Magistrate inside the Month Gate** | 正官在月支 | The Magistrate inside the Month Gate |
| **The Magistrate inside the Day Gate** | 正官在日支 | The Magistrate inside the Day Gate |
| **The Magistrate at the Hour Gate** | 正官在时干 | The Magistrate at the Hour Gate |
| **The Magistrate inside the Hour Gate** | 正官在时支 | The Magistrate inside the Hour Gate |
| **The Alchemist at the Year Gate** | 偏印在年干 | The Alchemist at the Year Gate |
| **The Alchemist inside the Year Gate** | 偏印在年支 | The Alchemist inside the Year Gate |
| **The Alchemist at the Month Gate** | 偏印在月干 | The Alchemist at the Month Gate |
| **The Alchemist inside the Month Gate** | 偏印在月支 | The Alchemist inside the Month Gate |
| **The Alchemist inside the Day Gate** | 偏印在日支 | The Alchemist inside the Day Gate |
| **The Alchemist at the Hour Gate** | 偏印在时干 | The Alchemist at the Hour Gate |
| **The Alchemist inside the Hour Gate** | 偏印在时支 | The Alchemist inside the Hour Gate |
| **The Sage at the Year Gate** | 正印在年干 | The Sage at the Year Gate |
| **The Sage inside the Year Gate** | 正印在年支 | The Sage inside the Year Gate |
| **The Sage at the Month Gate** | 正印在月干 | The Sage at the Month Gate |
| **The Sage inside the Month Gate** | 正印在月支 | The Sage inside the Month Gate |
| **The Sage inside the Day Gate** | 正印在日支 | The Sage inside the Day Gate |
| **The Sage at the Hour Gate** | 正印在时干 | The Sage at the Hour Gate |
| **The Sage inside the Hour Gate** | 正印在时支 | The Sage inside the Hour Gate |

## CONDITION (×5)

| Archetype | Key | Value |
|---|---|---|
| **Overfueled** | 身强 | Overfueled |
| **Balanced** | 中和 | Balanced |
| **Underfueled** | 身弱 | Underfueled |
| **Channel** | 克泄耗 | Channel |
| **Refill** | 生助 | Refill |
