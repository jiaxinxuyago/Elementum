# tpl_elemental_draw  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_elemental_draw.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> The deck is chosen by the day's stem element; two pairs are drawn per calendar day.

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_elemental_draw |
| **construct** | The Elemental Draw: one deck per day element, question and answer pairs |
| **status** | LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A) with its wording unchanged; it predates the voice laws and the humanized-language pass, and is listed for the Beta 1 content audit |
| **budget** | question ≤18w · answer ≤45w |
| **sources** | src/content/elementalDraw.js · DES_04 (deck-name mapping) |

## Reading words (editable)

| Key | Words |
|---|---|
| `decks.Wood.name` · read-only | Growth & Vision |
| `decks.Wood.questions[0].q` · read-only | What are you ready to begin that you have only been imagining? |
| `decks.Wood.questions[0].a` · read-only | Wood days favour the first move. The thing you keep picturing is asking to be started, not perfected. Begin it small and visible today — momentum is the only proof Wood respects. |
| `decks.Wood.questions[1].q` · read-only | Where is your reach exceeding your roots? |
| `decks.Wood.questions[1].a` · read-only | Growth without grounding spreads thin. Name the one commitment you have outgrown, and let it close so the rest can deepen. |
| `decks.Fire.name` · read-only | Passion & Purpose |
| `decks.Fire.questions[0].q` · read-only | What would you do today if you were not waiting for permission? |
| `decks.Fire.questions[0].a` · read-only | Fire reveals before it warms. The thing you would do unpermitted is usually the truest thing — bring a little of it into the light today. |
| `decks.Fire.questions[1].q` · read-only | Where does your light expose what others would rather leave hidden? |
| `decks.Fire.questions[1].a` · read-only | Your clarity is not cruelty, but it lands hot. Today, aim the flame at a problem, not a person. |
| `decks.Earth.name` · read-only | Stability & Wealth |
| `decks.Earth.questions[0].q` · read-only | What foundation are you building whose top you cannot yet see? |
| `decks.Earth.questions[0].a` · read-only | Earth rewards the unglamorous middle. Trust the layer you are laying now even though no one is applauding it — that is where durable things are made. |
| `decks.Earth.questions[1].q` · read-only | Where are you holding steady when you might be holding on too long? |
| `decks.Earth.questions[1].a` · read-only | Stability becomes stuckness quietly. Ask whether the thing you are protecting still serves you, or only feels safe. |
| `decks.Metal.name` · read-only | Clarity & Career |
| `decks.Metal.questions[0].q` · read-only | What decision have you already made but not admitted yet? |
| `decks.Metal.questions[0].a` · read-only | Metal cuts cleanly once you stop arguing with what you already know. You know. Say it today, at least to yourself — the relief is in the naming. |
| `decks.Metal.questions[1].q` · read-only | Where is your precision a gift, and where is it a wall? |
| `decks.Metal.questions[1].a` · read-only | The same edge that makes your work exact can keep people out. Notice where the standard is protecting quality, and where it is protecting you from being reached. |
| `decks.Water.name` · read-only | Depth & Relationships |
| `decks.Water.questions[0].q` · read-only | What are you feeling that you have not let yourself name? |
| `decks.Water.questions[0].a` · read-only | Water knows before the mind admits it. The feeling you are stepping around is information — let it surface without needing to solve it today. |
| `decks.Water.questions[1].q` · read-only | Where would yielding carry you further than pushing? |
| `decks.Water.questions[1].a` · read-only | Water wins by flowing around, not through. Find the one place today where softening is the stronger move. |
