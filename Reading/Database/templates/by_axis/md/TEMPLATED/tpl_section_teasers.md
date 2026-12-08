# tpl_section_teasers  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_section_teasers.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_section_teasers |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE (curation v6, owner 2026-08-19) — ONE conclusive quoted line per section card |
| **budget** | one line each |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only | mech: "{state turn, first sentence}" · fn: "{function body, first sentence}" · dom: "{lead seat defline}[ And {n-1 word} more seat(s) besides.]" — position rows above the dom line: {term} · {汉字} / "rules {declared domains}" |
| `balanced_lines.core` · read-only | In your chart it holds its measure. |
| `balanced_lines.other` · read-only | In your chart it runs balanced: nothing to force. |
| `dom_unseated` · read-only | {El} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. |
