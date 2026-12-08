# tpl_compat  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_compat.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Keyed by the two elements in alphabetical order. The teaser is chosen by the relation from the reader's side; {You} and {They} are the two elements. Scores stay in the engine.

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_compat |
| **construct** | The compatibility result: one archetype, headline and reading per pair of Day Master elements, and the teaser by relation |
| **status** | LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A) with its wording unchanged; it predates the voice laws and the humanized-language pass, and is listed for the Beta 1 content audit |
| **budget** | reading 3–4 sentences |
| **sources** | src/content/compatContent.js · src/engine/compatibility.js (scores and logic) · DES_04 §13 |

## Reading words (editable)

| Key | Words |
|---|---|
| `pairs["Metal×Metal"].archetype` | The Mirror |
| `pairs["Metal×Metal"].headline` | Kindred but Exacting |
| `pairs["Metal×Metal"].reading` | Two blades in one room. You recognise each other instantly — the same precision, the same refusal to pretend. The risk is that neither yields first; the gift is a bond where nothing needs to be explained. |
| `pairs["Wood×Wood"].archetype` | The Grove |
| `pairs["Wood×Wood"].headline` | Kindred and Growing |
| `pairs["Wood×Wood"].reading` | Two reaching things, often toward the same light. You grow each other forward and rarely run out of next steps. Watch for competing for the same ground rather than rooting in your own. |
| `pairs["Fire×Fire"].archetype` | The Beacon |
| `pairs["Fire×Fire"].headline` | Bright and Volatile |
| `pairs["Fire×Fire"].reading` | Two flames make a brilliant, exhausting light. When aligned you illuminate everything; when not, you consume the oxygen between you. Build in rest — fire that never banks burns out. |
| `pairs["Earth×Earth"].archetype` | The Mountain |
| `pairs["Earth×Earth"].headline` | Stable and Steadfast |
| `pairs["Earth×Earth"].reading` | Two steady grounds. This is the most durable of pairings — slow to ignite, almost impossible to topple. The shadow is inertia: comfort can quietly become a refusal to move. |
| `pairs["Water×Water"].archetype` | The Confluence |
| `pairs["Water×Water"].headline` | Deep and Fluid |
| `pairs["Water×Water"].reading` | Two depths that mingle without seam. You understand each other beneath words, often before words. The caution: two currents with no banks can lose direction together. |
| `pairs["Metal×Fire"].archetype` | The Forge |
| `pairs["Metal×Fire"].headline` | Challenging but Growth-Focused |
| `pairs["Metal×Fire"].reading` | Fire meets Metal — the most productive tension in the five-element system. One sharpens, the other reveals; together you make each other more exact than either is alone. It runs hot, and the heat is the point — handled with care, this is the relationship that forges both of you. |
| `pairs["Metal×Wood"].archetype` | The Pruning |
| `pairs["Metal×Wood"].headline` | Complementary Opposites |
| `pairs["Metal×Wood"].reading` | Metal shapes Wood. One brings direction and the cut; the other brings growth and reach. At its best this is editor-and-author; at its worst, the cutting feels like control. The balance is consent — Wood must want the shaping. |
| `pairs["Metal×Water"].archetype` | The Spring |
| `pairs["Metal×Water"].headline` | Harmonious and Creative |
| `pairs["Metal×Water"].reading` | Metal feeds Water — a generative, easy current. You give each other clarity and flow without forcing it. One of the most naturally supportive pairings: the precision of Metal becomes the source the Water carries outward. |
| `pairs["Earth×Metal"].archetype` | The Vein |
| `pairs["Earth×Metal"].headline` | Harmonious and Nourishing |
| `pairs["Earth×Metal"].reading` | Earth bears Metal — a quietly nourishing bond. One provides ground and resource; the other provides definition and worth. Steady, reliable, and unflashy in the best way; you make each other feel substantial. |
| `pairs["Fire×Wood"].archetype` | The Kindling |
| `pairs["Fire×Wood"].headline` | Harmonious and Energising |
| `pairs["Fire×Wood"].reading` | Wood feeds Fire — vitality on tap. The growth-energy of one becomes the light and warmth of the other. This is an enlivening pairing; the only watch-out is burning through the fuel faster than it regrows. |
| `pairs["Earth×Wood"].archetype` | The Roots |
| `pairs["Earth×Wood"].headline` | Complementary Opposites |
| `pairs["Earth×Wood"].reading` | Wood parts Earth. One wants to grow and disrupt; the other wants to hold and stabilise. Real tension lives here — and real complementarity, if each respects what the other protects. Not effortless, but generative. |
| `pairs["Water×Wood"].archetype` | The Rains |
| `pairs["Water×Wood"].headline` | Harmonious and Nourishing |
| `pairs["Water×Wood"].reading` | Water grows Wood — a nurturing, future-facing bond. One supplies depth and feeling; the other turns it into growth and direction. You bring out each other’s capacity to become. |
| `pairs["Earth×Fire"].archetype` | The Hearth |
| `pairs["Earth×Fire"].headline` | Harmonious and Warm |
| `pairs["Earth×Fire"].reading` | Fire makes Earth — warmth that builds something lasting. The passion of one settles into the foundation of the other. A grounding, generous pairing: it turns heat into home. |
| `pairs["Fire×Water"].archetype` | The Steam |
| `pairs["Fire×Water"].headline` | Challenging but Transformative |
| `pairs["Fire×Water"].reading` | Water meets Fire — the classic clash. Left raw, one extinguishes the other; held with skill, the meeting produces steam — pure transformation. This pairing asks the most and, when it works, changes both of you the most. |
| `pairs["Earth×Water"].archetype` | The Riverbank |
| `pairs["Earth×Water"].headline` | Complementary Opposites |
| `pairs["Earth×Water"].reading` | Earth dams Water. One contains and directs; the other flows and erodes. Boundaries are the whole story here — with clear ones, the bank gives the river its shape; without them, the water just wears the ground away. |
| `teaser.same` | {You} meets {They} — kindred energies that recognise each other. |
| `teaser["you-generate"]` | Your {You} feeds their {They} — you naturally give them momentum. |
| `teaser["they-generate"]` | Their {They} feeds your {You} — they replenish what you spend. |
| `teaser["you-control"]` | Your {You} shapes their {They} — productive tension, if handled with care. |
| `teaser["they-control"]` | Their {They} shapes your {You} — they press on you in ways that can sharpen or strain. |
| `measures_head.you_give` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | You give more. |
| `measures_head.they_give` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | They give more. |
| `measures_head.you_lead` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | You lead. |
| `measures_head.they_lead` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | They lead. |
| `measures_head.highest` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | {label} runs highest. |
| `measures_head.top_low` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | {top} runs highest, {low} lowest |
| `measures_head.even` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | Even on every measure |
| `measures_head.even_between` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, editable once its screen reads the content file | Even between you |
