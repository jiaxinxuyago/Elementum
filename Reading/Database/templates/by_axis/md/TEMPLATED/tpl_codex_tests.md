# tpl_codex_tests  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_codex_tests.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only.

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_codex_tests |
| **construct** | Derived slot template: the optional Codex panel under 'How am I running?'. Needs the engine to return the three tests (得令 season 4, 得地 root 2, 得势 allies 1); today computeDMStrength returns the band only. |
| **status** | RULED 2026-11-29 (owner CC2 A) · the Codex panel under How am I running? |
| **budget** | ≤22w per line |
| **sources** | 滴天髓 strength doctrine via REA_02 §5c · merged-journey design 2026-10-18 (the Codex panel) |

## Reading words (editable)

| Key | Words |
|---|---|
| `score` | You score {score} of 7. {reason} {Condition} means your core {run}. |
| `reason.season_and_root` | Your season and your root both feed your {Core}, and they are the two heaviest tests. |
| `reason.neither` | Neither your season nor your root feeds your {Core}, and they are the two heaviest tests. |
| `reason.season_only` | Your season feeds your {Core} and your root does not. They are the two heaviest tests, and you pass one. |
| `reason.root_only` | Your root holds up your {Core} and your season does not. They are the two heaviest tests, and you pass one. |
| `season.pass` | You were born in {a} {MonthEl} month, and {MonthEl} feeds {Core}. |
| `season.pass_same` | You were born in {a} {MonthEl} month, the season of your own element. |
| `season.fail` | You were born in {a} {MonthEl} month, and {MonthEl} spends {Core}. |
| `root.pass` | {Core} sits in the lower half of your chart and holds you up. |
| `root.fail` | No {Core} sits in the lower half of your chart to hold you up. |
| `allies.pass` | {N} of your three other signs back {Core}. |
| `allies.fail` | {N} of your three other signs backs {Core}. It takes two. |
