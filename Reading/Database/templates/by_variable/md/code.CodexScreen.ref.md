# `code.CodexScreen.ref`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.CodexScreen.ref` |
| Name | Codex entry: the line "In your chart" |
| Type | text.template |
| Axis and count | CODEX_ENTRY × 8 (7 to write) |
| Axis | `CODEX_ENTRY`: The entries of the Codex (primitive) |
| To write | 7 of 8 members. Left out: the Void entry, which has no line. |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 10. 10 lines of 16 cells: seven entries have a line, three of them a second form (Day Master band and no_band, The Five Elements dominant and no_dominant, Clashes & Combinations many and one). The Void entry has no line. |
| Written | 10 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `ref`. Also in: components/dashboard/CodexScreen.jsx:29 ENTRIES (ref, one function an entry builds its line. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/CodexScreen.jsx:39 (What is BaZi?). components/dashboard/CodexScreen.jsx:52 (Day Master: band and no_band). components/dashboard/CodexScreen.jsx:66 (The Five Elements: dominant and no_dominant). components/dashboard/CodexScreen.jsx:79 (The Council). components/dashboard/CodexScreen.jsx:91 (Life Chapters). components/dashboard/CodexScreen.jsx:103 (Clashes & Combinations: many and one). components/dashboard/CodexScreen.jsx:124 (Yin / Yang Polarity) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: CODEX_ENTRY: A fixed list of entries that can grow, not a class of archetypes. |
| Notes | Units 7 of 8: the Void entry has no line. Slots: the four pillars, the Day Master's stem, polarity, element and strength band, the count of each element and the dominant one, the persona names on the three stems (GOD.persona_name), the element and ages of the current decade, the count of patterns between branches. To write: 7 of 8. Left out: the Void entry, which has no line. B26 S6 (8 December 2026): the words moved into the station file beside the card of CODEX_ENTRY (owner Q34), read from the code by script, never retyped. Forms 2 (PART), units 10, see units_reason. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/CodexScreen.jsx, ENTRIES[].ref. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `codex.entry`: In your chart line - code.CodexScreen.ref - CODEX_ENTRY × 8 (7 to write) (text.template, from free, singleton, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.hub`: In your chart line - code.CodexScreen.ref - CODEX_ENTRY × 8 (7 to write) (text.template, from free, singleton, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of CODEX_ENTRY × 8

Members: `What is BaZi?`, `Day Master`, `The Five Elements`, `The Council`, `Life Chapters`, `Clashes & Combinations`, `Void & Empty Branch`, `Yin / Yang Polarity`.

Written: 10 of 10 units. The content is not station text, so it is not listed here. See "Lives today" above.
