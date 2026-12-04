import json,re,collections,sys
import compare as C
ff=C.ff; snaps=C.snaps
def k2(sel):
    segs=sel.split(' > '); return (C.nseg(segs[-1]), C.nseg(segs[-2]) if len(segs)>1 else '')
# my ordered lists per snapshot slot
idx=collections.defaultdict(dict)   # (area,key) -> {(sub,card,st): {run: [texts]}}
for s in snaps:
    if '>' in s['id']: continue
    area=C.area_of(s['id']); slot=(s.get('sub',''),s.get('card',''),s.get('st',''),s.get('k',''),s.get('ph',''))
    run=s['chart']+'/'+s['tier']
    per=collections.defaultdict(list)
    for it in s['items']:
        if it['k']=='t' and not it.get('pseudo'): per[k2(it['s'])].append(it['t'])
    for k,v in per.items(): idx[(area,k)].setdefault(slot,{})[run]=v
rows=[]; seen=set()
for x in ff:
    if x['kind']!='text' or x['cls']!='LABEL' or x['nvals']<2 or x['page'].startswith('legacy'): continue
    area=None
    for a in sorted(set(a for a,_ in idx),key=len,reverse=True):
        if x['page']==a or x['page'].startswith(a+'.'): area=a; break
    if not area: continue
    k=k2(x['sel'])
    if (area,k) not in idx or (area,k) in seen: continue
    seen.add((area,k))
    diff=0; same=0; ex=None
    for slot,runs in idx[(area,k)].items():
        base=runs.get('ref/advisor') or runs.get('ref/free')
        for r,v in runs.items():
            if r.startswith('ref') or base is None: continue
            if v!=base:
                diff+=1; ex=ex or (slot,base[:6],r,v[:6])
            else: same+=1
    rows.append((area,k,x['nvals'],diff,same,ex,x['samples']))
vary=[r for r in rows if r[3]>0]
print('multi-valued LABEL slots compared',len(rows),'| the ordered strings differ between charts on',len(vary))
for r in sorted(vary,key=lambda r:(r[0],-r[3])):
    print(' ',r[0],'|',r[1],'| nv',r[2],'| differ',r[3],'same',r[4],'|',json.dumps(r[5],ensure_ascii=False)[:260])
