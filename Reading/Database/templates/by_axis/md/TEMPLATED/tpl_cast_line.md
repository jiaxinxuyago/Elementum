# tpl_cast_line  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_cast_line.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_cast_line |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE · R1 RULED (owner-locked 2026-08-03): month-name format |
| **budget** | one line |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only | CAST FROM {y} · {MONTH-NAME} {d} · {hour-range} {tz} |
| `example` · read-only | CAST FROM 1995 · APRIL 29 · 17–19 CST |
| `hour_unknown_fallback` · read-only | CAST FROM {y} · {MONTH-NAME} {d} · HOUR UNSET |
| `tz_derivation` · read-only | birth-place IANA zone → Intl short abbr at the birth date (DST-aware); zones whose short form is a raw GMT offset fall back to the long name initials (Asia/Shanghai → CST); omitted only when no zone is stored (buildIdentity, identity.js) |
