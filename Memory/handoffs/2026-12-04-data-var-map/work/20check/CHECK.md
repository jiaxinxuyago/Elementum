# Check of B29: the cell address before B26

Checker of B29, 7 December 2026. Head 2228424d (bf7f0311 part 1, 2228424d part 2) over d5b5aec5, checked in my own worktree `scratchpad/wt20c`, with a second worktree at d5b5aec5 for the base build. My view was formed from the code and my own scripts before I read `work/20/`. Scripts and outputs: `work/20check/scripts/`.

## Result: PASS WITH NOTES

No must fix. One should fix, for B26 to take up or a small follow-up. The builder's summary is accurate, and it names the one added slot and both weak points itself.

## 1. The map

- Slot ids, all 359 templates, d5b5aec5 against 2228424d (`slots.mjs`, `memchg.mjs`): 0 removed, 0 renamed, 1 added. The added slot is `正财|formed|none|output · no line` in `tpl_depth · STRUCTURE · status` (116 to 117 slots, unreachable 794 to 795 in `00_AXES.md`). It is a real member of STRUCTURE_STATE. The builder names it.
- No existing member, state, `at` or year sign changed. 323 slots went from member null to a member. Only the 12 `derived.*` computed slots have no member, as on main (they have no axis).
- No slot uses its slot name as its form (0). Forms changed on 2,574 slots: the list items and the 323 slots that got a member. The 12 list variables carry one form list on every member (`forms.out.txt`). Where CONDITION.reading, POSITION.domains and FUNCTION_METRICS.bars show two form lists, the station shapes differ (Balanced has no grow or release, a bar of kind ends has `ends.1`, `ends.2`), not the address.
- Of the 323: 107 now carry a real member of the axis. 216 are lines the axis cuts (`mind.even`, `order.even`, carry `catalyst` and `friction`, 30 STRUCTURE status heads and family notes, `mark.decade`, two react cells). They carry the words of their key as member and `out_of_reach`. I checked them against `depthResolve.js` lines 251 to 254: under the v2 rules the family note (`STRUCTURE officer · status.*`) is never read, and a structure head (`zhengguan_ge.formed.cured`) is read only when no path note is written, which holds for each of the 30.
- New spellings. FAMILY: `feeds` (mind), `tames` (order), `you tame` (action) are the keys of `RELATION_LABELS` in `src/content/mergedReading.js:179` (feeds: feeds you, tames: shapes you, you_tame: you shape it). They are true members. STRUCTURE: the eleven pinyin keys are aliases of the eleven members, not new members. Neither moved any slot that had a member before (0 changed). Counts: the four map steps green, no recount warning, `npm run datamap:engine -- --quick` exit 0.

## 2. Typed words

In my worktree I typed a word in an empty slot (`MEASURES.pair_ask` chemistry), in a not_due slot (`tpl_year · worldname` 2024) and in an empty slot that I then filled again with new words (2028). I ran the map tool, the twin tool, the map tool again and `--check`. All three survive, `--check` exit 0, the second run writes 0. Section 10 reads "Filled: 2 of 596 slots to write ... typed in a slot that is not due yet: 1", so the not_due word is not counted as to write. A word typed in a pointer slot (`STEM.gifts`) is kept under `values_with_no_slot` with a warning, `--check` exit 0. Restored after with `git checkout`, tree clean.

## 3. The content file

- 7,610 units of 194 variables, as on main. Format 2, every leaf at depth 5 (variable, sign, member, form, alternate). Signs 乙巳, 丙午, 丁未. Member `-`: 0. Forms with a slot name: 0.
- Words unchanged: per variable, the bag of words of main's file equals the new file's, 0 differences (`content.out.txt`).
- My own proof (`proof.mjs`), reading the committed templates, not the builder's tool: every one of the 7,610 pointer slots with text, addressed by its own sign, member, form and alternate, comes back through `unit()` equal to the station words at its key. No two slots share an address. The 4,111 units of the 119 class (A) variables with words equal `src/content/{almanac,depth,depthChaptersEnergy,depthStars,year,domains,dmPools}.js` at the same place, 4,111 of 4,111.

## 4. The loader

- `src/content/readingContentLoader.js` imports only the JSON. No DOM, no React. No screen imports it.
- Year line by sign: `unit('tpl_year · feel', 'body.core_over', '-', '-', { sign: '丙午' })` returns the 丙午 line, null with no sign and null for 乙巳 (not written for that variable). `signs()` gives 丁未, 丙午.
- List item: `unit('STEM.gifts', '甲', '1.phrase')` returns "Quick to start". The old slot-name form returns null.
- Even state: `body.core_even` with `{ values: { el: 'Fire' } }` fills, `{ missing: 'empty' }` empties a token. `mind.even` is there as a member of `tpl_almanac · ENERGY · day`.
- Depth structure: `unit('tpl_depth · STRUCTURE · status', '正官|formed|none|-')` returns the line. `STRUCTURE · reading` members are the eleven hanzi.
- `toString`, `constructor`, `__proto__` give null.

The two weak points the builder names:

