PASS WITH NOTES. MF4, SF2 and SF3 are mended as ruled, and all 54 cases keep every typed word. The builder's new weak point is acceptable: the message is plain, and blocking the check there is what keeps words from being orphaned. One note suggests making it quicker to clear.

# Third re-check of 21bb585 (round 5) on top of aadade3

Checked 2026-12-05. I read `scratchpad/wtG` (HEAD `21bb585`, clean) and edited nothing in it. Every test that writes ran on my own copy, `scratchpad/wtK` at `21bb585`, which is now removed. Nothing was committed, pushed, fetched, rebased, stashed or deployed. I kept the order rule on every run. My case logs are in `scratchpad/rk/m5/`.

## MF4: a stray is deleted only when it holds nothing a person put there

In `strayTemplates`, `safe` is now `r.found.length === 0`. `readStray` lists every slot value, every row of `values_with_no_slot`, every hand-held place and every part whose `seal_parts` mark has changed. The old test ("the same words stand in the placed file") is gone.

| Case | What the copy in `STEM/` holds | Result |
|---|---|---|
| `strayrowwhy` (my case of round 4) | a row equal to a row of the placed file except for a typed `why` | held. Map tool, `--check` and twin tool exit 1, row named, words the same |
| `straypairwhy` (its second form) | a row with the same slot and value as a slot value of the placed file, plus a typed `why` and a field of the person's own | held, the value and the row both named |
| `strayvalue` | the same slot value as the placed file, nothing else | held |
| `strayroweq` | a row equal in every field to a row of the placed file | held |
| `straycopyname` | a copy under another file name with a value | held. The cure names the placed template of the same variable |
| `strayclean` | a clean copy of the tool's own text | taken away, exit 0 |

That is the director's ruling exactly: a stray is never deleted because the same words stand elsewhere.

## SF2: every "remove" comes with "if you no longer need them", after the step that keeps the words

Every sentence in the 54 logs that tells a person to delete or remove something:

```
 67  move the words into "value" of a slot whose state is empty, or into the station file the pointer names, or, if you no longer need them, remove them yourself.
 52  ... Then this file holds no words you need: remove it yourself.
 34  The tool never removes a row. A row whose words you no longer need is yours to remove.
```

The same holds in the source of every message (`templates.mjs` lines 624, 646, 652 and 916, `stationViews.mjs` 1086 to 1089). The two "written twice" texts now read "Put the words you want to keep into one copy. Then the other copy holds no words you need: remove it yourself", and the slot copy text the same. No message says "delete".

## SF3: the round 3 `seal_note` is the tool's own

`FORMER_TEXT` takes the round 3 `seal_note` out before the comparison. In case `r3sealhead` (the round 3 file with typed words over `what_this_is`) the file is held and the one place named is `what_this_is`. `seal_note` appears 0 times in that log.

## The 54 cases, against what they did in round 4

All 48 cases of round 4 give the same exit codes as in round 4, with the words the same, except the two that MF4 changes:

- `strayrowwhy`: was taken away, now held.
- `moved` (a template moved to another folder by hand, with a value): was taken away, now held.

Six cases are new: the five stray cases in the table above, and `axismove`.

`escaped` shows as "changed" in my count only because `café` is written back as `café`. The words are the same.

## The builder's new weak point: a template moved with its axis leaves its old file held

I tried it two ways:

- `moved`: the file moved to another folder by hand.
- `axismove`: the map moves the template itself. I gave the axis `DAY_MEASURE_BAND` `"held_in": "STEM"` in `axes.json`, with a value in its template.

In both the run writes the template at its new place with the value, so the words then stand twice. It leaves the old file and ends with exit 1. `--check` and the twin tool also end with exit 1, and the ordered run stops before the twin tool. The message:

```
    .../00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/MEASURES.day_line.template.json
      slot "drive=Drive_low · a", value: RK axismove words typed by a person
    What to do: The map places this template at .../STEM/MEASURES.day_line.template.json. Each value named above belongs in "value" of the same slot in that file: move any that is not there yet. Put any other words into a slot whose state is empty there, into the station file where the line belongs, or into an archive file of your choice. Then this file holds no words you need: remove it yourself.
```

Judgment: acceptable.

- **Does the message say plainly what to do?** Yes. It names the new file, the slot and the words, and the step that keeps the words comes before the removal.
- **Does it block `npm run check` for every other session?** Only if the state is committed. An axis moves only through an edit of the map's source, and the session that makes that edit must run the map tool (the order rule). It sees exit 1 at once and clears it before it commits. The one way the block reaches other sessions is a merge: a writer fills a value in the old file on one branch while another branch moves the axis. Then the value really is missing from the new file, so the block, and "move any that is not there yet", is exactly what keeps it from being orphaned.
- **Note:** the tool knows whether each value already stands in the same slot of the new file, because it put it there. It could say so for each value ("already in the new file"). The person could then remove the old file without comparing slot by slot. The tool would still not delete it.

## Gates (on wtK at 21bb585)

- The ordered sequence: map exit 0, wrote 0 of 1,416. The twin tool twice: the hash of every file under `Reading/Database/templates` was the same before, after the first run and after the second (`c72b5460d1961ae2`, the same as round 4: round 5 changes no template). The map tool again wrote 0. `--check`: exit 0, 914 files agree, no warning. `export-reading-templates.mjs --check`: exit 0.
- `npm run check`: exit 0, 0 errors, 90 eslint warnings, "No warning of the recount". `git status` was empty after it.
- Numbers from the files: 359 templates, 11,166 slots, 8,707 pointed at, 756 worked out, 909 to write, 794 unreachable. Round 5 changes only `tools/datamap/stationViews.mjs`, `tools/datamap/templates.mjs` and `Reading/Database/datamap/README.md`, so the round 4 findings on station JSON, `src`, REA_03 and the production build stand.

## Not done

I did not run the production build again (round 5 touches no file the build reads), the M1 read watcher, or the S5 content-session test (round 5 does not touch the "behind the station" path).
