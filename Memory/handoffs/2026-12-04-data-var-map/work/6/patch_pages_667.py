# Two corrections of the Phase 5 buddy check that belong in the source (work/5/QA.md, B2 and B3).
# Run once, from the repo root. Then: node Elementum_App/tools/build-data-var-map.mjs
import json,sys,copy
p=sys.argv[1] if len(sys.argv)>1 else 'Reading/Database/datamap/pages.json'
raw=open(p,encoding='utf-8').read(); d=json.loads(raw); by={x['id']:x for x in d['pages']}
done=[]
# B2: the advice line of a day or a month reading can fall on a page of its own on a short screen
for i in ('almanac.month.sits.open','almanac.day.sits.open'):
    t=by[i]['signal']['test']
    if '.al-advice' not in t.get('visible',''):
        t['visible']=t['visible']+', section.alp .al-advice'; done.append(i)
# B3: a chapter's own reading can run on to a page with no chapter head, which the map names the sections page
src,dst=by['guidance.chapters.chapter'],by['guidance.chapters.sections']
RANK={'free':0,'seeker':1,'advisor':2}; low=min(dst['tiers'],key=lambda t:RANK[t])
for name in ('Underneath heading of the chapter','Chapter energy reading','Chapter ground line'):
    f=next(x for x in src['fields'] if x['field']==name)
    if any(x['field']==name for x in dst['fields']): continue
    g=copy.deepcopy(f)
    if RANK[g['from']]<RANK[low]: g['from']=low
    g['locked_for']=[t for t in g.get('locked_for',[]) if t in dst['tiers'] and RANK[t]<RANK[g['from']]]
    note="The chapter's reading run on to a page of its own, met at a frame of 667."
    g['note']=(note+' '+g['note']) if g.get('note') else note
    dst['fields'].append(g); done.append('sections + '+name)
open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=2)+('\n' if raw.endswith('\n') else ''))
print(done, 'tiers of sections:',dst['tiers'])
