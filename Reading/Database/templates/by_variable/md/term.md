# `term`  ·  by-variable comparison

> **A read-only view.** This page shows one variable across its archetypes. Each word is edited in the md twin of its archetype (the column "Edit in", or the line under each archetype), then synced with `node tools/sync-md-to-station.mjs` in `Elementum_App`. An edit made on this page is not synced, and the next run writes over it. How to: [templates/README.md](../../README.md).
>
> GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `POSITION.term` | `POSITION.term` | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | AXIS_CHANGED |
| `CONDITION.term` | `CONDITION.term` | text.vocab | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | AXIS_CHANGED |
| `CONDITION.term` | `REMEDY.term` | text.vocab | REMEDY × 2 | 1 | 1 | 2 | 2 | 0 | live | AXIS_CHANGED |

Fields that draw `POSITION.term`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `guidance.domain.how`: Seat: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from seeker). When: one seat in the gate
- `guidance.domain.locked`: Seat list: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from free). When: one seat in the gate
- `guidance.domain.seats`: Seat: name - POSITION.term - GOD·POSITION × 70 (text.vocab, from seeker). When: one seat in the gate
- `profile.chart`: Seat row: seat name - POSITION.term - GOD·POSITION × 70 (text.vocab, from free)

Note: Built in code: {persona} at the {gate} for a stem seat, {persona} inside the {gate} for a branch seat. Slots: GOD.persona_name and code.positions.GATES. The station twin is not obsolete. B26 S4 (8 December 2026): the station, which holds the live words since B28 part 5, is the source. No station word changed. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The code before the switch: content/positions.js (positionTerm (line 47), called at components/reading/positionsResolve.js:59). B26 G2 (9 December 2026): positions.js, positionsResolve.js read the content file through the loader, so its 2 places have left source.also. No code place is left, so the lock is off and the words can be edited in the md twin.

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

