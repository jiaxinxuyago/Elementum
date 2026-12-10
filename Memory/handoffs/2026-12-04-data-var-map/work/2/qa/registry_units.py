#!/usr/bin/env python3
"""QA check 3: recount written and units of every registry station variable from the station files. Check units = count x forms x alternates."""
import json,collections,re,os,glob
H=os.path.dirname(os.path.abspath(__file__))+'/..'
ST='/home/user/elementum/Reading/Database/templates/by_axis/json/'
L=lambda p: json.load(open(p,encoding='utf-8'))
VJ=L(H+'/datamap/variables.json'); V=VJ['variables']
def leaves(x):
    if isinstance(x,str): return 1 if x.strip() else 0
    if isinstance(x,(int,float)) and not isinstance(x,bool): return 1
    if isinstance(x,list): return sum(leaves(y) for y in x)
    if isinstance(x,dict): return sum(leaves(y) for y in x.values())
    return 0
rows=[]
for v in V:
    s=v['source']
    if s['kind']!='station' or not str(s.get('path','')).endswith('/*.json'): continue
    m=re.match(r'^candidates\.([A-Za-z0-9_]+)(.*)$',str(s['key']))
    if not m: print('odd key',v['id'],s['key']); continue
    key,rest=m.groups(); files=sorted(glob.glob(ST+s['path']))
    have=0; tot=0; shapes=collections.Counter(); per=[]
    for f in files:
        c=L(f).get('candidates',{})
        if key in c and leaves(c[key])>0:
            have+=1; n=leaves(c[key]); tot+=n; per.append(n); shapes[type(c[key]).__name__]+=1
    prod=v['count']*v['forms']*v['alternates']
    flag=[]
    if tot!=v['written']: flag.append('WRITTEN')
    if v['units']!=prod: flag.append('UNITS!=PROD')
    if have!=v['count'] : flag.append('FILES!=COUNT')
    rows.append((v['id'],v['axis'],v['count'],v['forms'],v['alternates'],v['units'],v['written'],len(files),have,tot,dict(shapes),min(per) if per else 0,max(per) if per else 0,rest[:40],flag))
print('registry variables',len(rows))
for r in rows:
    if r[-1]: print(r)
