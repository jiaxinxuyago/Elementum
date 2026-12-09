# `code.AlmanacViews.CODEX_NOTE`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacViews.CODEX_NOTE` |
| Name | Topic line of the Codex door behind a reading |
| Type | text.vocab |
| Axis and count | CODEX_ENTRY × 8 (3 to write) |
| Axis | `CODEX_ENTRY`: The entries of the Codex (primitive) |
| To write | 3 of 8 members. Left out: three entries no Almanac page names. Five are named here. |
| Forms | 1 |
| Alternates | 1 |
| Units | 7. Units 7: five of the eight Codex entries are named on an Almanac page (three can show on a day, two on a month, one on the year, one on the day condition page), and the two words of the door itself, which no entry keys (door.label, door.fallback). |
| Written | 7 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/CODEX_ENTRY/codex.json`, key `almanac_note` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: CODEX_ENTRY: A fixed list of entries that can grow, not a class of archetypes. |
| Notes | Units 4, not 8: four of the eight Codex entries are named here. Three can show on a day, two on a month. The condition page and the pair page print a fixed topic in a literal. To write: 4 of 8. Left out: four entries no Almanac page names. Four are named here. B26 S6 (8 December 2026): the words moved into the station file beside the card of CODEX_ENTRY (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/almanac/AlmanacViews.jsx, CODEX_NOTE. B26 G3 (9 December 2026): the Almanac pages read the note from the content file (almanacWords.js codexNote). The pair page still holds its copy. B26 G3 (9 December 2026), the J list: the fifth door note (The Council, the ten gods, typed at the door of the day condition page) and the two words of the door itself (door.label, door.fallback), read from AlmanacDayB1.jsx and AlmanacViews.jsx by script, are in the station under candidates.almanac_note. The Almanac pages read them from the content file. The pair page and the Blueprint still type the door label. B26 G4 (9 December 2026): the pair page of the design pass (CompatB1.jsx) reads the door label and the note of Clashes & Combinations from the content file through the dev door. The Blueprint still types the door label (DepthViews.jsx), so the lock stays. B26 M2 (9 December 2026, the merge of wave 2): with G4 and G5 in one stack no code place is left in source.also (G4 switched CompatB1.jsx, G5 DepthViews.jsx), so the lock base went with the last place and the words are editable in the md twin. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.behind`: Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (3 to write) (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.month.sits.behind`: Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (3 to write) (text.vocab, from free, SPECIAL_FAMILY)

## Members of CODEX_ENTRY × 8

Members: `What is BaZi?`, `Day Master`, `The Five Elements`, `The Council`, `Life Chapters`, `Clashes & Combinations`, `Void & Empty Branch`, `Yin / Yang Polarity`.

Written: 7 of 7 units. The content is not station text, so it is not listed here. See "Lives today" above.
