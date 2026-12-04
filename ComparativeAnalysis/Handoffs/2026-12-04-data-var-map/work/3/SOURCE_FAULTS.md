# Faults met in the source (Phase 3)

Date 2026-12-04. The four files of `Reading/Database/datamap/` were not edited. Each fault below is printed by the generator as the source has it.

## 1. Retirement notes quoted in `obsolete.json` break the prose rules

59 `why` strings of `retired_ore` rows carry the station's own retirement notes word for word. 37 hold a semicolon, 21 hold an em dash or an en dash, and one holds the word "fate" (`ore.ELEMENT_GOD.retired_2026-11-14_fw1`). The Phase 2 validator tests the prose of axes, variables, pages and fields, and not of obsolete rows, so it passed them.

What it does: the obsolete block of REA_03 (M6), the Obsolete sheet of the workbook and nothing else print these strings. No other generated block holds a dash, a semicolon or a banned word that comes from the source.

To settle: reword the 59 notes in `obsolete.json` (they are records, so the director may prefer to leave them as quotes), then run the tool. `load.mjs` does not test them, so that a quoted record cannot fail `npm run check`.

To list them: `node -e "const o=require('./Reading/Database/datamap/obsolete.json').obsolete;for(const r of o)if(/[;—–]/.test(r.why))console.log(r.id)"` from the repo root.

**Ruled by the director, 2026-12-04:** the 59 notes stay as they are. They are quotes of the station's own notes, which is data and not our prose. The obsolete block of REA_03 opens with the line "Reasons are quoted from the station as written", and `_generated.json` says the same in its notes. Nothing is left to settle here.
