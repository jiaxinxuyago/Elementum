#!/usr/bin/env python3
# Phase 1B: which station strings did the running build draw? Reads tmp/tw-*.json and the station. Writes tmp/seen.json.
# Three bodies of evidence: deep (deepwalk.mjs: every disclosure opened, inactive screens hidden), first (the first walks), before (switch off).
# A string is looked for by fixed runs of its words. A run counts only when no other variable holds it. Slot patterns are also
# looked for by their fixed words in order. Short labels (Latin or Chinese) are looked for as whole words.
import json, os, re, collections, glob
ROOT='/home/user/elementum/'; J=ROOT+'Reading/Database/templates/by_axis/json/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'
def norm(s): return re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace(' ',' ')).strip().lower()
WORD=re.compile(r"[A-Za-z0-9'’%]+"); CJK=re.compile(r'[㐀-鿿]')
hay={k:collections.defaultdict(set) for k in ('deep','first','before')}; imgs={k:collections.defaultdict(set) for k in ('deep','first','before')}; uses=collections.defaultdict(set); meta=[]
for f in sorted(glob.glob(W+'tmp/tw-*.json')):
    d=json.load(open(f)); mode='before' if d.get('design')=='before' else ('deep' if d.get('deep') else 'first'); n=0
    for lab,v in d['data'].items():
        if lab.startswith('No door'): continue
        for t in v.get('t',[]): hay[mode][lab].add(norm(t)); n+=1
        for i in v.get('img',[]): imgs[mode][lab].add(i)
        if mode!='before':
            for u in v.get('use',[]): uses[u.replace('jny-','')].add(lab)
    op=d.get('opened') or {}
    meta.append(dict(file=os.path.basename(f),design='before' if mode=='before' else 'on',walk=mode,chart=d['chart'],tiers=d['tiers'],labels=len(d['data']),lines=n,stops=sum((v.get('stops') or 0) for v in d['data'].values()) or None,taps=len(op.get('taps',[])) if op else None,tabs_opened=len(op.get('tabs',[])) if op else None,expanders_opened=len(op.get('expanders',[])) if op else None,missed=d.get('missed'),errs=d.get('errs')))
big={m:{lab:'\n'.join(sorted(s)) for lab,s in hay[m].items()} for m in hay}
ALL={m:'\n'.join(big[m].values()) for m in big}
def probes(s):
    out=[]
    segs=[x.strip() for x in re.split(r'\{[^}]*\}|\|',s) if len(x.strip())>=12 and len(WORD.findall(x))>=3]
    for seg in segs[:4]:
        n=norm(seg)
        if len(n)<=44: out.append(n)
        else: out.append(n[:40]); out.append(n[-40:]); mid=len(n)//2; out.append(n[mid-20:mid+20])
    # fixed runs of four words or more between slots and punctuation (a page may print a full stop where the station has a dash)
    for run in re.split(r'\{[^}]*\}|[.,;:!?—–|()\[\]]| - ',s):
        w=WORD.findall(run)
        if len(w)>=4: out.append(norm(' '.join(run.split()))[:60])
    seen=[]; 
    for p in out:
        p=p.strip(' .,;:')
        if len(p)>=12 and len(WORD.findall(p))>=3 and p not in seen: seen.append(p)
    return seen
LINES={m:{lab:sorted(ss) for lab,ss in hay[m].items()} for m in hay}
def pattern_find(s,modes):
    """a slot pattern, looked for by its fixed words in order, line by line. Only lines that hold its longest fixed part are tried."""
    if '{' not in s: return None
    parts=re.split(r'\{[^}]*\}',s); lit=[norm(p) for p in parts]; fixed=sum(len(re.sub(r'[\s.,·—-]','',p)) for p in lit)
    if fixed<4: return None
    key=max(lit,key=len).strip()
    if len(key)<3: return None
    rx=r'.{1,160}?'.join(re.escape(p) for p in lit)
    if fixed<8: rx='^'+rx+'$'
    try: rx=re.compile(rx)
    except re.error: return None
    hits=[]
    for m in modes:
        if key not in ALL[m]: continue
        for lab,lines in LINES[m].items():
            for ln in lines:
                if key in ln and len(ln)<1200:
                    mm=rx.search(ln)
                    if mm: hits.append((m,lab,mm.group(0)[:90])); break
    return hits
def where(p,mode): return [lab for lab,t in big[mode].items() if p in t]
META={'dim','echo_of','door','face','god','key','id','zh','hz','persona','status','$status','kind','pole','glyph','icon','el','element'}
def leaves(v,path=()):
    if isinstance(v,str): yield path,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from leaves(x,path+(k,))
    elif isinstance(v,list):
        for i,x in enumerate(v): yield from leaves(x,path+(i,))
