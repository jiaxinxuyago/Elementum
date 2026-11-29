# usage: python3 apply.py <tag> a.out.json [b.out.json ...]   Applies old->new to the station (with ore + provenance) and the app's content code.
import json,glob,sys,re,os
R='/home/user/Elementum/'; J=R+'Reading/Database/templates/by_axis/json/'; A=R+'Elementum_App/src/'
tag=sys.argv[1]; pairs={}
for f in sys.argv[2:]:
    for x in json.load(open(f)):
        if x['new']!=x['text']: pairs[x['text']]=x['new']
print('pairs',len(pairs))
hit_s={k:0 for k in pairs}; hit_c={k:0 for k in pairs}
def walk(o,path,hits):
    it=o.items() if isinstance(o,dict) else enumerate(o)
    for k,v in list(it):
        if isinstance(k,str) and (k.startswith('__') or k.startswith('$')): continue
        p=f'{path}.{k}' if isinstance(k,str) and path else (k if isinstance(k,str) else f'{path}[{k}]')
        if isinstance(v,str):
            if v in pairs: hits.append((p,v)); o[k]=pairs[v]; hit_s[v]+=1
        elif isinstance(v,(dict,list)): walk(v,p,hits)
for f in sorted(glob.glob(J+'*/*.json')):
    raw=open(f).read()
    d=json.loads(raw); hits=[]; walk(d.get('candidates') or {},'',hits)
    if not hits: continue
    ore=d.setdefault('__ore',{}).setdefault(f'retired_{tag}',{})
    for p,v in hits: ore[p]=v
    d.setdefault('$provenance',[]).append({'field':', '.join(sorted({re.sub(r'[.\[].*','',p) for p,_ in hits})),'date':'2026-11-29','ruling':'owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A)','replaced':f'{len(hits)} line(s), see __ore.retired_{tag}'})
    fmt=next(((i,nl) for i in (1,2,None) for nl in ('\n','') if json.dumps(json.loads(raw),ensure_ascii=False,indent=i)+nl==raw),(2,'\n'))
    open(f,'w').write(json.dumps(d,ensure_ascii=False,indent=fmt[0])+fmt[1])
code=[A+'content/k2.js',A+'content/pairs.js',A+'content/tgPatterns.js',A+'content/archetypeSource.js',A+'components/journey/journeyData.js']
for f in code:
    s=open(f).read(); o=s
    for old,new in pairs.items():
        for esc in (lambda t:t, lambda t:t.replace("'","\\'"), lambda t:t.replace('"','\\"')):
            a=esc(old)
            c=s.count(a)
            if c: s=s.replace(a,esc(new)); hit_c[old]+=c; break
    if s!=o: open(f,'w').write(s)
ms=[k for k,v in hit_s.items() if not v]; mc=[k for k,v in hit_c.items() if not v]
print('station misses',len(ms)); [print('  S-MISS',k[:90]) for k in ms[:12]]
print('code misses',len(mc)); [print('  C-MISS',k[:90]) for k in mc[:12]]
