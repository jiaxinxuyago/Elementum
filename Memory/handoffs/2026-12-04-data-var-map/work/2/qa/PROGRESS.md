# QA ledger (buddy check of Phase 2)
- 10:49 read brief, rulings, phase 2 spec, summary. qa/ made
- 10:52 completeness (complete.py), station recount (station_units.py, registry_units.py) run. qa walker copied from 1a (port 5198, probe added)
- 11:03 axes: count_source lines opened (axes_src.py), members recounted (axes_count.mjs). Rulings 1 to 53 checked by script. Code tables counted (code_tables.mjs). Obsolete lives_in checked. Walks running (runwalks.sh), compare.py reads them
- 11:10 first batch of walks done (qa-raw, 23 captures, 7 chart and tier runs). compare.py and signal_test.py run on it. preds.js holds a working signal a page. second batch (runsig.sh, sig-raw) tests them. sigextra.mjs run: Guidance route, words sheet, sign-in, meetings, codex
- 11:16 signals: the map's own signals tested (signal_test.py, signal_test.txt). working signals written as data (build_signals_fix.py, signals_fix.json), tested in the page by preds.js, scored by preds_test.py on a second batch (runsig.sh, sig-raw). own_validate.py run. station keys checked direct from the station. QA.md still to write
- 11:26 second batch done: working signals exact on 125 of 127 pages (the two are the Codex, one screen). sigextra rerun with the final file. vite 5198 stopped. Writing QA.md
- 11:28 QA.md written: FAIL, 2 blockers (7 fields, tiers), 9 should-fix, 12 notes. DONE
- 11:40 re-check asked: confirm the applied corrections against the files (QA2.md)
- 11:44 re-check done: recheck.py and diffmap.py run on the corrected map, complete.py and own_validate.py rerun, validate.py passes. QA2.md written: PASS, two small items left (R1 RARITY units, R2 a to_write note). DONE
