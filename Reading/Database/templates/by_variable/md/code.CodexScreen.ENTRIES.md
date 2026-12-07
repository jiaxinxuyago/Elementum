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
| Lives today | code: `src/components/dashboard/CodexScreen.jsx`, ENTRIES |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: CODEX_ENTRY: A fixed list of entries that can grow, not a class of archetypes.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Eight teaching entries, each with a title, a Chinese sign and a body. Fixed text: the Five Elements entry lists the five elements. Five parts an entry: title, sign, definition and two paragraphs (components/dashboard/CodexScreen.jsx:29 to 127). The line In your chart is the variable code.CodexScreen.ref. |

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
<!-- view seal 8664edb6a618 010ce3b08814e3b05da0e3b02cb2e3b08c834199552724bf5934b8eb1243a8da574debd464c88d4d4c78da863c7f8ae5ff7be3b0ecafe3b007d7e3b0498d4ff6e7babe28cf90d0fbe3b02efee3b0e3dae3b0479c4199d750b702fcd2c701708ea435e11d5988e3b0 -->
