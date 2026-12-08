# tpl_carry_lead  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_carry_lead.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_carry_lead |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE 2026-09-15 · P4 carry card lead line · now the P4 v4 diagnosis lead (owner 2026-10-17); Balanced line re-cut (Q11 A) |
| **budget** | ≤20w |
| **sources** | REA_02 §5h · DES_04 §AM.11 P4 v3 |

## Reading words (editable)

| Key | Words |
|---|---|
| `Overfueled` · read-only | {Core} runs Overfueled. {nEase} energies feed a core already full. {nSeek} are where the surplus should go. |
| `Underfueled` · read-only | {Core} runs Underfueled. {nSeek} energies are what the core is asking for. {nEase} already carry weight. |
| `Balanced` · read-only | {Core} runs Balanced. Your five energies hold each other, and none of them needs to grow or be released. |

## Ore (retired words, read-only)

| Field | Value |
|---|---|
| `retired_2026-10-17_balanced_lead.status` | HIBERNATING |
| `retired_2026-10-17_balanced_lead.note` | Replaced by owner Q11 A (2026-10-17): the old line said 'door' and used 'X, so Y'. |
| `retired_2026-10-17_balanced_lead.Balanced` | {Core} runs Balanced. Intake and burn hold each other, so the doors below are open on both sides. |
