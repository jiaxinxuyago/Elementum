# CONDITION: the station files that hold each retired set

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

This list is read from the station, so the map check does not compare it. It is written again on every run of the twin tool.

A retired row of `datamap/obsolete.json` names a set of retired lines, kept under `__ore` in a station file or in its `candidates`. It does not name the files. This list does, for the 2 retired sets of the folder `CONDITION`. Nothing here is deleted or edited.

| Obsolete row | Set | Units | Files in the map | Files found | The files |
|---|---|---|---|---|---|
| `ore.CONDITION.retired_2026-11-29_humanized` | `__ore.retired_2026-11-29_humanized` | 5 | 5 | 5 | `balanced.json`, `channel.json`, `overfueled.json`, `refill.json`, `underfueled.json` |
| `ore.CONDITION.retired_2026-12-01_beta1_audit` | `__ore.retired_2026-12-01_beta1_audit` | 5 | 3 | 3 | `balanced.json`, `overfueled.json`, `underfueled.json` |
