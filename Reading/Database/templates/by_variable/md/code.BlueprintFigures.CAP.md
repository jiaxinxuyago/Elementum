# `code.BlueprintFigures.CAP`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.BlueprintFigures.CAP` |
| Name | Caption of each gate on the gates figure (Year, Month, Day, Hour) |
| Type | text.vocab |
| Axis and count | GATE × 4 |
| Axis | `GATE`: The four gates (life chapters) (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/GATE/gates.json`, key `cap` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | B26 G5 (9 December 2026), the J list: found by the S batches as words the map never counted. Read from the code by script (work/29/G5/scripts/jwords.mjs), never retyped: 4 units, one a gate, in 00_NAMED/GATE/gates.json candidates.cap. BlueprintFigures.jsx reads them from the content file. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Ties figure: a line for each bond between gates - code.BlueprintFigures.CAP - GATE × 4 (text.vocab, from advisor). When: the caption of each gate column (over the stems, or under the branches on the ties figure)
- `guidance.blueprint.seen`: Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 (text.vocab, from advisor). When: the caption of each gate column (over the stems, or under the branches on the ties figure)
- `guidance.blueprint.structure`: Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 (text.vocab, from advisor). When: the caption of each gate column (over the stems, or under the branches on the ties figure)
- `guidance.blueprint.unseen`: Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 (text.vocab, from advisor). When: the caption of each gate column (over the stems, or under the branches on the ties figure)

## Members of GATE × 4

One row a member.

| Member | Name | State |
|---|---|---|
| `year` | Year Gate · The Early Chapter | written |
| `month` | Month Gate · The Rising Chapter | written |
| `day` | Day Gate · The Home Chapter | written |
| `hour` | Hour Gate · The Late Chapter | written |
