import json, html
e=html.escape
U=json.load(open('/home/user/Elementum/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'))['candidates']['units']
S=json.load(open('sample.json'))['units']
NAME={'tianyi':'the Noble Helper','wenchang':'the Bright Scholar','tiande':'the Heavenly Guardian','yuede':'the Moon Mender','lu':'the Rice Planter','jinyu':'the Golden Courtier','jiangxing':'the Banner Captain','hongluan':'the Red Matchmaker','tianxi':'the Joyful Herald','huagai':'the Temple Poet','yima':'the Post Rider','taohua':'the Blossom Charmer','yangren':'the Ram Warrior','jiesha':'the Swift Hunter','wangshen':'the Masked Actor','guchen':'the Lone Watcher','guasu':'the Quiet Hermit','kuigang':'the Thunder Champion','kongwang':'the Empty Seat'}
GATE={'year':'Year Gate, birth to 15','month':'Month Gate, 16 to 34','day':'Day Gate, 35 to 47','hour':'Hour Gate, 48 on'}
def where(k):
    if k.startswith('TEMPLATED'): return 'The Empty Seat note under a '+('helping' if k.endswith('help') else 'testing')+' star'
    sid=k.split(' ')[1]; t=k.split(' · ')[1]; n=NAME[sid]
    if t.startswith('reading.'):
        _,g,tn=t.split('.'); return f'{n} · {GATE[g]} · {tn}'
    return f'{n} · '+{'line':'chip line','line.arriving':'chip line, with a decade','arriving.decade.now':'with this decade','arriving.decade.coming':'with the next decade','arriving.year':'with a year'}[t]
WHY={'T1':'Test 1 and 5: the old line made the chapter the subject.','T2':'Tests 1 and 5: the chapter and “the ease” acted. Now you do.','T3':'Test 1: “your home knows” and “the household leans”. Now you do.','T4':'Tests 4 and 5: “a calm that knows who it misses” needed decoding.','T5':'Test 4: the empty-seat image stood with no meaning after it.','T6':'Tests 1 and 5: “Your Rising Chapter brings”.','T7':'Tests 1 and 5: “Your Rising Chapter carries a serious, inward gift”.','T8':'Test 5: the chapter name in the close.','T9':'Test 4: two images in a row (a closed door, the mask).','T10':'Tests 1 and 5: the chapter, and “that habit … was read”.','T11':'Test 4: two images in a row (a wall, a gate).','T12':'Test 5 only. The line already passed the rest.','T13':'Tests 1 and 5: the chapter, and “the attention outpaces”.','T14':'Test 2: “a reputation that rests on whom you know”.','T15':'Tests 1 and 5: “Your Early Chapter was gently kept”.','T16':'Test 1: “your home has rested on a living”.','T17':'Test 1: “This decade gives you a quick hand”.','T18':'Test 5: “A year with this guest”.','T19':'Test 5: “A year with this guest”.','T20':'Test 2: “becomes the ground you stand on”.','T21':'Test 5: the chip line was the star name again.','T22':'Test 5: “Your Empty Seat holds this guest”.','T23':'Test 5: “this guest”.','T24':'Your approved round-9 example. It used “Your Rising Chapter” and “this guest”.'}
rows=[]
for u in S:
    before=U[u['key']] if u['code']!='T24' else U['STAR jiesha · reading.month.now']
    rows.append(f'''<div class="q" id="{u['code']}"><span class="qid">{u['code']}</span><span class="wh">{e(where(u['key']))}</span>
<p class="was">{e(before)}</p><p class="now">{e(u['text'])}</p><p class="why">{e(WHY[u['code']])}</p>
<label class="opt"><input type="radio" name="{u['code']}" value="A" id="{u['code']}A"><span><b>A · the rewrite</b><span class="tag">recommended</span></span></label>
<label class="opt"><input type="radio" name="{u['code']}" value="B" id="{u['code']}B"><span><b>B · keep the line as it is</b></span></label></div>''')
def Q(code,title,opts,why=''):
    o=f'<div class="q" id="{code}"><h4><span class="qid">{code}</span>{title}</h4>'+(f'<p class="why">{why}</p>' if why else '')
    for i,(a,b) in enumerate(opts):
        L='AB'[i]; o+=f'<label class="opt"><input type="radio" name="{code}" value="{L}" id="{code}{L}"><span><b>{L} · {a}</b>{"<span class=tag>recommended</span>" if i==0 else ""}<small>{b}</small></span></label>'
    return o+'</div>'
