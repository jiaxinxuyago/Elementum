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
| `pattern` | {ElA} {feeds\|tames} {ElB} — {image line} |
| `law_verbs.feeds` | feeds |
| `law_verbs.tames` | tames |
| `feeds.wood` | fire |
| `feeds.fire` | earth |
| `feeds.earth` | metal |
| `feeds.metal` | water |
| `feeds.water` | wood |
| `tames.wood` | earth |
| `tames.earth` | water |
| `tames.water` | fire |
| `tames.fire` | metal |
| `tames.metal` | wood |
| `image_lines["wood>fire"]` | dry branches make the flame |
| `image_lines["fire>earth"]` | ash becomes soil |
| `image_lines["earth>metal"]` | ore grows in the mountain |
| `image_lines["metal>water"]` | dew beads on the cold blade |
| `image_lines["water>wood"]` | rain raises the forest |
| `image_lines["wood>earth"]` | roots hold the hillside |
| `image_lines["earth>water"]` | banks give the river its path |
| `image_lines["water>fire"]` | rain ends the blaze |
| `image_lines["fire>metal"]` | the forge softens the blade |
| `image_lines["metal>wood"]` | the knife prunes the branch |
| `team_nouns.inflow` | Inflow |
| `team_nouns.outflow` | Outflow |
| `family_teams.resource` | inflow |
| `family_teams.self` | inflow |
| `family_teams.output` | outflow |
| `family_teams.wealth` | outflow |
| `family_teams.officer` | outflow |
| `relation_labels.own` | more of you |
| `relation_labels.feeds` | feeds you |
| `relation_labels.tames` | shapes you |
| `relation_labels.you_feed` | you feed it |
| `relation_labels.you_tame` | you shape it |
