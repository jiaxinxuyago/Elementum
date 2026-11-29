import json,html,base64
e=html.escape
P=json.load(open('pairs_draft.json')); B=json.load(open('bands_draft.json')); T=json.load(open('templates_draft.json'))
def opt(rows): return '<div class="tw"><table>'+''.join(f'<tr><td class="k">{e(k)}</td><td>{e(v)}</td></tr>' for k,v in rows)+'</table></div>'
def tb(head,rows,cls=None): return '<div class="tw"><table><tr>'+''.join(f'<th>{h}</th>' for h in head)+'</tr>'+''.join('<tr>'+''.join(f'<td class="{"k" if i==0 else ("old" if cls and i==cls else "")}">{e(c)}</td>' for i,c in enumerate(r))+'</tr>' for r in rows)+'</table></div>'
def sec(code,title,note,body): return f'<section class="bt"><header><p class="code">{code}</p><h3>{title}</h3><p class="nt">{note}</p></header>{body}</section>'
ABC=lambda a,b,c: opt([('A (recommended)',a),('B',b),('C',c)])
F=json.load(open('bands_final.json'))
for k in B: B[k]['draft']=F[k]
S=[]
blade=[('Earth','Earth feeds the Blade','The Blade begins as ore inside the hill, where damp earth feeds it slowly until it is ready to be struck.'),('Metal','Metal strengthens the Blade','The Blade sharpens against other steel, and each edge grinds the next to a finer line.'),('Fire','Fire forges the Blade','The Blade is laid in the forge, where heat softens it just enough to be hammered into its shape.'),('Wood','Wood is shaped by the Blade','The Blade meets the timber, and every log it splits gives its edge something real to do.'),('Water','Water draws from the Blade','The Blade cools at dawn, and dew gathers on its edge and runs off into the ground.')]
body=ABC('Adopt all 50 cells.','Adopt with changes: name the stem, the energy and the wording.','Hold.')
body+='<p class="sub">庚 The Blade (written in October, not yet ruled)</p>'+tb(['Energy','Headline','Story'],blade)
for s,v in P.items():
    nm=v['name']; the=nm.replace('The ','the ',1)
    body+=f'<p class="sub">{s} {e(nm)}</p>'+tb(['Energy','Headline','Story'],[(el,c['head'].replace('{the archetype}',the),c['story']) for el,c in v['cells'].items()])
S.append(sec('CC1','The energy sheet: headline and story','When a reader taps an energy, the sheet opens with a headline and one picture of how that element meets their own. Only the Blade had these. The other nine stems show a generic headline and no story today. 45 new cells, plus the Blade\'s five.',body))
r=T['run_lines']; n=T['now_line']; c=T['codex_tests']
rows=[(f'How you run · {k}',r[k]['headline']) for k in ['Overfueled','Underfueled','Balanced']]
rows+=[(f'Now line · {cond} · {fn}',n['fn_clause'][cond][fn]+', and …') for cond in n['fn_clause'] for fn in n['fn_clause'][cond]]
rows+=[(f'Now line · own element · {k}',v) for k,v in n['core'].items()]
rows+=[(f'Now line · amount · {k}','… and '+v+'.') for k,v in n['volume_clause'].items()]
rows+=[('Chart asks · pattern',T['rx_ribbon']['pattern']),('Chart asks · Balanced',T['rx_ribbon']['clauses']['balanced']),('Chart asks · start',T['rx_ribbon']['clauses']['start'])]
rows+=[('Run test · score',c['score'])]+[(f'Run test · reason · {k}',v) for k,v in c['reason'].items()]+[(f'Run test · season · {k}',v) for k,v in c['season'].items()]+[(f'Run test · root · {k}',v) for k,v in c['root'].items()]+[(f'Run test · others · {k}',v) for k,v in c['allies'].items()]
S.append(sec('CC2','How you run, and three sentence templates','Short lines on the album, the energy sheet and "How am I running?". Most were written for the Blade\'s chart in October and never ruled. The Underfueled and Balanced "now" lines, three amounts and three run-test lines are new. Words in braces are filled from the chart.',ABC('Adopt all.','Adopt with changes: name the row and the wording.','Hold.')+tb(['Where','Line'],rows)))
order=['jia','yi','bing','ding','wu','ji','geng','xin','ren','gui']; bl={'concentrated':'Overfueled','balanced':'Balanced','open':'Underfueled'}
rows=[]
for st in order:
    for bd in ['concentrated','balanced','open']:
        k=f'{st}_{bd}'
        if k in B: rows.append((f"{B[k]['stem']} {B[k]['name']} · {bd}",B[k]['current'],B[k]['draft']))
