# `code.chaptersResolve.decade_label`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.chaptersResolve.decade_label` |
| Name | Label of a decade (its energy, ages and first year) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_chapters.json`, key `decade_label` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Station since 2026-12-08 (B26 S2): TEMPLATED/tpl_chapters.json candidates.decade_label. Two forms: the line ({An} the article with a capital), and the line of the decade you are in, which starts with Now. The app builds the same words in code (source.also) until batch R9 of B26 reads them from the content file. B26 G2 (9 December 2026): chaptersResolve.js reads the content file through the loader, so its place has left source.also. No code place is left, so the lock is off and the words can be edited in the md twin. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.board`: Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 (text.template, from free)
- `guidance.chapters.chapter`: Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 (text.template, from free)
- `guidance.chapters.decade`: Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 (text.template, from free)
- `guidance.chapters.gap`: Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_chapters.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_chapters.md`](../../by_axis/md/TEMPLATED/tpl_chapters.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
