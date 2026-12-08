# tpl_cycle_line  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_cycle_line.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_cycle_line |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | VOCABULARY LOCKED (REA_02 §5d, owner 2026-08-14) — the 生/克 cognition floor; surfaces pending (wheel arrows · seat derivations · team sentence · Codex chapter) |
| **budget** | law verb + image line ≤8w · ×10 |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only | {ElA} {feeds\|tames} {ElB} — {image line} |
| `law_verbs.feeds` · read-only | feeds |
| `law_verbs.tames` · read-only | tames |
| `feeds.wood` · read-only | fire |
| `feeds.fire` · read-only | earth |
| `feeds.earth` · read-only | metal |
| `feeds.metal` · read-only | water |
| `feeds.water` · read-only | wood |
| `tames.wood` · read-only | earth |
| `tames.earth` · read-only | water |
| `tames.water` · read-only | fire |
| `tames.fire` · read-only | metal |
| `tames.metal` · read-only | wood |
| `image_lines["wood>fire"]` · read-only | dry branches make the flame |
| `image_lines["fire>earth"]` · read-only | ash becomes soil |
| `image_lines["earth>metal"]` · read-only | ore grows in the mountain |
| `image_lines["metal>water"]` · read-only | dew beads on the cold blade |
| `image_lines["water>wood"]` · read-only | rain raises the forest |
| `image_lines["wood>earth"]` · read-only | roots hold the hillside |
| `image_lines["earth>water"]` · read-only | banks give the river its path |
| `image_lines["water>fire"]` · read-only | rain ends the blaze |
| `image_lines["fire>metal"]` · read-only | the forge softens the blade |
| `image_lines["metal>wood"]` · read-only | the knife prunes the branch |
| `team_nouns.inflow` · read-only | Inflow |
| `team_nouns.outflow` · read-only | Outflow |
| `family_teams.resource` · read-only | inflow |
| `family_teams.self` · read-only | inflow |
| `family_teams.output` · read-only | outflow |
| `family_teams.wealth` · read-only | outflow |
| `family_teams.officer` · read-only | outflow |
| `relation_labels.own` | more of you |
| `relation_labels.feeds` | feeds you |
| `relation_labels.tames` | shapes you |
| `relation_labels.you_feed` | you feed it |
| `relation_labels.you_tame` | you shape it |