ap='You are what the sword is like when it is drawn and never hung back on the wall. You hold more Metal than any day spends, and the surplus turns into an urge to speak the truth. Because it never rests, you would rather say the hard thing today than keep the peace. You earn deep trust that way, and over time you pay for it in easy closeness.'
S.append(sec('CC3','The paragraph on "How am I running?"','One paragraph per stem and strength, 30 in all. You approved a rewrite for the Blade, concentrated: "'+e(ap)+'" These are the other 29 in that shape, as they went live. After your ruling I reworded them to pass two standing voice rules (50 to 75 words, and no four-word phrase shared between stems), so the frame now varies from stem to stem. Meaning and image are unchanged. Each keeps one image from the current text, says what the reader does, and names the cost. Two I think are weakest: the Jewel, open, and the Ocean, open.',ABC('Adopt all 29.','Adopt with changes: name the stem, the strength and the wording.','Hold.')+tb(['Stem','Now','Proposed'],rows,cls=1)))
img=base64.b64encode(open('energy-page-small.jpg','rb').read()).decode()
S.append(sec('CC4','The energy pages on the five rungs','No new writing: each energy page gets the same five lines you ruled for the revelation (what it is in nature, what it runs, in you, you might notice, try this) in a card under its cover. Built on the dev site only. The Blade\'s Earth page is shown.',ABC('Put it on elementum.life as shown; the design session refines the layout after.','Send it to the design session first; live after its pass.','Leave the energy pages as they are.')+f'<img class="shot" alt="The Earth energy page with the five-rung card under the cover" src="data:image/jpeg;base64,{img}">'))
S.append(sec('CC5','Four leftovers no screen shows','Each was planned or half-written and has since been replaced. Retiring moves any text to the ore; none is deleted.',ABC('Retire all four.','Keep some: name them.','Keep all open.')+tb(['Item','Why'],list(T['retire'].items()))))
LEG=open('legacy.html').read() if __import__('os').path.exists('legacy.html') else ''
t=open('tpl.html').read()
i=t.index('<div class="done">'); j=t.index('</div>',t.index('</ul>',i))+6
t=t[:i]+'<div class="done"><p><b>Ruled 29 November: CC1 to CC6 A. All of it is applied.</b> The only text that differs from what you ruled is CC3, where the 29 paragraphs were reworded to pass the voice rules. The final wording is shown below.</p></div>'+t[j:]
t=t.replace('<title>Type Release Rulings</title>','<title>Remaining Content Rulings</title>').replace('Fate words, batch 2, for your ruling.','The remaining Day Master content, for your ruling.').replace('Answer in a code, for example "FW3 A".','Answer in codes, for example "CC1 A, CC2 A, CC3 A, CC4 A, CC5 A".').replace('14 November 2026','29 November 2026')
t=t.replace('</style>','.shot{display:block;width:100%;max-width:340px;border:1px solid var(--hair);border-radius:16px;margin-top:10px}</style>')
open('rulings.html','w').write(t.replace('{{BODY}}',''.join(S)+LEG)); print(len(t.replace('{{BODY}}',''.join(S)+LEG))//1024,'KB')
