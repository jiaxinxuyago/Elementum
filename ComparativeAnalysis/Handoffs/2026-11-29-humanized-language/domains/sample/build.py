# The Domains humanized-language sample page (owner H1 A, H2 A; checklist step 3). python3 build.py
import json, html, difflib, re, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ST = os.path.abspath(HERE + '../../../../../Reading/Database/templates/by_axis/json') + '/'
S = json.load(open(HERE + 'sample.json'))
units = json.load(open(ST + 'TEMPLATED/tpl_depth.json', encoding='utf8'))['candidates']['units']
def current(key):
    if key.startswith('SEASON'): return units[key]
    m = re.match(r'POSITION (\w+) · ([\w.]+)$', key); c = json.load(open(ST + f'POSITION/{m.group(1)}.json', encoding='utf8'))['candidates']
    for k in m.group(2).split('.'): c = c[k]
    return c
def term(key):
    m = re.match(r'POSITION (\w+) · ([\w.]+)$', key)
    if not m: return 'Blueprint · your season (' + key.split(' ')[1] + ')'
    c = json.load(open(ST + f'POSITION/{m.group(1)}.json', encoding='utf8'))['candidates']
    f = {'turn_catalyst': 'when it runs low', 'turn_friction': 'when it runs high', 'shadow_line': 'shadow line', 'health_line': 'health line', 'relations': 'the people', 'teaser': 'teaser'}.get(m.group(2), m.group(2).replace('domain_readings.', '') + ' reading')
    return f"{c.get('term', m.group(1))} · {f}"
for i, s in enumerate(S, 1): s['code'] = f'L{i}'; s['before'] = current(s['key']); s['label'] = term(s['key'])
json.dump(S, open(HERE + 'sample_items.json', 'w'), ensure_ascii=False, indent=1)
def diff(a, b):
    ta, tb = re.findall(r'\S+|\s+', a), re.findall(r'\S+|\s+', b); A = []; B = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ta, tb, autojunk=False).get_opcodes():
        x, y = html.escape(''.join(ta[i1:i2])), html.escape(''.join(tb[j1:j2]))
        if op == 'equal': A.append(x); B.append(y)
        else:
            A.append(f'<del>{x}</del>' if x.strip() else x); B.append(f'<ins>{y}</ins>' if y.strip() else y)
    return ''.join(A), ''.join(B)
RULES = [
 ('H1', 'The seat turn lines', 140, 'Two plain sentences: what you do when this side of you runs low or high, then one thing to try. The opening changes by character, one picture at most, 30 words.', 'Keep the "Run thin, the …" opening and only mend the colon fragments.'),
 ('H2', 'The shadow and health lines', 140, 'One or two whole sentences with you as the subject. Health lines stay non-medical and drop claims about how long you live ("the constitution carries you far past the tables").', 'Only mend the colon fragments.'),
 ('H3', 'The relations lines', 70, 'Name the people plainly (your partner, your father\'s side of the family, the mentors at work) instead of "this seat\'s people" and "the father-line".', 'Keep the opening phrase and fix the rest.'),
 ('H4', 'The seat domain readings and teasers', 205, 'Whole sentences in which you act, one picture kept, and a forecast turned into how you use it ("Midlife pays your courage" becomes "Your courage pays best once your money is your own to steer").', 'Only mend the colon fragments.'),
 ('H5', 'The Blueprint season readings', 69, 'Open on you ("You were born in midwinter …") and say the season\'s needs as what you need. The classical picture stays as the one image.', 'Leave them opening on the season.'),
 ('H6', 'The rest of Domains and the Blueprint', 100, 'Most of these pass on a second read: "bond" there means a relationship, and the Blueprint explains its chart words in the same sentence (the coordinator\'s decoding-page rule). Rewrite only the lines that truly fail, in the same batch.', 'Rewrite every flagged line.'),
]
def opts(code, a, b):
    return (f'<div class="opts" data-code="{code}"><button type="button" class="opt" aria-pressed="true" data-v="A"><span class="l">A</span><span class="t">{html.escape(a)}<span class="rec">Recommended</span></span></button>'
            f'<button type="button" class="opt" aria-pressed="false" data-v="B"><span class="l">B</span><span class="t">{html.escape(b)}</span></button>'
            f'<button type="button" class="opt" aria-pressed="false" data-v="C"><span class="l">C</span><span class="t">Leave these lines as they are.</span></button></div>')
