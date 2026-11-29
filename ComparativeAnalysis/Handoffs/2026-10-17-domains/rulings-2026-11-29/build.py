# The Domains open rulings page (2026-11-29): DOM-P2 and the DOM-FW2 "luck" lines, before and after.
# python3 build.py  (reads the scratch drafts of this round, writes DOM_OPEN_RULINGS.html and items.json beside it)
import json, html, difflib, re, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../') + '/'
ST = ROOT + 'Reading/Database/templates/by_axis/json/'
S = sys.argv[1] if len(sys.argv) > 1 else HERE
L = json.load(open(S + 'p2_lines.json')); D = json.load(open(S + 'p2_drafts.json'))
def term(pid): return json.load(open(ST + 'POSITION/' + pid + '.json', encoding='utf8'))['candidates'].get('term', pid)
items = []
for i, o in enumerate(L):
    k = str(i)
    if k not in D: continue
    if o['file'].startswith('POSITION'):
        pid = o['file'][9:-5]; dom = o['path'].split('.')[1]
        items.append({'group': 'ahead', 'label': f"{term(pid)} · {dom}", 'key': o['key'], 'file': o['file'], 'path': o['path'], 'before': o['text'], 'after': D[k]})
    elif 'domain_gaps' in o['path']:
        items.append({'group': 'gap', 'label': f"No Late Chapter seat · {o['path'].split('.')[1]}", 'key': o['key'], 'file': o['file'], 'path': o['path'], 'before': o['text'], 'after': D[k]})
    else:
        items.append({'group': 'depth', 'label': 'Blueprint bond · Year and Hour Gates' if 'bond' in o['key'] else 'Steward at the Hour Gate · chapter line', 'key': o['key'], 'file': o['file'], 'path': o['path'], 'before': o['text'], 'after': D[k]})
READ = [('zhengcai_hour_stem', 'after your late forties.', 'in your Late Chapter.'),
        ('pianyin_hour_stem', 'your strongest ideas and your most valued work come after your late forties.', 'you do your strongest thinking and your most valued work in your Late Chapter.'),
        ('pianyin_hour_branch', 'Past your late forties your days gather around', 'In your Late Chapter you gather your days around')]
for pid, a, b in READ:
    t = json.load(open(ST + 'POSITION/' + pid + '.json', encoding='utf8'))['candidates']['reading']
    assert t.count(a) == 1
    items.append({'group': 'reading', 'label': f"{term(pid)} · position reading", 'key': f'POSITION {pid} · reading', 'file': f'POSITION/{pid}.json', 'path': 'reading', 'before': t, 'after': t.replace(a, b)})
LUCK = [('shishen_year_stem', 'turn_catalyst', 'Your luck circulates only when you do.', 'Openings reach you only when you go out to meet them.'),
        ('shishen_year_branch', 'turn_catalyst', 'Your luck refills through the body first.', 'Your energy refills through the body first.'),
        ('shangguan_year_stem', 'teaser', 'and your luck improves every year you pick your own stage.', 'and you do better every year you pick your own stage.'),
        ('piancai_year_stem', 'turn_catalyst', 'Your luck commutes.', 'Your openings come to you on the move.'),
        ('piancai_year_branch', 'teaser', 'Your luck travels: opportunity favors you farther from home than comfort likes.', 'Your openings travel: you find more of them farther from home than comfort likes.'),
        ('pianyin_month_stem', 'teaser', 'Career luck favors your niche over any ladder.', 'Build your career in your niche rather than up a ladder.'),
        ('pianyin_month_branch', 'teaser', 'that is exactly where your career luck lives.', 'that is exactly where your career is made.')]
FIELD = {'turn_catalyst': 'catalyst line', 'teaser': 'teaser'}
for pid, f, a, b in LUCK:
    t = json.load(open(ST + 'POSITION/' + pid + '.json', encoding='utf8'))['candidates'][f]
    assert t.count(a) == 1, (pid, f)
    items.append({'group': 'luck', 'label': f"{term(pid)} · {FIELD[f]}", 'key': f'POSITION {pid} · {f}', 'file': f'POSITION/{pid}.json', 'path': f, 'before': t, 'after': t.replace(a, b)})
