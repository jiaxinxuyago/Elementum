# tpl_hour_finder — Finding your hour: the questions, the result note and the result frames  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_hour_finder.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Copied from the app code by script, the words as the app holds them on 2026-12-08. The app still reads its code copy (the variable's source.also in Reading/Database/datamap/variables.json) until the B26 batch of its file switches the screen, so the words are read-only in the md until then. The batch: J4 (ChartResonanceScreen.jsx).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_hour_finder |
| **canonical name** | Finding your hour: the questions, the result note and the result frames |
| **construct** | Station-only words of the hour finder (ChartResonanceScreen.jsx), held only in code until B26 S5 (8 December 2026). rounds: the three questions in the order the app asks them, each with its four answers in the order shown. conf_note: how sure the result is (high, moderate, approximate). result: the runner chip and the add button. The tags of each answer, which score the twelve hours, stay in code as keys (owner Q35). |
| **status** | LIVE |
| **sources** | Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx |

## Reading words (editable)

| Key | Words |
|---|---|
| `rounds[0].question` | When does your energy naturally rise? |
| `rounds[0].answers[0]` | Before the world wakes, in stillness |
| `rounds[0].answers[1]` | As the day begins, fresh and climbing |
| `rounds[0].answers[2]` | At the height of day, full and bright |
| `rounds[0].answers[3]` | As things wind down, in the quiet after |
| `rounds[1].question` | How do you meet a new situation? |
| `rounds[1].answers[0]` | I watch and read it first |
| `rounds[1].answers[1]` | I move in boldly |
| `rounds[1].answers[2]` | I find the gentle way in |
| `rounds[1].answers[3]` | I look for the clever angle |
| `rounds[2].question` | What do people most rely on you for? |
| `rounds[2].answers[0]` | Steadiness |
| `rounds[2].answers[1]` | Vision |
| `rounds[2].answers[2]` | Warmth |
| `rounds[2].answers[3]` | Precision |
| `conf_note.high` | A clear resonance. Your hour reads with confidence. |
| `conf_note.moderate` | A strong resonance, with a close second. Your hour stem will carry a ~ until confirmed. |
| `conf_note.approximate` | Two periods resonate nearly equally. We’ll use the closest, marked ~ as approximate. |
| `result.runner` | also resonant · {branch} {hour} |
| `result.add` | Add this hour to my chart {mark} → |
| `result.eyebrow` | Your hour resonates with |
| `result.hour_title` | The {animal} Hour |
| `intro.eyebrow` | Chart Resonance |
| `intro.title` | Discover your birth hour |
| `intro.body` | Traditional readers recover an unknown birth hour by resonance — matching a person to the temperament of each 时辰 (two-hour period). A few honest answers narrow twelve possibilities to one. Take about two minutes. |
| `intro.begin` | Begin → |
| `intro.count` | {n} of {N} |
