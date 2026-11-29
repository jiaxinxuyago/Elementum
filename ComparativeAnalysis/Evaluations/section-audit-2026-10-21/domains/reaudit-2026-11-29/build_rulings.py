# The re-audit's MAJOR findings as one ruling page (AU-1 to AU-16), recommended option first. python3 build_rulings.py
# Sources: audit/*.md (43 MAJOR rows, plus BA-006 and the SA note on the locked deflines). The TWEAKs are landed
# (tweaks.json, tweaks-cross.json); the 281 MINORs ride with the batch each ruling opens (PM_04 D2).
import html, json, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
R4 = os.path.abspath(HERE + '../../../../Handoffs/2026-10-17-domains/r4-doubtful-2026-11-29/style.html')
A = [
 dict(t='The strength the rules read', src='BA-002, BB-02, DB-004, DC-002 (and BC-010)', what='The structure-state and pairing rules read the engine\'s raw strength word, which is "moderate" on about one chart in eight, while the page tells the reader Underfueled or Overfueled. On those charts the Blueprint and the Domains PATTERN print pairings or states that contradict the band beside them (B064: "promotion comes on your record" next to "the credit goes elsewhere"). The seat card adds pairing readings with no strength condition at all.',
      a='Every state and pairing rule reads the band the reader sees, and the seat card uses the same conditions. Engine change, tested on the golden charts.', b='Only the pairing rule reads the band; the states stay.', rec='A'),
 dict(t='A past beat that repeats "How you are"', src='DA-01, DB-002, DC-004, DD-02', what='When the reader has reached the lead seat\'s gate, its lived beat retells the How you are habit in the same nouns, on about half the Domains pages. R10 asks the lived beat for what those years built.',
      a='Extend R10: a lived or past beat says what those years built, a second idea, with a page check on shared content words; rewrite the units the check catches.', b='Rewrite only the strong pairs the auditors listed (about 30).', rec='A'),
 dict(t='Partners, marriage and children stated as fact', src='DB-001, DE-002, SB-01, SB-02, CR-002', what='The seat readings state marriage, vows, a ring or in-laws as the reader\'s fact on all ten Day seats (30 units), and children, grandchildren or heirs at the Hour Gate (about 25). The Domains past beats for readers over 48 count several partners and their endings ("the partners who leaned on you faded within a season"). Three Day Gate lines assume a partner and a shared home from 35.',
      a='Extend R12 and Q10 to every Day and Hour unit on all three surfaces: "a partner", singular, with no count and no ending; "the people after you"; no marriage, vows, in-laws, children or grandchildren stated as fact.', b='The seat readings only; the Domains lines stay.', rec='A'),
 dict(t='The Late Chapter read as an ending', src='CR-001, SB-03', what='About 49 seat-reading units talk about estates, heirs, wills, grief or how long the reader lives ("after you are gone", "grieve it fully when it ends", "your run ends early"), shown to readers from 18. The Domains lines for the same seats never do.',
      a='Q11 extends to the seat readings: no death, estate, inheritance, grief or lifespan framing; the Late Chapter is what the reader does and makes. Rewrite the units.', b='Remove only the explicit death phrases.', rec='A'),
 dict(t='The decade lines', src='DD-01, DC-001', what='100 of the 117 decade lines open on the theme ("Learning comes easily…", "Setbacks arrive…") with the reader not the subject; the humanized pass did not cover them. And a lived Career decade spent mostly before 18 still reads as adult work (27 lines across the sections).',
      a='The humanized rules extend to the decade lines (the reader as subject), and a decade lived mostly before 16 takes a school-age version or is not shown on Career, Wealth and Love.', b='The subject rewrite only.', rec='A'),
 dict(t='The Blueprint\'s season-need lines', src='BA-004, BB-01, BC-002 (and item 12 for the design pass)', what='The 30 lines name each stem\'s role in system words and say the season lacks that element, which is false on about one page in six, where the birth month is that element\'s own. On Underfueled charts they hand out strength the reader does not have.',
      a='Rebuild as one line per state (shown, rooted, hidden) that says what the reader does with that support, and never claims the season lacks an element the month itself holds.', b='Fix only the false "lacks" claims; the design pass judges the rest.', rec='A'),
 dict(t='The structure notes by classical path', src='BA-001, BC-001', what='Each structure has one "cured" or "formed" note, but the engine reaches it by opposite classical paths. On every Steward and Sage page in one group the note describes the other path (a weak Steward carried by support reads as robbers held off; a strong Sage drained by output reads as leaning on support).',
      a='Key the notes by path (子平真诠), with a note per path. Engine and content.', b='One wording per structure that holds for both paths.', rec='A'),
 dict(t='The no-hour missing lines', src='BA-003, BB-04, BC-003, CR-004', what='When the birth hour is unknown, each missing-character line repeats the Hour Gate caveat its label already prints, three to six times a page, and ties a habit to the unknown hour ("Until that hour is known, you race nobody for the prize").',
      a='The caveat stays in the label; the line under it is the plain missing line.', b='Rewrite the ten lines so they do not tie a trait to the unknown hour.', rec='A'),
 dict(t='Repeated frames on one page', src='DA-02, DC-003, SB-02, cross-reader', what='Some frames repeat across a page: "come out of … more … than you went in" (12 units), two Early Chapter beats on one "first home" and "older relative" frame (14 pages), the Hour seats\' seven-word list "children or younger relatives or someone you train" (19 of 20), the Artisan\'s food words in 92 of 160 units.',
      a='Extend R16 to these frames with page checks, and rewrite.', b='Rewrite without a new check.', rec='A'),
 dict(t='A Seeker reader loses the gap row', src='DE-001', what='The By position view drops the gap row whenever a decade runs in the reader\'s current gate, but that decade line shows only on the Advisor tab. On those pages a Seeker reader reads nothing about the chapter they are living in.',
      a='Show the gap row unless the reader\'s tier shows the decade line that replaces it. Code only; the line already exists.', b='Leave the view as it is.', rec='A'),
 dict(t='Contradictions the page composer makes', src='CR-003, DB-003', what='A seat\'s upbeat forward beat can sit beside the same character\'s heavy decade for the same years (8 contradictory pairs on 15 pages), and two seats in one gate each write their own past for the same money (D075: savings "grew every year" beside "your reserve thin").',
      a='The composer joins them: one paragraph when two seats share a gate, and the seat beat bows to a heavy decade in the same years. Code plus a few bridge lines.', b='Bridge lines only.', rec='A'),
 dict(t='The seat readings\' second pass', src='SA-001 to SA-006, SB-04, SB-05', what='The seat card says its headline claim two to four times; 63 units outside the turn lines close on "do X, because Y", so the card reads as a coach; seven teasers forecast with the world as subject; the Rival\'s money lines tell the Horizon\'s story; Month seats narrate a finished career to an 18-year-old; and the voice laws are unchecked on these fields (commas, American spelling, hedges, "his", medical words).',
      a='One claim per field, advice only in the turn lines, teasers say what the reader does, the Rival and the Horizon kept apart, Month seats written for a reader in their twenties; a seat gate in npm run check for the voice laws.', b='The seat gate and the mechanical fixes only.', rec='A'),
 dict(t='Bond lines for gates not yet reached', src='BA-005, BB-03, BC-004', what='Bond lines touching the Day or Hour Gate tell readers of 19 to 34 how they raise children and run a home, as present fact; six forward bond lines still forecast an event, which DOM-P2 ruled out for the Domains lines.',
      a='Every bond line touching the Day or Hour Gate gets lived and coming versions (as R3 did for seven), and DOM-P2 extends to the forward bond lines.', b='DOM-P2 for the forward lines only.', rec='A'),
 dict(t='When the season warns against the structure\'s own element', src='BA-007', what='On about one Blueprint page in six, the season\'s avoid list holds the very element the structure is built on, and nothing on the page joins the two statements.',
      a='A bridge line for those pages, under I1 A: the structure is what you are built on, the season says when it is too much.', b='Leave the two statements apart.', rec='A'),
 dict(t='The "why" templates (your wording, T1 A)', src='BA-006', what='The structure\'s WHY line ("the {god} who holds your strongest seat also shows on {count} of your stems") uses system words. You approved its wording under T1 A, and the Blueprint is a decoding page whose labels explain the terms, so the auditor listed it for you rather than rewriting it.',
      a='Keep it: the page decodes the chart, and the line explains the rule it names.', b='Rewrite in plain words ("the month you were born in holds…"), keeping the rule.', rec='A'),
 dict(t='The locked deflines (2026-08-19)', src='SA (listed for you, not filed)', what='All 70 deflines use the "X: Y" form with system words ("The Twin stands at your Year Gate, in plain view: your family raised you to stand on your own"), which fails checklist tests 3 and 5. They are locked, so nothing changed.',
      a='Keep the naming and split the colon into two whole sentences ("The Twin stands at your Year Gate, in plain view. Your family raised you to stand on your own.").', b='Rewrite plainly with no system word; the card label names the seat.', c='Keep them as locked.', rec='A'),
]
for i, x in enumerate(A, 1): x['code'] = f'AU-{i}'
json.dump(A, open(HERE + 'rulings.json', 'w'), ensure_ascii=False, indent=1)
def opt(v, t, rec): return (f'<button type="button" class="opt" aria-pressed="{str(v == rec).lower()}" data-v="{v}"><span class="l">{v}</span><span class="t">{html.escape(t)}{"<span class=rec>Recommended</span>" if v == rec else ""}</span></button>')
def card(x):
    o = [('A', x['a']), ('B', x['b']), ('C', x.get('c', 'Leave it as it is.'))]
    return (f'<section class="card" aria-label="{x["code"]}"><div class="code"><b>{x["code"]}</b><span>{html.escape(x["t"])}</span></div>'
            f'<p class="q">{html.escape(x["what"])}</p><div class="opts" data-code="{x["code"]}">{"".join(opt(v, t, x["rec"]) for v, t in o)}</div>'
            f'<p class="note">Findings: {html.escape(x["src"])}</p></section>')
