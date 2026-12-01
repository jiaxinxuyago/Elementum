# Writes REPORT.md from findings.json, scores.json and fix-check.json.  python3 report.py
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
F = json.load(open(HERE + 'findings.json')); S = json.load(open(HERE + 'scores.json')); C = {r['id']: r for r in json.load(open(HERE + 'fix-check.json'))}
esc = lambda s: (s or '').replace('|', '\\|').replace('\n', ' ')
key = lambda r: r['key'] if isinstance(r['key'], str) else f"{r['key'][0]} and {len(r['key']) - 1} more"
RULE = {
 'STAR-A1': ('May a Day Gate reading state a partner as a fact of the reader\'s life?', ['A. No. The reader at home is the subject; "a partner" is never the subject of a fact in a now or lived reading. Rebuild the 35 now and lived Day readings. (recommended)', 'B. Keep "a partner" in the coming readings and in at most a third of the now and lived ones, reworded as a possibility the reader chooses.', 'C. Keep as written (Q10 names "a partner" for the Day Gate).']),
 'STAR-A2': ('How does the Red Matchmaker differ from the Blossom Charmer?', ['A. The Red Matchmaker is one to one (the feeling for one person, its cost the feeling unsaid); unasked attention and "who gets close" belong to the Blossom Charmer only. Rebuild about 10 Red Matchmaker units and correct the brief\'s table. (recommended)', 'B. Rewrite only the units where the two share a gate on a page (the Day and Month Gate readings).', 'C. Keep both as written.']),
 'STAR-A3': ('What may a gate phrase say about the span?', ['A. Each phrase is true at both ends of its span: no "later years" for the Hour Gate, no "your twenties" alone for the Month Gate, no "working years". Swap the opening clause in about 55 units. (recommended)', 'B. Fix "later years" only (19 units), the one that touches the old-age law.', 'C. Keep as written.']),
 'STAR-A4': ('Should openers and closes be capped across the corpus, not per writer?', ['A. Yes: per gate and tense no opening phrase on more than a third of the units, "You still" on at most a third of the lived closes, no close type more than three times in one guest, four openers for the year units; add the caps to the gate and rewrite to them (about 120 units, mostly first and last clauses). Run together with A3. (recommended)', 'B. Cap the year units and the lived closes only (the two a reader meets most; about 60 units).', 'C. Keep; the card label carries the variety.']),
 'STAR-A5': ('May a decade or year unit say what arrives for the reader?', ['A. No. The reader is the subject of the first clause and the verb is the reader\'s own; nothing arrives, reaches or is brought, and no third person acts. Rewrite about 14 units and add the words to the gate. (recommended)', 'B. Rewrite the year units only (they sit under a calendar year).', 'C. Keep: "what a period brings" is allowed for the help guests.']),
 'STAR-A6': ('What does the Empty Seat note say, and how often?', ['A. Size, not time ("runs lighter"), with a lived form; printed once per card, and once on the Empty Seat\'s own card when three or more cards carry it. Four short texts and a resolver change. (recommended)', 'B. Texts only: the four forms, printed under every reading as now (the resolver keys the note by tense).', 'C. Engine only: once per card, text unchanged.']),
 'STAR-A7': ('May a decade or year unit be shown at any age?', ['A. The units are rewritten to hold from 8 to 86 (no pay, exams, applications, seniors, admirers), and the Red Matchmaker and the Blossom Charmer are not shown as decade or year guests for a year in which the reader is under 16. (recommended)', 'B. Content only: age-neutral rewrites, no engine rule.', 'C. Engine only: hide all decade and year guests for readers under 16.']),
 'STAR-A8': ('What does the decade chip line say when the decade is the next one?', ['A. No time word in the chip; the label gives the decade. Rewrite the 18 chips. (recommended)', 'B. Key the chip by now and coming (18 new chips, a resolver change).', 'C. Keep "This decade".']),
 'STAR-A9': ('What counts as a "definite past pattern" in a lived or now reading?', ['A. The reader\'s own repeated behaviour or disposition in the span; never an event, a possession, a household member or a third person who must have existed. Add the test to the brief and rewrite the 12 units in N01 to N12. (recommended)', 'B. Rewrite only the five units filed by four or five auditors (N01, N02, N04, N05, N06).', 'C. Keep: Q9 allows definite past patterns.']),
 'STAR-A10': ('Should a guest who visits two of the five years, or two decades running, print twice?', ['A. One row per guest with every year in its label; one Empty Seat chip for two decades. Engine only, no new text. (recommended)', 'B. A second text variant per year unit.', 'C. Keep.']),
}
g = S['groups']; m = S['section_mean']; L = []
A = L.append
A('# Stars · Beta 1 content audit · report (2026-11-30)\n')
A('Section lead\'s consolidation of five sealed reports (`audit/group-SA.md` to `group-SD.md`, `audit/cross.md`) and the derivation check (`derivation/DERIVATION.md`). Nothing in the station, the app content, the engine or any screen was changed. Machine-readable twins: `findings.json`, `scores.json`, `fix-check.json`.\n')
A('## 1 · What was read\n')
A(f"- **Pages:** 121 assembled Stars pages from the live resolver (`resolveStars`), through the new `stars` surface in `ComparativeAnalysis/Prompts/audit/pages.mjs`: 112 readers of 18 to 80 (every Day Master × condition cell at least three times; 56 male, 64 female with the young pages; 36 with no birth hour), 8 readers under sixteen (ruled S8), and T999 with the 18 Hour Gate \"lived\" units that only a reader past 120 reaches. Every one of the 283 station units is on a page; no placeholder line.\n- **State check:** `build-stars-content.mjs --check` in sync (283 units); the humanized handoff gate passes on the live corpus.\n- **Auditors:** four group auditors (30 pages each; SD also read T999) and one cross-reader on the catalogue of 284 distinct units plus fifteen whole pages. One more agent ran the derivation check. Six in all.\n- **Raw findings:** 229 rows (31 MAJOR, 119 MINOR, 79 TWEAK), merged here to **{sum(1 for r in F if r['severity']=='MAJOR')} MAJOR, {sum(1 for r in F if r['severity']=='MINOR')} MINOR, {sum(1 for r in F if r['severity']=='TWEAK')} TWEAK**. Every raw row is assigned to one consolidated row (`raw_ids`).\n")
A('## 2 · Scores\n')
A('There is **no earlier score** for this section: Stars has never had a sealed audit (the R3 planned in the 2026-10-21 section audit was not run).\n')
A('| Group | Pages | A1 | A2 | A3 | A4 | A5 | **B** | C | D |\n|---|---|---|---|---|---|---|---|---|---|')
for k in ['group-SA', 'group-SB', 'group-SC', 'group-SD']:
    v = g[k]['mean']; A(f"| {k[6:]} | {g[k]['pages']} | " + ' | '.join(f"**{v[x]:.2f}**" if x == 'B' else f"{v[x]:.2f}" for x in ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']) + ' |')
A(f"| **Section** | {S['pages_scored']} | " + ' | '.join(f"**{m[x]:.2f}**" for x in ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']) + ' |\n')
A(f"- **Section mean B: {S['section_mean_B']:.2f}** (readers of 18 to 80: {S['mean_B_readers_18_to_80']:.2f}; readers under sixteen: {S['mean_B_readers_under_16']:.2f}). Last score: none.\n- **{len(S['pages_below_4_on_B'])} of 120 pages score below 4 on B** and {len(S['pages_below_4_on_A1'])} below 4 on A1; no page scores 5 on B. The per-page rows are in `scores.json`.\n- The weakest criterion is **C, compound readability ({m['C']:.2f})**: the stock openers and closes (STAR-A4), the repeated Empty Seat note (STAR-A6) and the repeated year rows (STAR-A10). A1 ({m['A1']:.2f}) is held down by the partner stated as fact (STAR-A1), the span phrases (STAR-A3), the biography claims (STAR-A9) and the age-blind year units (STAR-A7).\n- The done bar (every page at least 4 on B and on A1 to A5, no MAJOR open) is not met.\n")
A('## 3 · MAJOR: proposed owner rulings\n')
A('Ten rows, nothing done. Answer in codes (for example "STAR-A1 A"). The recommended option is first.\n')
for r in [r for r in F if r['severity'] == 'MAJOR']:
    q, opts = RULE[r['id']]
    A(f"### {r['id']} · {q}\n")
    A(f"- **Criterion:** {r['criterion']}. **Filed by:** {', '.join(r['auditors'])} ({', '.join(r['raw_ids'])}). **Reach:** {r['page_count']} of 121 pages carry a unit of the kind named. **For:** {r['for']}.")
    if r['quote']: A(f"- **Example:** \"{r['quote']}\"")
    A(f"- **What is wrong:** {r['problem']}")
    A(f"- **Proposed:** {r['fix']}")
    A('- **Options:**'); [A(f"  - {o}") for o in opts]; A('')
A('## 4 · MINOR: proposed rewrites for one polish round\n')
A('The rewrite is the filing auditor\'s text, carried as written. "Gate" says whether the single whole-unit text in the row passes the handoff gate when it stands in the corpus (`check_fixes.mjs`); a dash means the row holds a rule, several texts or more than one unit, and was not machine-checked. "Under" names the MAJOR whose ruling decides the row. Rows filed by the most auditors come first within each block.\n')
A('| id | station key | auditors | pages | quoted words | what is wrong | proposed rewrite | gate | under |\n|---|---|---|---|---|---|---|---|---|')
for r in [r for r in F if r['severity'] == 'MINOR']:
    c = C.get(r['id']); gate = '—' if not c else ('pass' if c['quote_ok'] and not c['gate'] else 'fails: ' + '; '.join(c['gate'])[:120])
    A(f"| {r['id']} | `{esc(key(r))}` | {len(r['auditors'])} ({', '.join(r['auditors'])}) | {r['page_count']} | \"{esc(r['quote'])}\" | {esc(r['problem'])} | {esc(r['fix'])} | {gate} | {r.get('under', '')} |")
A('\n## 5 · TWEAK: exact replacements\n')
A('43 rows. Each was checked by the lead: the quote is verbatim in the station at that key, and the whole-unit replacement passes the handoff gate (budget, sentence count, the laws, no shared five-word run) when it stands in the corpus: **43 of 43 pass** (`fix-check.json`). The replacement is the live text with only the quoted words changed. None is applied.\n')
A('| id | station key | auditors | criterion | quoted words | what is wrong | replacement (whole unit) |\n|---|---|---|---|---|---|---|')
for r in [r for r in F if r['severity'] == 'TWEAK']:
    A(f"| {r['id']} | `{esc(key(r))}` | {len(r['auditors'])} | {esc(r['criterion'])} | \"{esc(r['quote'])}\" | {esc(r['problem'])} | {esc(r['fix_text'])} |")
A(open(HERE + 'report-tail.md', encoding='utf8').read())
open(HERE + 'REPORT.md', 'w', encoding='utf8').write('\n'.join(L) + '\n')
print(len('\n'.join(L)))
