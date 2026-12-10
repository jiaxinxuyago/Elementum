import json,re,collections,sys
import compare as C
ff=C.ff; snaps=C.snaps
def k2(sel):
    segs=sel.split(' > '); return (C.nseg(segs[-1]), C.nseg(segs[-2]) if len(segs)>1 else '')
areas=sorted(set(C.area_of(s['id']) for s in snaps if '>' not in s['id']))
out=[]; nchk=0; nlab=0
for area in areas:
    if area.startswith('legacy') or area=='upgrade.welcome' or area=='guidance.hub' or area=='compat.add': continue
    cf=C.census_for(area)
    byk=collections.defaultdict(list)
    for x in cf:
        if x['kind']=='text': byk[k2(x['sel'])].append(x)
    mine=collections.defaultdict(lambda: collections.defaultdict(set))
    for s in snaps:
        if C.area_of(s['id'])!=area or '>' in s['id']: continue
        for it in s['items']:
            if it['k']!='t' or it.get('pseudo'): continue
            mine[k2(it['s'])][it['t']].add(s['chart']+'/'+s['tier'])
    for k,xs in byk.items():
        labs=[x for x in xs if x['cls']=='LABEL']
        if not labs: continue
        nlab+=len(labs)
        if any(x['cls']!='LABEL' for x in xs): continue
        if k not in mine: continue
        nchk+=len(labs)
        cv=set()
        for x in labs: cv|=set(x.get('labels') or x['samples'])
        norm=lambda t: re.sub(r'\s+',' ',t).strip()
        cvn=set(norm(v) for v in cv)
        extra={t:r for t,r in mine[k].items() if norm(t) not in cvn and not any(norm(t) in v or v in norm(t) for v in cvn)}
        if extra: out.append((area,k,sorted(cv)[:4],{t:sorted(r) for t,r in list(extra.items())[:6]},len(extra),[x['page'] for x in labs][:2]))
print('LABEL fields in walked areas',nlab,'checked (same slot seen by me, no non-label field on the slot)',nchk,'slots that show other strings',len(out))
for o in out: print(' ',o[0],'|',o[1],'| census:',json.dumps(o[2],ensure_ascii=False)[:110],'| mine extra',o[4],':',json.dumps(o[3],ensure_ascii=False)[:230])
