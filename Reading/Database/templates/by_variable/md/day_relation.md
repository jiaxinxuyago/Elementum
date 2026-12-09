# `day_relation`  ·  by-variable comparison

> **A read-only view.** This page shows one variable across its archetypes. Each word is edited in the md twin of its archetype (the column "Edit in", or the line under each archetype), then synced with `node tools/sync-md-to-station.mjs` in `Elementum_App`. An edit made on this page is not synced, and the next run writes over it. How to: [templates/README.md](../../README.md).
>
> GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `FAMILY.day_relation` | `code.dailyGuidance.RELATIONS` | text.reading | FAMILY × 5 | 9 | 1 | 45 | 45 | 0 | live | AXIS_CHANGED |

Fields that draw `code.dailyGuidance.RELATIONS`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `guidance.mentor`: Mentor context (sent to the model, never drawn) - code.dailyGuidance.RELATIONS - FAMILY × 5 (text.reading, from advisor). When: today's guidance: label, tone, narrative, do and avoid, by what today's stem is to the Day Master

Note: Units: 45, nine for each of the five relations of the day stem to the Day Master (a label, a tone tag, a narrative, three lines to do, three to avoid). The tone tag joined the station on 9 December 2026 (B26 G1): until then it was typed in code and counted nowhere. Sent to the Mentor by consultantPayload.js:102 and never drawn (ruling 16). content/dailyGuidance.js reads all of it from the content file.

<!-- GENERATED:datamap:variable END -->

## FAMILY (×5)

### Core · 比劫

Edit in [`FAMILY/core.md`](../../by_axis/md/FAMILY/core.md).

| Field | Value |
|---|---|
| `label` | A day that mirrors you |
| `tone` | companion |
| `narrative` | Today carries {today} energy, the same current that runs through your {dm} nature. The day doesn't press you and doesn't feed you. It matches you. Days like this are quietly free: whatever you start runs on your own terms, because the weather isn't pushing either way. |
| `doThis` | Act on your own initiative — the day backs your instinct · Spend time with peers who genuinely match your level · Reaffirm a standard you hold, without apology |
| `avoid` | Competing for recognition you do not actually need · Mistaking agreement for understanding · Going it alone when help is genuinely on offer |

### Root · 印

Edit in [`FAMILY/root.md`](../../by_axis/md/FAMILY/root.md).

| Field | Value |
|---|---|
| `label` | A day that supports you |
| `tone` | nourishment |
| `narrative` | Today's {today} energy is the one that feeds your {dm} nature, the current your chart draws strength from. Days like this restore more than they demand. Learn, consolidate, let a decision settle before you act on it. What takes root today tends to hold. |
| `doThis` | Learn something that deepens what you already do · Consolidate — close loops rather than open new ones · Accept support that is genuinely offered |
| `avoid` | Over-preparing as a way of delaying the move · Leaning on comfort past the point it serves you · Forcing a decision the day would rather let settle |

### Drive · 财

Edit in [`FAMILY/drive.md`](../../by_axis/md/FAMILY/drive.md).

| Field | Value |
|---|---|
| `label` | A day to act |
| `tone` | acquisition |
| `narrative` | Today's {today} energy is the one your {dm} nature directs, the material your chart likes to work. Days like this reward the move more than the plan. The read is already done, so make the ask, close the open thing, and let the follow-through carry it. |
| `doThis` | Make the ask — the timing favors a direct approach · Close something that has been left open · Convert a decision into a concrete step |
| `avoid` | Spreading effort across too many targets · Acquiring for its own sake rather than purpose · Letting opportunity sit while you re-evaluate |

### Voice · 食伤

Edit in [`FAMILY/voice.md`](../../by_axis/md/FAMILY/voice.md).

| Field | Value |
|---|---|
| `label` | A day to express |
| `tone` | expression |
| `narrative` | Today runs on {today}, the channel your {dm} nature empties through. Days like this favor finishing over judging. The standard you usually hold over other people's work wants to go into your own hands today. Make first. Assess later. |
| `doThis` | Make the thing — ship work that has been waiting · Say the sentence you have been rehearsing · Let craft lead; precision follows it today |
| `avoid` | Over-polishing past the point of diminishing return · Withholding output until it is "perfect" · Spending the energy on critique instead of creation |

### Duty · 官杀

Edit in [`FAMILY/duty.md`](../../by_axis/md/FAMILY/duty.md).

| Field | Value |
|---|---|
| `label` | A day that presses |
| `tone` | pressure |
| `narrative` | Today's {today} energy is the one that disciplines your chart, and it's live. The pressure isn't personal, it's structural. It selects for what holds. Work on the thing that's being measured, and leave the unmeasured for a softer day. |
| `doThis` | Meet the standard head-on — structure rewards it today · Bring discipline to the thing you have been avoiding · Let the pressure refine the work, not rush it |
| `avoid` | Pushing your conclusion through a system that has not made room for it · Reading genuine pressure as a personal attack · Committing under stress to something reversible later |