cards = ''.join(f'<section class="card"><div class="code"><b>DOM-{c}</b><span>{n} lines · {html.escape(t)}</span></div>{opts("DOM-" + c, a, b)}'
                + ''.join(f'<article class="pair"><p class="lab">{s["code"]} · {html.escape(s["label"])}</p><p class="bef"><span class="tag">Now</span>{diff(s["before"], s["after"])[0]}</p><p class="aft"><span class="tag">After</span>{diff(s["before"], s["after"])[1]}</p></article>' for s in S if s['rule'] == c)
                + '</section>' for c, t, n, a, b in RULES)
style = open(HERE + '../../../2026-10-17-domains/rulings-2026-11-29/DOM_OPEN_RULINGS.html').read().split('<style>')[1].split('</style>')[0]
page = f'''<title>Domains Language Sample</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=EB+Garamond:wght@400;500;600&display=swap">
<style>{style}
.card .pair:first-of-type {{ margin-top: 4px; }}
.lines {{ background:var(--card); border:1px solid var(--edge); border-radius:12px; padding:14px 18px; }}
</style>
<div class="wrap">
<header><span class="ey">Elementum · Domains · the language pass · 29 November</span><h1>Nineteen lines, read the way a friend would say them</h1>
<p class="lede">Your ruling (H1 A, H2 A): each line keeps its meaning and its one best picture, and is rewritten around what you do. Of the 2,022 lines shown in Domains, the Energy Blueprint and the seat readings on the element pages, 737 fail the checklist, 561 of them in the seat readings. Each code below is a rule for a whole group, shown on real lines from it. Nothing ships until you rule.</p></header>
{cards}
<section class="lines"><div class="code"><b>DOM-L1–L19</b><span>the lines above</span></div>
<div class="opts" data-code="DOM-L"><button type="button" class="opt" aria-pressed="true" data-v="A"><span class="l">A</span><span class="t">Ship these nineteen as shown, with the batch.<span class="rec">Recommended</span></span></button>
<button type="button" class="opt" aria-pressed="false" data-v="B"><span class="l">B</span><span class="t">Redo the ones I name (reply with their codes).</span></button></div></section>
<p class="note">After your ruling, the batch goes through the station with the old text kept, then the voice audit, the station and code checks, the coverage sweep and the build. Locked lines (the seat names and their one-line definitions) stay as they are.</p>
</div>
<div class="bar"><div class="in"><output id="ans"></output><button type="button" id="copy">Copy</button></div></div>
<script>
(function () {{
  var order = ['DOM-H1','DOM-H2','DOM-H3','DOM-H4','DOM-H5','DOM-H6','DOM-L'], sel = {{}};
  order.forEach(function (c) {{ sel[c] = 'A'; }});
  function upd() {{ document.getElementById('ans').textContent = order.map(function (c) {{ return (c === 'DOM-L' ? 'DOM-L1–L19' : c) + ' ' + sel[c]; }}).join(', '); }}
  document.querySelectorAll('.opts').forEach(function (g) {{
    g.addEventListener('click', function (e) {{ var b = e.target.closest('.opt'); if (!b) return;
      g.querySelectorAll('.opt').forEach(function (x) {{ x.setAttribute('aria-pressed', String(x === b)); }}); sel[g.dataset.code] = b.dataset.v; upd(); }}); }});
  document.getElementById('copy').addEventListener('click', function () {{
    var t = document.getElementById('ans').textContent, btn = this;
    function done() {{ btn.textContent = 'Copied'; setTimeout(function () {{ btn.textContent = 'Copy'; }}, 1500); }}
    function selc() {{ var r = document.createRange(); r.selectNodeContents(document.getElementById('ans')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected'; }}
    try {{ navigator.clipboard.writeText(t).then(done, selc); }} catch (e) {{ selc(); }} }});
  upd();
}})();
</script>
'''
open(HERE + 'DOM_LANGUAGE_SAMPLE.html', 'w').write(page)
print(len(S), 'lines,', len(RULES), 'rules')
