# tpl_self_report  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_self_report.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Composed on the device by composeSelfReport from the reader's intake (chapter, domains) and chart (core element, catalyst element).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_self_report |
| **construct** | The paid Self-Report: the chapter × element, domain × element and closing lines |
| **status** | LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A) with its wording unchanged; it predates the voice laws and the humanized-language pass, and is listed for the Beta 1 content audit |
| **budget** | one short paragraph each |
| **sources** | src/content/selfReportContent.js |

## Reading words (editable)

| Key | Words |
|---|---|
| `chapter_element.Transition.Wood` | A transition asks Wood to do the one thing it resists: pause mid-growth. Your direction is not lost — it is being re-rooted, and the reaching can wait a season without dying. |
| `chapter_element.Transition.Fire` | Fire crosses transitions the way a torch crosses open ground — impatient with the dark between rooms. Let the old light go out fully; what you carry next will burn cleaner for it. |
| `chapter_element.Transition.Earth` | Transitions unsettle Earth more than it admits — the ground itself is what's moving. You do not need the new shape settled today; you need one steady practice that survives the crossing. |
| `chapter_element.Transition.Metal` | Metal wants the clean cut — old chapter severed, new one begun. But a transition is not a cut, it is a re-forging: let the edge soften in the fire before you draw it again. |
| `chapter_element.Transition.Water` | Water was made for this — you move through openings others call walls. The risk is drifting through the crossing without choosing; name the shore you're actually swimming toward. |
| `chapter_element.Building.Wood` | Building is Wood's home season — growth with a trellis to climb. Your danger is planting more than you can water; choose the two shoots that matter and let the rest go wild or die. |
| `chapter_element.Building.Fire` | Fire builds the way it does everything — visibly, and in bursts. The structure you're raising needs joists, not just light; pair every brilliant sprint with one dull, load-bearing habit. |
| `chapter_element.Building.Earth` | A building chapter rewards exactly what Earth does unseen: the daily layer, the kept promise, the ground prepared before rain. Trust the compounding — it is already working. |
| `chapter_element.Building.Metal` | Metal builds by refusal — every no is a wall in the right place. Keep the standard, but check the doorway: a structure with no way in becomes a monument, not a home. |
| `chapter_element.Building.Water` | Water builds the way rivers build valleys — by returning. Momentum, not force, is your material; keep the current moving through the same channel and the shape will carve itself. |
| `chapter_element.Thriving.Wood` | You are in leaf, and Wood in leaf forgets winter exists. Enjoy the reach — and bank some of this growth where the next season can find it: a skill deepened, a root fed. |
| `chapter_element.Thriving.Fire` | Thriving Fire is a beacon — people navigate by you now, which is its own quiet responsibility. Burn generously, but keep one hearth that is only yours, or the crowd will own the flame. |
| `chapter_element.Thriving.Earth` | A thriving season for Earth feels less like fireworks and more like a full granary — abundance you built on purpose. Share from it; stores that never open turn to weight. |
| `chapter_element.Thriving.Metal` | Thriving sharpens Metal's oldest temptation: to protect the win by gripping it. The polish came from use, not storage — keep the edge working on something that matters. |
| `chapter_element.Thriving.Water` | When Water thrives it widens — more channels, more reach, more pull. Watch your depth: breadth is your gift and your leak. Choose where to run deep while the current is strong. |
| `chapter_element.Challenging.Wood` | A hard season bends Wood before it breaks it — and bending is a skill, not a defeat. Grow around this obstacle the way roots grow around stone: slower, and stronger at the turn. |
| `chapter_element.Challenging.Fire` | Fire in a hard season fears one thing above all: going out. You will not. Bank the flame — smaller, hotter, closer to what you love — and refuse the urge to burn just to prove you still can. |
| `chapter_element.Challenging.Earth` | Earth carries hard seasons so quietly that no one thinks to help — including you. The mountain does not have to hold everything; set down one load this month and see what still stands. |
| `chapter_element.Challenging.Metal` | A challenging stretch tests Metal's edge against its brittleness. The standard that got you here may be the weight pressing on you now — keep the blade, question the armor. |
| `chapter_element.Challenging.Water` | Hard ground teaches Water its oldest lesson: persistence beats force. You do not have to break this — you have to outlast it, drop by drop, staying soft where it wants you bitter. |
| `chapter_element.Exploring.Wood` | Exploration for Wood is growth without a trellis — thrilling, and directionless if it runs too long. Wander widely, but mark the shoots worth returning to; not every reach must become a branch. |
| `chapter_element.Exploring.Fire` | An exploring season is Fire at its most alive — every door a possible stage, every stranger kindling. Follow the warmth. The only rule: notice which fires want you back. |
| `chapter_element.Exploring.Earth` | Exploring runs against Earth's grain — unfamiliar ground, no stores laid in. That discomfort is the point. You are not losing your foundation; you are surveying where the next one goes. |
| `chapter_element.Exploring.Metal` | Metal explores like a jeweler at a strange market — discerning, unhurried, hard to impress. Good. But buy something. An exploration that ends with empty hands taught the eye nothing. |
| `chapter_element.Exploring.Water` | This is your native weather — open water, no banks. Range as far as the current runs. Just keep one line back to the people who hold your shape when you're everywhere at once. |
| `domain_element.Career.Wood` | Your work wants a growth edge — visible progress, or the role starts to feel like a pot too small. Engineer the next reach before restlessness engineers it for you. |
| `domain_element.Career.Fire` | You work best seen — recognition isn't vanity for Fire, it's oxygen. Put your work where warmth can reach it, and guard against dimming yourself to fit a cold room. |
| `domain_element.Career.Earth` | Your career compounds: mastery, trust, the reputation of the one who holds. The long game is yours to win — just don't let loyalty to what is keep you from what's next. |
| `domain_element.Career.Metal` | You are the standard-keeper — the one whose work needs no excuse. The craft will carry you; the risk is dying on hills that were never yours to defend. Choose the cuts that count. |
| `domain_element.Career.Water` | You route around what blocks others — the lateral move, the unseen connection. Your career is a current, not a ladder; stop measuring it against people who climb. |
| `domain_element.Relationships.Wood` | You love by growing together — shared direction matters more to you than shared comfort. Say the direction out loud; the people beside you cannot follow a map you keep private. |
| `domain_element.Relationships.Fire` | You warm every room you enter, and the question that shadows you is whether you're loved lit or loved whole. Let someone see the banked coals too — that's where the real heat lives. |
| `domain_element.Relationships.Earth` | You love by holding — provision, loyalty, the door that's always open. Remember that being held is also allowed; the mountain can lean, occasionally, and still be the mountain. |
| `domain_element.Relationships.Metal` | You love precisely — few people, fully chosen, held to the same clean standard as everything else. Tell them the standard is love; from outside it can read as distance. |
| `domain_element.Relationships.Water` | You meet people where they are — few natures listen deeper. The current flows out easily; let someone upstream once in a while. Being known is your growth edge. |
| `domain_element.Wealth.Wood` | Money, for you, is fuel for growth — you'd rather plant it than store it. Plant, then — but keep one bed fallow. Every gardener needs seed corn the ambitious season can't touch. |
| `domain_element.Wealth.Fire` | Money moves through you the way heat moves through air — generously, visibly, fast. Build one structure the flame can't reach: automatic, boring, and yours before you see it. |
| `domain_element.Wealth.Earth` | Security built in steady layers — this is your home domain, and the fear of losing it is the shadow side. Audit the fear yearly: is the granary full enough yet to live a little? |
| `domain_element.Wealth.Metal` | You refine wealth the way you refine everything — deliberately, with contempt for waste. The discipline is real power; just confirm the saving serves a life, not the ledger. |
| `domain_element.Wealth.Water` | Your money flows like your attention — toward the interesting, around the tedious. Give the current banks: one channel for the flowing, one pool that nothing drains. |
| `domain_element.Health.Wood` | Wood's tension gathers where growth is blocked — the jaw, the shoulders, the 3 a.m. planning. The body is telling you which reach is over-extended; believe it before it shouts. |
| `domain_element.Health.Fire` | Your energy runs in flares — brilliant burns, sudden ash. The body keeps honest books on every borrowed hour. Learn your true burn rate and feed the flame before it asks. |
| `domain_element.Health.Earth` | You hold — and holding settles in the body as weight it never agreed to carry. What steadiness turns to tension wants movement, not more endurance. Walk the load off, literally. |
| `domain_element.Health.Metal` | The standard you hold others to, your body pays for too — precision has a pulse rate. Rest is not a lowering of the bar; it is the whetstone. Blades sharpened on nothing go dull. |
| `domain_element.Health.Water` | Your reserves run deeper than most — and deeper means the warning comes late. Fatigue in Water looks like fog, not fire. When the clarity blurs, that IS the signal. Stop refilling everyone else first. |
| `domain_element.Purpose.Wood` | Purpose, for Wood, is a direction, not a destination — you are the reaching itself. Stop waiting to arrive; name the light you're growing toward and let that be enough to be faithful to. |
| `domain_element.Purpose.Fire` | Your purpose is heat transfer — you exist to make things visible, warm, alive. The scale matters less than the truth of it: one genuinely lit room counts more than a stadium half-warmed. |
| `domain_element.Purpose.Earth` | You are load-bearing — purpose for Earth is being the ground others build on. Honor it, and notice when carrying becomes hiding: the mountain serves best when it also has a view. |
| `domain_element.Purpose.Metal` | Your purpose runs through discernment — cutting what is true from what is noise, and keeping what deserves keeping. The world needs the edge; wield it as service, not sentence. |
| `domain_element.Purpose.Water` | You connect what was separate — that is the purpose, even when it looks like wandering. Trust the watershed logic: every channel you've run is one map, and it is going somewhere. |
| `catalyst_close.Wood` | Your catalyst is Wood: when this season stalls, plant something — start the thing, sign up, break ground. Growth is the medicine your chart reaches for. |
| `catalyst_close.Fire` | Your catalyst is Fire: when this season stalls, add heat — show the work, say the thing, light the room. Visibility is the medicine your chart reaches for. |
| `catalyst_close.Earth` | Your catalyst is Earth: when this season stalls, add ground — a routine kept, a promise made structural. Steadiness is the medicine your chart reaches for. |
| `catalyst_close.Metal` | Your catalyst is Metal: when this season stalls, refine — cut one thing, finish one thing, raise one standard. Precision is the medicine your chart reaches for. |
| `catalyst_close.Water` | Your catalyst is Water: when this season stalls, soften and connect — ask, listen, go around. Flow is the medicine your chart reaches for. |