- A line no reader reaches takes its key's spelling as member. Judged harmless for any reader today: nothing builds such an address. But in the content file these 216 units sit beside real members with no mark, in a spelling that is not the axis's (`jianlu_ge.formed.none` where the axis writes `建禄|formed|none|-`, `土_土.catalyst` where it writes `土_土_thin`). `members()` of `tpl_depth · STRUCTURE · status` lists 30 of them first. See should fix S1.
- The head fallback copies the depth resolver's logic. Judged correct and contained: only STRUCTURE_STATE has compound members, and today it moves one line (`piancai_ge · status.formed.none` to `偏财|formed|none|output`), which is the line `depthResolve.js` reads for that state. A B26 resolver needs one rule, path member, else the `|-` member, to reach 正财|formed|none|output, whose note sits under 正财|formed|none|-. See notes N1 and N2.

## 5. Gates on 2228424d

- eslint: 0 errors, 91 warnings (baseline).
- `npm run check`: exit 0, `git status` empty after.
- The four map steps: exit 0, the second run writes 0, `--check` exit 0. `build-reading-content.mjs --check`: current.
- `npm run datamap:engine -- --quick`: exit 0.
- Build, no VITE_DEVTOOLS, from 2228424d and from d5b5aec5: both exit 0, `diff -r` of the two dist folders is empty. No DevBar, data-devbar or dataVarMap in the live build.
- Rebase onto current origin/main 7a2f8db9 (notes only): clean, no change under Elementum_App or Reading.
- Prose added in the diff: no em dash, no semicolon in sentences, none of the banned words.

## Should fix

S1. The 216 out-of-reach units are not marked in `reading-content.json` and are spelled from the station key, not the axis. Before B26, either spell them in the axis's own form (建禄|formed|none|-, 土_土_catalyst), or carry `out_of_reach` into the file (a list of those addresses) so `members()` and any native app can tell them from members a reader reaches. No words change either way.

## Notes

N1. `正财|formed|none|output · no line` is marked unreachable, yet a reader in that state does read a note, the shared one under 正财|formed|none|-. The map's count says so ("two of which read one note"). B26 should keep the fallback in the resolver and say it in the slot's `why`.
N2. The head rule in `tools/datamap/templates.mjs` mirrors `depthResolve.js`. If B26 changes that fallback, change the rule with it. A check that each state the engine asks for lands on a member with words (or its `|-` head) would tie the two.
N3. `build-reading-content.mjs` still keeps a unit with no member or a shared cell and prints it, but `--check` does not fail on it. B29 leaves none. Making it fail would hold the address clean from here on.
N4. The FAMILY `count_source` text lists the aliases of ruling 3 and does not name the three new ones. Small.

## Evidence

`work/20check/scripts/`: `slots.out.txt` (ids, members, forms), `memchg.out.txt` (no member, state or key changed), `forms.out.txt` (list forms), `content.out.txt` (7,610, 0 word differences), `proof.out.txt` (7,610 and 4,111 of 4,111), `eslint.log`, `npm-check.tail.log`, `engine.tail.log`. Worktrees removed after the check.

## Re-check of the mends

Checker of B29, 7 December 2026. Head e34d8d7b over origin/main 314dc5ca: 5876c806 and f53fd5a9 (parts 1 and 2), 60c924d0 (part 3), e34d8d7b (part 4). Own worktree `scratchpad/wt20d`, a second at 314dc5ca for the base build.

Result: PASS. S1, N3 and N4 are mended. N1 and N2 stay notes for B26.

- Parts 1 and 2 unchanged: `git range-diff d5b5aec5..2228424d 314dc5ca..f53fd5a9` gives `=` for both.
- S1. `reading-content.json` format 3 carries `out_of_reach` (`counts.out_of_reach` 228). The template slots marked `out_of_reach` with words (216 cells the axis does not list, 12 乙巳 `lived.animal` cells under `written_unreachable_cells`) and the file's list are the same 228 addresses, 0 only in the map, 0 only in the file (`scripts/oor.out.txt`). Each slot names its reason (the axis it is missing from, or `written_unreachable_cells`). `unit()` returns the words of all 228 and `isOutOfReach()` is true for each. `members()` of `tpl_depth · STRUCTURE · status` gives 86, with `{ outOfReach: true }` 116. `mind.even` is hidden unless asked. `lived.animal` 乙巳 gives 13 and 25. No hidden member still has a unit a reader reaches (0). Spelling stays the station key's, and the slot says so. That is acceptable now that the file marks them.
- N3. In a scratch copy of the tool I took the member off one `STEM.gifts` slot and gave another the form of its neighbour. `--check` exits 1 and names `jia · gifts[0].phrase` (no member) and `jia · gifts[1].phrase`, `jia · gifts[1].desc` (shared cell). After a write with the plant, the file is current and `--check` still exits 1. The write itself exits 1. Restored, `--check` exit 0, tree clean.
- N4. FAMILY `count_source` names feeds, tames and you tame, with the date and the reason.
- Words: 7,610 units, the bag of words per variable equal to 314dc5ca's file (0 differences). `proof.mjs` again: 7,610 of 7,610 equal to the station through the address, 4,111 of 4,111 class (A) units equal to the generated modules, no shared address.
- Gates on e34d8d7b: eslint 0 errors, 91 warnings. `npm run check` exit 0, `git status` empty after. The four map steps exit 0, the second run writes 0, `--check` exit 0. Content check current. Build exit 0. The live dist (no VITE_DEVTOOLS) is byte for byte 314dc5ca's (`diff -r` empty), no DevBar, data-devbar or dataVarMap.
- Rebase onto origin/main b9f30ec5 (moved during the check, notes only): clean, no change under Elementum_App or Reading.
- Prose added by parts 3 and 4: no em dash, no semicolon, no banned word.

Small: the write line says "1 units with no member" when there is one. Worktrees removed.
