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
| `pattern` · read-only | {connector} {pole} · {verb} |
| `clauses.connectors.core_overfueled` · read-only | curdling into |
| `clauses.connectors.core_underfueled` · read-only | reaching for |
| `clauses.connectors.core_balanced` · read-only | holding |
| `clauses.connectors.friction` · read-only | curdling into |
| `clauses.connectors.catalyst` · read-only | rising toward |
| `clauses.verbs.core_overfueled` · read-only | channel it |
| `clauses.verbs.core_underfueled` · read-only | refill it |
| `clauses.verbs.core_balanced` · read-only | trust it |
| `clauses.verbs.friction` · read-only | loosen it |
| `clauses.verbs.catalyst_missing` · read-only | borrow it |
| `clauses.verbs.catalyst_lead` · read-only | feed it |
| `clauses.verbs.catalyst_other` · read-only | keep it close |