json.dump(items, open(HERE + 'items.json', 'w'), ensure_ascii=False, indent=1)

def diff(a, b):
    ta, tb = re.findall(r'\S+|\s+', a), re.findall(r'\S+|\s+', b)
    sm = difflib.SequenceMatcher(None, ta, tb, autojunk=False); A = []; B = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        x, y = html.escape(''.join(ta[i1:i2])), html.escape(''.join(tb[j1:j2]))
        if op == 'equal': A.append(x); B.append(y)
        else:
            if x.strip(): A.append(f'<del>{x}</del>')
            elif x: A.append(x)
            if y.strip(): B.append(f'<ins>{y}</ins>')
            elif y: B.append(y)
    return ''.join(A), ''.join(B)
def block(it):
    a, b = diff(it['before'], it['after'])
    return f'<article class="pair"><p class="lab">{html.escape(it["label"])}</p><p class="bef"><span class="tag">Now</span>{a}</p><p class="aft"><span class="tag">After</span>{b}</p></article>'
G = {g: [x for x in items if x['group'] == g] for g in ['ahead', 'gap', 'reading', 'depth', 'luck']}
p2n = len(G['ahead']) + len(G['gap']) + len(G['reading']) + len(G['depth'])
def section(title, note, lst, open_=False):
    return f'<details class="grp"{" open" if open_ else ""}><summary><span>{title}</span><span class="n">{len(lst)}</span></summary><p class="note">{note}</p>{"".join(block(x) for x in lst)}</details>'
