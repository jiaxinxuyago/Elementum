#!/usr/bin/env python3
# checker's own recount of the station. Read-only. Same unit rule as the builder states (>=4 words a unit, 1-3 a label).
import json, os, re, collections
J='/home/user/elementum/Reading/Database/templates/by_axis/json/'
B=json.load(open('../variables_existing.json'))
WORD=re.compile(r"[A-Za-z0-9'’%]+")
META={'dim','echo_of','door','face','god','key','id','zh','hz','persona','status','$status','kind','pole','glyph','icon','el','element'}
def strs(v,last=None):
    if isinstance(v,str):
        yield last,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from strs(x,k)
    elif isinstance(v,list):
        for x in v: yield from strs(x,last if False else None)
def cnt(v):
    u=l=w=0
    for k,s in strs(v):
        if k in META: continue
        n=len(WORD.findall(s))
        if n>=4: u+=1; w+=n
        elif n>=1: l+=1; w+=n
    return u,l,w
folders=sorted(d for d in os.listdir(J) if os.path.isdir(J+d))
nfiles={d:len([f for f in os.listdir(J+d) if f.endswith('.json')]) for d in folders}
print('files per folder',nfiles,'total',sum(nfiles.values()))
reg=collections.OrderedDict(); ore=collections.Counter(); oreu=collections.Counter(); tpl={}
def find_ore(v,path,ax,f):
    if isinstance(v,dict):
        for k,x in v.items():
            if k=='__ore' and isinstance(x,dict):
                for sk,sv in x.items():
                    ore[(ax,sk)]+=1; u,l,w=cnt(sv); oreu[(ax,sk)]+=u
            else: find_ore(x,path+(k,),ax,f)
    elif isinstance(v,list):
        for x in v: find_ore(x,path,ax,f)
for ax in folders:
    for f in sorted(os.listdir(J+ax)):
        if not f.endswith('.json'): continue
        d=json.load(open(J+ax+'/'+f)); c=d.get('candidates') or {}
        find_ore(d,(),ax,f)
        if ax=='TEMPLATED':
            live={k:v for k,v in c.items() if k!='__ore'}
            u,l,w=cnt(live); tpl[f[:-5]]=dict(units=u,labels=l,words=w,keys=len(live),unitkeys=len(live.get('units',{})) if isinstance(live.get('units'),dict) else None)
            continue
        for k,v in c.items():
            if k=='__ore': continue
            r=reg.setdefault(ax+'.'+k,dict(files=0,with_text=0,units=0,labels=0,words=0))
            u,l,w=cnt(v); r['files']+=1; r['units']+=u; r['labels']+=l; r['words']+=w
            if u+l>0: r['with_text']+=1
print('registry vars',len(reg),'distinct keys',len({k.split('.',1)[1] for k in reg}),'units',sum(r['units'] for r in reg.values()),'labels',sum(r['labels'] for r in reg.values()),'words',sum(r['words'] for r in reg.values()))
print('templated files',len(tpl),'units',sum(t['units'] for t in tpl.values()),'labels',sum(t['labels'] for t in tpl.values()),'words',sum(t['words'] for t in tpl.values()))
print('live units',sum(r['units'] for r in reg.values())+sum(t['units'] for t in tpl.values()))
print('ore sets (axis,set)',len(ore),'units',sum(oreu.values()))
bc=collections.Counter(a for a,_ in ore); print('ore by axis',dict(bc))
# compare with builder
bm={r['id']:r for r in B['registry']}
diff=0
for k,r in reg.items():
    b=bm.get(k)
    if not b: print('MISSING in builder',k,r); diff+=1; continue
    if (b['variant_files'],b['variants_with_text'],b['units'],b['labels'])!=(r['files'],r['with_text'],r['units'],r['labels']):
        diff+=1; print('DIFF',k,'builder',b['variant_files'],b['variants_with_text'],b['units'],b['labels'],'mine',r['files'],r['with_text'],r['units'],r['labels'])
for k in bm:
    if k not in reg: print('EXTRA in builder',k); diff+=1
print('registry diffs',diff)
bt={t['id']:t for t in B['templated']}
for k,t in tpl.items():
    b=bt.get(k)
    if not b: print('MISSING tpl',k); continue
    if (b['units'],b['labels'])!=(t['units'],t['labels']): print('TPL DIFF',k,'builder',b['units'],b['labels'],'mine',t['units'],t['labels'])
json.dump(dict(reg=reg,tpl=tpl,ore={a+' · '+s:[n,oreu[(a,s)]] for (a,s),n in ore.items()}),open('station_recount.json','w'),ensure_ascii=False)
