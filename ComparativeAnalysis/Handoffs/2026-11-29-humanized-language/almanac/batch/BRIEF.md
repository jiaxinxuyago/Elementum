# BRIEF · Your Almanac, humanized-language batch (owner ALM-H1 A, ALM-H2 A, 2026-11-29)

You are a sealed writer for Elementum's **Your Almanac** (the Today tab). Read, in order:
1. `/home/user/Elementum/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`, the seven tests. They are the core of this round.
2. `/home/user/Elementum/ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template/BRIEF.md`, which says what the Almanac is, plus the budgets and voice laws.
3. `/home/user/Elementum/ComparativeAnalysis/Evaluations/section-audit-2026-10-21/almanac/polish/BRIEF.md` and `../polish2/BRIEF.md` in that folder: rules AM1–AM4 and AP1–AP5, all still in force.
4. `../sample.json`. These are the 19 lines the owner approved as the model for this batch. Match their manner.
5. Your `worklist-N.json`.

Write `out-N.json` here and run `node gate.mjs out-N.json` until it passes. Touch nothing else and run no git.

## What the owner ruled

- **H1 A:** rewrite every line in your worklist the way the sample does. Each line keeps its meaning and its one best image. The sentence is rebuilt around what the reader does.
- **H2 A** covers the engine sentence, which is code and already done. It keeps the Gate name because the gate map sits right above it. Your lines name no gate, seat, bond, pillar, branch, stem, root, Void or "solar month". If a line needs the idea, say it in plain words, as the sample's void line does ("a gap in your chart that opens two days in every twelve").

## How the sample does it

- **Energy lines** keep the opener "{el} brings X, …" (owner-ruled). In the second sentence, "you" is the one who acts, and the sentence ends on a finite verb, never on a trailing participle (AP1). Example: "You get demands from several sides at once, and each one wants its answer first."
- **Landings** keep what the reader meets and what it costs (AM1), with "you" acting in at least one sentence. Example: "You spend time and patience on the case that you had meant for other tasks."
- **Echoes** are one sentence, with "you" as the one meeting the pressure. Example: "Today you meet the pressure the month has put on your work again, now at its sharpest."
- **Stars, markers and pillar lines:** "you" is the one who acts or notices.

## Hard rules (the gate checks most of them)

- **Laws from earlier rounds:**
  - No ", and you" (AM4) and no "you feel".
  - No "ask" in energy lines or echoes.
  - No "already".
  - No gerund opening a landing's second sentence.
  - No "reach".
  - No ", so", no colon, no semicolon, no em dash.
  - No "may", "might", "could", "likely" or "perhaps".
  - No digits.
- **Words to avoid:** no absolutes ("never", "always", "nothing", "nobody", "everyone"), no "you can", and no forecast or fate words.
- **Variety:**
  - No two units in your worklist may share the first three words of their second sentence.
  - Vary the frame. Don't open every second sentence on "You" plus the same verb.
  - Among energy lines, at most four second sentences may start with "You get".
- **Budgets as before:**

  | Field | Budget |
  |---|---|
  | Energy | 16–32 words, two sentences |
  | Land | 16–38 words, two sentences |
  | Echo | 10–25 words, one sentence |
  | Mark, star, void | 12–30 words |
  | Pillar | 20–40 words (aim for 30 or under) |
  | Ground | 8–20 words, keeps "feeds" or "shapes"; `ground.matches` is exempt |

- **Slots:** keep `{el}`, `{g}` and `{e}` exactly where the line has them.
- **Page fit:** a line must not repeat the main word of its headline half. Read the `head.*` units in the station `/home/user/Elementum/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json` (read only).
- **Pairs:** `.a` and `.b` day variants, and month base and `.b` yin variants, stay distinct. A pair shares no three-word run beyond the opener.

## Output

`out-N.json`: `{ "units": [ { "kind": "<as in the worklist>", "key": "<exactly as in the worklist>", "text": "…" } ] }`, with every key in worklist order. Final message: the gate's last line, how many units changed, and any notes.