| Archetype | Key | Value | Edit in |
|---|---|---|---|
| **The Twin at the Year Gate** | 比肩在年干 | The Twin at the Year Gate | [`POSITION/bijian_year_stem.md`](../../by_axis/md/POSITION/bijian_year_stem.md) |
| **The Twin inside the Year Gate** | 比肩在年支 | The Twin inside the Year Gate | [`POSITION/bijian_year_branch.md`](../../by_axis/md/POSITION/bijian_year_branch.md) |
| **The Twin at the Month Gate** | 比肩在月干 | The Twin at the Month Gate | [`POSITION/bijian_month_stem.md`](../../by_axis/md/POSITION/bijian_month_stem.md) |
| **The Twin inside the Month Gate** | 比肩在月支 | The Twin inside the Month Gate | [`POSITION/bijian_month_branch.md`](../../by_axis/md/POSITION/bijian_month_branch.md) |
| **The Twin inside the Day Gate** | 比肩在日支 | The Twin inside the Day Gate | [`POSITION/bijian_day_branch.md`](../../by_axis/md/POSITION/bijian_day_branch.md) |
| **The Twin at the Hour Gate** | 比肩在时干 | The Twin at the Hour Gate | [`POSITION/bijian_hour_stem.md`](../../by_axis/md/POSITION/bijian_hour_stem.md) |
| **The Twin inside the Hour Gate** | 比肩在时支 | The Twin inside the Hour Gate | [`POSITION/bijian_hour_branch.md`](../../by_axis/md/POSITION/bijian_hour_branch.md) |
| **The Rival at the Year Gate** | 劫财在年干 | The Rival at the Year Gate | [`POSITION/jiecai_year_stem.md`](../../by_axis/md/POSITION/jiecai_year_stem.md) |
| **The Rival inside the Year Gate** | 劫财在年支 | The Rival inside the Year Gate | [`POSITION/jiecai_year_branch.md`](../../by_axis/md/POSITION/jiecai_year_branch.md) |
| **The Rival at the Month Gate** | 劫财在月干 | The Rival at the Month Gate | [`POSITION/jiecai_month_stem.md`](../../by_axis/md/POSITION/jiecai_month_stem.md) |
| **The Rival inside the Month Gate** | 劫财在月支 | The Rival inside the Month Gate | [`POSITION/jiecai_month_branch.md`](../../by_axis/md/POSITION/jiecai_month_branch.md) |
| **The Rival inside the Day Gate** | 劫财在日支 | The Rival inside the Day Gate | [`POSITION/jiecai_day_branch.md`](../../by_axis/md/POSITION/jiecai_day_branch.md) |
| **The Rival at the Hour Gate** | 劫财在时干 | The Rival at the Hour Gate | [`POSITION/jiecai_hour_stem.md`](../../by_axis/md/POSITION/jiecai_hour_stem.md) |
| **The Rival inside the Hour Gate** | 劫财在时支 | The Rival inside the Hour Gate | [`POSITION/jiecai_hour_branch.md`](../../by_axis/md/POSITION/jiecai_hour_branch.md) |
| **The Artisan at the Year Gate** | 食神在年干 | The Artisan at the Year Gate | [`POSITION/shishen_year_stem.md`](../../by_axis/md/POSITION/shishen_year_stem.md) |
| **The Artisan inside the Year Gate** | 食神在年支 | The Artisan inside the Year Gate | [`POSITION/shishen_year_branch.md`](../../by_axis/md/POSITION/shishen_year_branch.md) |
| **The Artisan at the Month Gate** | 食神在月干 | The Artisan at the Month Gate | [`POSITION/shishen_month_stem.md`](../../by_axis/md/POSITION/shishen_month_stem.md) |
| **The Artisan inside the Month Gate** | 食神在月支 | The Artisan inside the Month Gate | [`POSITION/shishen_month_branch.md`](../../by_axis/md/POSITION/shishen_month_branch.md) |
| **The Artisan inside the Day Gate** | 食神在日支 | The Artisan inside the Day Gate | [`POSITION/shishen_day_branch.md`](../../by_axis/md/POSITION/shishen_day_branch.md) |
| **The Artisan at the Hour Gate** | 食神在时干 | The Artisan at the Hour Gate | [`POSITION/shishen_hour_stem.md`](../../by_axis/md/POSITION/shishen_hour_stem.md) |
| **The Artisan inside the Hour Gate** | 食神在时支 | The Artisan inside the Hour Gate | [`POSITION/shishen_hour_branch.md`](../../by_axis/md/POSITION/shishen_hour_branch.md) |
| **The Virtuoso at the Year Gate** | 伤官在年干 | The Virtuoso at the Year Gate | [`POSITION/shangguan_year_stem.md`](../../by_axis/md/POSITION/shangguan_year_stem.md) |
| **The Virtuoso inside the Year Gate** | 伤官在年支 | The Virtuoso inside the Year Gate | [`POSITION/shangguan_year_branch.md`](../../by_axis/md/POSITION/shangguan_year_branch.md) |
| **The Virtuoso at the Month Gate** | 伤官在月干 | The Virtuoso at the Month Gate | [`POSITION/shangguan_month_stem.md`](../../by_axis/md/POSITION/shangguan_month_stem.md) |
| **The Virtuoso inside the Month Gate** | 伤官在月支 | The Virtuoso inside the Month Gate | [`POSITION/shangguan_month_branch.md`](../../by_axis/md/POSITION/shangguan_month_branch.md) |
| **The Virtuoso inside the Day Gate** | 伤官在日支 | The Virtuoso inside the Day Gate | [`POSITION/shangguan_day_branch.md`](../../by_axis/md/POSITION/shangguan_day_branch.md) |
| **The Virtuoso at the Hour Gate** | 伤官在时干 | The Virtuoso at the Hour Gate | [`POSITION/shangguan_hour_stem.md`](../../by_axis/md/POSITION/shangguan_hour_stem.md) |
| **The Virtuoso inside the Hour Gate** | 伤官在时支 | The Virtuoso inside the Hour Gate | [`POSITION/shangguan_hour_branch.md`](../../by_axis/md/POSITION/shangguan_hour_branch.md) |
| **The Horizon at the Year Gate** | 偏财在年干 | The Horizon at the Year Gate | [`POSITION/piancai_year_stem.md`](../../by_axis/md/POSITION/piancai_year_stem.md) |
| **The Horizon inside the Year Gate** | 偏财在年支 | The Horizon inside the Year Gate | [`POSITION/piancai_year_branch.md`](../../by_axis/md/POSITION/piancai_year_branch.md) |
| **The Horizon at the Month Gate** | 偏财在月干 | The Horizon at the Month Gate | [`POSITION/piancai_month_stem.md`](../../by_axis/md/POSITION/piancai_month_stem.md) |
| **The Horizon inside the Month Gate** | 偏财在月支 | The Horizon inside the Month Gate | [`POSITION/piancai_month_branch.md`](../../by_axis/md/POSITION/piancai_month_branch.md) |
| **The Horizon inside the Day Gate** | 偏财在日支 | The Horizon inside the Day Gate | [`POSITION/piancai_day_branch.md`](../../by_axis/md/POSITION/piancai_day_branch.md) |
| **The Horizon at the Hour Gate** | 偏财在时干 | The Horizon at the Hour Gate | [`POSITION/piancai_hour_stem.md`](../../by_axis/md/POSITION/piancai_hour_stem.md) |
| **The Horizon inside the Hour Gate** | 偏财在时支 | The Horizon inside the Hour Gate | [`POSITION/piancai_hour_branch.md`](../../by_axis/md/POSITION/piancai_hour_branch.md) |
| **The Steward at the Year Gate** | 正财在年干 | The Steward at the Year Gate | [`POSITION/zhengcai_year_stem.md`](../../by_axis/md/POSITION/zhengcai_year_stem.md) |
| **The Steward inside the Year Gate** | 正财在年支 | The Steward inside the Year Gate | [`POSITION/zhengcai_year_branch.md`](../../by_axis/md/POSITION/zhengcai_year_branch.md) |
| **The Steward at the Month Gate** | 正财在月干 | The Steward at the Month Gate | [`POSITION/zhengcai_month_stem.md`](../../by_axis/md/POSITION/zhengcai_month_stem.md) |
| **The Steward inside the Month Gate** | 正财在月支 | The Steward inside the Month Gate | [`POSITION/zhengcai_month_branch.md`](../../by_axis/md/POSITION/zhengcai_month_branch.md) |
| **The Steward inside the Day Gate** | 正财在日支 | The Steward inside the Day Gate | [`POSITION/zhengcai_day_branch.md`](../../by_axis/md/POSITION/zhengcai_day_branch.md) |
| **The Steward at the Hour Gate** | 正财在时干 | The Steward at the Hour Gate | [`POSITION/zhengcai_hour_stem.md`](../../by_axis/md/POSITION/zhengcai_hour_stem.md) |
| **The Steward inside the Hour Gate** | 正财在时支 | The Steward inside the Hour Gate | [`POSITION/zhengcai_hour_branch.md`](../../by_axis/md/POSITION/zhengcai_hour_branch.md) |
| **The General at the Year Gate** | 七杀在年干 | The General at the Year Gate | [`POSITION/qisha_year_stem.md`](../../by_axis/md/POSITION/qisha_year_stem.md) |
| **The General inside the Year Gate** | 七杀在年支 | The General inside the Year Gate | [`POSITION/qisha_year_branch.md`](../../by_axis/md/POSITION/qisha_year_branch.md) |
| **The General at the Month Gate** | 七杀在月干 | The General at the Month Gate | [`POSITION/qisha_month_stem.md`](../../by_axis/md/POSITION/qisha_month_stem.md) |
| **The General inside the Month Gate** | 七杀在月支 | The General inside the Month Gate | [`POSITION/qisha_month_branch.md`](../../by_axis/md/POSITION/qisha_month_branch.md) |
| **The General inside the Day Gate** | 七杀在日支 | The General inside the Day Gate | [`POSITION/qisha_day_branch.md`](../../by_axis/md/POSITION/qisha_day_branch.md) |
| **The General at the Hour Gate** | 七杀在时干 | The General at the Hour Gate | [`POSITION/qisha_hour_stem.md`](../../by_axis/md/POSITION/qisha_hour_stem.md) |
| **The General inside the Hour Gate** | 七杀在时支 | The General inside the Hour Gate | [`POSITION/qisha_hour_branch.md`](../../by_axis/md/POSITION/qisha_hour_branch.md) |
| **The Magistrate at the Year Gate** | 正官在年干 | The Magistrate at the Year Gate | [`POSITION/zhengguan_year_stem.md`](../../by_axis/md/POSITION/zhengguan_year_stem.md) |
| **The Magistrate inside the Year Gate** | 正官在年支 | The Magistrate inside the Year Gate | [`POSITION/zhengguan_year_branch.md`](../../by_axis/md/POSITION/zhengguan_year_branch.md) |
| **The Magistrate at the Month Gate** | 正官在月干 | The Magistrate at the Month Gate | [`POSITION/zhengguan_month_stem.md`](../../by_axis/md/POSITION/zhengguan_month_stem.md) |
| **The Magistrate inside the Month Gate** | 正官在月支 | The Magistrate inside the Month Gate | [`POSITION/zhengguan_month_branch.md`](../../by_axis/md/POSITION/zhengguan_month_branch.md) |
| **The Magistrate inside the Day Gate** | 正官在日支 | The Magistrate inside the Day Gate | [`POSITION/zhengguan_day_branch.md`](../../by_axis/md/POSITION/zhengguan_day_branch.md) |
| **The Magistrate at the Hour Gate** | 正官在时干 | The Magistrate at the Hour Gate | [`POSITION/zhengguan_hour_stem.md`](../../by_axis/md/POSITION/zhengguan_hour_stem.md) |
| **The Magistrate inside the Hour Gate** | 正官在时支 | The Magistrate inside the Hour Gate | [`POSITION/zhengguan_hour_branch.md`](../../by_axis/md/POSITION/zhengguan_hour_branch.md) |
| **The Alchemist at the Year Gate** | 偏印在年干 | The Alchemist at the Year Gate | [`POSITION/pianyin_year_stem.md`](../../by_axis/md/POSITION/pianyin_year_stem.md) |
| **The Alchemist inside the Year Gate** | 偏印在年支 | The Alchemist inside the Year Gate | [`POSITION/pianyin_year_branch.md`](../../by_axis/md/POSITION/pianyin_year_branch.md) |
| **The Alchemist at the Month Gate** | 偏印在月干 | The Alchemist at the Month Gate | [`POSITION/pianyin_month_stem.md`](../../by_axis/md/POSITION/pianyin_month_stem.md) |
| **The Alchemist inside the Month Gate** | 偏印在月支 | The Alchemist inside the Month Gate | [`POSITION/pianyin_month_branch.md`](../../by_axis/md/POSITION/pianyin_month_branch.md) |
| **The Alchemist inside the Day Gate** | 偏印在日支 | The Alchemist inside the Day Gate | [`POSITION/pianyin_day_branch.md`](../../by_axis/md/POSITION/pianyin_day_branch.md) |
| **The Alchemist at the Hour Gate** | 偏印在时干 | The Alchemist at the Hour Gate | [`POSITION/pianyin_hour_stem.md`](../../by_axis/md/POSITION/pianyin_hour_stem.md) |
| **The Alchemist inside the Hour Gate** | 偏印在时支 | The Alchemist inside the Hour Gate | [`POSITION/pianyin_hour_branch.md`](../../by_axis/md/POSITION/pianyin_hour_branch.md) |
| **The Sage at the Year Gate** | 正印在年干 | The Sage at the Year Gate | [`POSITION/zhengyin_year_stem.md`](../../by_axis/md/POSITION/zhengyin_year_stem.md) |
| **The Sage inside the Year Gate** | 正印在年支 | The Sage inside the Year Gate | [`POSITION/zhengyin_year_branch.md`](../../by_axis/md/POSITION/zhengyin_year_branch.md) |
| **The Sage at the Month Gate** | 正印在月干 | The Sage at the Month Gate | [`POSITION/zhengyin_month_stem.md`](../../by_axis/md/POSITION/zhengyin_month_stem.md) |
| **The Sage inside the Month Gate** | 正印在月支 | The Sage inside the Month Gate | [`POSITION/zhengyin_month_branch.md`](../../by_axis/md/POSITION/zhengyin_month_branch.md) |
| **The Sage inside the Day Gate** | 正印在日支 | The Sage inside the Day Gate | [`POSITION/zhengyin_day_branch.md`](../../by_axis/md/POSITION/zhengyin_day_branch.md) |
| **The Sage at the Hour Gate** | 正印在时干 | The Sage at the Hour Gate | [`POSITION/zhengyin_hour_stem.md`](../../by_axis/md/POSITION/zhengyin_hour_stem.md) |
| **The Sage inside the Hour Gate** | 正印在时支 | The Sage inside the Hour Gate | [`POSITION/zhengyin_hour_branch.md`](../../by_axis/md/POSITION/zhengyin_hour_branch.md) |

## CONDITION (×5)

| Archetype | Key | Value | Edit in |
|---|---|---|---|
| **Overfueled** | 身强 | Overfueled | [`CONDITION/overfueled.md`](../../by_axis/md/CONDITION/overfueled.md) |
| **Balanced** | 中和 | Balanced | [`CONDITION/balanced.md`](../../by_axis/md/CONDITION/balanced.md) |
| **Underfueled** | 身弱 | Underfueled | [`CONDITION/underfueled.md`](../../by_axis/md/CONDITION/underfueled.md) |
| **Channel** | 克泄耗 | Channel | [`CONDITION/channel.md`](../../by_axis/md/CONDITION/channel.md) |
| **Refill** | 生助 | Refill | [`CONDITION/refill.md`](../../by_axis/md/CONDITION/refill.md) |
