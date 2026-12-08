# AXIS NAMED IN REA_01 · CODEX_ENTRY × 8: The entries of the Codex

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `CODEX_ENTRY`, shown as CODEX_ENTRY |
| Name | The entries of the Codex |
| Kind | primitive |
| Count | 8 |
| Members | `What is BaZi?`, `Day Master`, `The Five Elements`, `The Council`, `Life Chapters`, `Clashes & Combinations`, `Void & Empty Branch`, `Yin / Yang Polarity` |
| Basis | Not a chart class: the eight teaching entries of the Codex, each a fixed text. |
| Proof of the count | src/components/dashboard/CodexScreen.jsx · ENTRIES:29 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/CODEX_ENTRY/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A fixed list of entries that can grow, not a class of archetypes. |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.CodexScreen.ENTRIES`](../../../../by_variable/md/code.CodexScreen.ENTRIES.md) | Codex entry (title, sign, body) | text.reading | CODEX_ENTRY × 8 | 5 | 1 | 40 | 40 | 0 | live | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `entries`. Also in: components/dashboard/CodexScreen.jsx:29 ENTRIES (title, hanzi, def and body of each entry. The app reads this code copy until its B26 batch switches the screen.) | codex.entry, codex.hub |
| [`code.CodexScreen.ref`](../../../../by_variable/md/code.CodexScreen.ref.md) | Codex entry: the line "In your chart" | text.template | CODEX_ENTRY × 8 (7 to write) | 2 | 1 | 10 | 10 | 0 | live | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `ref`. Also in: components/dashboard/CodexScreen.jsx:29 ENTRIES (ref, one function an entry builds its line. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/CodexScreen.jsx:39 (What is BaZi?). components/dashboard/CodexScreen.jsx:52 (Day Master: band and no_band). components/dashboard/CodexScreen.jsx:66 (The Five Elements: dominant and no_dominant). components/dashboard/CodexScreen.jsx:79 (The Council). components/dashboard/CodexScreen.jsx:91 (Life Chapters). components/dashboard/CodexScreen.jsx:103 (Clashes & Combinations: many and one). components/dashboard/CodexScreen.jsx:124 (Yin / Yang Polarity) | codex.entry, codex.hub |
| [`code.AlmanacViews.CODEX_NOTE`](../../../../by_variable/md/code.AlmanacViews.CODEX_NOTE.md) | Topic line of the Codex door behind a reading | text.vocab | CODEX_ENTRY × 8 (4 to write) | 1 | 1 | 4 | 4 | 0 | live | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `almanac_note`. Also in: components/dashboard/almanac/AlmanacViews.jsx:331 CODEX_NOTE (The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacViews.jsx:572 (Decades and years, typed in the Codex door of a reading). components/dashboard/almanac/AlmanacYearB2.jsx:146 (Decades and years, typed in the Codex door of the year). components/dashboard/tabs/CompatB1.jsx:342 (Clashes and combinations, typed in the Codex door of the pair page) | almanac.day.sits.behind, almanac.month.sits.behind |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.CodexScreen.ENTRIES`](../../../../by_variable/md/code.CodexScreen.ENTRIES.md) (text.reading, live): Codex entry (title, sign, body)
- [`code.CodexScreen.ref`](../../../../by_variable/md/code.CodexScreen.ref.md) (text.template, live): Codex entry: the line "In your chart"
- [`code.AlmanacViews.CODEX_NOTE`](../../../../by_variable/md/code.AlmanacViews.CODEX_NOTE.md) (text.vocab, live): Topic line of the Codex door behind a reading

## Obsolete here (0)

None.

## Placeholder templates in this folder (3)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.CodexScreen.ENTRIES.template.json`](code.CodexScreen.ENTRIES.template.json) | [`code.CodexScreen.ENTRIES`](../../../../by_variable/md/code.CodexScreen.ENTRIES.md) | `CODEX_ENTRY` | 40 | 40 | 0 | 0 | 0 |
| [`code.CodexScreen.ref.template.json`](code.CodexScreen.ref.template.json) | [`code.CodexScreen.ref`](../../../../by_variable/md/code.CodexScreen.ref.md) | `CODEX_ENTRY` | 16 | 10 | 0 | 0 | 6 |
| [`code.AlmanacViews.CODEX_NOTE.template.json`](code.AlmanacViews.CODEX_NOTE.template.json) | [`code.AlmanacViews.CODEX_NOTE`](../../../../by_variable/md/code.AlmanacViews.CODEX_NOTE.md) | `CODEX_ENTRY` | 8 | 4 | 0 | 0 | 4 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/CODEX_ENTRY/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
