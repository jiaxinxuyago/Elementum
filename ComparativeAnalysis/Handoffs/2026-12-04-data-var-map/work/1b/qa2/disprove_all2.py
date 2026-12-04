#!/usr/bin/env python3
# checker: every variable and template the builder marks not read by the new design, looked for in my own switch-on captures
import json,sys,re,os,glob
J='/home/user/elementum/Reading/Database/templates/by_axis/json/'
B=json.load(open('../variables_existing.json'))
def norm(s): return re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')).strip().lower()
caps=sorted(glob.glob('../qa/cap-*-on*.json'))
stops=[]
for c in caps:
    for s in json.load(open(c))['stops']: stops.append((os.path.basename(c)[4:-5]+' · '+s['stop'],norm(s['t'])))
print('captures',len(caps),'stops',len(stops))
SLOT=re.compile(r'\{[^{}]{1,40}\}')
def strs(v,p=''):
    if isinstance(v,str): yield p,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from strs(x,p+'.'+str(k))
    elif isinstance(v,list):
        for n,x in enumerate(v): yield from strs(x,p+'[%d]'%n)
def probe(items):
    tot=hit=0; ex=None
    for k,s in items:
        parts=[x.strip(' .,;:—-') for x in SLOT.split(s)]; parts=[x for x in parts if x]
        if not parts: continue
        fr=norm(max(parts,key=len))
        if len(fr.split())<4: continue   # short labels are not evidence
        tot+=1; f=[st for st,t in stops if fr in t]
        if f:
            hit+=1
            if not ex: ex=(k,s[:70],f[0])
    return tot,hit,ex
res=[]
for r in B['registry']:
    if r['read_by_new_design']=='yes': continue
    ax,key=r['id'].split('.',1); items=[]
    for fn in sorted(os.listdir(J+ax)):
        if fn.endswith('.json'):
            c=json.load(open(J+ax+'/'+fn)).get('candidates',{})
            if key in c: items+=[(fn[:-5]+p,s) for p,s in strs(c[key])]
    t,h,ex=probe(items); res.append((r['id'],r['read_by_new_design'],r['units'],t,h,ex))
for t in B['templated']:
    c=json.load(open(J+'TEMPLATED/'+t['id']+'.json'))['candidates']; units=c.get('units') if isinstance(c.get('units'),dict) else None
    for x in t['templates']:
        if x['read_by_new_design']=='yes': continue
        if units is not None:
            n=x['name']
            if ' · ' in n:
                hk,fam=n.split(' · '); items=[(k,v) for k,v in units.items() if ' · ' in k and k.split(' · ')[0].split(' ')[0]==hk and k.split(' · ',1)[1].split('.')[0]==fam and isinstance(v,str)]
            else: items=[(k,v) for k,v in units.items() if (k==n or k.startswith(n+'.')) and isinstance(v,str)]
        else: items=[(x['name']+p,s) for p,s in strs(c.get(x['name']))] if x['name'] in c else []
        tt,h,ex=probe(items); res.append((t['id']+' :: '+x['name'],x['read_by_new_design'],x.get('units',x.get('strings')),tt,h,ex))
print('rows not read (builder):',len(res))
for r in res:
    if r[4]: print('DRAWN',r[0],'| builder:',r[1],'| size',r[2],'| probed',r[3],'drawn',r[4],'|',r[5])
print('--- no hit, probed>0:',sum(1 for r in res if not r[4] and r[3]),'| no probe possible:',[r[0] for r in res if not r[3]])
