# 食神制杀 — The Artisan checks the General  ·  TG_PATTERN archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TG_PATTERN/shishen_zhi_sha.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Authored ×9 to the 2026-08-19 directives; §2c rows locked; the axis lock in REA_02 §5g is still marked PROPOSED.

| | |
|---|---|
| **axis** | TG_PATTERN |
| **key** | 食神制杀 |
| **canonical name** | The Artisan checks the General |
| **construct** | AUTHORED CANON ×9 (refreshed 2026-09-21; owner directives 2026-08-19): a conditional reading angle, triggered when both god sides sit among the chart's resolved positions, FUSED tier when they share a pillar, one per seat, priority = canon order · line ≤40w (Codex ore + the takeaway strip) · reading 45–70w in pure you-language, woven into the seat's first matching domain paragraph (no classics, no persona mechanics) · fused_line ≤25w · name_zh / name_en / trigger_gods / target_domains = metadata (REA_02 §5g). The §2c rows are locked; the axis header in REA_02 §5g still reads PROPOSED, awaiting the owner's formal lock. Prompts: REA_17 §3.7. |
| **status** | TG_PATTERN axis (owner 2026-08-19): triggered when both god sides sit among the chart's resolved positions; FUSED tier when they share a pillar; priority = canon order; one per seat |
| **sources** | src/content/tgPatterns.js (TG_PATTERNS — classical pattern canon) |

## Reading words (editable)

| Key | Words |
|---|---|
| `name_zh` | 食神制杀 |
| `name_en` | The Artisan checks the General |
| `trigger_gods[0][0]` · read-only | 食神 |
| `trigger_gods[1][0]` · read-only | 七杀 |
| `target_domains[0]` · read-only | Career |
| `target_domains[1]` · read-only | Health |
| `line` · read-only | Your chart holds a rare pairing, in which your ease keeps your pressure in check. Stress that grinds other people down becomes production in you, and your calmest work happens close to the deadline. |
| `reading` · read-only | Stress reaches you already half handled, which is rare. Deadlines that wear other people down turn into output in your hands, and you are at your calmest when the pressure is closest. You produce that composure, and it costs you energy. Protect the rest, the craft, and the small pleasures it comes from, and pressure keeps working for you. |
| `fused_line` | You keep your ease right beside your pressure and hold firm against every strain that reaches you. |
| `domain_lines.Career` | Underneath, you do your calmest work closest to pressure, because the deadlines that grind other people turn into steady output in your hands. |
| `domain_lines.Health` | You find your protection in comfort, because good food and work with your hands turn pressure into something useful to you. |

## Ore (retired words, read-only)

| Field | Value |
|---|---|
| `domains_round1_retired_2026-10-21.note` | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. |
| `domains_round1_retired_2026-10-21.domain_lines.Career` | You do your calmest work closest to pressure, because the deadlines that grind other people turn into steady output in your hands. |
| `domains_round1_retired_2026-10-21.fused_line` | The two share one gate in you, and you turn pressure into calm almost as soon as it lands. |
| `retired_2026-10-21_section_audit.name_en` | The Artisan tames the General |
| `retired_2026-11-14_rulings_round.domain_lines.Health` | Comfort is what protects you, because good food and work with your hands turn pressure into something you can use. |
| `retired_2026-11-14_rulings_round.fused_line` | In you this runs close to the surface, and you turn pressure into calm almost as soon as it lands. |
| `retired_2026-12-04_beta1_rescore.domain_lines.Health` | You find your protection in comfort, because good food and work with your hands turn pressure into something you can use. |
