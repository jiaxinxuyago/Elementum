# The Domains humanized-language batch · writer's brief

> **Ruled by the owner, 2026-11-29:** H1 A (every section rewrites its own reading text in humanized language), H2 A (each line keeps its meaning and its one best image; the sentence is rebuilt around what the reader does). The Domains sample (`ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/domains/sample/`) set the shapes below. **This batch runs only after the owner rules that sample.**
> **You are one sealed writer.** You get one worklist (`w-<you>.json` in this folder) and write one file (`out-<you>.json`). You touch nothing else in the repository.

## 1 · What you write

Your worklist holds every line of one character's seven seats (or a share of the Blueprint season readings) that failed the language scan. Each line has:

- `key`: the line's address. Copy it exactly.
- `field`: which kind of line it is (the rules in §3 differ by field).
- `where`: what this seat covers in the reader's life, in plain words. It is for you. Do not copy its wording (it names the Gate).
- `words`: the word band, [lowest, highest]. Seasons also carry `sentences`.
- `now`: the live text. Keep what it says.
- `fixed` (on a few lines): a line the owner has already seen on the sample page. **Do not write these.** They land exactly as shown. Read them, because your other lines on the same seat must not repeat a five-word run from them.

Write `out-<you>.json` as `{ "units": [ { "key": "...", "text": "..." }, ... ] }`, one unit for every line without `fixed`.

Then run `node gate.mjs out-<you>.json` from this folder and fix what it names until it prints PASS. Do not loosen the gate.

## 2 · The seven tests (from the checklist)

Read each line aloud as if to a friend across a table. It passes when all seven hold. The full checklist is `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`.

1. **Who acts.** "You" is the subject of most sentences, doing something a person does. An imperative counts ("Take charge of one difficult job this quarter."). "The wall", "the open house", "generosity" or "the era" as a subject fails.
2. **Could a friend say it.** No sentence you would only ever write.
3. **Whole sentences.** No colon, no fragment, no "X: Y, Z." headline, no two- or three-word command standing alone ("Aim it." "The keel remembers.").
4. **No decoding.** At most one picture in a line, and the next words say what it means in the reader's life.
5. **No system word.** No gate, seat, stem, branch, pillar, root, palace, structure, bond, guest, and no character name (the Twin, the Rival, the Artisan, the Virtuoso, the Horizon, the Steward, the General, the Magistrate, the Alchemist, the Sage). Element names (Wood, Fire, Earth, Metal, Water) are fine. A chapter name (Early, Rising, Home, Late Chapter) is fine as a time phrase when you are the subject ("In your Late Chapter you…"), never as the subject.
6. **A moment the reader can check.** Each line has one thing the reader could notice or do this week: a decision, a conversation, a habit.
7. **Still true.** The rewrite says what the old line said. It adds no claim and drops no real one. It is not a forecast: "Midlife pays your courage" becomes "Your courage pays best once your money is your own to steer".

## 3 · The rules by field (the Domains sample, DOM-H1 to DOM-H5)

| Field | Words | Rule |
|---|---|---|
| `turn_catalyst` (when this side of you runs low) | 10–30 | Two plain sentences: what you do when this side of you is held back or missing, then one thing to try. One picture at most. |
| `turn_friction` (when it runs high) | 10–30 | Two plain sentences: what you do when this side of you takes over, then one thing to try. One picture at most. |
| `shadow_line` | 10–30 | One or two whole sentences with you as the subject: how this trait hurts you when it goes too far. |
| `health_line` | 10–30 | One or two whole sentences with you as the subject. Wellness language only: sleep, rest, energy, strain, stress, appetite, habits. No illness, no diagnosis, no organ, no cure, and no claim about how long you live ("the constitution carries you far past the tables" goes). |
| `relations` | 30–55 | Name the people plainly: your partner, your father, your mother, your father's side of the family, your brothers and sisters, your children, your colleagues, the mentors at work, the friends you grew up with. Never "this seat's people" or "the father-line". Say what these people are like for you and what you do with them. |
| `domain_readings` (one area of life: Wealth, Health, Career, Love, Family, Social, Mind, Growth) | 35–60 | Whole sentences in which you act, the one picture kept, and any forecast turned into how you use it. |
| `teaser` | 10–30 | One or two whole sentences about you, the same meaning as now, the forecast turned into how you use it. |
| `season` (the Blueprint, a reading of the month you were born in) | 30–60, 2–3 sentences | Open on you ("You were born in midwinter, …"). Say what the season needs as what you need. The classical picture (a small flame ringed by cold water) stays as the one image. Element names are welcome here. |

