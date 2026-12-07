# `code.depthResolve.need_label`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.need_label` |
| Name | Label of a season need (rank, stem, persona, where it shows) |
| Type | text.template |
| Axis and count | SHOWN × 3 |
| Axis | `SHOWN`: Shown, rooted, hidden (computed) |
| Forms | 4 (`PART`) |
| Alternates | 1 |
| Units | 10. 10 of 12: three state words, five rank words and two absent lines. The rank words and the absent lines are not keyed by the state. |
| Written | 10 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/reading/depthResolve.js`, resolveBlueprint · needs[].label, STATE_WORD |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: SHOWN: A computed state.<br>`NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | Units 10: five rank words, three state words and the two absent lines of the figure. Slots: the stem asked for and its persona name (GOD.persona_name). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.season`: Season need: label - code.depthResolve.need_label - SHOWN × 3 (text.template, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)
- `guidance.blueprint.season`: Season figure: rank and state under each seal - code.depthResolve.need_label - SHOWN × 3 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of SHOWN × 3

One row a member.

| Member | State |
|---|---|
| `hidden` | written |
| `rooted` | written |
| `shown` | written |
<!-- view seal 47f50ef07b97 5695e3b08814e3b05da0e3b02cb2e3b08c834199c137866fad556a216a685b80574d2d80f7888d4d4c786a5b3c7f8d286693e3b0ecafe3b007d7e3b04077da72e3b0176ce3b0e3dae3b0479c4199f1d62603fc7be3b0 -->
