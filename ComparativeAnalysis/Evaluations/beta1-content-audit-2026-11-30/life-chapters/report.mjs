// Writes REPORT.md from findings.json, scores.json and tweaks-dropped.json.   node report.mjs
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const F = JSON.parse(fs.readFileSync(HERE + 'findings.json', 'utf8')); const S = JSON.parse(fs.readFileSync(HERE + 'scores.json', 'utf8')); const D = JSON.parse(fs.readFileSync(HERE + 'tweaks-dropped.json', 'utf8'));
const K = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']; const c = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');
const row = (name, n, m) => `| ${name} | ${n} | ${K.map((k) => (m[k] ?? '').toString()).join(' | ')} |`;
const pg = (f) => (f.pageCount > 8 ? `${f.pageCount} pages (${f.pages.split(', ').slice(0, 5).join(', ')}, …)` : f.pages || 'L999');
const maj = F.filter((f) => f.severity === 'MAJOR'), min = F.filter((f) => f.severity === 'MINOR'), twk = F.filter((f) => f.severity === 'TWEAK');
const cutT = (title, o) => `| ${title} | pages | B | A1 | C |\n|---|---|---|---|---|\n${Object.entries(o).map(([k, v]) => `| ${k} | ${v.pages} | ${v.B} | ${v.A1} | ${v.C} |`).join('\n')}`;
const out = `# Life Chapters · Beta 1 content audit · report (2026-11-30)

Section lead's report for the coordinator. Nothing in the reading content was changed. Records are in this folder: \`AUDITOR_BRIEF.md\`, \`groups/\`, \`audit/\` (the five sealed reports), \`findings.json\`, \`scores.json\`.

## 1 · What was audited

- **Pages:** 111 composed pages (\`pages.mjs --surface chapters\`, through the live resolvers, year 2026, an Advisor reader) and one page of 42 units no sampled chart reaches. The surface as built had 84 pages for readers of 18 to 68 and no reader under 16. Two short tails were appended to its birth list (15 pages for readers of 10 to 15, 12 pages for readers of 71 to 80); pages L001 to L084 are unchanged.
- **Spread:** the ten Day Masters (6 to 16 pages each), Underfueled 56, Overfueled 46, Balanced 9, male 60, female 51, 10 pages with no birth hour, ages 10 to 80.
- **Auditors:** four group auditors (28, 28, 28 and 27 pages, dealt round-robin so each group holds the whole spread; the fourth also read the unreached units) and one cross-reader (the catalogue of 442 distinct units and ten whole pages, one per Day Master). All five were sealed: they saw no earlier score and no other report.
- **Station state:** 484 units; the section gate passes on all of them before the audit.

## 2 · Scores

Mean of the page scores, 1 to 5. B is Pattern parity (4 = equal to The Pattern).

| | pages | ${K.join(' | ')} |
|---|---|${K.map(() => '---').join('|')}|
${row('**This audit, all pages**', S.section.pages, S.section.mean)}
${row('This audit, readers of 16 and over (like for like)', S.section.adults16plus.pages, S.section.adults16plus.mean)}
${row('Last audit (re-audit of 2026-11-14)', S.last.pages, S.last.mean)}
${Object.entries(S.groups).map(([g, v]) => row(g === 'cross' ? 'cross-reader (its ten pages, not in the mean)' : g, v.pages, v.mean)).join('\n')}

- **Mean B: ${S.section.mean.B}** (last: ${S.last.meanB}; first audit, 2026-10-21: ${S.last.first.meanB}). For readers of 16 and over it is ${S.section.adults16plus.mean.B}. The last audit had no page for a reader under 16, so that is the comparable figure.
- A2 (error-free) rose from ${S.last.mean.A2} to ${S.section.mean.A2}, A4 (the reader as protagonist) from ${S.last.mean.A4} to ${S.section.mean.A4}, C from ${S.last.mean.C} to ${S.section.mean.C}. A1 is level at ${S.section.mean.A1}, held down by the under-16 pages (A1 ${S.cuts.byAge['under 16'].A1}).
- **The done line is not met.** ${S.section.pagesBelow4onB} of ${S.section.pages} pages score below 4 on B, and every page is below 4 on at least one of A1 to A5. Pages at 4 on B: ${S.pages.filter((p) => p.B >= 4).map((p) => p.page).join(', ')}. Lowest on B: ${S.pages.filter((p) => p.B <= 2.5).map((p) => `${p.page} (${p.B})`).join(', ')}, all readers under 16.

${cutT('By reader age', S.cuts.byAge)}

${cutT('By condition', S.cuts.byCondition)}

${cutT('By Day Master', S.cuts.byDayMaster)}

Birth hour known ${S.cuts.byHour['hour known'].B}, unknown ${S.cuts.byHour['hour unknown'].B}.

## 3 · Findings in numbers

The five reports filed ${S.findings.rawFiled.MAJOR} MAJOR, ${S.findings.rawFiled.MINOR} MINOR and ${S.findings.rawFiled.TWEAK} TWEAK rows. Merged by pattern and by station key: **${maj.length} MAJOR, ${min.length} MINOR, ${twk.length} TWEAK.** ${min.filter((m) => m.under).length} of the MINORs sit on a unit that a MAJOR row would rebuild (marked in the table); they fall away if that row is ruled A.

## 4 · MAJOR: proposed owner rulings

Nothing is done on these before the owner rules. Recommended option first. Ranked by reader impact.

${maj.map((m) => `### ${m.id} · ${m.question}

