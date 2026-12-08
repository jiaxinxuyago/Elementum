# tpl_hour_chip  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_hour_chip.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_hour_chip |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE |
| **budget** | ≤12w |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only: still shown from Elementum_App/src/components/reading/ReadingPillarChartCard.jsx, editable once its screen reads the content file | Cast without your hour. Close, not exact. Discover it → |

## Ore (retired words, read-only)

| Field | Value |
|---|---|
| `retired_2026-12-07_live_words.pattern` | Cast without your hour — close, not exact. Discover it → |
