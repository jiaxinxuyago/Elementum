# `tpl_almanac · ENERGY · day`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · ENERGY · day` |
| Name | Day energy line |
| Type | text.reading |
| Axis and count | FAMILY·ENERGY_STATE × 17 |
| Axis | `FAMILY_ENERGY_STATE`: Function by the state of its energy (computed) |
| Forms | 1 |
| Alternates | 2 |
| Units | 34 |
| Written | 34 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["ENERGY action · day.even.a"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: FAMILY_ENERGY_STATE: No folder in the station and no name in REA_01. To write: 2 of its 12 variables wait for content a ruling asks for (UX7 A).<br>`SPECIAL_FAMILY`: FAMILY_ENERGY_STATE: Keyed by a computed state of a period (ENERGY_STATE). |
| Notes | The station also writes mind.even and order.even in a and b (4 lines). The engine never reaches them. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.measures`: Measure: its line (Drive) - tpl_almanac · ENERGY · day - FAMILY·ENERGY_STATE × 17 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: today: the day's energy line past its first sentence (pastFirst, AlmanacDayB1.jsx:193)
- `almanac.day.sits.work.energy`: Energy line of the day - tpl_almanac · ENERGY · day - FAMILY·ENERGY_STATE × 17 (text.reading, from advisor, NEW_AXIS, SPECIAL_FAMILY)

## Members of FAMILY·ENERGY_STATE × 17

Members: `body.core_over`, `body.core_under`, `body.core_even`, `mind.grow`, `mind.need`, `mind.heavy`, `expression.grow`, `expression.need`, `expression.heavy`, `expression.even`, `action.grow`, `action.need`, `action.heavy`, `action.even`, `order.grow`, `order.need`, `order.heavy`.

### Station rows (38)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).

| Station key | Text |
|---|---|
| `ENERGY action · day.even.a` | {el} brings Action, a share of work that suits your chart. You put in a normal day's effort, and what you earn keeps pace with it. |
| `ENERGY action · day.even.b` | {el} brings Action, an even measure your chart carries without strain. You take jobs one by one today, while each pays back in step with your effort. |
| `ENERGY action · day.grow.a` | {el} brings Action, a push your chart welcomes. Each task you pick up today wants a little more drive, while your effort carries further than it did yesterday. |
| `ENERGY action · day.grow.b` | {el} brings Action, more of an energy that serves your chart. You spot useful work today and choose where your effort goes. |
| `ENERGY action · day.heavy.a` | {el} brings Action, an energy your chart does better without. You take on offers and demands past your strength, as each one drains what you need elsewhere. |
| `ENERGY action · day.heavy.b` | {el} brings Action, more effort and drive than your chart can use. Whatever you gain today costs you more strength than it gives back. |
| `ENERGY action · day.need.a` | {el} brings Action, an energy your chart runs short of. You notice a chance to earn or to go further today, and chasing it takes your own push. |
| `ENERGY action · day.need.b` | {el} brings Action, the drive your chart wants. When a way to earn shows up today, you make the first move yourself. |
| `ENERGY body · day.core_even.a` | {el} brings more Body, your own energy, to a chart that stands in balance. It adds a firm push without tipping you over, while your rhythm stays your own. |
| `ENERGY body · day.core_even.b` | {el} brings more Body, a measure of strength that fits you well. You stay on centre today and match your effort to each task you meet. |
| `ENERGY body · day.core_over.a` | {el} brings more Body, your own energy, when your chart does better without it. You push harder than the hours call for, at a cost to your stamina. |
| `ENERGY body · day.core_over.b` | {el} brings more Body, the energy you are made of, when it weighs on you. You take on more than your share, while the people near you carry the extra load. |
| `ENERGY body · day.core_under.a` | {el} brings more Body, fresh strength for a chart that runs thin. You build stamina in stages through the hours, though each exchange tests your resolve. |
| `ENERGY body · day.core_under.b` | {el} brings more Body, an energy your chart runs low on. By midday you find new strength in a tired will, while every meeting tests how firmly you stand. |
| `ENERGY expression · day.even.a` | {el} brings Expression, a gentle measure that suits you. You talk and make things in your ordinary way today, while nothing pushes you to say more. |
| `ENERGY expression · day.even.b` | {el} brings Expression, at a level that neither lifts nor tires you. You talk easily today, and your words come out without effort. |
| `ENERGY expression · day.grow.a` | {el} brings Expression, an outlet that does your chart good. You work fast with hands and words today, while something worth showing starts to form. |
| `ENERGY expression · day.grow.b` | {el} brings Expression, a gift your chart is glad of. You come up with jokes and sketches quickly today, then pick which ones to share. |
| `ENERGY expression · day.heavy.a` | {el} brings Expression, an outlet your chart does better without. You say things before you weigh them today, and a careless remark costs you some goodwill. |
| `ENERGY expression · day.heavy.b` | {el} brings Expression, more output than your chart can use. Bit by bit you spend your energy on chatter and small chores today. |
| `ENERGY expression · day.need.a` | {el} brings Expression, an outlet your chart runs short of. Something you make or say today wants a listener, though you choose whether to let it out. |
| `ENERGY expression · day.need.b` | {el} brings Expression, a voice your chart wants. You find words easily today and say some of what you have held back. |
| `ENERGY mind · day.even.a` | {el} brings Mind, an energy that rests lightly on your chart. Thought stays clear and ordinary today, while you learn at your normal speed. |
| `ENERGY mind · day.even.b` | {el} brings Mind, neither more than you need nor less. You spend a calm hour without fuss today, and your attention stays your own. |
| `ENERGY mind · day.grow.a` | {el} brings Mind, a support that strengthens your chart. You come back to a question you have carried for a while, and seeing it through takes patience. |
| `ENERGY mind · day.grow.b` | {el} brings Mind, backing that builds you up. You read and study with ease today, though what you take in needs your full attention. |
| `ENERGY mind · day.heavy.a` | {el} brings Mind, a support that weighs on your chart today. You turn the same thoughts over without settling them, while the hours you meant for doing slip past. |
| `ENERGY mind · day.heavy.b` | {el} brings Mind, more thought than your chart can use. Plans stay on paper today, as you think a step past where thinking helps. |
| `ENERGY mind · day.need.a` | {el} brings Mind, a support your chart runs short of. You meet a clear thought or a kind word today, and whether you take it in is your choice. |
| `ENERGY mind · day.need.b` | {el} brings Mind, the energy that nourishes you and one your chart wants. Today you find someone who backs you unprompted, and your thinking stands on firmer ground. |
| `ENERGY order · day.even.a` | {el} brings Order, a mild dose of duty your chart takes calmly. Requests come in at a sensible rate today, while you work through the hours without strain. |
| `ENERGY order · day.even.b` | {el} brings Order, an even pull that neither tightens nor loosens you. You give the rules little thought today, since they stay in the background. |
| `ENERGY order · day.grow.a` | {el} brings Order, guidance your chart puts to good use. You take one clear request or rule as your course today and carry it out yourself. |
| `ENERGY order · day.grow.b` | {el} brings Order, a discipline your chart benefits from. You hold your work to a standard that gets checked today, and the care behind it has to show. |
| `ENERGY order · day.heavy.a` | {el} brings Order, a strain your chart would sooner be spared. You get demands from several sides at once, and each one wants its answer first. |
| `ENERGY order · day.heavy.b` | {el} brings Order, more weight than your chart wants. When a deadline tightens or a rule bites, you put more effort into the same result. |
| `ENERGY order · day.need.a` | {el} brings Order, the firm lines your chart runs short of. Today you put your strength in one clear direction, though finishing what you start takes your own effort. |
| `ENERGY order · day.need.b` | {el} brings Order, an energy your chart wants. You work inside a frame of rules and set times today and see each task through. |
<!-- view seal b02919ae499f 6abbe3b08814e3b05da0e3b02cb2e3b08c834199a8547b2a59344ce1f7270ad39a994ad529bb8d4d4c78e1c03c7f2e5008ebe3b0ecafe3b007d7e3b01df28209e3b09649e3b0dc02e3b0f4b2e3b0bf84e3b0bd2c41991b7554cb2230c2678fa47eb2bc794f4a7f86c674a213e5d14ed9b3c135fd4b1dcf830765d5fdf9a7d41eef18890f0ba6309ee08827bb9ac2bfb1cede508c1413e74e84fca28e9f563ff4e5d7e3b0 -->