- **Criterion:** ${m.criterion}. **Filed by:** ${m.auditors.join(', ')}. **Pages:** ${m.pageCount} of 111 named.
- **Units:** \`${m.key}\`
- **Quoted:** ${m.quote}
- **What is wrong:** ${m.problem}
- **Options:**
${m.options.map((o) => `  - ${o}`).join('\n')}`).join('\n\n')}

## 5 · MINOR: proposed rewrites (one polish round)

One row per station key. The rewrite is the first auditor's; where others proposed a different one it is in \`findings.json\` (\`otherFixes\`). "Under" names the MAJOR row that would rebuild the unit.

| id | criterion | pages | station key | quoted | what is wrong | proposed rewrite | filed by | under |
|---|---|---|---|---|---|---|---|---|
${min.map((m) => `| ${m.id} | ${c(m.criterion)} | ${c(pg(m))} | \`${c(m.key)}\` | ${c(m.quote)} | ${c(m.problem)}${m.note ? ' **Note:** ' + c(m.note) + '.' : ''} | ${c(m.fix)} | ${m.auditors.join(', ')} | ${m.under || ''} |`).join('\n')}

## 6 · TWEAK: exact replacements, checked

Each of these was checked by the lead: the quoted words stand verbatim in the station at that key (\`tpl_chapters.json\`), and the replacement, as a whole unit, passes the section's gate (\`humanized-2026-11-29/life-chapters/batch/gate.mjs\`: the laws, the word band, the sentence count, no shared five-word run). Slots are kept. The coordinator lands them with \`build-chapters-content.mjs --polish\`. Landing lines are shared with Your Almanac.

| id | station key | pages | what is wrong | old | new | filed by |
|---|---|---|---|---|---|---|
${twk.map((t) => `| ${t.id} | \`${c(t.key)}\` | ${c(pg(t))} | ${c(t.problem)} | ${c(t.old)} | ${c(t.fix)} | ${t.auditors.join(', ')} |`).join('\n')}

**Filed as TWEAK and not kept as one (${D.length} rows):**

${D.map((d) => `- ${d.ids.join(', ')} · \`${d.key}\` → ${d.to}. ${d.why || 'A second replacement for a key already in the table.'}`).join('\n')}

The gate was run on one unit at a time, so its ", and you" budget (a share of a batch) reads a single unit with that joint as over the cap. Two rows (G1-013, G2-049) failed on that alone; G1-013's key has another replacement that passes, and G2-049 went to MINOR.

## 7 · Systemic patterns

