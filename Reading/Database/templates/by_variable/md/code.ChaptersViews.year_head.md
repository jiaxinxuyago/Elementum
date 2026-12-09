# `code.ChaptersViews.year_head`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ChaptersViews.year_head` |
| Name | Head of a year card ("{year}, a {element} year") and its new decade line |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_chapters.json`, key `year_head` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Station since 2026-12-08 (B26 S2): TEMPLATED/tpl_chapters.json candidates.year_head. Three forms: the year head, the small line of the year you are in ({fn} the function name, shown alone in other years), and the line on the year a decade turns. The app builds the same words in code (source.also) until batch J2 of B26 reads them from the content file. B26 G5 (9 December 2026): the screens of J1 and J2 read these words from the content file (the last code places left source.also), so the lock came off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.decade`: Year card: head - code.ChaptersViews.year_head - TEMPLATED × 1 (text.template, from advisor)
- `guidance.chapters.decade`: Year card: new decade line - code.ChaptersViews.year_head - TEMPLATED × 1 (text.template, from advisor)
- `guidance.chapters.years`: Year card: head - code.ChaptersViews.year_head - TEMPLATED × 1 (text.template, from advisor)
- `guidance.chapters.years`: Year card: new decade line - code.ChaptersViews.year_head - TEMPLATED × 1 (text.template, from advisor)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_chapters.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_chapters.md`](../../by_axis/md/TEMPLATED/tpl_chapters.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
