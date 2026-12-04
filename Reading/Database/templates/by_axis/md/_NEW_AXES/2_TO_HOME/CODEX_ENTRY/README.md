# NEW AXIS, WRITTEN, NEEDS A HOME · CODEX_ENTRY × 8: The entries of the Codex

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `CODEX_ENTRY`, shown as CODEX_ENTRY |
| Name | The entries of the Codex |
| Kind | primitive |
| Count | 8 |
| Members | `What is BaZi?`, `Day Master`, `The Five Elements`, `The Council`, `Life Chapters`, `Clashes & Combinations`, `Void & Empty Branch`, `Yin / Yang Polarity` |
| Basis | Not a chart class: the eight teaching entries of the Codex, each a fixed text. |
| Proof of the count | src/components/dashboard/CodexScreen.jsx · ENTRIES:29 |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 3 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A fixed list of entries that can grow, not a class of archetypes. |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.CodexScreen.ENTRIES`](../../../../../by_variable/md/code.CodexScreen.ENTRIES.md) | Codex entry (title, sign, body) | text.reading | CODEX_ENTRY × 8 | 5 | 1 | 40 | 40 | 0 | live | code: `src/components/dashboard/CodexScreen.jsx`, ENTRIES | codex.entry, codex.hub |
| [`code.CodexScreen.ref`](../../../../../by_variable/md/code.CodexScreen.ref.md) | Codex entry: the line "In your chart" | text.template | CODEX_ENTRY × 8 (7 to write) | 1 | 1 | 7 | 7 | 0 | live | code: `src/components/dashboard/CodexScreen.jsx`, ENTRIES[].ref | codex.entry, codex.hub |
| [`code.AlmanacViews.CODEX_NOTE`](../../../../../by_variable/md/code.AlmanacViews.CODEX_NOTE.md) | Topic line of the Codex door behind a reading | text.vocab | CODEX_ENTRY × 8 (4 to write) | 1 | 1 | 4 | 4 | 0 | live | code: `src/components/dashboard/almanac/AlmanacViews.jsx`, CODEX_NOTE | almanac.day.sits.behind, almanac.month.sits.behind |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.CodexScreen.ENTRIES`](../../../../../by_variable/md/code.CodexScreen.ENTRIES.md) (text.reading, live): Codex entry (title, sign, body)
- [`code.CodexScreen.ref`](../../../../../by_variable/md/code.CodexScreen.ref.md) (text.template, live): Codex entry: the line "In your chart"
- [`code.AlmanacViews.CODEX_NOTE`](../../../../../by_variable/md/code.AlmanacViews.CODEX_NOTE.md) (text.vocab, live): Topic line of the Codex door behind a reading

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/CODEX_ENTRY/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
