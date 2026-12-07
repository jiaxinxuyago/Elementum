# tpl_verdict_line  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_verdict_line.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_verdict_line |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE |
| **budget** | one line |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` | {connector} {pole} · {verb} |
| `clauses.connectors.core_overfueled` | curdling into |
| `clauses.connectors.core_underfueled` | reaching for |
| `clauses.connectors.core_balanced` | holding |
| `clauses.connectors.friction` | curdling into |
| `clauses.connectors.catalyst` | rising toward |
| `clauses.verbs.core_overfueled` | channel it |
| `clauses.verbs.core_underfueled` | refill it |
| `clauses.verbs.core_balanced` | trust it |
| `clauses.verbs.friction` | loosen it |
| `clauses.verbs.catalyst_missing` | borrow it |
| `clauses.verbs.catalyst_lead` | feed it |
| `clauses.verbs.catalyst_other` | keep it close |
