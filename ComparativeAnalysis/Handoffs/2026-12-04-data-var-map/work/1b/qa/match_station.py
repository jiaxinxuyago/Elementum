#!/usr/bin/env python3
# checker: which station strings of a variable appear in my own captures. usage: match_station.py cap1.json [cap2.json ...] -- VAR [VAR ...]
import json, sys, re, os
J='/home/user/elementum/Reading/Database/templates/by_axis/json/'
args=sys.argv[1:]; i=args.index('--'); caps=args[:i]; vars_=args[i+1:]
def norm(s): return re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')).strip().lower()
stops=[]
for c in caps:
    for s in json.load(open(c))['stops']: stops.append((os.path.basename(c)+' · '+s['stop'],norm(s['t'])))
def strs(v,path=''):
    if isinstance(v,str): yield path,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from strs(x,path+'.'+k)
    elif isinstance(v,list):
        for n,x in enumerate(v): yield from strs(x,path+'[%d]'%n)
SLOT=re.compile(r'\{[A-Za-z_][A-Za-z0-9_]*\}')
def frag(s):
    parts=[p.strip() for p in SLOT.split(s)]; parts=[p for p in parts if p]
    return max(parts,key=len) if parts else ''
for var in vars_:
    ax,key=var.split('.',1); tot=hit=0; where={}; ex=None; miss=None
    if ax=='TEMPLATED':
        f,_,fam=key.partition(':'); d=json.load(open(J+'TEMPLATED/'+f+'.json'))['candidates']
        items=[]
        if 'units' in d and isinstance(d['units'],dict): items=[(k,v) for k,v in d['units'].items() if (not fam or fam in k)]
        else:
            for k,v in d.items():
                if k=='__ore' or (fam and k!=fam): continue
                items+= [(k+p,s) for p,s in strs(v)]
    else:
        items=[]
        for fn in sorted(os.listdir(J+ax)):
            if not fn.endswith('.json'): continue
            c=json.load(open(J+ax+'/'+fn)).get('candidates',{})
            if key in c: items+=[(fn[:-5]+p,s) for p,s in strs(c[key])]
    for k,s in items:
        if not isinstance(s,str): continue
        fr=norm(frag(s))
        if len(fr.split())<4 and len(fr)<14: continue
        tot+=1; found=[st for st,t in stops if fr in t]
        if found:
            hit+=1; where[found[0].split(' p')[0]]=where.get(found[0].split(' p')[0],0)+1
            if not ex: ex=(k,s[:90],found[0])
        elif not miss: miss=(k,s[:70])
    print(f'{var}: probed {tot}, drawn {hit}', '| first hit:',ex,'| stops:',dict(list(where.items())[:6]),'| a miss:',miss)
