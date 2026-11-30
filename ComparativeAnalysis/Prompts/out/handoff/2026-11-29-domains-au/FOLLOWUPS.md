# AU batch · what the writers left for the session (2026-11-29)

**State, 2026-11-30:** all sixteen rulings landed (owner: "All sixteen now, keep the naming"). Done from this list: the gate gaps (both gates), the missed findings, the off-list Domains lines (`w-cleanup.json`, 20 lines), the look-again lines, the bond tenses (present perfect, 30 lived lines). Still open: the section "Code or engine, not text", which no ruling covers yet.

The writers worked only their own worklists. These are the things they found outside them. The session works them once every draft is in, before the full landing. Under the coordinator's interim rule, only the AU-3 and AU-4 units land now.

## Gate gaps (tools/qa-seat-gate.mjs), from the Twin's seat writer
Add these, then fix any unit they newly catch:
- "Hire" and other imperatives missing from IMPERATIVE.
- Advice in the middle of a sentence ("so let it show", "so learn to say yes", "explain it to them").
- AU-3 and AU-4 words the gate misses: "descendants", "children raised to stand level with you", "keeps you young", "late companions", "the ones who remain".
- Month seats written in finished-career tense (the brief's 18 to 34 rule).
- From the Virtuoso's writer: "Balance it" and "Unclench" (health lines) passed as description. "Close" on the list catches "Close supervision drains you", which is not an order. Check sentence-initial adjectives before adding words.
- Advice inside relations lines ("State that condition", "Collect them", "Forgive the ones") is caught only at a sentence start. The mid-sentence check above covers it.
- From the Alchemist's writer: "Be the one who…" passes (no "Be" on the list); "so explain the difference early" and "so trust the strange teachers" pass (mid-sentence). The US-spelling check `labor\w*` catches "laboratory": narrow it to `labor(s|ed|ing|er|ers)?\b`.

## The worklist builder's missed findings (found by the Rival's writer)
`make-worklists.py` reads keys with one prefix each, so an audit cell that lists several keys after one "POSITION" ("POSITION a · x / · y · b · z") attached the finding only to the first. A wider parse (scratchpad `au-missed/missed.py`) finds 13 finding-and-line pairs left off: SA-003 on three Rival and three Horizon lines, SA-005 on seven teasers' lines (two of them the Sage's), BB-02 on `piancai_ge status.strained.peers`. Checked against the drafts: the Rival's writer applied SA-003 on its own; the Horizon's three Wealth lines keep to windfalls and side doors; the five finished teasers all say what the reader does; BB-02 is the engine finding AU-1 already fixed. The Sage's writer was sent SA-005 while still running.

## Lines a writer asked to be looked at again (fix in the cleanup pass)
- `POSITION qisha_day_branch · teaser` (unchanged, passes): "Your love holds when you both turn that pressure outward" takes a partner as given. AU-3 asks for "a partner" with nothing assumed.
- `POSITION zhengguan_year_stem · shadow_line` (unchanged, passes): "an audience of ancestors". Not the reader's own death, so AU-4 does not bar it; keep unless the read-through says otherwise.
- `POSITION pianyin_day_branch · domain_readings.Love`: the claim moved to "you fall for a mind before a face" so it no longer repeats the teaser. Mention in the done note.
- `POSITION pianyin_hour_branch · teaser` (locked set, passes): its "inner library" sits near the Sage's library image; every other Alchemist field dropped library images.

## Notes for the done note
- The Steward's writer rewrote six of seven teasers. The station's 2026-08-19 lock covers the corpus shape; AU-12 A ("teasers say what the reader does") is the later ruling that reopens the teasers. No owner question needed.
- The gate reads "inherit" as AU-4 even for a family temper; writers rephrased ("the steadiness you grew up with"). Keep the strict reading.

## Domains lines the findings name, not on any worklist (beats-a writer)
- `POSITION qisha_month_branch · domain_climb.Career.lived_past`: DC-003's frame "came out of each crisis more trusted".
- `POSITION qisha_month_stem · domain_climb.Career.lived_past` and `POSITION qisha_year_branch · domain_climb.Health.lived`: "nerve" (CR-006).
- `POSITION shishen_month_stem · domain_climb.Social.lived_past`: "Your jobs came through those friends", a Career claim (DE-007).
- `POSITION zhengcai_month_stem · domain_climb.Wealth.lived_past`: "savings that grew every year" (DB-003's clash).
- `POSITION qisha_year_stem · domain_climb.Career.recognition`: first sentence reads like the Magistrate (DB-030).
- `POSITION shishen_month_stem · domain_climb.Career.recognition`: "you can tell" (brief bans "you can").
- AU-9: "first home" sits in 4 Year Family lived beats, limit 3: bijian_year_branch, piancai_year_stem, zhengcai_year_stem, zhengguan_year_branch. One has to drop it. (`--only` hides this domain-level line.)

## Code or engine, not text
- DB-003: domainsResolve should keep the two beats of one gate from repeating or contradicting each other. At the Hour Gate it shows on `piancai_hour_branch` and `zhengcai_hour_stem` `Wealth.lived` (two pasts for the same years).
- DC-018: a separate Hour lived version for readers aged 48 and 49 (the Late Chapter has only just opened). Resolver work.
- AU-2's counter treats "late" and "through" as content words, so "In your Late Chapter" spends one of the two shared words on pages whose How you are says "late". Add them to the stop list.
- BC-012, BA-014: `punish.year_day` and `punish.year_hour` also carry the 寅巳申 and 丑戌未 trios. The engine needs its own key for the three-gate case.
- BB-28: a label change on the bond row.
- BB-23: a separate no-hour line for `bond.none_hard` would be a new engine key. The text now holds on a no-hour chart.
- Engine-only findings the needs-and-notes writer left unchanged: `piancai_ge status.formed.none`, `pianyin_ge status.strained.money`, `qisha_ge status.strained.mixed`, `zhengguan_ge status.strained.mixed`. Read their findings in group BA/BB/BC and decide what code they need.
- `zhengguan_ge status.formed.cured.seal` serves two routes (官逢伤而透印以解之 and 官杀化印); the note is written true for both. Split the path only if the two need different words.
- `jianlu_ge` and `yuejie_ge status.formed.none.branch`: the engine also reaches the branch route when output shows on a stem. The notes no longer say "hidden". Either rename the route or narrow the engine.

## Gate gaps (tools/domains-gate)
- `STRUCTURE self · status.formed.none` is not matched (the key pattern needs `_ge`), so the gate prints "not a Domains or Blueprint unit this gate knows" and checks nothing. Widen the pattern.

## Consistency after landing
- Bond tenses: the live Late Chapter lived siblings that were not on the bonds list use "you have …"; the new lived lines use the simple past. Bring them into one tense.
- `POSITION qisha_day_branch · domain_climb.Love.lived` and `.lived_past` fail the full gate (on beats-b's list; check its draft clears them).
