# tpl_element_verdict  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_element_verdict.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_element_verdict |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE |
| **budget** | 1 sentence |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `clauses.core` · read-only | Balanced — nothing to force; keep the mix. / Underfueled — it burns more than it takes in; refill it. |
| `clauses.core_excess` · read-only | Overfueled — honor it, don't feed it further. |
| `clauses.friction` · read-only | Already rich in you — more of it weighs the core; stop adding. |
| `clauses.catalyst_missing` · read-only | Cast with none — borrow it daily · with {others}. |
| `clauses.catalyst_thin` · read-only | Thin in you — worth feeding. |
| `clauses.catalyst` · read-only | Give it more to shape. |
