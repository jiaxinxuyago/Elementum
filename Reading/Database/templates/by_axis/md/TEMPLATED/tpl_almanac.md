# tpl_almanac  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_almanac.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Station-first since adoption: edit here, then transcribe (node tools/build-almanac-content.mjs).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_almanac |
| **construct** | Your Almanac (EVT-1): the Today tab read energy first. Keys: ENERGY <function> · <day\|month\|year>.<state>[.a\|.b] · TEMPLATED tpl_almanac · head.energy\|head.land\|head.<mark\|return\|turned\|void\|star>\|ground\|land\|echo\|pillar\|mark\|favours_land … · GOD <id> · favours.<day\|month>.<Domain>.<helping\|heavy> · STAR <id> · day · PUSH · <lead>. {el}, {g}, {e} are filled by the engine. |
| **status** | DEV 2026-10-21 · Your Almanac, dev site only (ALMANAC_LIVE false, owner L1 A) |
| **budget** | per kind: see the handoff folder BRIEF.md |
| **sources** | ComparativeAnalysis/Handoffs/2026-10-19-event-signature/03_RULINGS.md (rounds 1–4) · ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template/ (BRIEF, gate, template, out-1..5) |

## Reading words (editable)

| Key | Words |
|---|---|
| `units["ENERGY action · day.even.a"]` | {el} brings Action, a share of work that suits your chart. You put in a normal day's effort, and what you earn keeps pace with it. |
| `units["ENERGY action · day.even.b"]` | {el} brings Action, an even measure your chart carries without strain. You take jobs one by one today, while each pays back in step with your effort. |
| `units["ENERGY action · day.grow.a"]` | {el} brings Action, a push your chart welcomes. Each task you pick up today wants a little more drive, while your effort carries further than it did yesterday. |
| `units["ENERGY action · day.grow.b"]` | {el} brings Action, more of an energy that serves your chart. You spot useful work today and choose where your effort goes. |
| `units["ENERGY action · day.heavy.a"]` | {el} brings Action, an energy your chart does better without. You take on offers and demands past your strength, as each one drains what you need elsewhere. |
| `units["ENERGY action · day.heavy.b"]` | {el} brings Action, more effort and drive than your chart can use. Whatever you gain today costs you more strength than it gives back. |
| `units["ENERGY action · day.need.a"]` | {el} brings Action, an energy your chart runs short of. You notice a chance to earn or to go further today, and chasing it takes your own push. |
| `units["ENERGY action · day.need.b"]` | {el} brings Action, the drive your chart wants. When a way to earn shows up today, you make the first move yourself. |
| `units["ENERGY action · month.even"]` | {el} brings Action this month, in a measure your chart takes without strain. You give each week your normal hours of effort, while pay keeps step with them. |
| `units["ENERGY action · month.even.b"]` | {el} brings Action for a whole month, a level your chart meets evenly. Money comes in at its regular rate while you put in the effort your days normally carry. |
| `units["ENERGY action · month.grow"]` | {el} brings Action this month, more of an energy that serves your chart. Week by week you pick up new jobs, and each one claims a share of your hours. |
| `units["ENERGY action · month.grow.b"]` | {el} brings Action for a whole month, a drive your chart takes gladly. You trade and pick up paid work at a quicker pace, while each fresh deal wants its own hours. |
| `units["ENERGY action · month.heavy"]` | {el} brings Action for a whole month, a pull your chart would rather set down. On too many fronts you meet demands, and by the third week your effort is spread thin. |
| `units["ENERGY action · month.heavy.b"]` | {el} brings Action this month, more than your chart can use. You say yes to offers and errands until your days have no slack left. |
| `units["ENERGY action · month.need"]` | {el} brings Action for a whole month, an energy your chart runs short of. At work and in trade you find new openings, and each one needs your own push. |
| `units["ENERGY action · month.need.b"]` | {el} brings Action this month, a drive your chart wants. You spot chances to earn in unfamiliar places, though each needs a quick decision. |
| `units["ENERGY action · year.even"]` | {el} brings Action for a whole year, a steady current through your working life. Each season sets the usual pace for your effort and your earnings. |
| `units["ENERGY action · year.grow"]` | {el} brings Action for a whole year, more of an energy that serves your chart. A fresh field opens with every season, and each one calls for harder effort from you. |
| `units["ENERGY action · year.heavy"]` | {el} brings Action for a whole year, more drive than your chart can use. Chances pull at you from every side, and each one takes a share of your strength. |
| `units["ENERGY action · year.need"]` | {el} brings Action for a whole year, an energy your chart runs short of. Your efforts stretch into new places, where you have to build something that lasts. |
| `units["ENERGY body · day.core_even.a"]` | {el} brings more Body, your own energy, to a chart that stands in balance. It adds a firm push without tipping you over, while your rhythm stays your own. |
| `units["ENERGY body · day.core_even.b"]` | {el} brings more Body, a measure of strength that fits you well. You stay on centre today and match your effort to each task you meet. |
| `units["ENERGY body · day.core_over.a"]` | {el} brings more Body, your own energy, when your chart does better without it. You push harder than the hours call for, at a cost to your stamina. |
| `units["ENERGY body · day.core_over.b"]` | {el} brings more Body, the energy you are made of, when it weighs on you. You take on more than your share, while the people near you carry the extra load. |
| `units["ENERGY body · day.core_under.a"]` | {el} brings more Body, fresh strength for a chart that runs thin. You build stamina in stages through the hours, though each exchange tests your resolve. |
| `units["ENERGY body · day.core_under.b"]` | {el} brings more Body, an energy your chart runs low on. By midday you find new strength in a tired will, while every meeting tests how firmly you stand. |
| `units["ENERGY body · month.core_even"]` | {el} brings more Body this month, a measure your balanced chart takes in calmly. You run at an even stamina from the first week to the last. |
| `units["ENERGY body · month.core_even.b"]` | {el} brings more Body for a whole month, an amount your chart meets on equal terms. Strength and will stay at their normal setting while you carry your usual loads. |
| `units["ENERGY body · month.core_over"]` | {el} brings more Body for a whole month, more force than your chart can use. You set your will hard and meet each small push with a bigger one of your own. |
| `units["ENERGY body · month.core_over.b"]` | {el} brings more Body this month, an energy your chart does better without. Week on week you grow more stubborn, while small disagreements turn into stand-offs you keep alive. |
| `units["ENERGY body · month.core_under"]` | {el} brings more Body this month, a strength your chart runs short of. As your will gathers weight week by week, you take on bigger loads. |
| `units["ENERGY body · month.core_under.b"]` | {el} brings more Body for a whole month, a support your chart welcomes. You get your stamina back in legs and lungs, while the extra force wants an outlet in your days. |
| `units["ENERGY body · year.core_even"]` | {el} brings more Body for a whole year, a measured flow of your own energy. Your pace stays even from spring to winter. |
| `units["ENERGY body · year.core_over"]` | {el} brings more Body for a whole year, a strength that weighs on your chart. Others give way to you often, while the year shows where your force stops helping. |
| `units["ENERGY body · year.core_under"]` | {el} brings more Body for a whole year, a strength your chart runs short of. Your footing grows firmer as the seasons turn, while the year wants you on your own feet. |
| `units["ENERGY expression · day.even.a"]` | {el} brings Expression, a gentle measure that suits you. You talk and make things in your ordinary way today, while nothing pushes you to say more. |
| `units["ENERGY expression · day.even.b"]` | {el} brings Expression, at a level that neither lifts nor tires you. You talk easily today, and your words come out without effort. |
| `units["ENERGY expression · day.grow.a"]` | {el} brings Expression, an outlet that does your chart good. You work fast with hands and words today, while something worth showing starts to form. |
| `units["ENERGY expression · day.grow.b"]` | {el} brings Expression, a gift your chart is glad of. You come up with jokes and sketches quickly today, then pick which ones to share. |
| `units["ENERGY expression · day.heavy.a"]` | {el} brings Expression, an outlet your chart does better without. You say things before you weigh them today, and a careless remark costs you some goodwill. |
| `units["ENERGY expression · day.heavy.b"]` | {el} brings Expression, more output than your chart can use. Bit by bit you spend your energy on chatter and small chores today. |
| `units["ENERGY expression · day.need.a"]` | {el} brings Expression, an outlet your chart runs short of. Something you make or say today wants a listener, though you choose whether to let it out. |
| `units["ENERGY expression · day.need.b"]` | {el} brings Expression, a voice your chart wants. You find words easily today and say some of what you have held back. |
| `units["ENERGY expression · month.even"]` | {el} brings Expression this month, sitting evenly in your chart. You talk and make things as you normally do, at a rhythm that suits you. |
| `units["ENERGY expression · month.even.b"]` | {el} brings Expression for a whole month, a share your chart carries comfortably. What you write and make goes out at your normal rate. |
| `units["ENERGY expression · month.grow"]` | {el} brings Expression this month, more of an outlet that serves your chart. You share more of what you make, and each reply wants more of your time. |
| `units["ENERGY expression · month.grow.b"]` | {el} brings Expression for a whole month, a flow your chart is glad of. You send words and handiwork out to more people, while the making fills your evenings. |
| `units["ENERGY expression · month.heavy"]` | {el} brings Expression for a whole month, more than your chart can use. You start many things and show them early, as your strength runs low by the last week. |
| `units["ENERGY expression · month.heavy.b"]` | {el} brings Expression this month, an outlet your chart does better without. You pour your days into chatter and display, until you keep little energy for yourself. |
| `units["ENERGY expression · month.need"]` | {el} brings Expression for a whole month, an outlet your chart runs short of. You get ideas out of your head and onto the page, where they wait until you show them. |
| `units["ENERGY expression · month.need.b"]` | {el} brings Expression this month, a voice your chart wants. You put unspoken thoughts into words, while listeners turn up who want to hear you. |
| `units["ENERGY expression · year.even"]` | {el} brings Expression for a whole year, at a level your chart holds without strain. Your voice stays your own, and it gives out as much as you mean and no more. |
| `units["ENERGY expression · year.grow"]` | {el} brings Expression for a whole year, more of an outlet that serves your chart. Craft grows sharper with use, while each season wants more hours from your hands. |
| `units["ENERGY expression · year.heavy"]` | {el} brings Expression for a whole year, an outlet your chart does better without. Pleasure and talk fill your calendar, while they use up strength you need for yourself. |
| `units["ENERGY expression · year.need"]` | {el} brings Expression for a whole year, an outlet your chart runs short of. Through the seasons your voice grows bolder, while new places wait to hear what you think. |
| `units["ENERGY mind · day.even.a"]` | {el} brings Mind, an energy that rests lightly on your chart. Thought stays clear and ordinary today, while you learn at your normal speed. |
| `units["ENERGY mind · day.even.b"]` | {el} brings Mind, neither more than you need nor less. You spend a calm hour without fuss today, and your attention stays your own. |
| `units["ENERGY mind · day.grow.a"]` | {el} brings Mind, a support that strengthens your chart. You come back to a question you have carried for a while, and seeing it through takes patience. |
| `units["ENERGY mind · day.grow.b"]` | {el} brings Mind, backing that builds you up. You read and study with ease today, though what you take in needs your full attention. |
| `units["ENERGY mind · day.heavy.a"]` | {el} brings Mind, a support that weighs on your chart today. You turn the same thoughts over without settling them, while the hours you meant for doing slip past. |
| `units["ENERGY mind · day.heavy.b"]` | {el} brings Mind, more thought than your chart can use. Plans stay on paper today, as you think a step past where thinking helps. |
| `units["ENERGY mind · day.need.a"]` | {el} brings Mind, a support your chart runs short of. You meet a clear thought or a kind word today, and whether you take it in is your choice. |
| `units["ENERGY mind · day.need.b"]` | {el} brings Mind, the energy that nourishes you and one your chart wants. Today you find someone who backs you unprompted, and your thinking stands on firmer ground. |
| `units["ENERGY mind · month.even"]` | {el} brings Mind this month, at a level your chart takes in its stride. You split your weeks between study and rest in the usual measure. |
| `units["ENERGY mind · month.even.b"]` | {el} brings Mind for a whole month, an even supply of support for your chart. Help and learning arrive on schedule, while you spend no extra effort on them. |
| `units["ENERGY mind · month.grow"]` | {el} brings Mind this month, more of a support that serves your chart. You take in advice and new ideas, while study and rest want clear hours in your week. |
| `units["ENERGY mind · month.grow.b"]` | {el} brings Mind for a whole month, a comfort your chart is pleased to have. Between busy days you find calm evenings, and they help only when you rest in them. |
| `units["ENERGY mind · month.heavy"]` | {el} brings Mind for a whole month, a support that slows your chart down. You think longer and act later, while your decisions wait their turn. |
| `units["ENERGY mind · month.heavy.b"]` | {el} brings Mind this month, more comfort than your chart can use. For weeks you hold plans on paper and give each one another round of thought. |
| `units["ENERGY mind · month.need"]` | {el} brings Mind for a whole month, a shelter your chart runs short of. Lessons and help come closer, though you have to stop long enough to take them in. |
| `units["ENERGY mind · month.need.b"]` | {el} brings Mind this month, a support your chart wants. You accept help from an unexpected side, though taking it in costs you a slower week. |
| `units["ENERGY mind · year.even"]` | {el} brings Mind for a whole year, in a measure that leaves you as you are. Support arrives when it is due, with no need for you to wait or lean. |
| `units["ENERGY mind · year.grow"]` | {el} brings Mind for a whole year, a support your chart welcomes. Learning comes your way each season, and each lesson wants patient hours from you. |
| `units["ENERGY mind · year.heavy"]` | {el} brings Mind for a whole year, a comfort your chart does better without. Caution settles on you like a thick coat, and it holds you still until you are sure. |
| `units["ENERGY mind · year.need"]` | {el} brings Mind for a whole year, a support your chart runs short of. Teachers, books and quiet hours appear, while each of them wants your time. |
| `units["ENERGY order · day.even.a"]` | {el} brings Order, a mild dose of duty your chart takes calmly. Requests come in at a sensible rate today, while you work through the hours without strain. |
| `units["ENERGY order · day.even.b"]` | {el} brings Order, an even pull that neither tightens nor loosens you. You give the rules little thought today, since they stay in the background. |
| `units["ENERGY order · day.grow.a"]` | {el} brings Order, guidance your chart puts to good use. You take one clear request or rule as your course today and carry it out yourself. |
| `units["ENERGY order · day.grow.b"]` | {el} brings Order, a discipline your chart benefits from. You hold your work to a standard that gets checked today, and the care behind it has to show. |
| `units["ENERGY order · day.heavy.a"]` | {el} brings Order, a strain your chart would sooner be spared. You get demands from several sides at once, and each one wants its answer first. |
| `units["ENERGY order · day.heavy.b"]` | {el} brings Order, more weight than your chart wants. When a deadline tightens or a rule bites, you put more effort into the same result. |
| `units["ENERGY order · day.need.a"]` | {el} brings Order, the firm lines your chart runs short of. Today you put your strength in one clear direction, though finishing what you start takes your own effort. |
| `units["ENERGY order · day.need.b"]` | {el} brings Order, an energy your chart wants. You work inside a frame of rules and set times today and see each task through. |
| `units["ENERGY order · month.even"]` | {el} brings Order this month, a fair measure of duty for your chart. You meet deadlines at a sensible pace, and each fits the effort you usually give. |
| `units["ENERGY order · month.even.b"]` | {el} brings Order for a whole month, an even portion of rules and deadlines. You fit the duties that land on your desk into a normal week. |
| `units["ENERGY order · month.grow"]` | {el} brings Order this month, more of a discipline that serves your chart. Your role grows firmer, while you answer for more of the work around it. |
| `units["ENERGY order · month.grow.b"]` | {el} brings Order for a whole month, a guiding hand your chart welcomes. Rules and deadlines put clear edges on your weeks, while you give up some freedom to keep to them. |
| `units["ENERGY order · month.heavy"]` | {el} brings Order for a whole month, a weight your chart does better without. Reports and rules fill your weeks, while your own plans wait under the pile. |
| `units["ENERGY order · month.heavy.b"]` | {el} brings Order this month, more control than your chart can use. You answer checks and demands from above until your days run to someone else's plan. |
| `units["ENERGY order · month.need"]` | {el} brings Order for a whole month, a frame your chart wants. Set hours and clear duties mark out your weeks, while you fill the space inside them. |
| `units["ENERGY order · month.need.b"]` | {el} brings Order this month, a discipline your chart runs short of. You work to clearer lines set by someone above you, and your weeks get a firmer frame. |
| `units["ENERGY order · year.even"]` | {el} brings Order for a whole year, a balanced share of rules and duty. Obligations neither grow nor shrink, while you carry them at your usual pace. |
| `units["ENERGY order · year.grow"]` | {el} brings Order for a whole year, more of a pressure that serves your chart. Responsibility gathers around you season by season, and each new duty claims part of your evenings. |
| `units["ENERGY order · year.heavy"]` | {el} brings Order for a whole year, pressure that works against your chart. Demands come from more sides than you can answer, and they test your patience often. |
| `units["ENERGY order · year.need"]` | {el} brings Order for a whole year, a firmness your chart runs short of. Pressure comes from outside through the seasons, while you learn to hold your shape under it. |
| `units["GOD bijian · favours.day.Family.heavy"]` | Asking for a hand\|carrying it alone |
| `units["GOD bijian · favours.day.Family.helping"]` | Doing your share\|waiting to be asked |
| `units["GOD bijian · favours.day.Growth.heavy"]` | A study partner\|a solo push |
| `units["GOD bijian · favours.day.Growth.helping"]` | A self-made plan\|a borrowed one |
| `units["GOD bijian · favours.day.Social.heavy"]` | One close friend\|a busy party |
| `units["GOD bijian · favours.day.Social.helping"]` | A get-together with peers\|a night in by yourself |
| `units["GOD bijian · favours.month.Family.heavy"]` | Letting someone close help\|going it alone |
| `units["GOD bijian · favours.month.Family.helping"]` | Carrying your own load\|waiting for a hand |
| `units["GOD bijian · favours.month.Growth.heavy"]` | Learning alongside others\|pushing on unaided |
| `units["GOD bijian · favours.month.Growth.helping"]` | A path you set yourself\|a course everyone takes |
| `units["GOD bijian · favours.month.Social.heavy"]` | Fewer, closer friends\|a crowded calendar |
| `units["GOD bijian · favours.month.Social.helping"]` | Friends on equal footing\|people above you |
| `units["GOD jiecai · favours.day.Career.heavy"]` | Steady work in your lane\|the race for credit |
| `units["GOD jiecai · favours.day.Career.helping"]` | Stepping forward\|holding back |
| `units["GOD jiecai · favours.day.Social.heavy"]` | Letting a rival win\|proving a point |
| `units["GOD jiecai · favours.day.Social.helping"]` | A friendly contest\|polite silence |
| `units["GOD jiecai · favours.day.Wealth.heavy"]` | A separate purse\|a shared pot |
| `units["GOD jiecai · favours.day.Wealth.helping"]` | A bold offer\|a safe wait |
| `units["GOD jiecai · favours.month.Career.heavy"]` | Credit that is shared\|outdoing colleagues |
| `units["GOD jiecai · favours.month.Career.helping"]` | Competing for the lead\|waiting your turn |
| `units["GOD jiecai · favours.month.Social.heavy"]` | Yielding with good grace\|a contest of pride |
| `units["GOD jiecai · favours.month.Social.helping"]` | Good-natured sparring\|staying on the sidelines |
| `units["GOD jiecai · favours.month.Wealth.heavy"]` | Funds kept in your name\|lending to friends |
| `units["GOD jiecai · favours.month.Wealth.helping"]` | A shared venture you trust\|a small private saving |
| `units["GOD piancai · favours.day.Family.heavy"]` | Evenings at home\|gifts for everyone |
| `units["GOD piancai · favours.day.Family.helping"]` | Practical help\|good intentions |
| `units["GOD piancai · favours.day.Social.heavy"]` | A short guest list\|every invitation |
| `units["GOD piancai · favours.day.Social.helping"]` | Fresh introductions\|your regular circle |
| `units["GOD piancai · favours.day.Wealth.heavy"]` | A firm budget\|an easy bargain |
| `units["GOD piancai · favours.day.Wealth.helping"]` | Chasing an untried lead\|sitting on savings |
| `units["GOD piancai · favours.month.Family.heavy"]` | Time given freely\|presents bought to please |
| `units["GOD piancai · favours.month.Family.helping"]` | Gifts to relatives\|strict household budgets |
| `units["GOD piancai · favours.month.Social.heavy"]` | A few trusted contacts\|a full social diary |
| `units["GOD piancai · favours.month.Social.helping"]` | Meeting friends of friends\|the usual crowd |
| `units["GOD piancai · favours.month.Wealth.heavy"]` | Tracking where money goes\|generous rounds for all |
| `units["GOD piancai · favours.month.Wealth.helping"]` | Side projects with reach\|one income stream |
| `units["GOD pianyin · favours.day.Career.heavy"]` | A simple checklist\|a flood of new ideas |
| `units["GOD pianyin · favours.day.Career.helping"]` | A desk to yourself\|an open office |
| `units["GOD pianyin · favours.day.Growth.heavy"]` | A known path\|a strange detour |
| `units["GOD pianyin · favours.day.Growth.helping"]` | An odd subject\|the set reading |
| `units["GOD pianyin · favours.day.Mind.heavy"]` | Company and daylight\|brooding indoors |
| `units["GOD pianyin · favours.day.Mind.helping"]` | Your gut feeling\|a long list of reasons |
| `units["GOD pianyin · favours.month.Career.heavy"]` | Finishing\|starting |
| `units["GOD pianyin · favours.month.Career.helping"]` | Trusting your hunch\|the committee view |
| `units["GOD pianyin · favours.month.Growth.heavy"]` | One subject\|many |
| `units["GOD pianyin · favours.month.Growth.helping"]` | An unusual craft\|what everyone learns |
| `units["GOD pianyin · favours.month.Mind.heavy"]` | A decision made on time\|endless review |
| `units["GOD pianyin · favours.month.Mind.helping"]` | Reading off the beaten track\|popular opinion |
| `units["GOD qisha · favours.day.Career.heavy"]` | Calm under orders\|open defiance |
| `units["GOD qisha · favours.day.Career.helping"]` | The hardest task first\|easy wins |
| `units["GOD qisha · favours.day.Growth.heavy"]` | Slow steps\|a big leap |
| `units["GOD qisha · favours.day.Growth.helping"]` | A real test\|more practice runs |
| `units["GOD qisha · favours.day.Health.heavy"]` | An early night\|one more push |
| `units["GOD qisha · favours.day.Health.helping"]` | A hard workout\|a gentle stroll |
| `units["GOD qisha · favours.month.Career.heavy"]` | Firm limits on hours\|silent overtime |
| `units["GOD qisha · favours.month.Career.helping"]` | A stretch assignment\|a comfortable job |
| `units["GOD qisha · favours.month.Growth.heavy"]` | Small steady lessons\|a crash course |
| `units["GOD qisha · favours.month.Growth.helping"]` | A demanding exam\|self-paced reading |
| `units["GOD qisha · favours.month.Health.heavy"]` | Protected sleep\|pushing through tiredness |
| `units["GOD qisha · favours.month.Health.helping"]` | Strength training\|light stretching |
| `units["GOD shangguan · favours.day.Career.heavy"]` | Tact with those in charge\|open challenge |
| `units["GOD shangguan · favours.day.Career.helping"]` | Your best pitch\|a cautious suggestion |
| `units["GOD shangguan · favours.day.Mind.heavy"]` | A cooler head\|a sharp retort |
| `units["GOD shangguan · favours.day.Mind.helping"]` | A fresh angle\|the usual answer |
| `units["GOD shangguan · favours.day.Social.heavy"]` | Listening more\|having the last word |
| `units["GOD shangguan · favours.day.Social.helping"]` | A lively story\|small talk |
| `units["GOD shangguan · favours.month.Career.heavy"]` | Quiet words with seniors\|open criticism |
| `units["GOD shangguan · favours.month.Career.helping"]` | Pitching an idea of yours\|the agreed script |
| `units["GOD shangguan · favours.month.Mind.heavy"]` | Writing it down first\|arguing it out |
| `units["GOD shangguan · favours.month.Mind.helping"]` | Questioning the standard answer\|following the textbook |
| `units["GOD shangguan · favours.month.Social.heavy"]` | Hearing others out\|scoring points |
| `units["GOD shangguan · favours.month.Social.helping"]` | Speaking up in a group\|the back row |
| `units["GOD shishen · favours.day.Career.heavy"]` | Finishing the dull part\|only the fun bits |
| `units["GOD shishen · favours.day.Career.helping"]` | Making something by hand\|another meeting |
| `units["GOD shishen · favours.day.Family.heavy"]` | Letting others talk\|holding the floor |
| `units["GOD shishen · favours.day.Family.helping"]` | Cooking together\|eating apart |
| `units["GOD shishen · favours.day.Health.heavy"]` | A light supper\|a second helping |
| `units["GOD shishen · favours.day.Health.helping"]` | A good meal\|a skipped lunch |
| `units["GOD shishen · favours.month.Career.heavy"]` | A clear weekly target\|drifting at ease |
| `units["GOD shishen · favours.month.Career.helping"]` | Work you enjoy making\|tasks done for show |
| `units["GOD shishen · favours.month.Family.heavy"]` | Quiet shared hobbies\|big family outings |
| `units["GOD shishen · favours.month.Family.helping"]` | A homemade feast\|ordering in |
| `units["GOD shishen · favours.month.Health.heavy"]` | Plain food at set times\|comfort snacks |
| `units["GOD shishen · favours.month.Health.helping"]` | Unhurried meals at the table\|eating on the run |
| `units["GOD zhengcai · favours.day.Career.heavy"]` | A clear finish time\|unpaid extra hours |
| `units["GOD zhengcai · favours.day.Career.helping"]` | The routine task\|a side project |
| `units["GOD zhengcai · favours.day.Family.heavy"]` | Sharing the chores\|doing them all |
| `units["GOD zhengcai · favours.day.Family.helping"]` | Settling the household list\|putting it off |
| `units["GOD zhengcai · favours.day.Wealth.heavy"]` | A small treat\|strict thrift |
| `units["GOD zhengcai · favours.day.Wealth.helping"]` | Steady saving\|chasing a windfall |
| `units["GOD zhengcai · favours.month.Career.heavy"]` | Your core tasks only\|volunteering for more |
| `units["GOD zhengcai · favours.month.Career.helping"]` | Reliable daily work\|a flashy distraction |
| `units["GOD zhengcai · favours.month.Family.heavy"]` | Splitting the housework\|doing it all |
| `units["GOD zhengcai · favours.month.Family.helping"]` | Running the home well\|leaving it to others |
| `units["GOD zhengcai · favours.month.Wealth.heavy"]` | Paying what is due\|hunting for more income |
| `units["GOD zhengcai · favours.month.Wealth.helping"]` | A set monthly deposit\|a gamble on a tip |
| `units["GOD zhengguan · favours.day.Career.heavy"]` | One duty seen through\|every duty at once |
| `units["GOD zhengguan · favours.day.Career.helping"]` | Keeping a promise\|starting a new one |
| `units["GOD zhengguan · favours.day.Family.heavy"]` | Going with the flow\|sticking to the rules |
| `units["GOD zhengguan · favours.day.Family.helping"]` | Your word at home\|winning a point |
| `units["GOD zhengguan · favours.day.Social.heavy"]` | An easy hour with friends\|a duty visit |
| `units["GOD zhengguan · favours.day.Social.helping"]` | A formal setting\|a loose one |
| `units["GOD zhengguan · favours.month.Career.heavy"]` | Fewer roles handled properly\|a stack of new ones |
| `units["GOD zhengguan · favours.month.Career.helping"]` | A formal promotion bid\|quiet waiting |
| `units["GOD zhengguan · favours.month.Family.heavy"]` | A relaxed household\|strict standards |
| `units["GOD zhengguan · favours.month.Family.helping"]` | Keeping family traditions\|skipping the gathering |
| `units["GOD zhengguan · favours.month.Social.heavy"]` | Honest refusals\|a yes to all |
| `units["GOD zhengguan · favours.month.Social.helping"]` | Showing up as promised\|late cancellations |
| `units["GOD zhengyin · favours.day.Family.heavy"]` | Doing a little yourself\|being looked after |
| `units["GOD zhengyin · favours.day.Family.helping"]` | Advice from an elder\|guessing your way |
| `units["GOD zhengyin · favours.day.Health.heavy"]` | A brisk walk\|another nap |
| `units["GOD zhengyin · favours.day.Health.helping"]` | A proper lie-in\|an early alarm |
| `units["GOD zhengyin · favours.day.Mind.heavy"]` | One book finished\|a pile begun |
| `units["GOD zhengyin · favours.day.Mind.helping"]` | A good teacher\|a hasty search |
| `units["GOD zhengyin · favours.month.Family.heavy"]` | Fending for yourself\|being waited on |
| `units["GOD zhengyin · favours.month.Family.helping"]` | Time with older relatives\|busy errands |
| `units["GOD zhengyin · favours.month.Health.heavy"]` | Gentle movement each day\|lying in |
| `units["GOD zhengyin · favours.month.Health.helping"]` | Unhurried rest days\|a packed schedule |
| `units["GOD zhengyin · favours.month.Mind.heavy"]` | Using what you know\|another book |
| `units["GOD zhengyin · favours.month.Mind.helping"]` | A patient mentor\|scattered videos |
| `units["PUSH · clash.day"]` | Plans at home change suddenly today. Read your day. |
| `units["PUSH · clash.hour"]` | Something you set for later shifts today. Read your day. |
| `units["PUSH · clash.month"]` | A settled plan at work comes loose today. Read your day. |
| `units["PUSH · clash.year"]` | Something in your first home shifts today. Read your day. |
| `units["PUSH · mark.birthday"]` | Your birthday opens a new year today. Read your year. |
| `units["PUSH · mark.decade"]` | The next ten years of your life take shape this year. Read your year. |
| `units["PUSH · mark.gate"]` | A different season of your life begins this year. Read your year. |
| `units["PUSH · mark.month"]` | The month changes today. Read your month. |
| `units["PUSH · mark.year"]` | The new year opens today. Read your year. |
| `units["PUSH · punish.day"]` | An old friction at home returns today. Read your day. |
| `units["PUSH · punish.hour"]` | An old sticking point with someone younger returns. Read your day. |
| `units["PUSH · punish.month"]` | The same complaint at work returns today. Read your day. |
| `units["PUSH · punish.year"]` | An old family argument resurfaces today. Read your day. |
| `units["PUSH · return"]` | The day you were born on repeats today. Read your day. |
| `units["PUSH · turned"]` | Something settled at home gets questioned today. Read your day. |
| `units["STAR taohua · day"]` | People notice you more than usual today, with glances and easy talk. You draw attention you did not seek, and some of it wants your reply. |
| `units["STAR tiande · day"]` | Tense moments today arrive with less weight, and harsh words land more gently. That lasts only while you keep your own tone mild. |
| `units["STAR tianyi · day"]` | You get help from someone with standing, an elder or a near stranger who owes you no favour. You pay for it with a little pride. |
| `units["STAR yima · day"]` | You spend the day on the move, with a trip, an errand across town or a change of place. Your plans stretch to fit the distance. |
| `units["STAR yuede · day"]` | You hit a setback today that carries something useful inside it. The gain in it comes out only through your own work. |
| `units["TEMPLATED tpl_almanac · echo.day"]` | At home, with a partner or the people you live with, you carry the month's pressure and the day's at once. |
| `units["TEMPLATED tpl_almanac · echo.hour"]` | You meet the month's pull and the day's together in your plans for later and with the young people in your life. |
| `units["TEMPLATED tpl_almanac · echo.month"]` | Today you meet the pressure the month has put on your work again, now at its sharpest. |
| `units["TEMPLATED tpl_almanac · echo.year"]` | With the family you grew up in, you take the month's strain and the day's together as one load. |
| `units["TEMPLATED tpl_almanac · favours_land.bind.day"]` | Settling in together\|keeping options open |
| `units["TEMPLATED tpl_almanac · favours_land.bind.hour"]` | Hours given to younger people\|a private to-do list |
| `units["TEMPLATED tpl_almanac · favours_land.bind.month"]` | Closer ties with the team\|working apart |
| `units["TEMPLATED tpl_almanac · favours_land.bind.year"]` | Visits to your first home\|distance from relatives |
| `units["TEMPLATED tpl_almanac · favours_land.clash.day"]` | Slow talks with a partner\|a snap reply |
| `units["TEMPLATED tpl_almanac · favours_land.clash.hour"]` | Patience with the young\|a fixed date |
| `units["TEMPLATED tpl_almanac · favours_land.clash.month"]` | One clear reason\|three defences |
| `units["TEMPLATED tpl_almanac · favours_land.clash.year"]` | A steady word with family\|reacting to the news |
| `units["TEMPLATED tpl_almanac · favours_land.frame.day"]` | A shared home project\|separate weekends |
| `units["TEMPLATED tpl_almanac · favours_land.frame.hour"]` | Group plans for the future\|private dreams |
| `units["TEMPLATED tpl_almanac · favours_land.frame.month"]` | Joining a strong team effort\|a solo project |
| `units["TEMPLATED tpl_almanac · favours_land.frame.year"]` | A family gathering\|private visits |
| `units["TEMPLATED tpl_almanac · favours_land.harm.day"]` | A small kind gesture\|keeping score |
| `units["TEMPLATED tpl_almanac · favours_land.harm.hour"]` | A ready ear\|a talking-to |
| `units["TEMPLATED tpl_almanac · favours_land.harm.month"]` | Checking what was meant\|guessing at motives |
| `units["TEMPLATED tpl_almanac · favours_land.harm.year"]` | An early word with relatives\|silent hurt |
| `units["TEMPLATED tpl_almanac · favours_land.punish.day"]` | A new household habit\|the familiar complaint |
| `units["TEMPLATED tpl_almanac · favours_land.punish.hour"]` | A different tack with youngsters\|a well-worn argument |
| `units["TEMPLATED tpl_almanac · favours_land.punish.month"]` | A better process at work\|a patched-up fix |
| `units["TEMPLATED tpl_almanac · favours_land.punish.year"]` | Letting an old quarrel rest\|reopening the file |
| `units["TEMPLATED tpl_almanac · favours_land.repeat.day"]` | Breaking a home routine\|the same evenings |
| `units["TEMPLATED tpl_almanac · favours_land.repeat.hour"]` | A revised plan for later\|the original draft |
| `units["TEMPLATED tpl_almanac · favours_land.repeat.month"]` | Clearing a backlog\|a fresh brief |
| `units["TEMPLATED tpl_almanac · favours_land.repeat.year"]` | Fresh topics with family\|the old stories |
| `units["TEMPLATED tpl_almanac · ground.drains"]` | Under it runs {g}, which the {e} feeds. You meet the energy with some of its force drained away. |
| `units["TEMPLATED tpl_almanac · ground.feeds"]` | Under it runs {g}, which feeds the {e}. You get the energy's full pull from start to finish. |
| `units["TEMPLATED tpl_almanac · ground.matches"]` | Under it runs more {g}. You take it at full strength. |
| `units["TEMPLATED tpl_almanac · ground.presses"]` | Under it runs {g}, which the {e} shapes. You take the two as one steady pressure. |
| `units["TEMPLATED tpl_almanac · ground.resists"]` | Under it runs {g}, which shapes the {e}. You find yourself pulled in two directions at once. |
| `units["TEMPLATED tpl_almanac · head.energy.action.even"]` | {el} gives you a fair load |
| `units["TEMPLATED tpl_almanac · head.energy.action.grow"]` | {el} widens your reach |
| `units["TEMPLATED tpl_almanac · head.energy.action.release"]` | {el} piles tasks on you |
| `units["TEMPLATED tpl_almanac · head.energy.body.even"]` | {el} keeps you level |
| `units["TEMPLATED tpl_almanac · head.energy.body.grow"]` | {el} steadies you |
| `units["TEMPLATED tpl_almanac · head.energy.body.release"]` | {el} makes you dig in |
| `units["TEMPLATED tpl_almanac · head.energy.expression.even"]` | {el} lets you speak plainly |
| `units["TEMPLATED tpl_almanac · head.energy.expression.grow"]` | {el} loosens your tongue |
| `units["TEMPLATED tpl_almanac · head.energy.expression.release"]` | {el} draws on your reserves |
| `units["TEMPLATED tpl_almanac · head.energy.mind.even"]` | {el} sits quietly with you |
| `units["TEMPLATED tpl_almanac · head.energy.mind.grow"]` | {el} feeds your thinking |
| `units["TEMPLATED tpl_almanac · head.energy.mind.release"]` | {el} keeps you in your head |
| `units["TEMPLATED tpl_almanac · head.energy.order.even"]` | {el} keeps you on time |
| `units["TEMPLATED tpl_almanac · head.energy.order.grow"]` | {el} sharpens you |
| `units["TEMPLATED tpl_almanac · head.energy.order.release"]` | {el} presses on you |
| `units["TEMPLATED tpl_almanac · head.land.bind.day"]` | home draws you closer |
| `units["TEMPLATED tpl_almanac · head.land.bind.hour"]` | someone younger leans closer |
| `units["TEMPLATED tpl_almanac · head.land.bind.month"]` | a work alliance takes shape |
| `units["TEMPLATED tpl_almanac · head.land.bind.year"]` | your first home calls you back |
| `units["TEMPLATED tpl_almanac · head.land.clash.day"]` | home shifts |
| `units["TEMPLATED tpl_almanac · head.land.clash.hour"]` | a plan for later moves |
| `units["TEMPLATED tpl_almanac · head.land.clash.month"]` | work pushes back |
| `units["TEMPLATED tpl_almanac · head.land.clash.year"]` | a family plan comes undone |
| `units["TEMPLATED tpl_almanac · head.land.frame.day"]` | a home matter gathers force |
| `units["TEMPLATED tpl_almanac · head.land.frame.hour"]` | plans for later gain strength |
| `units["TEMPLATED tpl_almanac · head.land.frame.month"]` | work gathers pace |
| `units["TEMPLATED tpl_almanac · head.land.frame.year"]` | your family gathers round |
| `units["TEMPLATED tpl_almanac · head.land.harm.day"]` | a small word at home stings |
| `units["TEMPLATED tpl_almanac · head.land.harm.hour"]` | someone younger pulls away |
| `units["TEMPLATED tpl_almanac · head.land.harm.month"]` | something at work quietly sours |
| `units["TEMPLATED tpl_almanac · head.land.harm.year"]` | an older relative's remark hurts |
| `units["TEMPLATED tpl_almanac · head.land.punish.day"]` | an old row at home flares up |
| `units["TEMPLATED tpl_almanac · head.land.punish.hour"]` | the young test your patience |
| `units["TEMPLATED tpl_almanac · head.land.punish.month"]` | a work dispute grinds on |
| `units["TEMPLATED tpl_almanac · head.land.punish.year"]` | a family quarrel returns |
| `units["TEMPLATED tpl_almanac · head.land.repeat.day"]` | home replays an old scene |
| `units["TEMPLATED tpl_almanac · head.land.repeat.hour"]` | a long plan loops back |
| `units["TEMPLATED tpl_almanac · head.land.repeat.month"]` | work goes over old ground |
| `units["TEMPLATED tpl_almanac · head.land.repeat.year"]` | old family stories come back |
| `units["TEMPLATED tpl_almanac · head.mark.birthday"]` | your birthday opens a new year |
| `units["TEMPLATED tpl_almanac · head.mark.decade"]` | a new ten-year chapter starts |
| `units["TEMPLATED tpl_almanac · head.mark.gate"]` | a new stage of life opens |
| `units["TEMPLATED tpl_almanac · head.mark.month"]` | a new month begins |
| `units["TEMPLATED tpl_almanac · head.mark.year"]` | spring opens the year |
| `units["TEMPLATED tpl_almanac · head.return"]` | your own day comes round |
| `units["TEMPLATED tpl_almanac · head.star.taohua"]` | eyes turn your way |
| `units["TEMPLATED tpl_almanac · head.star.tiande"]` | the day's edges soften |
| `units["TEMPLATED tpl_almanac · head.star.tianyi"]` | someone with standing helps |
| `units["TEMPLATED tpl_almanac · head.star.yima"]` | the road calls |
| `units["TEMPLATED tpl_almanac · head.star.yuede"]` | a hard turn has its uses |
| `units["TEMPLATED tpl_almanac · head.turned"]` | your own day turns over |
| `units["TEMPLATED tpl_almanac · head.void"]` | the day runs light |
| `units["TEMPLATED tpl_almanac · land.day.bind.day"]` | You make a small plan today with a partner or the people you live with. Your evening at home goes to it, before the errands you had lined up. |
| `units["TEMPLATED tpl_almanac · land.day.bind.hour"]` | A young person seeks you out today, for help or simply for company. You also give your word on a plan for later, and keeping that word takes some of your time. |
| `units["TEMPLATED tpl_almanac · land.day.bind.month"]` | You team up with a colleague on a task today, as work pulls together. By afternoon a stalled job moves again, at a pace you have to match. |
| `units["TEMPLATED tpl_almanac · land.day.bind.year"]` | You hear from someone in the home you grew up in, by message, a visit or an old family joke. An hour of your day goes to the reply, along with a little of your guard. |
| `units["TEMPLATED tpl_almanac · land.day.clash.day"]` | A plan at home changes at short notice, with a partner or whoever you live with. You give up the evening you had set aside. |
| `units["TEMPLATED tpl_almanac · land.day.clash.hour"]` | Something you promised for later gets pushed back, a visit with someone younger or a step in a long project. The delay costs you a piece of their trust and your own timetable. |
| `units["TEMPLATED tpl_almanac · land.day.clash.month"]` | A plan you settled at work comes loose, and someone asks you to defend it. You spend time and patience on the case that you had meant for other tasks. |
| `units["TEMPLATED tpl_almanac · land.day.clash.year"]` | News from the family you grew up in changes an arrangement without warning, a visit moved or a date dropped. You rework your day around it, and that costs you a slice of your time. |
| `units["TEMPLATED tpl_almanac · land.day.frame.day"]` | Home gathers strength, with a partner or the people you live with pulling the same way. Shared chores call for every pair of hands, your own included. |
| `units["TEMPLATED tpl_almanac · land.day.frame.hour"]` | Younger people take up your ideas, and an aim for the years to come picks up speed. You steer something you set going earlier, and it claims more of your hours than you expected. |
| `units["TEMPLATED tpl_almanac · land.day.frame.month"]` | Momentum builds at work, and people line up behind a task you care about. Out in front, you give it more hours than you meant to. |
| `units["TEMPLATED tpl_almanac · land.day.frame.year"]` | Relatives from your first home come together in person or by message, as old ties pull tight again. You take on much of their planning, with a share of the work attached. |
| `units["TEMPLATED tpl_almanac · land.day.harm.day"]` | A partner or whoever you live with takes a look or a tone of yours the wrong way. The evening loses some of its ease, while you carry the doubt into the night. |
| `units["TEMPLATED tpl_almanac · land.day.harm.hour"]` | You spend time with a young person who goes quiet, or a plan for later loses a little of its shine. The shift is easy to miss, and catching it costs you time you meant for yourself. |
| `units["TEMPLATED tpl_almanac · land.day.harm.month"]` | A colleague hears a word of yours as a slight, and the air at work cools a little. You clear it with a plain conversation you would rather skip, and it costs you some nerve. |
| `units["TEMPLATED tpl_almanac · land.day.harm.year"]` | A family remark lands wrong, though it was not meant unkindly. You carry the hurt longer than the words deserve, and the day gives you no quick way to put it down. |
| `units["TEMPLATED tpl_almanac · land.day.punish.day"]` | You have the usual argument again with whoever you live with, or a chore refuses to stay done. Another evening goes to it, along with some of your patience. |
| `units["TEMPLATED tpl_almanac · land.day.punish.hour"]` | A younger person breaks the same rule again, or a plan for later sticks at its usual snag. You have to find your calm twice over. |
| `units["TEMPLATED tpl_almanac · land.day.punish.month"]` | Friction at work comes back, the same complaint from the same quarter as before. You put hours you had set aside for something fresh into the old answer. |
| `units["TEMPLATED tpl_almanac · land.day.punish.year"]` | You go over an old disagreement from your first home again, on the same small point as before. It wears down patience you had saved for other things. |
| `units["TEMPLATED tpl_almanac · land.day.repeat.day"]` | The same talk over dinner turns up again, or a small habit at home that never changes. You spend an evening on the rerun, and the choice of what to keep falls to you. |
| `units["TEMPLATED tpl_almanac · land.day.repeat.hour"]` | Something meant for later returns in nearly its first form, or a young person puts the same question twice. You answer a second time, more clearly than the first, which costs you time. |
| `units["TEMPLATED tpl_almanac · land.day.repeat.month"]` | You pick up a task you thought was finished, or sit through a meeting on familiar points. The same steps take fresh hours, while your newer work waits behind them. |
| `units["TEMPLATED tpl_almanac · land.day.repeat.year"]` | You hear your family tell a familiar tale once more, in its usual way. This time one part of it points at you, which costs you some of your calm. |
| `units["TEMPLATED tpl_almanac · land.month.bind.day"]` | You tie yourself more closely to a partner or the people you live with this month, around a shared plan. Each evening takes a little more of your time and care. |
| `units["TEMPLATED tpl_almanac · land.month.bind.hour"]` | You grow nearer this month to the people after you, a child, a younger relative or someone you train. Small gestures of care pass between you, and they take your time in return. |
| `units["TEMPLATED tpl_almanac · land.month.bind.month"]` | You tie your work closer to a colleague or a client this month through an agreement. Its terms take your care week by week. |
| `units["TEMPLATED tpl_almanac · land.month.bind.year"]` | You spend more of this month with the family you grew up in, over visits, old recipes or a shared decision. Their claims on your time grow along with the closeness. |
| `units["TEMPLATED tpl_almanac · land.month.clash.day"]` | Your home life is shaken up this month, in the furniture, the plans or the shape of a shared week. You watch old habits at home stop working, while new ones cost you effort to build. |
| `units["TEMPLATED tpl_almanac · land.month.clash.hour"]` | Long projects come apart and take new shapes this month, while the young people around you change course. Some hopes you counted on fall away, while you keep track of the rest with close attention. |
| `units["TEMPLATED tpl_almanac · land.month.clash.month"]` | A role or a routine at work gives way this month. You rebuild it in a new shape, at the cost of weeks of steady footing. |
| `units["TEMPLATED tpl_almanac · land.month.clash.year"]` | Something settled in the family you grew up in shifts this month, a role among siblings or who looks after whom. You lose your old place in it, while the new one is not yet clear. |
| `units["TEMPLATED tpl_almanac · land.month.frame.day"]` | You back a shared plan this month with a partner or the people you live with, and it gains strength. Over the weeks, your part of the work behind it grows. |
| `units["TEMPLATED tpl_almanac · land.month.frame.hour"]` | Things you mean to build gather support this month, as young people around you bring fresh energy to them. You give more of your time as a long project takes on weight. |
| `units["TEMPLATED tpl_almanac · land.month.frame.month"]` | You work with new people this month as tasks fall into place and work builds speed. The momentum adds to your load, beyond what you had planned for the month. |
| `units["TEMPLATED tpl_almanac · land.month.frame.year"]` | You join your wider family as it pulls together this month around an event or a shared need. Their call on your strength comes again and again, while answering it fills your weekends. |
| `units["TEMPLATED tpl_almanac · land.month.harm.day"]` | You and a partner or the people you live with misread each other in small ways this month. Each slip is slight, though together they wear down your evenings. |
| `units["TEMPLATED tpl_almanac · land.month.harm.hour"]` | You notice a quiet gap opening this month between you and someone you teach or look after. Words do little to close it, and it costs you time instead. |
| `units["TEMPLATED tpl_almanac · land.month.harm.month"]` | Small slights pile up at work this month, a credit not given or a message left unread. You keep your own record straight through each one, and it costs you some calm. |
| `units["TEMPLATED tpl_almanac · land.month.harm.year"]` | This month you run into a coolness in the family you grew up in, from a word taken badly or a call left unreturned. The distance costs you some of the warmth between you and them. |
| `units["TEMPLATED tpl_almanac · land.month.punish.day"]` | An old sore point at home keeps coming back this month, usually over who does what. You lose some patience each round, and the weeks give you little rest between them. |
| `units["TEMPLATED tpl_almanac · land.month.punish.hour"]` | A long plan keeps catching on the same problem this month, while someone younger pushes against your rules. You lose some calm each time you hold your line. |
| `units["TEMPLATED tpl_almanac · land.month.punish.month"]` | The same friction at work keeps coming back all month, a process that jams or a rule few people like. Week after week, you put your effort into the way round it. |
| `units["TEMPLATED tpl_almanac · land.month.punish.year"]` | A family grievance from years back stays alive through this month, raised at each visit or call. You carry its weight in between, as every mention reopens it. |
| `units["TEMPLATED tpl_almanac · land.quiet"]` | No strong pull lands on your chart this time. You meet the period at the pace its energy sets. |
| `units["TEMPLATED tpl_almanac · land.void"]` | Today falls in a gap in your chart that opens two days in every twelve. Check twice anything you start today, because it stands on thin ground. |
| `units["TEMPLATED tpl_almanac · mark.birthday"]` | Today starts your next year of age. You carry the last one into it, what it taught you and what it cost. |
| `units["TEMPLATED tpl_almanac · mark.decade"]` | Around this part of the year you enter a new ten-year cycle of your life. You see each year inside it against this new backdrop. |
| `units["TEMPLATED tpl_almanac · mark.gate"]` | One stretch of your life gives way to the next in this season. You bring the years behind you into it, and a fresh side of yourself comes forward. |
| `units["TEMPLATED tpl_almanac · mark.month"]` | A new month in your chart starts today, under a different energy. In the first days you notice which of your habits still fit. |
| `units["TEMPLATED tpl_almanac · mark.year"]` | A new year in your chart begins today, and its energy runs until next February. You notice the change in pace before you put a name to it. |
| `units["TEMPLATED tpl_almanac · pillar.return"]` | Today repeats the day you were born on in a sixty-day cycle, which happens six times a year. You take a second look at what you began two months back. |
| `units["TEMPLATED tpl_almanac · pillar.turned"]` | Today mirrors the day you were born on, turned against it. Something settled at home gets questioned, while you are the one who answers for it. |
| `units["TEMPLATED tpl_almanac · rule.action.grow"]` | Use your Action on the task that pays you back. |
| `units["TEMPLATED tpl_almanac · rule.action.release"]` | Use your Action to finish one task before you take another. |
| `units["TEMPLATED tpl_almanac · rule.body.grow"]` | Use your Body on the load only you can carry. |
| `units["TEMPLATED tpl_almanac · rule.body.release"]` | Use your Body to hand one load to someone else. |
| `units["TEMPLATED tpl_almanac · rule.even"]` | Use your {fn} at your usual pace. |
| `units["TEMPLATED tpl_almanac · rule.expression.grow"]` | Use your Expression to finish one thing and show it. |
| `units["TEMPLATED tpl_almanac · rule.expression.release"]` | Use your Expression on one thing said well, and hold the rest. |
| `units["TEMPLATED tpl_almanac · rule.mind.grow"]` | Use your Mind on one thing worth learning properly. |
| `units["TEMPLATED tpl_almanac · rule.mind.release"]` | Use your Mind to decide once, then stop reviewing. |
| `units["TEMPLATED tpl_almanac · rule.order.grow"]` | Use your Order to set one deadline and keep it. |
| `units["TEMPLATED tpl_almanac · rule.order.release"]` | Use your Order on the rules that matter, and let the rest go. |
| `condition_head.top_low` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx, editable once its screen reads the content file | {top} runs highest, {low} lowest |
| `condition_head.even` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx, editable once its screen reads the content file | Even on every measure |
| `landing_clause` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/almanacResolve.js, editable once its screen reads the content file | {Period} {ground} {verb} the {seat} in your {gate}, which stands for {life}. |
| `also_touched.also` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx, editable once its screen reads the content file | Also touched: {names}. |
| `also_touched.quiet` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx, editable once its screen reads the content file | Quiet: {names}. |
| `also_touched.all_quiet` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx, editable once its screen reads the content file | All eight parts of your life are quiet {when}. |
| `land_head.pair` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, editable once its screen reads the content file | {first} and {second} carry the most weight |
| `land_head.one` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, editable once its screen reads the content file | {part} carries the most weight |
| `land_head.none` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx, editable once its screen reads the content file | A quiet month in every part |
| `season_month.brings` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, editable once its screen reads the content file | {elements}. This month brings it. |
| `season_month.trace` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, editable once its screen reads the content file | {elements}. This month holds a trace. |
| `season_month.none` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, editable once its screen reads the content file | {elements}. This month brings none. |
| `void_line` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, editable once its screen reads the content file | A Void day: what starts today arrives late or light. |
| `ahead.year` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/almanacResolve.js, editable once its screen reads the content file | {A} {element} year begins |
| `ahead.gate` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/almanacResolve.js, editable once its screen reads the content file | Your {gate} opens, at {age} |
| `ahead.decade` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/almanacResolve.js, editable once its screen reads the content file | A new decade, at {age} |
| `lock_whole_year` · read-only: still shown from Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx, editable once its screen reads the content file | The whole of {year}, with its turning points and its two signs, opens with Advisor. |
| `比肩.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `比肩.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `比肩.Social.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `比肩.Social.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `比肩.Growth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `比肩.Growth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Wealth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Wealth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Social.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `劫财.Social.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Health.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `食神.Health.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Social.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Social.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Mind.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `伤官.Mind.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Wealth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Wealth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Social.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏财.Social.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Wealth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Wealth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正财.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Health.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Health.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Growth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `七杀.Growth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Social.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正官.Social.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Career.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Career.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Mind.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Mind.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Growth.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `偏印.Growth.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Family.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Family.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Health.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Health.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Mind.helping` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `正印.Mind.heavy` · read-only | (to write, tpl_almanac · GOD · month_line: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_over · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_over · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_under · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_under · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_even · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_even · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.even · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.even · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.even · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.even · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · day_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_over · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_over · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_under · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_under · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_even · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `body.core_even · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `mind.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.even · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `expression.even · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.even · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `action.even · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.grow · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.grow · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.need · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.need · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.heavy · part 1` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `order.heavy · part 2` · read-only | (to write, tpl_almanac · ENERGY · month_portrait: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (128 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `比肩.Family.helping` | tpl_almanac · GOD · month_line | 比肩.Family.helping | empty |  |
| `比肩.Family.heavy` | tpl_almanac · GOD · month_line | 比肩.Family.heavy | empty |  |
| `比肩.Social.helping` | tpl_almanac · GOD · month_line | 比肩.Social.helping | empty |  |
| `比肩.Social.heavy` | tpl_almanac · GOD · month_line | 比肩.Social.heavy | empty |  |
| `比肩.Growth.helping` | tpl_almanac · GOD · month_line | 比肩.Growth.helping | empty |  |
| `比肩.Growth.heavy` | tpl_almanac · GOD · month_line | 比肩.Growth.heavy | empty |  |
| `劫财.Career.helping` | tpl_almanac · GOD · month_line | 劫财.Career.helping | empty |  |
| `劫财.Career.heavy` | tpl_almanac · GOD · month_line | 劫财.Career.heavy | empty |  |
| `劫财.Wealth.helping` | tpl_almanac · GOD · month_line | 劫财.Wealth.helping | empty |  |
| `劫财.Wealth.heavy` | tpl_almanac · GOD · month_line | 劫财.Wealth.heavy | empty |  |
| `劫财.Social.helping` | tpl_almanac · GOD · month_line | 劫财.Social.helping | empty |  |
| `劫财.Social.heavy` | tpl_almanac · GOD · month_line | 劫财.Social.heavy | empty |  |
| `食神.Career.helping` | tpl_almanac · GOD · month_line | 食神.Career.helping | empty |  |
| `食神.Career.heavy` | tpl_almanac · GOD · month_line | 食神.Career.heavy | empty |  |
| `食神.Family.helping` | tpl_almanac · GOD · month_line | 食神.Family.helping | empty |  |
| `食神.Family.heavy` | tpl_almanac · GOD · month_line | 食神.Family.heavy | empty |  |
| `食神.Health.helping` | tpl_almanac · GOD · month_line | 食神.Health.helping | empty |  |
| `食神.Health.heavy` | tpl_almanac · GOD · month_line | 食神.Health.heavy | empty |  |
| `伤官.Career.helping` | tpl_almanac · GOD · month_line | 伤官.Career.helping | empty |  |
| `伤官.Career.heavy` | tpl_almanac · GOD · month_line | 伤官.Career.heavy | empty |  |
| `伤官.Social.helping` | tpl_almanac · GOD · month_line | 伤官.Social.helping | empty |  |
| `伤官.Social.heavy` | tpl_almanac · GOD · month_line | 伤官.Social.heavy | empty |  |
| `伤官.Mind.helping` | tpl_almanac · GOD · month_line | 伤官.Mind.helping | empty |  |
| `伤官.Mind.heavy` | tpl_almanac · GOD · month_line | 伤官.Mind.heavy | empty |  |
| `偏财.Wealth.helping` | tpl_almanac · GOD · month_line | 偏财.Wealth.helping | empty |  |
| `偏财.Wealth.heavy` | tpl_almanac · GOD · month_line | 偏财.Wealth.heavy | empty |  |
| `偏财.Family.helping` | tpl_almanac · GOD · month_line | 偏财.Family.helping | empty |  |
| `偏财.Family.heavy` | tpl_almanac · GOD · month_line | 偏财.Family.heavy | empty |  |
| `偏财.Social.helping` | tpl_almanac · GOD · month_line | 偏财.Social.helping | empty |  |
| `偏财.Social.heavy` | tpl_almanac · GOD · month_line | 偏财.Social.heavy | empty |  |
| `正财.Career.helping` | tpl_almanac · GOD · month_line | 正财.Career.helping | empty |  |
| `正财.Career.heavy` | tpl_almanac · GOD · month_line | 正财.Career.heavy | empty |  |
| `正财.Wealth.helping` | tpl_almanac · GOD · month_line | 正财.Wealth.helping | empty |  |
| `正财.Wealth.heavy` | tpl_almanac · GOD · month_line | 正财.Wealth.heavy | empty |  |
| `正财.Family.helping` | tpl_almanac · GOD · month_line | 正财.Family.helping | empty |  |
| `正财.Family.heavy` | tpl_almanac · GOD · month_line | 正财.Family.heavy | empty |  |
| `七杀.Career.helping` | tpl_almanac · GOD · month_line | 七杀.Career.helping | empty |  |
| `七杀.Career.heavy` | tpl_almanac · GOD · month_line | 七杀.Career.heavy | empty |  |
| `七杀.Health.helping` | tpl_almanac · GOD · month_line | 七杀.Health.helping | empty |  |
| `七杀.Health.heavy` | tpl_almanac · GOD · month_line | 七杀.Health.heavy | empty |  |
| `七杀.Growth.helping` | tpl_almanac · GOD · month_line | 七杀.Growth.helping | empty |  |
| `七杀.Growth.heavy` | tpl_almanac · GOD · month_line | 七杀.Growth.heavy | empty |  |
| `正官.Career.helping` | tpl_almanac · GOD · month_line | 正官.Career.helping | empty |  |
| `正官.Career.heavy` | tpl_almanac · GOD · month_line | 正官.Career.heavy | empty |  |
| `正官.Family.helping` | tpl_almanac · GOD · month_line | 正官.Family.helping | empty |  |
| `正官.Family.heavy` | tpl_almanac · GOD · month_line | 正官.Family.heavy | empty |  |
| `正官.Social.helping` | tpl_almanac · GOD · month_line | 正官.Social.helping | empty |  |
| `正官.Social.heavy` | tpl_almanac · GOD · month_line | 正官.Social.heavy | empty |  |
| `偏印.Career.helping` | tpl_almanac · GOD · month_line | 偏印.Career.helping | empty |  |
| `偏印.Career.heavy` | tpl_almanac · GOD · month_line | 偏印.Career.heavy | empty |  |
| `偏印.Mind.helping` | tpl_almanac · GOD · month_line | 偏印.Mind.helping | empty |  |
| `偏印.Mind.heavy` | tpl_almanac · GOD · month_line | 偏印.Mind.heavy | empty |  |
| `偏印.Growth.helping` | tpl_almanac · GOD · month_line | 偏印.Growth.helping | empty |  |
| `偏印.Growth.heavy` | tpl_almanac · GOD · month_line | 偏印.Growth.heavy | empty |  |
| `正印.Family.helping` | tpl_almanac · GOD · month_line | 正印.Family.helping | empty |  |
| `正印.Family.heavy` | tpl_almanac · GOD · month_line | 正印.Family.heavy | empty |  |
| `正印.Health.helping` | tpl_almanac · GOD · month_line | 正印.Health.helping | empty |  |
| `正印.Health.heavy` | tpl_almanac · GOD · month_line | 正印.Health.heavy | empty |  |
| `正印.Mind.helping` | tpl_almanac · GOD · month_line | 正印.Mind.helping | empty |  |
| `正印.Mind.heavy` | tpl_almanac · GOD · month_line | 正印.Mind.heavy | empty |  |
| `body.core_over · part 1` | tpl_almanac · ENERGY · day_portrait | body.core_over | empty |  |
| `body.core_over · part 2` | tpl_almanac · ENERGY · day_portrait | body.core_over | empty |  |
| `body.core_under · part 1` | tpl_almanac · ENERGY · day_portrait | body.core_under | empty |  |
| `body.core_under · part 2` | tpl_almanac · ENERGY · day_portrait | body.core_under | empty |  |
| `body.core_even · part 1` | tpl_almanac · ENERGY · day_portrait | body.core_even | empty |  |
| `body.core_even · part 2` | tpl_almanac · ENERGY · day_portrait | body.core_even | empty |  |
| `mind.grow · part 1` | tpl_almanac · ENERGY · day_portrait | mind.grow | empty |  |
| `mind.grow · part 2` | tpl_almanac · ENERGY · day_portrait | mind.grow | empty |  |
| `mind.need · part 1` | tpl_almanac · ENERGY · day_portrait | mind.need | empty |  |
| `mind.need · part 2` | tpl_almanac · ENERGY · day_portrait | mind.need | empty |  |
| `mind.heavy · part 1` | tpl_almanac · ENERGY · day_portrait | mind.heavy | empty |  |
| `mind.heavy · part 2` | tpl_almanac · ENERGY · day_portrait | mind.heavy | empty |  |
| `expression.grow · part 1` | tpl_almanac · ENERGY · day_portrait | expression.grow | empty |  |
| `expression.grow · part 2` | tpl_almanac · ENERGY · day_portrait | expression.grow | empty |  |
| `expression.need · part 1` | tpl_almanac · ENERGY · day_portrait | expression.need | empty |  |
| `expression.need · part 2` | tpl_almanac · ENERGY · day_portrait | expression.need | empty |  |
| `expression.heavy · part 1` | tpl_almanac · ENERGY · day_portrait | expression.heavy | empty |  |
| `expression.heavy · part 2` | tpl_almanac · ENERGY · day_portrait | expression.heavy | empty |  |
| `expression.even · part 1` | tpl_almanac · ENERGY · day_portrait | expression.even | empty |  |
| `expression.even · part 2` | tpl_almanac · ENERGY · day_portrait | expression.even | empty |  |
| `action.grow · part 1` | tpl_almanac · ENERGY · day_portrait | action.grow | empty |  |
| `action.grow · part 2` | tpl_almanac · ENERGY · day_portrait | action.grow | empty |  |
| `action.need · part 1` | tpl_almanac · ENERGY · day_portrait | action.need | empty |  |
| `action.need · part 2` | tpl_almanac · ENERGY · day_portrait | action.need | empty |  |
| `action.heavy · part 1` | tpl_almanac · ENERGY · day_portrait | action.heavy | empty |  |
| `action.heavy · part 2` | tpl_almanac · ENERGY · day_portrait | action.heavy | empty |  |
| `action.even · part 1` | tpl_almanac · ENERGY · day_portrait | action.even | empty |  |
| `action.even · part 2` | tpl_almanac · ENERGY · day_portrait | action.even | empty |  |
| `order.grow · part 1` | tpl_almanac · ENERGY · day_portrait | order.grow | empty |  |
| `order.grow · part 2` | tpl_almanac · ENERGY · day_portrait | order.grow | empty |  |
| `order.need · part 1` | tpl_almanac · ENERGY · day_portrait | order.need | empty |  |
| `order.need · part 2` | tpl_almanac · ENERGY · day_portrait | order.need | empty |  |
| `order.heavy · part 1` | tpl_almanac · ENERGY · day_portrait | order.heavy | empty |  |
| `order.heavy · part 2` | tpl_almanac · ENERGY · day_portrait | order.heavy | empty |  |
| `body.core_over · part 1` | tpl_almanac · ENERGY · month_portrait | body.core_over | empty |  |
| `body.core_over · part 2` | tpl_almanac · ENERGY · month_portrait | body.core_over | empty |  |
| `body.core_under · part 1` | tpl_almanac · ENERGY · month_portrait | body.core_under | empty |  |
| `body.core_under · part 2` | tpl_almanac · ENERGY · month_portrait | body.core_under | empty |  |
| `body.core_even · part 1` | tpl_almanac · ENERGY · month_portrait | body.core_even | empty |  |
| `body.core_even · part 2` | tpl_almanac · ENERGY · month_portrait | body.core_even | empty |  |
| `mind.grow · part 1` | tpl_almanac · ENERGY · month_portrait | mind.grow | empty |  |
| `mind.grow · part 2` | tpl_almanac · ENERGY · month_portrait | mind.grow | empty |  |
| `mind.need · part 1` | tpl_almanac · ENERGY · month_portrait | mind.need | empty |  |
| `mind.need · part 2` | tpl_almanac · ENERGY · month_portrait | mind.need | empty |  |
| `mind.heavy · part 1` | tpl_almanac · ENERGY · month_portrait | mind.heavy | empty |  |
| `mind.heavy · part 2` | tpl_almanac · ENERGY · month_portrait | mind.heavy | empty |  |
| `expression.grow · part 1` | tpl_almanac · ENERGY · month_portrait | expression.grow | empty |  |
| `expression.grow · part 2` | tpl_almanac · ENERGY · month_portrait | expression.grow | empty |  |
| `expression.need · part 1` | tpl_almanac · ENERGY · month_portrait | expression.need | empty |  |
| `expression.need · part 2` | tpl_almanac · ENERGY · month_portrait | expression.need | empty |  |
| `expression.heavy · part 1` | tpl_almanac · ENERGY · month_portrait | expression.heavy | empty |  |
| `expression.heavy · part 2` | tpl_almanac · ENERGY · month_portrait | expression.heavy | empty |  |
| `expression.even · part 1` | tpl_almanac · ENERGY · month_portrait | expression.even | empty |  |
| `expression.even · part 2` | tpl_almanac · ENERGY · month_portrait | expression.even | empty |  |
| `action.grow · part 1` | tpl_almanac · ENERGY · month_portrait | action.grow | empty |  |
| `action.grow · part 2` | tpl_almanac · ENERGY · month_portrait | action.grow | empty |  |
| `action.need · part 1` | tpl_almanac · ENERGY · month_portrait | action.need | empty |  |
| `action.need · part 2` | tpl_almanac · ENERGY · month_portrait | action.need | empty |  |
| `action.heavy · part 1` | tpl_almanac · ENERGY · month_portrait | action.heavy | empty |  |
| `action.heavy · part 2` | tpl_almanac · ENERGY · month_portrait | action.heavy | empty |  |
| `action.even · part 1` | tpl_almanac · ENERGY · month_portrait | action.even | empty |  |
| `action.even · part 2` | tpl_almanac · ENERGY · month_portrait | action.even | empty |  |
| `order.grow · part 1` | tpl_almanac · ENERGY · month_portrait | order.grow | empty |  |
| `order.grow · part 2` | tpl_almanac · ENERGY · month_portrait | order.grow | empty |  |
| `order.need · part 1` | tpl_almanac · ENERGY · month_portrait | order.need | empty |  |
| `order.need · part 2` | tpl_almanac · ENERGY · month_portrait | order.need | empty |  |
| `order.heavy · part 1` | tpl_almanac · ENERGY · month_portrait | order.heavy | empty |  |
| `order.heavy · part 2` | tpl_almanac · ENERGY · month_portrait | order.heavy | empty |  |