## 4 · The voice laws that still hold (REA_16)

- No em dash or en dash, no semicolon, no colon. No italic (plain text only).
- No absolutes: never, always, nothing, nobody, everyone, everybody, everything.
- No hedges: may, might, perhaps, probably, possibly, likely, tends to, often, usually, sometimes. No "you can".
- No fate or courtroom words: destiny, destined, fate, fated, luck, lucky, fortune, verdict, karma, cosmic, universe.
- "Room" is rationed across the whole app: do not use it.
- No stock words: delve, tapestry, testament, pivotal, crucial, intricate, seamless, foster, underscore, showcase, leverage, vibrant, realm, unlock, elevate, resonate, navigate, landscape, journey.
- No sentence of three words or fewer. No opener without a subject ("Run thin, …", "Overloaded, …", "Kept back, …").
- Write ages and eras through the chapter names, never as numbers.
- Plain is not flat: do not swap one stock phrase for another.

## 5 · Variety (the gate checks it)

- **Across the app:** no more than 8% of one field's lines (at least three) may open with the same four words. Ten writers are working at once, so do not borrow the openings of the model lines below. Vary your own openings across your seven seats.
- **On one seat's card:** no five-word run shared between two lines of the same seat, including the seat's lines that are not on your worklist (its defline, reading, other domain readings). The gate reads those from the station.

## 6 · The model lines (the sample the owner ruled; shapes, not openings to copy)

- **The General at the Month Gate · when it runs low** (turn_catalyst)
  - Before: Run thin, the command waits in reserve: capability visible, stakes unclaimed. Take point on one hard thing this quarter. The era notices.
  - After: When you hold this side of yourself back, you let others make the hard calls at work that you could make. Take charge of one difficult job this quarter.
- **The Sage inside the Day Gate · when it runs low** (turn_catalyst)
  - Before: Run thin, the shelter stands half-built: care available, receiving rusty. Let yourself be tended fully through the next small illness. Practice.
  - After: If you rarely let anyone look after you, you forget how to accept care at home. Next time you are run down, let your partner or family take over.
- **The Horizon at the Hour Gate · when it runs low** (turn_catalyst)
  - Before: Run thin, the door drifts shut: range intact, ventures postponed. Open one this year, sized kindly. The chapter stays wide only in use.
  - After: When you keep putting off new ventures, your world narrows even though your reach has not. Start one this year, small enough to enjoy.
- **The Horizon inside the Hour Gate · when it runs high** (turn_friction)
  - Before: Run heavy, the motion scatters the center: everywhere visited, nowhere kept. Name a home base and defend its calendar.
  - After: With too much travel, you spread yourself so thin that no place feels like home. Pick one home base and protect the days you spend there.
- **The Artisan at the Month Gate · when it runs high** (turn_friction)
  - Before: Run heavy, the ease coasts: flowing everywhere, arriving nowhere. Choose one current and ride it to the sea.
  - After: When work comes too easily, you drift between pleasant projects and finish few. Pick one current and ride it all the way to the sea.
- **The Rival inside the Day Gate · when it runs high** (turn_friction)
  - Before: Run heavy, the contest moves into the kitchen: love scored, money weaponized. Return the scoreboard to the garage.
  - After: When competing runs your home life, you keep score with your partner over love and money. Leave the scoreboard outside the house.
- **The Magistrate at the Month Gate · shadow line** (shadow_line)
  - Before: Overloaded, the position replaces the person: respected title, unvisited self.
  - After: When you lean too hard on your job title, you let it stand in for who you are and stop tending the person behind it.
- **The Twin inside the Day Gate · shadow line** (shadow_line)
  - Before: Overloaded, intimacy becomes negotiation: affection with terms, warmth with a scoreboard.
  - After: When you guard your independence too hard, you turn closeness into a negotiation and attach terms to your affection.
- **The Virtuoso at the Year Gate · shadow line** (shadow_line)
  - Before: Overloaded, brilliance demands witnesses: unwatched excellence feeling like waste.
  - After: When your brilliance runs too strong, you need an audience, and good work that goes unseen feels wasted to you.
