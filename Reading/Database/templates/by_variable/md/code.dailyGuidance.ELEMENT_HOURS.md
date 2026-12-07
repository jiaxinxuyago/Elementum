# `code.dailyGuidance.ELEMENT_HOURS`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.dailyGuidance.ELEMENT_HOURS` |
| Name | Best hours of a day by its element, sent to the Mentor |
| Type | text.vocab |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 6 (`PART`) |
| Alternates | 1 |
| Units | 30 |
| Written | 30 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/content/dailyGuidance.js`, ELEMENT_HOURS |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | Mentor context under ruling 16: sent to the model and never drawn. 30 units: three windows an element, a time and a line each. Sent to the Mentor as bestHours (components/dashboard/consultantPayload.js:106) and never drawn. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.mentor`: Mentor context (sent to the model, never drawn) - code.dailyGuidance.ELEMENT_HOURS - ELEMENT × 5 (text.vocab, from advisor, NOT_IN_STATION). When: today's best hours, by today's element

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | written |
| `fire` | written |
| `earth` | written |
| `metal` | written |
| `water` | written |
<!-- view seal 687fbe537a02 d223e3b08814e3b05da0e3b02cb2e3b08c8341991e5d32a9e2301b5316f59159574de8aa76698d4d4c78a92a3c7fccdde163e3b0ecafe3b007d7e3b09a57e3b04320e3b0e3dae3b0479c4199d078e223276e3c949887e3b0 -->