sys='\n'.join([
 Q('HS1','The chapter names leave the sentences',[('Say the ages and the part of life','“In these working years”, “From your mid-thirties”, “As a child”. 100 texts open on or name a chapter (“Your Rising Chapter carries…”), which a reader who has seen nothing else cannot decode, and which makes the chapter the subject instead of you (tests 1 and 5). The card labels (“Month Gate · Rising Chapter”) stay as they are.'),('Keep the chapter names in the sentences','They are the screen names of Life Chapters.')]),
 Q('HS2','“Guest” leaves the texts',[('Out of every text; the page keeps it','The title, the group headings and the page note keep “guests”, as you ruled in G0, and the note explains the word. The texts stop saying “this guest” (the 18 year texts open “That year” instead).'),('Keep “this guest” in the texts','')]),
 Q('HS3','The Empty Seat image',[('Once per text, with its meaning right after','“An empty seat stood beside your study” goes. The texts say what it does: results arrive late or smaller than you hoped, and hard knocks land lightly too. The name stays on its card.'),('Keep the image as written','')]),
 Q('HP1','The page note under the title',[('Plain words, the guest explained','“The stars are an older, lighter layer of your reading. Each one is a guest that colours one part of your life at certain ages, and none of them outweighs the rest of your chart.”'),('Keep it','Now: “The stars are an older, lighter layer of the reading, guests who visit your gates. Each one colours the gate it visits, and none of them overrides the characters in your seats.” It uses gates, seats and characters unexplained.')]),
])
ids=['HS1','HS2','HS3','HP1']+[u['code'] for u in S]
page=f'''<title>Stars Humanized Sample</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&family=JetBrains+Mono:wght@400&family=Public+Sans:wght@400;600;700&display=swap">
<style>
/* Layout: one review column, the series' look; each line card shows before (struck), after, why, and the choice. */
:root{{--bg:#F2F1EE;--fg:#1E2124;--muted:#5E6369;--line:#D9D7D2;--panel:#FFFFFF;--accent:#33557A;--accentSoft:#E3EAF2;--rec:#2F6B4F;--recSoft:#E2EFE7;--paper:#FBF7EC;--ink:#2B2722;--inkLight:#857D72;
--f-ui:'Public Sans',system-ui,sans-serif;--f-mono:'JetBrains Mono',Consolas,monospace;--f-app:'EB Garamond',Georgia,serif}}
@media (prefers-color-scheme: dark){{:root:not([data-theme="light"]){{--bg:#15171A;--fg:#E7E8EA;--muted:#A2A7AD;--line:#2D3136;--panel:#1D2024;--accent:#8FB1D6;--accentSoft:#22303F;--rec:#7FC4A0;--recSoft:#1C2F26;--paper:#24221E;--ink:#ECE6D8;--inkLight:#A59D90;color-scheme:dark}}}}
:root[data-theme="dark"]{{--bg:#15171A;--fg:#E7E8EA;--muted:#A2A7AD;--line:#2D3136;--panel:#1D2024;--accent:#8FB1D6;--accentSoft:#22303F;--rec:#7FC4A0;--recSoft:#1C2F26;--paper:#24221E;--ink:#ECE6D8;--inkLight:#A59D90;color-scheme:dark}}
*{{box-sizing:border-box}}body{{background:var(--bg);color:var(--fg);font-family:var(--f-ui);font-size:15px;line-height:1.55;margin:0}}
.wrap{{max-width:720px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:28px 130px}}
h1{{font-size:25px;line-height:1.2;margin:0 0 8px;text-wrap:balance}}h2{{font-size:19px;margin:36px 0 10px;padding-top:16px;border-top:1px solid var(--line);text-wrap:balance}}
p{{margin:0 0 12px}}.lede{{color:var(--muted)}}.eyebrow{{font-family:var(--f-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 6px}}
.note{{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:12px 0;font-size:14px}}.note.rec{{border-color:var(--rec);background:var(--recSoft)}}
.tbl{{overflow-x:auto}}table{{border-collapse:collapse;width:100%;font-size:13.5px;min-width:420px}}th,td{{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line)}}th{{font-family:var(--f-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:400}}.n{{text-align:right;font-variant-numeric:tabular-nums}}
.q{{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:12px 0}}.q h4{{margin:0 0 8px;font-size:15px;line-height:1.35}}
.qid{{font-family:var(--f-mono);font-size:11px;color:var(--accent);margin-right:6px}}.wh{{font-family:var(--f-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}}
.was,.now{{font-family:var(--f-app);font-size:16px;line-height:1.5;border-radius:8px;padding:8px 10px;margin:8px 0}}.was{{background:var(--paper);color:var(--inkLight);text-decoration:line-through;text-decoration-thickness:1px}}.now{{background:var(--paper);color:var(--ink);border-left:3px solid var(--rec)}}
.why{{font-size:13px;color:var(--muted)}}.opt{{display:flex;gap:9px;align-items:flex-start;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin:6px 0;cursor:pointer}}.opt input{{margin-top:4px;flex:none}}.opt span{{min-width:0}}
.opt:has(input:checked){{border-color:var(--accent);background:var(--accentSoft)}}.opt:focus-within{{outline:2px solid var(--accent);outline-offset:1px}}.opt small{{display:block;color:var(--muted);font-size:13px}}
.tag{{display:inline-block;font-family:var(--f-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:1px 6px;border-radius:99px;border:1px solid var(--rec);color:var(--rec);margin-left:6px}}
.bar{{position:fixed;left:0;right:0;bottom:0;background:var(--panel);border-top:1px solid var(--line);padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));display:flex;flex-wrap:wrap;gap:8px;align-items:center}}
.bar output{{font-family:var(--f-mono);font-size:12px;flex:1 1 220px;min-width:0;word-break:break-word;max-height:4.6em;overflow:auto}}
button{{font:inherit;font-weight:600;font-size:14px;background:var(--accent);color:var(--bg);border:0;border-radius:9px;padding:8px 14px;cursor:pointer}}button.ghost{{background:transparent;color:var(--accent);border:1px solid var(--accent)}}button:focus-visible{{outline:2px solid var(--fg);outline-offset:2px}}
</style>
<div class="wrap">
<p class="eyebrow">Elementum · Stars 神煞 · the humanized-language pass</p>
<h1>Twenty-four Stars lines, rewritten to read like a person talking</h1>
<p class="lede">Your H1 and H2 rulings, on the Stars page. Each line keeps its meaning and its one best image, and the sentence is rebuilt around what you do. The benchmark is The Pattern and 16Personalities. Every rewrite passes the Stars gate, which now also checks the checklist's mechanical tests.</p>
<div class="note rec"><b>My recommendation:</b> A on every row. The first four rows are rules for the whole batch. The batch is written only after you rule this sample.</div>
<h2>The count (checklist steps 1 and 2)</h2>
<div class="tbl"><table><thead><tr><th>Field</th><th class="n">Shown</th><th class="n">Fail</th><th class="n">Pass</th><th>Main reason</th></tr></thead><tbody>
<tr><td>Readings, by gate and age</td><td class="n">190</td><td class="n">144</td><td class="n">46</td><td>a chapter name as the subject (100), a noun doing the acting</td></tr>
<tr><td>With a decade</td><td class="n">36</td><td class="n">15</td><td class="n">21</td><td>“This decade gives you…”</td></tr>
<tr><td>With a year</td><td class="n">18</td><td class="n">17</td><td class="n">1</td><td>“A year with this guest”</td></tr>
<tr><td>Chip lines</td><td class="n">37</td><td class="n">3</td><td class="n">34</td><td>judged on tests 2, 5 and 7 only</td></tr>
<tr><td>Empty Seat notes</td><td class="n">2</td><td class="n">2</td><td class="n">0</td><td>“this guest”</td></tr>
<tr><td><b>All texts</b></td><td class="n"><b>283</b></td><td class="n"><b>about 181</b></td><td class="n"><b>about 102</b></td><td></td></tr>
<tr><td>Locked</td><td class="n">19 + 1</td><td colspan="3">the 19 guest names and the page title (“Six guests sit in your chart, and a helper is on the way”, G0)</td></tr>
</tbody></table></div>
<p class="lede">The patterns catch tests 3 and 5. For tests 1, 4 and 6 I checked how often you are the subject and read a random sample of 26 by hand. 11 of the 26 passed. That is why the fail counts are approximate.</p>
<h2>Rules for the batch</h2>
{sys}
<h2>The sample lines</h2>
{"".join(rows)}
</div>
<div class="bar"><output id="out">Pick an option on each row. Your codes collect here.</output><button id="copy" type="button">Copy answers</button><button id="allA" type="button" class="ghost">Fill unanswered with A</button></div>
<script>
const IDS={json.dumps(ids)};const out=document.getElementById('out');
function code(){{const a=[];for(const id of IDS){{const c=document.querySelector(`input[name="${{id}}"]:checked`);if(c)a.push(id+' '+c.value);}}out.textContent=a.length?`${{a.length}}/${{IDS.length}} · `+a.join(', '):'Pick an option on each row. Your codes collect here.';return a.join(', ');}}
document.addEventListener('change',code);
document.getElementById('allA').onclick=()=>{{for(const id of IDS){{if(!document.querySelector(`input[name="${{id}}"]:checked`)){{const el=document.getElementById(id+'A');if(el)el.checked=true;}}}}code();}};
document.getElementById('copy').onclick=async()=>{{const t=code();try{{await navigator.clipboard.writeText(t);out.textContent='Copied · '+t;}}catch(e){{const r=document.createRange();r.selectNodeContents(out);const s=getSelection();s.removeAllRanges();s.addRange(r);}}}};code();
</script>'''
open('stars-humanized-sample.html','w').write(page); print(len(page), len(ids))