- **The General inside the Hour Gate · health line** (health_line)
  - Before: Your late vitality is drill-shaped: it thrives on kept routines and erodes in formless days. Keep the morning ritual sacred, whatever it is.
  - After: In later life you stay strongest on a fixed routine, and shapeless days wear you down. Protect your morning habit, whatever it is.
- **The Sage at the Hour Gate · health line** (health_line)
  - Before: Your late vitality flows from usefulness and rest in equal measure: teach mornings, nap afternoons, and the constitution carries you far past the tables.
  - After: In later life your energy comes from being useful and from rest in equal parts. Teach or help in the mornings and nap in the afternoons.
- **The Horizon inside the Day Gate · the people** (relations)
  - Before: The spouse and the father-line are this seat’s people: a partner with reach, and somewhere behind you a provider whose generosity or absence taught you about open hands. Your in-laws tend to have doors worth knocking on. Marry the network gladly. Audit it kindly.
  - After: You find this energy in your partner and in your father's side of the family. You chose a partner with reach, and a parent's generosity or absence taught you to keep your hands open. Welcome your in-laws' contacts gladly and check them kindly.
- **The Sage at the Month Gate · the people** (relations)
  - Before: The door-opening elders are this seat’s people: mentors who sponsored, seniors who vouched, the lineage of teachers running through your career. You are the next link. Sponsor somebody before you feel senior enough. That is exactly when it counts.
  - After: At work you were helped along by elders who opened doors, mentors who sponsored you and seniors who vouched for you. You are the next link in that line, so sponsor someone before you feel senior enough.
- **The Steward inside the Year Gate · Wealth reading** (domain_readings.Wealth)
  - Before: Your wealth compounds from underneath: early habits, quiet accounts, patience the loud world mistakes for luck. Wealth for you is sedimentary, layer on layer until it is ground. Never interrupt the compounding for spectacle. Boring is your edge, and it is winning.
  - After: You build wealth slowly, from habits you formed early and accounts you keep quietly. Layer by layer you turn it into solid ground to stand on. Skip the flashy moves that would interrupt it, because steady and unexciting is your edge.
- **The Horizon inside the Month Gate · Career reading** (domain_readings.Career)
  - Before: A trader’s instinct runs your deep engine: value sensed moving before it moves, fields read the way farmers read sky. Careers in markets, sourcing, and scouting suit the wiring outright. In any other field, be the one who sees around corners. That is the job under your job.
  - After: You have a trader's instinct, and you sense where value is heading before it moves. Work in markets, sourcing or scouting suits you outright. In any other field, make yourself the one who sees around corners, because that is the job under your job.
- **The Alchemist inside the Day Gate · Love reading** (domain_readings.Love)
  - Before: You need a partner who respects your inner weather: closeness with breathing space built in, marriage as two studies with a shared door. The one who pathologizes your solitude will exhaust you. The one who guards it will keep you. Choose the guard, then open your door on schedule.
  - After: You need a partner who gives you closeness with breathing space built in, like two studies with a shared door. Someone who treats your time alone as a problem will wear you out, and someone who protects it will keep you. Choose the one who protects it, and open your door to them at set times.
- **The Rival inside the Month Gate · teaser** (teaser)
  - Before: Under your working life runs a gambler’s pulse: bold moves feel safer to you than waiting. Midlife pays your courage well once partners stop holding your purse.
  - After: At work you have a gambler's pulse, and a bold move feels safer to you than waiting. Your courage pays best once your money is your own to steer.
- **Blueprint · your season (ji.mao)** (reading)
  - Before: In the middle of spring the warmth in you is rising, and green shoots break your surface before the field has opened out. Wood comes first to loosen your soil and the Water of soft rain second to feed it, with the sun's Fire on top, and you flourish once the ground has been turned and watered.
  - After: You were born in mid-spring, with warmth rising in you and green shoots breaking through before your field has opened out. You need Wood first to loosen your soil and the soft rain of Water to feed it, with the sun's Fire on top. You flourish once your ground has been turned and watered.
- **Blueprint · your season (ding.zi)** (reading)
  - Before: Midwinter rings your flame with cold water on every side, the darkest month for a small fire. The season looks to Wood as the one thing that keeps you alight and to Metal to split it, with Earth to bank the water when it rises. You hold your glow in the deep cold while dry wood stays beside you.
  - After: You were born in midwinter, a small flame ringed by cold water in the darkest month. Wood is what keeps you alight, with Metal to split it and Earth to bank the water when it rises. You hold your glow through the deep cold as long as you keep dry wood beside you.
