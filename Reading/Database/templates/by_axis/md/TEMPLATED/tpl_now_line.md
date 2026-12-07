# tpl_now_line  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_now_line.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only.

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_now_line |
| **construct** | Derived slot template: the energy sheet's 'what it means now' line = {fn_clause[condition][function]}, and {volume_clause[volume]}. The core reads core[condition] whole. |
| **status** | RULED 2026-11-29 (owner CC2 A) · the energy sheet's now line |
| **budget** | ≤20w |
| **sources** | merged-journey design 2026-10-18 (energy sheet) |

## Reading words (editable)

| Key | Words |
|---|---|
| `fn_clause.Overfueled.mind` | It adds to a core that is already full |
| `fn_clause.Overfueled.order` | It gives your surplus a shape and a use |
| `fn_clause.Overfueled.action` | It puts your surplus to work |
| `fn_clause.Overfueled.expression` | It drains off your surplus |
| `fn_clause.Underfueled.mind` | It refills a core that runs low |
| `fn_clause.Underfueled.order` | It asks more of a core that is already stretched |
| `fn_clause.Underfueled.action` | It spends strength you are short of |
| `fn_clause.Underfueled.expression` | It lets out energy you need to keep |
| `fn_clause.Balanced.mind` | It keeps your core topped up |
| `fn_clause.Balanced.order` | It gives your steady strength a shape |
| `fn_clause.Balanced.action` | It gives your steady strength a job |
| `fn_clause.Balanced.expression` | It lets your steady strength out |
| `core.Overfueled` | A full core needs outlets, and this only adds more of the same weight. |
| `core.Underfueled` | A core that runs low needs backing, and this is more of your own strength. |
| `core.Balanced` | Your core holds steady, and this keeps it that way. |
| `volume_clause.absent` | you have none of it |
| `volume_clause.thin` | you have very little of it |
| `volume_clause.present` | you have a fair share of it |
| `volume_clause.abundant` | you have plenty of it |
| `volume_clause.dominant` | you have more of it than of any other energy |