PENDING=[]
def add(vid,s): PENDING.append((vid,s))
def owner(vid): return vid if '.units::' in vid else vid.split('::')[0]
res={}
def is_label(s): return len(WORD.findall(s))<3
def settle():
    own=collections.defaultdict(set)
    for vid,s in PENDING:
        if is_label(s) and '{' not in s: continue
        for p in probes(s): own[p].add(owner(vid))
    for vid,s in PENDING:
        r=res.setdefault(vid,dict(strings=0,probed=0,deep=0,first=0,before=0,only_before=0,shared_on=0,pattern_probed=0,pattern_on=0,pattern_before=0,labels=0,labels_deep=0,labels_first=0,labels_before=0,shared_with=collections.Counter(),screens=collections.Counter(),screens_before=collections.Counter(),unseen_sample=[]))
        r['strings']+=1
        if is_label(s) and '{' not in s:
            n=norm(s); cj=bool(CJK.search(n))
            if (cj and len(n)>=2) or (not cj and len(n)>=3):
                r['labels']+=1; rx=(re.escape(n) if cj else r'(^|[^a-z])'+re.escape(n)+r'($|[^a-z])')
                if re.search(rx,ALL['deep']): r['labels_deep']+=1
                if re.search(rx,ALL['first']): r['labels_first']+=1
                if re.search(rx,ALL['before']): r['labels_before']+=1
            continue
        ps=probes(s); has_slot='{' in s
        if not ps and not has_slot: continue
        on=False; bf=False
        if ps:
            r['probed']+=1
            mine=[p for p in ps if len(own[p])==1]
            dp=any(p in ALL['deep'] for p in mine); fs=any(p in ALL['first'] for p in mine); bf=any(p in ALL['before'] for p in mine); on=dp or fs
            if dp:
                r['deep']+=1
                if r['deep']<=40:
                    for p in mine:
                        for lab in where(p,'deep'): r['screens'][lab]+=1
            elif fs:
                r['first']+=1
                if r['first']<=40:
                    for p in mine:
                        for lab in where(p,'first'): r['screens'][lab+' (first walk)']+=1
            elif any((p in ALL['deep'] or p in ALL['first']) for p in ps):
                r['shared_on']+=1
                for p in ps:
                    if p in ALL['deep'] or p in ALL['first']:
                        for o in own[p]:
                            if o!=owner(vid): r['shared_with'][o]+=1
        if has_slot and not on and (not ps or '.units::' not in vid):
            hits=pattern_find(s,('deep','first'))
            if hits is not None:
                r['pattern_probed']+=1
                if hits:
                    r['pattern_on']+=1; on=True; r.setdefault('pattern_hit',hits[0][2])
                    for m_,lab,_ in hits: r['screens'][lab+('' if m_=='deep' else ' (first walk)')]+=1
                elif pattern_find(s,('before',)): r['pattern_before']+=1
        if bf:
            r['before']+=1
            if not on:
                r['only_before']+=1
                for p in probes(s):
                    if len(own[p])==1:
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
                    if ax!='TEMPLATED' and pth and isinstance(pth[0],str) and isinstance(v,dict) and len(v)<=12: add(vid+'::'+pth[0],s)
settle()
out={k:dict(v,screens=dict(v['screens'].most_common(8)),screens_before=dict(v['screens_before'].most_common(6)),shared_with=dict(v['shared_with'].most_common(4))) for k,v in res.items()}
allimg={m:sorted({i for s in imgs[m].values() for i in s}) for m in imgs}
on_img={}
for m in ('deep','first'):
    for lab,s in imgs[m].items():
        for i in s: on_img.setdefault(i,set()).add(lab)
json.dump(dict(runs=meta,seen=out,images=dict(on={i:sorted(l) for i,l in on_img.items()},before={i:sorted(l for l,s in imgs['before'].items() if i in s) for i in allimg['before']}),sprite_ids_seen={k:sorted(v) for k,v in uses.items()},labels={m:sorted(big[m]) for m in big},chars={m:len(ALL[m]) for m in big}),open(W+'tmp/seen.json','w'),ensure_ascii=False,separators=(',',':'))
print('runs',[(m['file'],m['walk'],m['labels'],m['lines'],m['stops'],m['taps'],len(m['missed'] or [])) for m in meta])
print('haystack chars',{m:len(ALL[m]) for m in ALL},'| variables',len(out))
tot=collections.Counter()
for k,v in out.items():
    if '::' in k and not k.split('::')[0].endswith('.units'): continue
    tot['vars']+=1; tot['probed']+=v['probed']; tot['deep']+=v['deep']; tot['first_only']+=v['first']; tot['only_before']+=v['only_before']; tot['pattern_on']+=v['pattern_on']
print(dict(tot))
