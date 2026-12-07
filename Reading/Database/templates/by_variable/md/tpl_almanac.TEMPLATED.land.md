# `tpl_almanac · TEMPLATED · land`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · TEMPLATED · land` |
| Name | Landing line for a day and a month |
| Type | text.reading |
| Axis and count | EVENT_KIND·GATE × 24 |
| Axis | `EVENT_KIND_GATE`: Landing by the gate it lands on (computed) |
| Forms | 2 (`PERIOD`) |
| Alternates | 1 |
| Units | 44. 44 of 48: a repeat never leads a month, so 4 landing lines do not exist. |
| Written | 44 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · land.day.bind.day"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: EVENT_KIND_GATE: Computed from a period against the chart. |
| Notes | Units 44, not 48: a repeat never leads a month, so 4 of the 48 landing lines do not exist. The lines for a Void day and a quiet period are variables of their own (ruling 44). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 (text.teaser, from free, SPECIAL_FAMILY). When: a landing leads the period
- `almanac.day.sits.open`: Day reading: what leads the day - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 (text.reading, from free, SPECIAL_FAMILY). When: a landing leads the period
- `almanac.month`: Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 (text.teaser, from seeker, SPECIAL_FAMILY). When: a landing leads the period
- `almanac.month.sits.open`: Month reading: what leads the month - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 (text.reading, from seeker, SPECIAL_FAMILY). When: a landing leads the period