1. **The page does not know the reader's age outside the chapter lines** (LC-B1, LC-B8). Under 16: 15 of 15 pages show adult decade, domain, favours and landing text. A lived decade from 11 to 15 reads as a working life. The favours chips and the year lines have no late form, so a reader of 80 is told people are learning to trust their word (LC-m rows on \`year.need\`, \`favours.decade.Growth.grow\`). MAJOR.
2. **The "You" spine turned energies into events and results** (LC-B2, LC-B4). Landings state a move, a job left, a contract; welcome lines state a payoff. This is the humanized batch's main side effect, and it runs against Pillar 3. MAJOR.
3. **A partner stated as fact in lived and now Home lines** (LC-B3): 15 of 20 keys. MAJOR.
4. **One frame per kind** (LC-B5, LC-B7, LC-B11). "This chapter" as the subject of nine manual lines; "a whole year" and "a second year running" on every year pair; "you meet {el} as" on 62 of 101 decade keys; "than your chart can use" up to five times a page; one carry noun per function ("hands", "an hour") up to nine times a page. C is the lowest criterion (${S.section.mean.C}). MAJOR.
5. **The ground lines** (LC-B6): all 20 fail the humanized tests on every page. MAJOR.
6. **A ground or landing line repeated on one page** (known, open item 3; not filed). **${S.repeatedLine.pagesWithARepeatedKey} of ${S.repeatedLine.ofPages} pages** carry the same UNDERNEATH or YEAR · LANDS key more than once: ${S.repeatedLine.groundKeyPages} pages a ground key, ${S.repeatedLine.landingKeyPages} pages a landing key. The four auditors counted 11, 15, 9 and 8 pages (43), and the lead's mechanical count over \`pages.json\` gives the same 43. Eleven ground keys and three landing keys repeat (\`frame.month\`, \`frame.year\`, \`frame.year.late\`). The cross-reader's estimate is 32 keys that need a \`.b\` (the 20 ground keys and the frame and punish landings), not 56. Reader harm was shown on two pages only: L094, where a reader of 12 meets one sentence three times, and L049, where the repeated line is the "shape of the Earth" one.
7. **What holds.** The function printed on every chapter, decade and year follows the 生克 relation to the Day Master on all 111 pages (the lead's mechanical check; no auditor found a wrong one). Child lines appear only on decades that start at 10 or younger, late lines only from 55. The four chapters read as themselves under every function. The \`.late\` landing set is the model the auditors point to. The known chip openers ("In Career,", "In Love,") and the decade labels drew no finding of reader harm.

**Do the ten Day Masters read as ten different people?** The cross-reader's answer: the pages differ by which function sits at which gate and in which direction, and that does give ten different lives on the ten pages read. They are alike in frame: the same year pair openers, the same release clause, the same ground lines. Mean B by Day Master runs from ${Math.min(...Object.values(S.cuts.byDayMaster).map((v) => v.B))} to ${Math.max(...Object.values(S.cuts.byDayMaster).map((v) => v.B))}, with no Day Master standing apart.

## 8 · The best and the worst lines

**Best** (each named by at least one auditor; the first by three):
- \`ENERGY mind · chapter.hour.grow.now\`: "You give good advice now because you finally take your own."
- \`ENERGY body · chapter.hour.release.now\`: "Each time you yield a piece of the work to younger hands, you find that a lighter grip holds more."
- \`ENERGY action · decade.grow.lived.a\`: "You learned to handle money, and it stayed handled."
- \`ENERGY expression · chapter.hour.release.now\`: "You leave a night between a thought and its saying, and your words carry further when there are fewer of them."
- \`ENERGY action · chapter.hour.grow.now\`: "You stay busy by choice, which is a different thing from being kept busy."
- \`ENERGY order · decade.release.late.coming.b\`: "You set it down each evening with someone close who wants you and not your name."

**Worst:**
- \`ENERGY action · decade.release.now\` on a reader of 11 to 15 (named by four auditors): "This decade you live with Water, more Action than your chart can use, with money to manage and a household that leans on it."
- \`TEMPLATED tpl_chapters · ground.matches.release.lived\`: "You learned the shape of the Earth by heart, since the Earth below it pulled one way from top to bottom."
- \`TEMPLATED tpl_almanac · land.year.clash.year\`: "You bend old arrangements this year as plans or an address change among your older relatives, one conversation at a time."
- \`TEMPLATED tpl_almanac · land.year.clash.month\`: "You leave a role or a team you have outgrown this year, by your choice or by theirs, and take everything you learned there with you."
- \`ENERGY mind · chapter.day.grow.lived\`: "you lived on Earth, the energy of Mind … A partner looked after you".
- \`ENERGY expression · year.even.b\`: "You keep your voice and your appetites where last year left them, and the making you do fits your hours."

## 9 · For other sections, and what needs the engine, money or legal

**Engine and resolver code (not content; none of it was changed):**
- **E1 · No current decade for a reader of 76 or over.** \`DEC_MAX = 75\` in \`domainsResolve.js\` (Domains-owned, shared) drops a decade that starts after 75, while the CLAIM line still names it ("in an Earth decade"). Seen on L100 (80), L103 (80) and L106 (77): no "Now" decade, no underneath line, no favours. Confirmed by the lead in the code. Three auditors.
- **E2 · A frame landing attributed to the gate that holds the year's own branch.** "Joins your Year Gate" (or Month Gate) is printed where the year's branch equals that gate's branch and the half-frame partner sits at another gate: L004, L010, L013, L032, L038, L082, L094, L096, L098, L101. The reader is told about older relatives when the bond is at work or at home. The auditors inferred the branches from the birth dates; the lead did not verify this. Three auditors.
- **E3 · A pair that both binds and punishes (巳申, 合中带刑) always prints "Grinds against".** 2028 on about 16 pages. Which reading leads is a ruling for the engine owner (三命通会 "论刑").
- **E4 · Balanced pages.** All nine print every energy as "grow" in chapters and decades and "even" or "core_even" in years, so one element has two states on one page and the page carries no cost at all (mean B ${S.cuts.byCondition.Balanced.B}). The six "even" year lines say only that nothing changes (LC-m rows on \`year.even\`).
- **E5 · Printed directions against the 扶抑 rule:** L032 and L098 (Expression as release on an Overfueled chart), L064 (Mind as release on an Underfueled chart). Each page is consistent with itself. For the engine owner to confirm as intended.
- **E6 · Which energy reads as "need"** (M8): on L055, L079 and L099 "need" goes to an element that stands in the gates while a welcomed element in none of the eight places reads "grow". Hidden stems may explain it.
- **E7 · Age.** \`readerAge\` is the year difference, so November births are a year older on the page for most of 2026 (known, STATE.md §2).
- **E8 · A reader in a closed Late Chapter** (no birth hour, 48 or over: L055, L062, L111) has no chapter line, no domain lines and no manual for their present. The closed-gate note is not in the audit pages, so it is unaudited.
- **Domain choice** gives Career and Wealth to the Early Chapter of a reader under 16; this is the code half of LC-B1.

**Your Almanac:** the year and landing lines are shared, so LC-B2, LC-B4, the year-frame part of LC-B7, LC-B10 and the three landing TWEAKs change its Year page too. Under-18 landings would need the Almanac to pass the reader's age, as it does for \`.late\`.

**Layout (design director):** an Underfueled reader can see six heavy years in a row (L049, L052, L064, L069, L076, L101); the shorter page (N5 A) should consider how that run is shown. Open item 4 (a favours chip repeating a coming chapter's domain) was seen again on L015.

**Domains:** the Body lines in the Health domain ("hard exercise instead of sitting still") sit at the edge of Pillar 3's guardrail that Body is never health advice; three late Body decade lines read Body as physical fitness (LC-m rows on \`body · decade.grow.late.*\`).

**Legal and product:** LC-B1 option B (whether readers under 16, or under 18, see this page at all) is a legal and product question, not only a content one. \`action · chapter_domain.Wealth.grow\` reads as investment advice with a promised return (inside LC-B4). **Money:** nothing.

## 10 · What was not done or not verified

- The sealed auditors were run as headless Claude Code processes (\`claude -p\`, read-only tools and a write rule for their own report), because this session had no subagent tool. They read and wrote nothing else.
- The pages were built with \`hourUnknown\` for every ninth chart; the closed-gate note and the free and Seeker views were not audited.
- E2, E3, E5 and E6 rest on the auditors' reading; the lead verified E1 only.
- The decade's branch is not in the AUDIT DATA line, so the DECADE · UNDERNEATH relations were not checked by the auditors.
- MINOR rewrites were not run through the gate; only the TWEAKs were.
- 42 units are reached by no sampled chart; they were read raw by one auditor and the cross-reader, not on a page.
`;
fs.writeFileSync(HERE + 'REPORT.md', out); console.log(out.length, 'chars');
