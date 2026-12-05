# New axes: classes the map names that have no station folder yet

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

The new design draws content keyed by 24 classes that the station never named. Each has a card here, in a folder of its own. The folder holds the card and one placeholder template for each variable keyed by the class. The folders are grouped by what the class still needs, so the folders that hold station files stay easy to see one level up.

| Folder | What it holds | Axes |
|---|---|---|
| `1_TO_WRITE/` | New axes with content still to write. The work to plan. | 10 |
| `3_PART_ONLY/` | Parts of a compound and sets of outcomes. Each needs a name in the catalogue and nothing else. | 14 |

The 76 classes the owner named in REA_01 on 2026-12-05 are no longer new. 72 have their cards in [`00_NAMED/`](../00_NAMED/README.md), 4 in the README of the station folder that holds them.

No reading tool and no code reads these folders. Each holds a `README.md` and the placeholder templates of its class (`*.template.json`), which hold no reading words. The full list, in taxonomy order, is [`00_AXES.md`](../00_AXES.md).
