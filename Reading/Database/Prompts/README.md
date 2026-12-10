# Reading/Database/Prompts — the prompts, as data

Prompts are tools, iterated and reused like code and data (owner 2026-09-21). This folder is the single source of every generation prompt; `Reading/Documents/REA_17_Generation_Prompt_Pack.md` is the overview that points here. The harness (`ComparativeAnalysis/Prompts/`) reads these files verbatim; nothing in a prompt lives anywhere else.

| File | What it is |
|---|---|
| `00_MASTER_PROMPT.md` | the one block every generation prompt opens with: voice, audience, what may not be invented, the vocabulary and syntax laws, person by surface, the Angle Map, the repetition and derivation laws, the phrase law, the audit list |
| `01_INPUT_PACK.md` | what is handed over per axis, all from the station or the engine (one calculation model) |
| `02_RULES_REGISTER.md` | every rule, numbered, with its source document and how it is enforced (harness gate, station audit, or the read); the six implied rules surfaced 2026-09-21 |
| `03_COMPARISON_PROTOCOL.md` | how a like-for-like comparison run is fixed, gated, read, filed and reported |
| `04_READING_SYSTEM_PRIMER.md` | for a writer with zero background: the product, the reader, the natures, the functions, the personas, the reasoning chain, the golden chart worked, what is fixed and what is free |
| `05_CLASSICAL_SOURCES.md` | the reasoning canon and only this canon: the texts, the ten equations, strength · band · valence · volume, the five excess sets, the ten portraits, the translation protocol |
| `06_CAPS_BY_PAGE.md` | every field's word range (both ends hard) by surface, the Day Master page and the energy page |
| `fields/<AXIS>/<field>.md` | one card per authored field (20 files). The 17 cards of retired fields went to `../_archive/Prompts/fields/` on 2026-12-07 (ruling Q17), were deleted from it on 10 December 2026 (B31), git history holds them (last in `b4be8eb8`), and `lib.mjs` card() reads `fields/` only. The card of `STEM_BAND.self_card`, a field the station retired on 2026-10-17, was deleted on 10 December 2026 (ruling Q49), in git history (last at `97e07a65`). Each card holds: surface, register, person, budget, construct, reasoning chain, style, checks, exemplar, sources, harness key, iteration log |
| `fields/_CARD_FORMAT.md` | the card format |

Assembly rule (REA_16 §3, REA_17 §0): PROMPT = `00_MASTER_PROMPT.md` + the axis pack from `01_INPUT_PACK.md` filled from the station with the target redacted + the field card + the task line the harness writes. `node ComparativeAnalysis/Prompts/assemble.mjs <FIELD> <CELL> --print` shows the assembled prompt for any cell.

Editing rules:
- Edit the prompt file, not REA_17, not the harness. Log the change in the file's iteration log with the ruling it comes from.
- A prompt never invents a rule. Every rule cites the ruling it compiles (REA_01 to REA_06, REA_16, the station cells). Where a prompt and a source document disagree, the source wins and the prompt is corrected.
- The station is the truth for every value. A card describes how a value is made and checked, never the value.