page = f'''<title>Domains Open Rulings</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=EB+Garamond:wght@400;500;600&display=swap">
<style>
/* Layout: a single phone column, two decision cards on top, the before-and-after lines below in folding groups. */
:root {{ --silk:#F1E9D6; --card:#F8F2E4; --edge:#DCCFB2; --hair:#CDBE9E; --ink:#2B2722; --soft:#4A433B; --light:#7A7267; --seal:#A04030; --delbg:#F2D9D1; --insbg:#DCE6D3; --ins:#3F5E36;
  --display:'Cormorant Garamond','Iowan Old Style',Georgia,serif; --body:'EB Garamond','Iowan Old Style',Georgia,serif; }}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{ --silk:#1C1915; --card:#26221D; --edge:#3B352C; --hair:#4C4437; --ink:#EDE5D6; --soft:#CFC6B6; --light:#9C9384; --seal:#E08A72; --delbg:#4A2A22; --insbg:#2C3A27; --ins:#B5D3A8; color-scheme:dark; }} }}
:root[data-theme="dark"] {{ --silk:#1C1915; --card:#26221D; --edge:#3B352C; --hair:#4C4437; --ink:#EDE5D6; --soft:#CFC6B6; --light:#9C9384; --seal:#E08A72; --delbg:#4A2A22; --insbg:#2C3A27; --ins:#B5D3A8; color-scheme:dark; }}
*,*::before,*::after {{ box-sizing:border-box; font-style:normal; }}
body {{ background:var(--silk); color:var(--ink); font-family:var(--body); font-size:17px; line-height:1.5; padding-left:max(16px,env(safe-area-inset-left,0px)); padding-right:max(16px,env(safe-area-inset-right,0px)); padding-block:24px 120px; }}
.wrap {{ max-width:680px; margin:0 auto; display:flex; flex-direction:column; gap:18px; }}
.ey {{ font-size:12px; letter-spacing:2px; text-transform:uppercase; color:var(--seal); }}
h1 {{ font-family:var(--display); font-weight:600; font-size:clamp(30px,7vw,40px); line-height:1.05; margin:4px 0 6px; text-wrap:balance; }}
.lede {{ margin:0; color:var(--soft); }}
.card {{ background:var(--card); border:1px solid var(--edge); border-radius:12px; padding:18px; display:flex; flex-direction:column; gap:10px; }}
.code {{ display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; }}
.code b {{ font-family:var(--display); font-size:24px; }}
.code span {{ font-size:13px; letter-spacing:1.4px; text-transform:uppercase; color:var(--light); }}
.q {{ margin:0; }}
.opts {{ display:flex; flex-direction:column; gap:8px; }}
.opt {{ all:unset; cursor:pointer; display:grid; grid-template-columns:28px minmax(0,1fr); gap:8px; padding:10px 12px; border:1px solid var(--edge); border-radius:10px; }}
.opt:focus-visible {{ outline:2px solid var(--seal); outline-offset:2px; }}
.opt[aria-pressed="true"] {{ border-color:var(--seal); background:var(--silk); }}
.opt .l {{ font-family:var(--display); font-weight:600; font-size:20px; color:var(--seal); }}
.opt .t {{ min-width:0; }}
.rec {{ font-size:11px; letter-spacing:1.4px; text-transform:uppercase; color:var(--ins); margin-left:6px; }}
.grp {{ background:var(--card); border:1px solid var(--edge); border-radius:12px; padding:4px 16px; }}
.grp summary {{ cursor:pointer; display:flex; justify-content:space-between; align-items:baseline; gap:12px; padding:12px 0; font-family:var(--display); font-weight:600; font-size:20px; list-style:none; }}
.grp summary::-webkit-details-marker {{ display:none; }}
.grp summary .n {{ font-family:var(--body); font-size:14px; color:var(--light); font-variant-numeric:tabular-nums; }}
.note {{ margin:0 0 6px; font-size:15px; color:var(--light); }}
.pair {{ border-top:1px solid var(--hair); padding:12px 0; display:flex; flex-direction:column; gap:6px; }}
.lab {{ margin:0; font-size:12.5px; letter-spacing:1.2px; text-transform:uppercase; color:var(--light); }}
.bef, .aft {{ margin:0; }}
.bef {{ color:var(--soft); }}
.tag {{ display:inline-block; min-width:46px; font-size:11px; letter-spacing:1.4px; text-transform:uppercase; color:var(--light); margin-right:6px; }}
del {{ background:var(--delbg); text-decoration:line-through; text-decoration-color:var(--seal); border-radius:3px; }}
ins {{ background:var(--insbg); color:var(--ins); text-decoration:none; border-radius:3px; }}
.bar {{ position:fixed; left:0; right:0; bottom:0; background:var(--card); border-top:1px solid var(--edge); padding-left:max(16px,env(safe-area-inset-left,0px)); padding-right:max(16px,env(safe-area-inset-right,0px)); padding-top:10px; padding-bottom:calc(10px + env(safe-area-inset-bottom,0px)); }}
.bar .in {{ max-width:680px; margin:0 auto; display:flex; gap:10px; align-items:center; }}
.bar output {{ flex:1; min-width:0; font-size:17px; font-weight:600; }}
.bar button {{ font:inherit; font-size:15px; padding:8px 14px; border-radius:999px; border:1px solid var(--seal); background:var(--seal); color:var(--card); cursor:pointer; }}
.bar button:focus-visible {{ outline:2px solid var(--ink); outline-offset:2px; }}
</style>
<div class="wrap">
<header><span class="ey">Elementum · Domains · 29 November</span><h1>Two rulings, then Domains is ruled for every chart</h1>
<p class="lede">Domains and the Blueprint are fully written: the coverage sweep finds no unwritten line for any chart. These two codes are the last open rulings. Every line below passed the rulings gate (budgets, banned words, the character word table, no line repeating another on its page).</p></header>
<section class="card" aria-label="DOM-P2"><div class="code"><b>DOM-P2</b><span>{p2n} lines · forecasts by age</span></div>
<p class="q">The Late Chapter lines that look forward open on an age and state what will happen ("From your late forties a windfall or an offer from far away reaches you"). Pillar 3 says how to use what you have, never what will happen.</p>
<div class="opts" data-code="DOM-P2">
<button type="button" class="opt" aria-pressed="true" data-v="A"><span class="l">A</span><span class="t">Open on the chapter, as DOM-P1 did, and say what you do with that chapter's energy. Each line keeps its best image. These are the lines below.<span class="rec">Recommended</span></span></button>
<button type="button" class="opt" aria-pressed="false" data-v="B"><span class="l">B</span><span class="t">Change only the opening ("In your Late Chapter …"); the forecasts stay as written.</span></button>
<button type="button" class="opt" aria-pressed="false" data-v="C"><span class="t" style="grid-column:2">Keep every line as written.</span><span class="l" style="grid-row:1;grid-column:1">C</span></button>
</div></section>
<section class="card" aria-label="DOM-FW2"><div class="code"><b>DOM-FW2</b><span>{len(G["luck"])} lines · "luck"</span></div>
<p class="q">You ruled DM-FW2 A: the "luck" lines in the seat readings get rewritten and shown to you first. Ship these seven?</p>
<div class="opts" data-code="DOM-FW2">
<button type="button" class="opt" aria-pressed="true" data-v="A"><span class="l">A</span><span class="t">Ship them as shown below.<span class="rec">Recommended</span></span></button>
<button type="button" class="opt" aria-pressed="false" data-v="B"><span class="l">B</span><span class="t">Rewrite again; say what to change.</span></button>
</div></section>
{section('"Luck" in the seat readings (DOM-FW2)', 'Shown on the element pages. One more line, "patience the loud world mistakes for luck", argues against luck and stays.', G['luck'], True)}
{section('The forward beats (DOM-P2)', 'The Late Chapter seat beats shown to readers whose Late Chapter is still ahead.', G['ahead'], True)}
{section('Domains with no Late Chapter seat (DOM-P2)', 'Only the opening changes; these lines state no event.', G['gap'])}
{section('Position readings (DOM-P2)', 'The element-page readings of three Late Chapter seats.', G['reading'])}
{section('Blueprint and chapter lines (DOM-P2)', 'The bond line drops "will"; the chapter line drops the age.', G['depth'])}
<p class="note">Left out on purpose: one Stars line with the same opening belongs to the Stars session, and the Life Chapters lines are that session's to rule.</p>
</div>
<div class="bar"><div class="in"><output id="ans">DOM-P2 A, DOM-FW2 A</output><button type="button" id="copy">Copy</button></div></div>
<script>
(function () {{
  var sel = {{ 'DOM-P2': 'A', 'DOM-FW2': 'A' }};
  function upd() {{ document.getElementById('ans').textContent = 'DOM-P2 ' + sel['DOM-P2'] + ', DOM-FW2 ' + sel['DOM-FW2']; }}
  document.querySelectorAll('.opts').forEach(function (g) {{
    g.addEventListener('click', function (e) {{ var b = e.target.closest('.opt'); if (!b) return;
      g.querySelectorAll('.opt').forEach(function (x) {{ x.setAttribute('aria-pressed', String(x === b)); }});
      sel[g.dataset.code] = b.dataset.v; upd(); }});
  }});
  document.getElementById('copy').addEventListener('click', function () {{
    var t = document.getElementById('ans').textContent, btn = this;
    function done() {{ btn.textContent = 'Copied'; setTimeout(function () {{ btn.textContent = 'Copy'; }}, 1500); }}
    try {{ navigator.clipboard.writeText(t).then(done, sel_); }} catch (e) {{ sel_(); }}
    function sel_() {{ var r = document.createRange(); r.selectNodeContents(document.getElementById('ans')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected'; }}
  }});
}})();
</script>
'''
open(HERE + 'DOM_OPEN_RULINGS.html', 'w').write(page)
print(len(items), 'items;', {g: len(v) for g, v in G.items()}, 'DOM-P2 lines', p2n)
