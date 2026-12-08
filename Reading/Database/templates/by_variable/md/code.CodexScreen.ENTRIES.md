# `code.CodexScreen.ENTRIES`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.CodexScreen.ENTRIES` |
| Name | Codex entry (title, sign, body) |
| Type | text.reading |
| Axis and count | CODEX_ENTRY × 8 |
| Axis | `CODEX_ENTRY`: The entries of the Codex (primitive) |
| Forms | 5 (`PART`) |
| Alternates | 1 |
| Units | 40 |
| Written | 40 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `entries`. Also in: components/dashboard/CodexScreen.jsx:29 ENTRIES (title, hanzi, def and body of each entry. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: CODEX_ENTRY: A fixed list of entries that can grow, not a class of archetypes. |
| Notes | Eight teaching entries, each with a title, a Chinese sign and a body. Fixed text: the Five Elements entry lists the five elements. Five parts an entry: title, sign, definition and two paragraphs (components/dashboard/CodexScreen.jsx:29 to 127). The line In your chart is the variable code.CodexScreen.ref. B26 S6 (8 December 2026): the words moved into the station file beside the card of CODEX_ENTRY (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/CodexScreen.jsx, ENTRIES. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `codex.entry`: Entry title and sign - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, all shown, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.entry`: Entry definition - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.entry`: Entry explanation - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.hub`: Entry title and sign - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, all shown, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.hub`: Entry definition - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `codex.hub`: Entry explanation - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 (text.reading, from free, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of CODEX_ENTRY × 8

One row a member.

| Member | State |
|---|---|
| `What is BaZi?` | written |
| `Day Master` | written |
| `The Five Elements` | written |
| `The Council` | written |
| `Life Chapters` | written |
| `Clashes & Combinations` | written |
| `Void & Empty Branch` | written |
| `Yin / Yang Polarity` | written |
