# Retired TEMPLATED files of the station

Five files left the station folder `templates/by_axis/json/TEMPLATED/` on 2026-12-07, by the owner's ruling Q18 of the data variable map ("Move the five dead ones now"). Each is kept whole, as it stood in the station, with its review twin from `templates/by_axis/md/TEMPLATED/` beside it. Nothing in them was edited. No code of the app, of its tools or of its workers reads them.

| File | Why it left | Old paths |
|---|---|---|
| `tpl_carry_row.json`, `tpl_carry_row.md` | Retired content only: the set `__ore.retired_2026-10-17_diagnosis` | `templates/by_axis/json/TEMPLATED/tpl_carry_row.json`, `templates/by_axis/md/TEMPLATED/tpl_carry_row.md` |
| `tpl_pool_bridge.json`, `tpl_pool_bridge.md` | Retired content only: the set `__ore.retired_2026-10-17_diagnosis` | `templates/by_axis/json/TEMPLATED/tpl_pool_bridge.json`, `templates/by_axis/md/TEMPLATED/tpl_pool_bridge.md` |
| `tpl_pool_note.json`, `tpl_pool_note.md` | Retired content only: the set `__ore.retired_2026-10-17_diagnosis` | `templates/by_axis/json/TEMPLATED/tpl_pool_note.json`, `templates/by_axis/md/TEMPLATED/tpl_pool_note.md` |
| `tpl_pattern_conclusion.json`, `tpl_pattern_conclusion.md` | Held empty: planned, never written, retired 2026-11-29 (owner CC5 A) | `templates/by_axis/json/TEMPLATED/tpl_pattern_conclusion.json`, `templates/by_axis/md/TEMPLATED/tpl_pattern_conclusion.md` |
| `tpl_presence_frames.json`, `tpl_presence_frames.md` | Held empty, retired 2026-11-29 (owner CC5 A). Its two retired lines stay in it under `__ore.retired_2026-11-29_cc5` | `templates/by_axis/json/TEMPLATED/tpl_presence_frames.json`, `templates/by_axis/md/TEMPLATED/tpl_presence_frames.md` |

The rows of `datamap/obsolete.json` that name them now give these paths. The twin tool does not write here, so the `.md` files are records of 2026-12-07 and are not regenerated. To bring a file back, move it to the station folder, put its name back in `templates/by_axis/json/_ORDER.json` and in `Elementum_App/tools/export-reading-templates.mjs`, and run the map steps.
