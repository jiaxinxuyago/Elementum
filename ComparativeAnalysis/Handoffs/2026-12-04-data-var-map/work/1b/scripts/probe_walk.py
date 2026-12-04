#!/usr/bin/env python3
# Phase 1B: which station strings did the running build draw? Reads tmp/tw-*.json (text walks) and the station. Writes tmp/seen.json.
import json, os, re, collections, glob
ROOT='/home/user/elementum/'; J=ROOT+'Reading/Database/templates/by_axis/json/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'
def norm(s): return re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace(' ',' ')).strip().lower()
WORD=re.compile(r"[A-Za-z0-9'’%]+")
runs={'on':[], 'before':[]}
hay={'on':collections.defaultdict(set),'before':collections.defaultdict(set)}; imgs={'on':collections.defaultdict(set),'before':collections.defaultdict(set)}; meta=[]
for f in sorted(glob.glob(W+'tmp/tw-*.json')):
    d=json.load(open(f)); mode='before' if d.get('design')=='before' else 'on'
    n=0
    for lab,v in d['data'].items():
        for t in v.get('t',[]): hay[mode][lab].add(norm(t)); n+=1
        for i in v.get('img',[]): imgs[mode][lab].add(i)
    meta.append(dict(file=os.path.basename(f),design=mode,chart=d['chart'],tiers=d['tiers'],labels=len(d['data']),lines=n,missed=d.get('missed'),errs=d.get('errs'),dp2={l:v.get('dp2') for l,v in d['data'].items()} if mode=='before' else None))
big={m:{lab:'\n'.join(sorted(s)) for lab,s in hay[m].items()} for m in hay}
allon='\n'.join(big['on'].values()); allbefore='\n'.join(big['before'].values())
def probes(s):
    segs=[x.strip() for x in re.split(r'\{[^}]*\}|\|',s) if len(x.strip())>=10]
    out=[]
    for seg in segs[:4]:
        n=norm(seg)
        if len(n)<=44: out.append(n)
        else:
            out.append(n[:40]); out.append(n[-40:]); mid=len(n)//2; out.append(n[mid-20:mid+20])
    return [p.strip(' .,;:') for p in out if len(p.strip(' .,;:'))>=10]
def where(p,mode):
    return [lab for lab,t in big[mode].items() if p in t]
def test(s):
    ps=probes(s)
    if not ps: return None
    on=any(p in allon for p in ps); bf=any(p in allbefore for p in ps)
    return on,bf,ps
META={'dim','echo_of','door','face','god','key','id','zh','hz','persona','status','$status','kind','pole','glyph','icon','el','element'}
def leaves(v,path=()):
    if isinstance(v,str): yield path,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from leaves(x,path+(k,))
    elif isinstance(v,list):
        for i,x in enumerate(v): yield from leaves(x,path+(i,))
res={}
PENDING=[]   # (vid, string)
def add(vid,s): PENDING.append((vid,s))
def owner(vid): return vid if '.units::' in vid else vid.split('::')[0]
def settle():
    own=collections.defaultdict(set)
    for vid,s in PENDING:
        if len(WORD.findall(s))<3: continue
        for p in probes(s): own[p].add(owner(vid))
    for vid,s in PENDING:
        r=res.setdefault(vid,dict(strings=0,probed=0,on=0,before=0,only_before=0,on_shared=0,shared_with=collections.Counter(),screens=collections.Counter(),screens_before=collections.Counter(),unseen_sample=[]))
        r['strings']+=1
        if len(WORD.findall(s))<3:
            n=norm(s)
            if len(n)>=3:
                r.setdefault('labels',0); r['labels']+=1
                rx=r'(^|[^a-z])'+re.escape(n)+r'($|[^a-z])'
                if re.search(rx,allon): r.setdefault('labels_on',0); r['labels_on']+=1
                if re.search(rx,allbefore): r.setdefault('labels_before',0); r['labels_before']+=1
            continue
        ps=probes(s)
        if not ps: continue
        r['probed']+=1
        mine=[p for p in ps if len(own[p])==1]
        on=any(p in allon for p in mine); bf=any(p in allbefore for p in mine)
        if on:
            r['on']+=1
            if r['on']<=40:
                for p in mine:
                    for lab in where(p,'on'): r['screens'][lab]+=1
        elif any(p in allon for p in ps):
            r['on_shared']+=1
            for p in ps:
                if p in allon:
                    for o in own[p]:
                        if o!=owner(vid): r['shared_with'][o]+=1
        if bf:
            r['before']+=1
            if not on:
                r['only_before']+=1
                for p in mine:
                    for lab in where(p,'before'): r['screens_before'][lab]+=1
        if not on and not bf and len(r['unseen_sample'])<2: r['unseen_sample'].append(s[:60])
for ax in sorted(os.listdir(J)):
    p=J+ax
    if not os.path.isdir(p): continue
    for f in sorted(os.listdir(p)):
        if not f.endswith('.json'): continue
        d=json.load(open(p+'/'+f)); cand=d.get('candidates') or {}
        for k,v in cand.items():
            if k=='__ore': continue
            if ax=='TEMPLATED' and k=='units':
                for key,s in v.items():
                    m=re.match(r'^(?:(TEMPLATED) tpl_\w+|(ENERGY|GOD|STAR|STRUCTURE|SEASON|TG_PATTERN|PUSH)(?: [\w.]+)?) · (.*)$',key)
                    ns=(m.group(1) or m.group(2)) if m else ''; rest=m.group(3) if m else key; segs=rest.split('.')
                    if segs[0] in ('lived','title'): head=segs[0]+'.'+segs[1] if not (segs[0]=='lived' and segs[1]=='title') else 'lived.title.'+segs[2]
                    else: head=segs[0]
                    add(f[:-5]+'.units::'+(ns+' · ' if ns else '')+head, s)
            else:
                vid=(f[:-5]+'.'+k) if ax=='TEMPLATED' else (ax+'.'+k)
                for pth,s in leaves(v):
                    if pth and isinstance(pth[-1],str) and pth[-1] in META: continue
                    add(vid,s)
                    # also by first sub-key for the wide registry fields
                    if ax!='TEMPLATED' and pth and isinstance(pth[0],str) and isinstance(v,dict) and len(v)<=12: add(vid+'::'+pth[0],s)
settle()
out={k:dict(v,screens=dict(v['screens'].most_common(8)),screens_before=dict(v['screens_before'].most_common(6)),shared_with=dict(v['shared_with'].most_common(4))) for k,v in res.items()}
allimg={m:sorted({i for s in imgs[m].values() for i in s}) for m in imgs}
img_screens={m:{i:sorted(l for l,s in imgs[m].items() if i in s) for i in allimg[m]} for m in imgs}
json.dump(dict(runs=meta,seen=out,images=img_screens,labels={m:sorted(big[m]) for m in big},chars={m:len(allon if m=='on' else allbefore) for m in big}),open(W+'tmp/seen.json','w'),ensure_ascii=False,separators=(',',':'))
print('runs',[(m['file'],m['design'],m['labels'],m['lines'],len(m['missed'] or [])) for m in meta])
print('haystack chars on',len(allon),'before',len(allbefore),'| variables',len(out),'| images on',len(allimg['on']),'before',len(allimg['before']))
tot=collections.Counter()
for k,v in out.items():
    if '::' in k and not k.split('::')[0].endswith('.units'): continue
    tot['vars']+=1; tot['probed']+=v['probed']; tot['on']+=v['on']; tot['only_before']+=v['only_before']
    if v['probed'] and not v['on']: tot['vars_unseen_on']+=1
print(dict(tot))
