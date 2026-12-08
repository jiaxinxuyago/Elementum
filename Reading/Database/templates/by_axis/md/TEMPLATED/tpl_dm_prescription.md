# tpl_dm_prescription  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_dm_prescription.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_dm_prescription |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | RETIRED → ore 2026-09-15 (superseded by the P4 carry card, REA_02 §5h); INTERIM (pending K2) — UNSURFACED since the J4 sub-screen retired (owner 2026-08-13); P4 renders no prescription cards |
| **budget** | 1–2 sentences |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only | SEEK THIS · {EL} / SKIP THIS · {EL} + body |
| `clauses.seek_present` · read-only | {El} is the energy your chart asks for — thin in you and worth feeding. Seek it on purpose. |
| `clauses.seek_missing` · read-only | {El} is the energy you don't carry — the one your chart asks for most. Borrow it daily{, through …}. |
| `clauses.skip` · read-only | {El} is already rich in you — more of it weighs the core. Stop adding; let what you have ease. |
