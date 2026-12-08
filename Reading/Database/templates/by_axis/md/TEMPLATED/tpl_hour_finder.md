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
| `rounds[0].question` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | When does your energy naturally rise? |
| `rounds[0].answers[0]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Before the world wakes, in stillness |
| `rounds[0].answers[1]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | As the day begins, fresh and climbing |
| `rounds[0].answers[2]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | At the height of day, full and bright |
| `rounds[0].answers[3]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | As things wind down, in the quiet after |
| `rounds[1].question` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | How do you meet a new situation? |
| `rounds[1].answers[0]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | I watch and read it first |
| `rounds[1].answers[1]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | I move in boldly |
| `rounds[1].answers[2]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | I find the gentle way in |
| `rounds[1].answers[3]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | I look for the clever angle |
| `rounds[2].question` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | What do people most rely on you for? |
| `rounds[2].answers[0]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Steadiness |
| `rounds[2].answers[1]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Vision |
| `rounds[2].answers[2]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Warmth |
| `rounds[2].answers[3]` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Precision |
| `conf_note.high` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | A clear resonance. Your hour reads with confidence. |
| `conf_note.moderate` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | A strong resonance, with a close second. Your hour stem will carry a ~ until confirmed. |
| `conf_note.approximate` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Two periods resonate nearly equally. We’ll use the closest, marked ~ as approximate. |
| `result.runner` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | also resonant · {branch} {hour} |
| `result.add` · read-only: still shown from Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx, editable once its screen reads the content file | Add this hour to my chart {mark} → |
