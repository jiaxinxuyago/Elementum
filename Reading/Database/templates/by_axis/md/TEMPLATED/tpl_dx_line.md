# tpl_dx_line  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_dx_line.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_dx_line |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE |
| **budget** | one line |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only | Your {El} is {Cond} — {Remedy} it. |
| `clauses.mapping` · read-only | role-driven (owner-ratified 2026-07-23): friction-side incl. core excess → Overfueled·Channel · catalyst-side incl. missing → Underfueled·Refill · Balanced chart → Balanced·keep the mix |