## Members of EVENT_KIND·GATE × 24

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `clash_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.clash.year` | News from the family you grew up in changes an arrangement without warning, a visit moved or a date dropped. You rework your day around it, and that costs you a slice of your time. |
| `clash_year` | written | `month` | `TEMPLATED tpl_almanac · land.month.clash.year` | Something settled in the family you grew up in shifts this month, a role among siblings or who looks after whom. You lose your old place in it, while the new one is not yet clear. |
| `clash_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.clash.month` | A plan you settled at work comes loose, and someone asks you to defend it. You spend time and patience on the case that you had meant for other tasks. |
| `clash_month` | written | `month` | `TEMPLATED tpl_almanac · land.month.clash.month` | A role or a routine at work gives way this month. You rebuild it in a new shape, at the cost of weeks of steady footing. |
| `clash_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.clash.day` | A plan at home changes at short notice, with a partner or whoever you live with. You give up the evening you had set aside. |
| `clash_day` | written | `month` | `TEMPLATED tpl_almanac · land.month.clash.day` | Your home life is shaken up this month, in the furniture, the plans or the shape of a shared week. You watch old habits at home stop working, while new ones cost you effort to build. |
| `clash_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.clash.hour` | Something you promised for later gets pushed back, a visit with someone younger or a step in a long project. The delay costs you a piece of their trust and your own timetable. |
| `clash_hour` | written | `month` | `TEMPLATED tpl_almanac · land.month.clash.hour` | Long projects come apart and take new shapes this month, while the young people around you change course. Some hopes you counted on fall away, while you keep track of the rest with close attention. |
| `punish_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.punish.year` | You go over an old disagreement from your first home again, on the same small point as before. It wears down patience you had saved for other things. |
| `punish_year` | written | `month` | `TEMPLATED tpl_almanac · land.month.punish.year` | A family grievance from years back stays alive through this month, raised at each visit or call. You carry its weight in between, as every mention reopens it. |
| `punish_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.punish.month` | Friction at work comes back, the same complaint from the same quarter as before. You put hours you had set aside for something fresh into the old answer. |
| `punish_month` | written | `month` | `TEMPLATED tpl_almanac · land.month.punish.month` | The same friction at work keeps coming back all month, a process that jams or a rule few people like. Week after week, you put your effort into the way round it. |
| `punish_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.punish.day` | You have the usual argument again with whoever you live with, or a chore refuses to stay done. Another evening goes to it, along with some of your patience. |
| `punish_day` | written | `month` | `TEMPLATED tpl_almanac · land.month.punish.day` | An old sore point at home keeps coming back this month, usually over who does what. You lose some patience each round, and the weeks give you little rest between them. |
| `punish_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.punish.hour` | A younger person breaks the same rule again, or a plan for later sticks at its usual snag. You have to find your calm twice over. |
| `punish_hour` | written | `month` | `TEMPLATED tpl_almanac · land.month.punish.hour` | A long plan keeps catching on the same problem this month, while someone younger pushes against your rules. You lose some calm each time you hold your line. |
| `harm_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.harm.year` | A family remark lands wrong, though it was not meant unkindly. You carry the hurt longer than the words deserve, and the day gives you no quick way to put it down. |
| `harm_year` | written | `month` | `TEMPLATED tpl_almanac · land.month.harm.year` | This month you run into a coolness in the family you grew up in, from a word taken badly or a call left unreturned. The distance costs you some of the warmth between you and them. |
| `harm_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.harm.month` | A colleague hears a word of yours as a slight, and the air at work cools a little. You clear it with a plain conversation you would rather skip, and it costs you some nerve. |
| `harm_month` | written | `month` | `TEMPLATED tpl_almanac · land.month.harm.month` | Small slights pile up at work this month, a credit not given or a message left unread. You keep your own record straight through each one, and it costs you some calm. |
| `harm_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.harm.day` | A partner or whoever you live with takes a look or a tone of yours the wrong way. The evening loses some of its ease, while you carry the doubt into the night. |
| `harm_day` | written | `month` | `TEMPLATED tpl_almanac · land.month.harm.day` | You and a partner or the people you live with misread each other in small ways this month. Each slip is slight, though together they wear down your evenings. |
| `harm_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.harm.hour` | You spend time with a young person who goes quiet, or a plan for later loses a little of its shine. The shift is easy to miss, and catching it costs you time you meant for yourself. |
| `harm_hour` | written | `month` | `TEMPLATED tpl_almanac · land.month.harm.hour` | You notice a quiet gap opening this month between you and someone you teach or look after. Words do little to close it, and it costs you time instead. |
| `bind_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.bind.year` | You hear from someone in the home you grew up in, by message, a visit or an old family joke. An hour of your day goes to the reply, along with a little of your guard. |
| `bind_year` | written | `month` | `TEMPLATED tpl_almanac · land.month.bind.year` | You spend more of this month with the family you grew up in, over visits, old recipes or a shared decision. Their claims on your time grow along with the closeness. |
| `bind_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.bind.month` | You team up with a colleague on a task today, as work pulls together. By afternoon a stalled job moves again, at a pace you have to match. |
| `bind_month` | written | `month` | `TEMPLATED tpl_almanac · land.month.bind.month` | You tie your work closer to a colleague or a client this month through an agreement. Its terms take your care week by week. |
| `bind_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.bind.day` | You make a small plan today with a partner or the people you live with. Your evening at home goes to it, before the errands you had lined up. |
| `bind_day` | written | `month` | `TEMPLATED tpl_almanac · land.month.bind.day` | You tie yourself more closely to a partner or the people you live with this month, around a shared plan. Each evening takes a little more of your time and care. |
| `bind_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.bind.hour` | A young person seeks you out today, for help or simply for company. You also give your word on a plan for later, and keeping that word takes some of your time. |
| `bind_hour` | written | `month` | `TEMPLATED tpl_almanac · land.month.bind.hour` | You grow nearer this month to the people after you, a child, a younger relative or someone you train. Small gestures of care pass between you, and they take your time in return. |
| `frame_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.frame.year` | Relatives from your first home come together in person or by message, as old ties pull tight again. You take on much of their planning, with a share of the work attached. |
| `frame_year` | written | `month` | `TEMPLATED tpl_almanac · land.month.frame.year` | You join your wider family as it pulls together this month around an event or a shared need. Their call on your strength comes again and again, while answering it fills your weekends. |
| `frame_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.frame.month` | Momentum builds at work, and people line up behind a task you care about. Out in front, you give it more hours than you meant to. |
| `frame_month` | written | `month` | `TEMPLATED tpl_almanac · land.month.frame.month` | You work with new people this month as tasks fall into place and work builds speed. The momentum adds to your load, beyond what you had planned for the month. |
| `frame_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.frame.day` | Home gathers strength, with a partner or the people you live with pulling the same way. Shared chores call for every pair of hands, your own included. |
| `frame_day` | written | `month` | `TEMPLATED tpl_almanac · land.month.frame.day` | You back a shared plan this month with a partner or the people you live with, and it gains strength. Over the weeks, your part of the work behind it grows. |
| `frame_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.frame.hour` | Younger people take up your ideas, and an aim for the years to come picks up speed. You steer something you set going earlier, and it claims more of your hours than you expected. |
| `frame_hour` | written | `month` | `TEMPLATED tpl_almanac · land.month.frame.hour` | Things you mean to build gather support this month, as young people around you bring fresh energy to them. You give more of your time as a long project takes on weight. |
| `repeat_year` | written | `day` | `TEMPLATED tpl_almanac · land.day.repeat.year` | You hear your family tell a familiar tale once more, in its usual way. This time one part of it points at you, which costs you some of your calm. |
| `repeat_month` | written | `day` | `TEMPLATED tpl_almanac · land.day.repeat.month` | You pick up a task you thought was finished, or sit through a meeting on familiar points. The same steps take fresh hours, while your newer work waits behind them. |
| `repeat_day` | written | `day` | `TEMPLATED tpl_almanac · land.day.repeat.day` | The same talk over dinner turns up again, or a small habit at home that never changes. You spend an evening on the rerun, and the choice of what to keep falls to you. |
| `repeat_hour` | written | `day` | `TEMPLATED tpl_almanac · land.day.repeat.hour` | Something meant for later returns in nearly its first form, or a young person puts the same question twice. You answer a second time, more clearly than the first, which costs you time. |
<!-- view seal eb419267fcb9 c3a6e3b08814e3b05da0e3b02cb2e3b08c83419920028e7d593434489ad72e51574d91388a9a8d4d4c78b4a23c7f73e104b8e3b0ecafe3b007d7e3b02e4c0787cd543f7ce3b076bae3b0d360e3b0735c12af88e472dbb95060d09534da7d0a74ae8b5aa32598c86ecf6aff80d6b74b46f54d5ee6de6487a9e7de0e710195483aa49bce6ff54223b9dac2f45bb029e6bf13829bbbab76a3e6117afb9a6f442f5f35e3f1c3beddad961574e3b0 -->
