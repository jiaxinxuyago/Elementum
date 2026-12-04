#!/usr/bin/env python3
"""QA check 3 and 4: every unit key of every TEMPLATED station file is claimed by one variable or obsolete row. Recount written."""
import json,collections,re,os,glob
H=os.path.dirname(os.path.abspath(__file__))+'/..'
ST='/home/user/elementum/Reading/Database/templates/by_axis/json/'
L=lambda p: json.load(open(p,encoding='utf-8'))
VJ=L(H+'/datamap/variables.json'); V={v['id']:v for v in VJ['variables']}; K={k['id'] for k in VJ['keys']}
O={o['id']:o for o in L(H+'/datamap/obsolete.json')['obsolete']}
ids=set(V)|set(O)|K
def leaves(x):
    if isinstance(x,str): return 1 if x.strip() else 0
    if isinstance(x,list): return sum(leaves(y) for y in x)
    if isinstance(x,dict): return sum(leaves(y) for y in x.values())
    return 0
cnt=collections.Counter(); un=collections.defaultdict(list); keysof=collections.defaultdict(list)
for f in sorted(glob.glob(ST+'TEMPLATED/*.json')):
    t=os.path.basename(f)[:-5]; d=L(f); c=d['candidates']
    for ck,cv in c.items():
        if ck=='units' and isinstance(cv,dict):
            for uk,uv in cv.items():
                m=re.match(r'^([A-Z_]+) (\S+) · (.+)$',uk)
                cands=[]
                if m:
                    ax,mem,rest=m.groups(); parts=rest.split('.')
                    for n in range(len(parts),0,-1): cands.append(f"{t} · {ax} · {'.'.join(parts[:n])}")
                else:
                    m2=re.match(r'^([A-Z_]+) · (.+)$',uk)
                    if m2:
                        ax,rest=m2.groups(); parts=rest.split('.')
                        for n in range(len(parts),0,-1): cands.append(f"{t} · {ax} · {'.'.join(parts[:n])}")
                    parts=uk.split('.')
                    for n in range(len(parts),0,-1): cands.append(f"{t} · {'.'.join(parts[:n])}")
                hit=next((x for x in cands if x in ids),None)
                if hit: cnt[hit]+=leaves(uv); keysof[hit].append(uk)
                else: un[t].append(uk)
        else:
            i=f"{t} · {ck}"
            if i in ids: cnt[i]+=leaves(cv); keysof[i].append(ck)
            else: un[t].append('candidates.'+ck)
print('unit keys with no variable and no obsolete row:')
for t,ks in un.items(): print('  ',t,len(ks),ks[:8])
print('written recount against the map (templated):')
n=0
for i,c in sorted(cnt.items()):
    if i in V:
        v=V[i]; n+=1
        if v['written']!=c: print('  DIFF',i,'map written',v['written'],'station leaves',c,'units',v['units'],'keys',len(keysof[i]),'per',v.get('per_written'))
    elif i in O:
        pass
print('templated variables recounted',n)
# variables that claim a templated station source but got no key
for i,v in V.items():
    if v['source']['kind']=='station' and str(v['source'].get('path','')).startswith('TEMPLATED') and i not in cnt and v['written']>0: print('  NO KEYS FOUND for',i,v['written'],v['source']['key'][:90])
json.dump({k:v for k,v in keysof.items()},open(H+'/qa/station_keys_by_var.json','w'),ensure_ascii=False)
