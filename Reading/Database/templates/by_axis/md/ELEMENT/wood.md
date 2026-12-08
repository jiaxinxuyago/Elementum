# 木  ·  ELEMENT archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/ELEMENT/wood.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Interim candidates, unrendered. Kept as ore until the axis is ruled or retired.

| | |
|---|---|
| **axis** | ELEMENT |
| **key** | 木 |
| **construct** | INTERIM (refreshed 2026-09-21): energy_tile_hook / energy_tile_tag were the K2 interim hero copy; unrendered since the hero redesign (owner 2026-09-01: the headline is the function claim) · mean_line RETIRED 2026-08-19 with the MEAN table. No ruled construct; the element as a reading surface is carried by ELEMENT_PAIR and ELEMENT_GOD. |
| **status** | interim copy — target grain is ELEMENT_GOD per the K2 pass |
| **sources** | src/content/reading/surfaceContent.js (ENERGY_TILE — interim, 庚-voiced) · src/components/journey/journeyData.js (MEAN) |

## Reading words (editable)

| Key | Words |
|---|---|
| `energy_tile_hook` · read-only | What your blade is for. |
| `energy_tile_tag` · read-only | Growth · the upward push |
| `han` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/RunSequence.jsx, editable once its screen reads the content file | 木 |
| `name` · read-only: still shown from Elementum_App/src/contract/archetypeSchema.js, Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/engine/calculator.js, editable once its screen reads the content file | Wood |
| `best_hours[0].time` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | 5–7 AM |
| `best_hours[0].line` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | Rising — plan and set intention |
| `best_hours[1].time` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | 11 AM–1 PM |
| `best_hours[1].line` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | Peak growth — start the new thing |
| `best_hours[2].time` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | 7–9 PM |
| `best_hours[2].line` · read-only: still shown from Elementum_App/src/content/dailyGuidance.js, editable once its screen reads the content file | Wind down — let ideas root |
