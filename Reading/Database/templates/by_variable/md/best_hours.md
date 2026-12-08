# `best_hours`  ·  by-variable comparison

> **A read-only view.** This page shows one variable across its archetypes. Each word is edited in the md twin of its archetype (the column "Edit in", or the line under each archetype), then synced with `node tools/sync-md-to-station.mjs` in `Elementum_App`. An edit made on this page is not synced, and the next run writes over it. How to: [templates/README.md](../../README.md).
>
> GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `ELEMENT.best_hours` | `code.dailyGuidance.ELEMENT_HOURS` | text.vocab | ELEMENT × 5 | 6 | 1 | 30 | 30 | 0 | live | NOT_IN_STATION |

Fields that draw `code.dailyGuidance.ELEMENT_HOURS`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `guidance.mentor`: Mentor context (sent to the model, never drawn) - code.dailyGuidance.ELEMENT_HOURS - ELEMENT × 5 (text.vocab, from advisor). When: today's best hours, by today's element

Note: Mentor context under ruling 16: sent to the model and never drawn. 30 units: three windows an element, a time and a line each. Sent to the Mentor as bestHours (components/dashboard/consultantPayload.js:106) and never drawn.

<!-- GENERATED:datamap:variable END -->

## ELEMENT (×5)

### metal · 金

Edit in [`ELEMENT/metal.md`](../../by_axis/md/ELEMENT/metal.md).

| Field | Value |
|---|---|
| `0.time` | 5–7 AM |
| `0.line` | Sharpest clarity — decide |
| `1.time` | 3–5 PM |
| `1.line` | Peak precision — execute |
| `2.time` | 9–11 PM |
| `2.line` | Refine, then rest |

### earth · 土

Edit in [`ELEMENT/earth.md`](../../by_axis/md/ELEMENT/earth.md).

| Field | Value |
|---|---|
| `0.time` | 7–9 AM |
| `0.line` | Ground the day |
| `1.time` | 1–3 PM |
| `1.line` | Steady work — build and hold |
| `2.time` | 7–9 PM |
| `2.line` | Settle and consolidate |

### wood · 木

Edit in [`ELEMENT/wood.md`](../../by_axis/md/ELEMENT/wood.md).

| Field | Value |
|---|---|
| `0.time` | 5–7 AM |
| `0.line` | Rising — plan and set intention |
| `1.time` | 11 AM–1 PM |
| `1.line` | Peak growth — start the new thing |
| `2.time` | 7–9 PM |
| `2.line` | Wind down — let ideas root |

### water · 水

Edit in [`ELEMENT/water.md`](../../by_axis/md/ELEMENT/water.md).

| Field | Value |
|---|---|
| `0.time` | 5–7 AM |
| `0.line` | Quiet planning |
| `1.time` | 9–11 PM |
| `1.line` | Peak flow — reflect and connect |
| `2.time` | 11 PM–1 AM |
| `2.line` | Deep rest — let it move |

### fire · 火

Edit in [`ELEMENT/fire.md`](../../by_axis/md/ELEMENT/fire.md).

| Field | Value |
|---|---|
| `0.time` | 7–9 AM |
| `0.line` | Planning window |
| `1.time` | 11 AM–1 PM |
| `1.line` | Peak Fire — act boldly |
| `2.time` | 9–11 PM |
| `2.line` | Wind down, integrate |
