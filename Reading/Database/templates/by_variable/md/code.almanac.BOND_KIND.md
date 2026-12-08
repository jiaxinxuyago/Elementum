# `code.almanac.BOND_KIND`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanac.BOND_KIND` |
| Name | Classical name of a landing, printed small beside its heading (六冲, 半合) |
| Type | text.vocab |
| Axis and count | EVENT_KIND × 6 |
| Axis | `EVENT_KIND`: The six landings (computed) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 8. 8 of 12: frame holds 半合 and 三合, punish holds 刑 and 伏吟, and the other four kinds hold one name. |
| Written | 8 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/EVENT_KIND/event_kinds.json`, key `sign_zh`. Also in: engine/almanac/index.js:41 BOND_KIND (its keys are the seven names, each with its kind. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/index.js:196 (伏吟, the type of the bond the Almanac engine writes for the exact return of a pillar. The year page prints the type of a landing). engine/depth/chartDepth.js:205 (六合, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:206 (六冲, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:207 (六害, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:208 (刑, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:209 (自刑, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:215 (三合, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:216 (半合, the type branchBonds gives a bond: the string the year page prints). engine/almanac/index.js:188 (六合 in a test of the type of a bond. A key of the engine, not printed from here. By owner Q35 it stays.). engine/almanac/index.js:223 (伏吟 in a test of the type of a bond. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/chaptersResolve.js:31 BOND_KIND (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/chaptersResolve.js:32 BOND_PRI (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:55 BOND_KEY (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:188 BOND_RANK (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:193 (刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:197 (刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:330 (自刑, 六合, 六冲, 六害, 刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:335 (六冲, 刑, 六害, 自刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). engine/depth/season.js:41 (三合, 半合 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: EVENT_KIND: Computed from a period's branch against the chart. |
| Notes | Units 8 over 6 kinds: frame holds 半合 and 三合, punish holds 刑 and 伏吟. The others are 六合, 六冲, 六害, 自刑. B26 S8 (8 December 2026): the words moved into the station file beside the card of EVENT_KIND (owner Q34), read from the code by script, never retyped. The form of a word is the name the engine gives the bond (b.type), so a page reads the word of its kind and its type. The names stay keys of the engine (owner Q35). The same characters in other tables are other words: calculator.js detectPatterns (zh of a pattern of the chart, not printed), BlueprintFigures.jsx TIE_ZH and the bond label of depthResolve.js. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/almanac/index.js, BOND_KIND keys, and 伏吟 at line 196. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.measures.domain`: Landing heading: classical name - code.almanac.BOND_KIND - EVENT_KIND × 6 (text.vocab, from seeker, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of EVENT_KIND × 6

One row a member.

| Member | State |
|---|---|
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `bind` | written |
| `frame` | written |
| `repeat` | written |
