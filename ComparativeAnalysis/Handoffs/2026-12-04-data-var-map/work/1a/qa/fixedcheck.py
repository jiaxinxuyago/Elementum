import json,re,collections,sys
import compare as C
ff=C.ff; snaps=C.snaps
def k2(sel):
    segs=re.sub(r'::(before|after)$','',sel).split(' > '); return (C.nseg(segs[-1]), C.nseg(segs[-2]) if len(segs)>1 else '')
KIND={'i':'icon','g':'image','m':'mark','c':'mark'}
idx=collections.defaultdict(dict)
for s in snaps:
    if '>' in s['id']: continue
    area=C.area_of(s['id']); slot=(s.get('sub',''),s.get('card',''),s.get('st',''),s.get('k',''),s.get('ph',''))
    run=s['chart']+'/'+s['tier']
    per=collections.defaultdict(list)
    for it in s['items']:
        if it['k'] not in KIND: continue
        val=it.get('v') if it['k'] in 'ig' else (it.get('a','')+'|'+re.sub(r'\s+',' ',it.get('st',''))+'|'+it.get('d','')+'|'+str(it.get('n','')))
        if it['k']=='g' and val and val.startswith('data:'): val='data:'+str(len(val))
        per[(KIND[it['k']],k2(it['s']))].append(val)
    for k,v in per.items(): idx[(area,)+k].setdefault(slot,{})[run]=v
rows=[]; seen=set(); nfix=0
for x in ff:
    if x['kind'] not in('icon','image','mark') or x['cls']!='FIXED' or x['page'].startswith('legacy'): continue
    nfix+=1
    area=None
    for a in sorted(set(a[0] for a in idx),key=len,reverse=True):
        if x['page']==a or x['page'].startswith(a+'.'): area=a; break
    if not area: continue
    k=(area,x['kind'])+ (k2(x['sel']),)
    if k not in idx or k in seen: continue
    seen.add(k)
    diff=0; same=0; ex=None
    for slot,runs in idx[k].items():
        base=runs.get('ref/advisor') or runs.get('ref/free')
        for r,v in runs.items():
            if r.startswith('ref') or base is None: continue
            if v!=base: diff+=1; ex=ex or (slot[:2],r,[b for b in base if b not in v][:2],[b for b in v if b not in base][:2])
            else: same+=1
    rows.append((area,x['kind'],k2(x['sel']),x['field'],diff,same,ex,x.get('patterns') or x['samples']))
vary=[r for r in rows if r[4]>0]
print('FIXED icon/image/mark fields',nfix,'| slots compared',len(rows),'| differ between charts on',len(vary))
for r in sorted(vary,key=lambda r:(r[1],r[0])):
    print(' ',r[1],r[0],'|',r[2],'|',r[3][:40],'| differ',r[4],'same',r[5],'| census',json.dumps(r[7][:2],ensure_ascii=False)[:70],'|',json.dumps(r[6],ensure_ascii=False)[:230])
