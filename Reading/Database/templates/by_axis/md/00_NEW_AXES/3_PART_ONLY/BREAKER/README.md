# NEW AXIS, A PART OR A SET · BREAKER × 16: What breaks or strains a structure

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, a part or a set.** No variable is keyed by it alone. It is a part of a compound or a set of outcomes a mark shows. It needs a name in the catalogue and nothing else. This folder holds only this card.

|   |   |
|---|---|
| Axis | `BREAKER`, shown as BREAKER |
| Name | What breaks or strains a structure |
| Kind | computed |
| Count | 16 |
| Members | `alchemist`, `cured`, `drained`, `excess`, `general`, `heavy`, `heavywealth`, `idle`, `magistrate`, `mixed`, `money`, `none`, `peers`, `starved`, `unchecked`, `virtuoso` |
| Basis | 破格 and 救应: what stands against a structure (官杀混杂, 枭神夺食, 财多身弱 and the like), or none, or cured. |
| Proof of the count | TEMPLATED/tpl_depth.json · candidates.units. read from the third token of the keys STRUCTURE <id> · status.<status>.<breaker>. depthResolve.js builds it from structureOf’s breaker (BREAKER_ID, line 210). Engine: dense run: 16 of 16 met |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/3_PART_ONLY/BREAKER/` |
| Status | live |
| New axis tier | part_only: NEW, part or set |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. Part only: no variable is keyed by it alone. It is a part of STRUCTURE_STATE.<br>`SPECIAL_FAMILY`: A computed outcome of the structure rules. |
| Part of | `STRUCTURE_STATE` |

## Variables homed here (0)

No variable is keyed by this class alone. It is a part of `STRUCTURE_STATE`.

## New since the Beta 1 design (0)

None.

## Obsolete here (0)

None.

## Where this card goes next

A part or a set needs no station files. If a variable comes to be keyed by this class alone, its tier changes in `datamap/axes.json` and the next run moves this card.