style = open(R4, encoding='utf8').read()
init = ', '.join(f"'{x['code']}': '{x['rec']}'" for x in A)
page = f'''<title>Re-audit Rulings</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=EB+Garamond:wght@400;500;600&display=swap">
{style}
<div class="wrap">
<header><span class="ey">Elementum · Domains, the Blueprint, the seat readings · 29 November</span><h1>Sixteen rulings from the re-audit</h1>
<p class="lede">Eleven sealed auditors read 470 pages as readers see them: the Domains pages, the Blueprint and, for the first time, the seat readings. Mean B: Domains 3.44 (3.23 in October), the Blueprint 2.84 (2.68), the seat readings 3.33. The 248 small fixes are already live. These sixteen need you: each changes a rule, the engine or text you ruled. The MINOR findings (281) ride with the batch each ruling opens.</p></header>
{"".join(card(x) for x in A)}
<p class="note">Reports: <code>ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/audit/</code>. Accuracy held: all 120 season readings match 穷通宝鉴 and the eleven structure readings fit their 格.</p>
</div>
<div class="bar"><div class="in"><output id="ans"></output><button type="button" id="copy">Copy</button></div></div>
<script>
(function () {{
  var sel = {{ {init} }}, order = Object.keys(sel);
  function upd() {{ document.getElementById('ans').textContent = order.map(function (k) {{ return k + ' ' + sel[k]; }}).join(', '); }}
  document.querySelectorAll('.opts').forEach(function (g) {{
    g.addEventListener('click', function (e) {{ var b = e.target.closest('.opt'); if (!b) return;
      g.querySelectorAll('.opt').forEach(function (x) {{ x.setAttribute('aria-pressed', String(x === b)); }});
      sel[g.dataset.code] = b.dataset.v; upd(); }});
  }});
  upd();
  document.getElementById('copy').addEventListener('click', function () {{
    var t = document.getElementById('ans').textContent, btn = this;
    function done() {{ btn.textContent = 'Copied'; setTimeout(function () {{ btn.textContent = 'Copy'; }}, 1500); }}
    function pick() {{ var r = document.createRange(); r.selectNodeContents(document.getElementById('ans')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected'; }}
    try {{ navigator.clipboard.writeText(t).then(done, pick); }} catch (e) {{ pick(); }}
  }});
}})();
</script>
'''
open(HERE + 'REAUDIT_RULINGS.html', 'w', encoding='utf8').write(page)
print(len(A), 'rulings')
