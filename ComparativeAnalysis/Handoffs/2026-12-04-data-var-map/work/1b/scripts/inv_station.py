#!/usr/bin/env python3
# Phase 1B: walk the station (by_axis/json) and the by_variable pivot. Read-only. Writes tmp/station.json.
import json, os, re, collections, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keygram as KG
ROOT='/home/user/elementum/'; J=ROOT+'Reading/Database/templates/by_axis/json/'; V=ROOT+'Reading/Database/templates/by_variable/json/'
W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'
WORD=re.compile(r"[A-Za-z0-9'’%]+")
wc=lambda s: len(WORD.findall(s))
META={'dim','echo_of','door','face','god','key','id','zh','hz','persona','status','$status','kind','pole','glyph','icon','el','element'}
def leaves(v,path=()):
    if isinstance(v,str): yield path,v
    elif isinstance(v,dict):
        for k,x in v.items(): yield from leaves(x,path+(k,))
    elif isinstance(v,list):
        for i,x in enumerate(v): yield from leaves(x,path+(i,))
def nulls(v):
    if v is None or v=='': return 1
    if isinstance(v,dict): return sum(nulls(x) for x in v.values())
    if isinstance(v,list): return sum(nulls(x) for x in v)
    return 0
def count(v):
    u=w=l=0
    for p,s in leaves(v):
        if p and isinstance(p[-1],str) and p[-1] in META: continue
        n=wc(s)
        if n>=4: u+=1; w+=n
        elif n>=1: l+=1; w+=n
    return u,w,l
CJK=re.compile(r'[\u3400-\u9fff]+')
def any_text(v):
    return [s for _,s in leaves(v) if s.strip()]
def cjk_only(v):
    return sum(1 for _,s in leaves(v) if CJK.search(s) and not WORD.search(s))
def levels(v,d=0,acc=None):
    # sub keys by depth: dict keys only, list items are walked through
    acc=acc if acc is not None else collections.defaultdict(set)
    if isinstance(v,dict):
        for k,x in v.items(): acc[d].add(k); levels(x,d+1,acc)
    elif isinstance(v,list):
        for x in v: levels(x,d,acc)
    return acc
SLOT=re.compile(r"\{([A-Za-z_][A-Za-z0-9_]*)\}")
order=json.load(open(J+'_ORDER.json'))
codemap=json.load(open(W+'tmp/codemap.json'))
mapped=collections.Counter()
for e in codemap:
    for f in e['fields']: mapped[(e['axis'],f)]+=1
byvar={f[:-5]: json.load(open(V+f)) for f in sorted(os.listdir(V)) if f.endswith('.json')}
axes={}; fields=collections.OrderedDict(); ore=collections.OrderedDict(); other_retired=[]; templated=[]
def shape_of(v):
    pats=collections.Counter()
    for p,s in leaves(v):
        pats['.'.join('[]' if isinstance(x,int) else x for x in p)]+=1
    return pats
def ore_add(axis,setkey,where,fname,val,prov):
    o=ore.setdefault((axis,setkey),dict(axis=axis,set=setkey,where=set(),files=0,units=0,labels=0,words=0,holds=collections.Counter(),file_list=[]))
    u,w,l=count(val); o['where'].add(where); o['files']+=1; o['units']+=u; o['labels']+=l; o['words']+=w
    if len(o['file_list'])<3: o['file_list'].append(fname)
    if isinstance(val,dict):
        for k in val: o['holds'][re.split(r'[.\[ ]',k)[0] if axis!='TEMPLATED' else re.sub(r'^(TEMPLATED tpl_\w+ · |ENERGY \w+ · |GOD \w+ · |STAR \w+ · |STRUCTURE \w+ · |SEASON [\w.]+ · )','',k).split('.')[0]]+=1
    else: o['holds']['(whole value)']+=1
for ax in sorted(os.listdir(J)):
    p=J+ax
    if not os.path.isdir(p): continue
    files=sorted(f for f in os.listdir(p) if f.endswith('.json'))
    axes[ax]=dict(files_json=len(files), files_all=len(os.listdir(p)), order_count=len(order.get(ax,[])), members=[f[:-5] for f in files])
    for f in files:
        d=json.load(open(p+'/'+f)); cand=d.get('candidates') or {}
        prov=d.get('$provenance') or d.get('provenance') or []
        for k,v in (d.get('__ore') or {}).items(): ore_add(ax,k,'top',ax+'/'+f,v,prov)
        if isinstance(cand.get('__ore'),dict):
            for k,v in cand['__ore'].items(): ore_add(ax,k,'candidates',ax+'/'+f,v,prov)
        for k,v in d.items():
            if re.search(r'retired|backlog|replaced|obsolete|legacy',k) and k not in ('__ore',):
                u,w,l=count(v); other_retired.append(dict(axis=ax,file=ax+'/'+f,key=k,units=u,labels=l,words=w,status=(v.get('$status') if isinstance(v,dict) else None)))
        if ax=='TEMPLATED':
            t=dict(file='TEMPLATED/'+f,key=d.get('key'),construct=d.get('construct'),status_note=d.get('status_note'),sources=d.get('sources'),candidate_keys=[k for k in cand if k!='__ore'],in_order=(f[:-5] in order.get('TEMPLATED',[])),code_mapped_keys=sorted(k for k in cand if mapped.get((ax,k)) and any(e['axis']==ax and e['name']==f[:-5] and k in e['fields'] for e in codemap)),templates=[])
            u,w,l=count({k:v for k,v in cand.items() if k!='__ore'}); t.update(units=u,labels=l,words=w)
            if 'units' in cand and isinstance(cand['units'],dict):
                fam=collections.OrderedDict()
                for key,s in cand['units'].items():
                    m=re.match(r'^(?:(TEMPLATED) tpl_\w+|(ENERGY|GOD|STAR|STRUCTURE|SEASON|TG_PATTERN|PUSH)(?: [\w.]+)?) · (.*)$',key)
                    if m: ns=m.group(1) or m.group(2); rest=m.group(3)
                    else: ns=''; rest=key
                    segs=rest.split('.')
                    if segs[0]=='lived' or segs[0]=='title': head=segs[0]+'.'+segs[1] if not (segs[0]=='lived' and segs[1]=='title') else 'lived.title.'+segs[2]
                    else: head=segs[0]
                    fk=(ns+' · ' if ns else '')+head
                    g=fam.setdefault(fk,dict(family=fk,units=0,words=0,slots=collections.Counter(),keys=[]))
                    mm=re.match(r'^(?:TEMPLATED tpl_\w+|(?:ENERGY|GOD|STAR|STRUCTURE|SEASON|TG_PATTERN|PUSH)(?: ([\w.]+))?) · ',key); nsv=mm.group(1) if mm else None
                    tail=segs[2:] if (segs[0] in ('lived','title') and not (segs[0]=='lived' and segs[1]=='title')) else segs[3:] if segs[0]=='lived' and len(segs)>1 and segs[1]=='title' else segs[1:]
                    g.setdefault('rows',[]).append((nsv.split('.') if nsv else [])+tail)
                    g['units']+=1; g['words']+=wc(s) if isinstance(s,str) else 0; g['keys'].append(key)
                    for sl in SLOT.findall(s if isinstance(s,str) else ''): g['slots'][sl]+=1
                for fk,g in fam.items():
                    # positional distinct values
                    parts=[re.split(r' · |\.',k) for k in g['keys']]
                    L=max(len(x) for x in parts); pos=[]
                    for i in range(L):
                        vals=sorted({x[i] for x in parts if len(x)>i}); pos.append(dict(n=len(vals),vals=vals if len(vals)<=12 else vals[:6]+['…']))
                    gram,bad=KG.family_grammar(f[:-5],fk,g['rows']); shp=KG.family_grammar.last_shapes
                    t['templates'].append(dict(name=fk,shapes=shp,cells_possible=sum(x['cells'] for x in shp),cells_absent=sum(x['absent'] for x in shp),units=g['units'],words=g['words'],slots=sorted(g['slots']),key_len=sorted({len(x) for x in parts}),key_positions=pos,grammar=gram,unplaced_tokens=bad,example_key=g['keys'][0]))
            else:
                for k,v in cand.items():
                    if k=='__ore': continue
                    strs=[s for _,s in leaves(v)]
                    slots=sorted({sl for s in strs for sl in SLOT.findall(s)})
                    sh=shape_of(v)
                    lv=levels(v); lvl=[dict(depth=d,members=sorted(ks)) for d,ks in sorted(lv.items())]
                    def dleaves(x):
                        if isinstance(x,dict): return sum(dleaves(y) for y in x.values())
                        return 1 if (isinstance(x,str) and x.strip()) or (isinstance(x,list) and x) else 0
                    def paths(x,pp=()):
                        if isinstance(x,dict):
                            for kk,y in x.items(): yield from paths(y,pp+(kk,))
                        elif (isinstance(x,str) and x.strip()) or (isinstance(x,list) and x): yield pp
                    t['templates'].append(dict(name=k,levels=lvl,dict_leaves=dleaves(v),leaf_paths_list=[list(q) for q in paths(v)][:400],strings=len(strs),words=sum(wc(s) for s in strs),slots=slots,value_kind=type(v).__name__,first_level=(list(v.keys())[:14] if isinstance(v,dict) else None),first_level_n=(len(v) if isinstance(v,(dict,list)) else None),leaf_paths=len(sh)))
            templated.append(t)
            continue
        for k,v in cand.items():
            if k=='__ore': continue
            fd=fields.setdefault((ax,k),dict(id=ax+'.'+k,key=k,axis_folder=ax,files=0,with_text=0,units=0,labels=0,words=0,empty_slots=0,per_variant=[],kinds=collections.Counter(),shape=collections.Counter(),slots=collections.Counter(),null_files=[]))
            u,w,l=count(v); allstr=[s for _,s in leaves(v) if s.strip()]
            at=any_text(v); ck=cjk_only(v); fd['files']+=1; fd['units']+=u; fd['labels']+=l; fd['words']+=w; fd['empty_slots']+=nulls(v); fd['per_variant'].append(u+l+ck); fd['kinds'][type(v).__name__]+=1
            fd['cjk_labels']=fd.get('cjk_labels',0)+ck
            if at: fd['with_text']+=1
            lv=levels(v)
            for d,ks in lv.items():
                L=fd.setdefault('levels',{}).setdefault(d,dict(members=set(),per_file=[])); L['members']|=ks; L['per_file'].append(len(ks))
            else: fd['null_files'].append(f[:-5])
            for pth,n in shape_of(v).items(): fd['shape'][pth]+=n
            for s in allstr:
                for sl in SLOT.findall(s): fd['slots'][sl]+=1
out_fields=[]
for (ax,k),fd in fields.items():
    pv=fd.pop('per_variant'); c=collections.Counter(pv)
    fd['lines_per_variant']=dict(min=min(pv),max=max(pv),mode=c.most_common(1)[0][0],total=sum(pv))
    fd['value_kind']=dict(fd.pop('kinds')); sh=fd.pop('shape'); fd['leaf_paths']=len(sh); fd['shape_top']=[[p,n] for p,n in sh.most_common(14)]
    inner=[]
    for d,L in sorted((fd.pop('levels',{}) or {}).items()):
        mem=sorted(L['members']); c=KG.strict_class(mem); pf=collections.Counter(L['per_file'])
        role=KG.ROLE[c] if c else 'part'
        inner.append(dict(depth=d,set=c or 'SUB_KEYS',n=len(mem),per_variant_max=max(L['per_file']),per_variant_mode=pf.most_common(1)[0][0],role=role,members=mem if len(mem)<=16 else mem[:12]+[f'… {len(mem)} in all']))
    fd['inner']=inner
    fd['slots']=sorted(fd['slots']); fd['null_files']=fd['null_files'][:12] if len(fd['null_files'])<fd['files'] else 'all'
    fd['axis_files']=axes[ax]['files_json']; fd['code_mapped_files']=mapped.get((ax,k),0)
    bv=byvar.get(k); fd['by_variable_file']=bool(bv and ax in (bv.get('axes') or {})); fd['by_variable_variants']=len(bv['axes'][ax]) if fd['by_variable_file'] else 0
    fd['kind']='registry'
    out_fields.append(fd)
ore_out=[]
for (ax,k),o in ore.items():
    m=re.search(r'(\d{4}-\d{2}-\d{2})',k)
    ore_out.append(dict(axis=ax,set=k,where=sorted(o['where']),files=o['files'],units=o['units'],labels=o['labels'],words=o['words'],date=m.group(1) if m else None,holds=dict(o['holds'].most_common(12)),holds_n=len(o['holds']),example_files=o['file_list']))
# by_variable check
bv_axes={k:sorted((v.get('axes') or {}).keys()) for k,v in byvar.items()}
station_keys=collections.defaultdict(set)
for (ax,k) in fields: station_keys[k].add(ax)
res=dict(axes=axes,order_counts={k:len(v) for k,v in order.items()},order=order,fields=out_fields,templated=templated,ore=ore_out,other_retired=other_retired,
  by_variable=dict(files=len(byvar),names=sorted(byvar),not_in_station=sorted(set(byvar)-set(station_keys)),station_keys_without_pivot=sorted(set(station_keys)-set(byvar)),distinct_station_keys=len(station_keys),multi_axis={k:sorted(v) for k,v in station_keys.items() if len(v)>1},pivot_axis_mismatch={k:[bv_axes[k],sorted(station_keys[k])] for k in byvar if k in station_keys and bv_axes[k]!=sorted(station_keys[k])}))
json.dump(res,open(W+'tmp/station.json','w'),ensure_ascii=False,separators=(',',':'))
print('axes',{a:(x['files_json'],x['files_all'],x['order_count']) for a,x in axes.items()})
print('registry fields (axis.key)',len(out_fields),'distinct keys',len(station_keys),'by_variable files',len(byvar))
print('not in station',res['by_variable']['not_in_station'],'| no pivot',res['by_variable']['station_keys_without_pivot'],'| multi',res['by_variable']['multi_axis'],'| mismatch',res['by_variable']['pivot_axis_mismatch'])
tu=sum(f['units'] for f in out_fields); tl=sum(f['labels'] for f in out_fields); tw=sum(f['words'] for f in out_fields)
print('registry units',tu,'labels',tl,'words',tw,'| templated files',len(templated),'units',sum(t['units'] for t in templated),'labels',sum(t['labels'] for t in templated),'words',sum(t['words'] for t in templated))
print('ore sets',len(ore_out),'units',sum(o['units'] for o in ore_out),'words',sum(o['words'] for o in ore_out),'| other retired keys',len(other_retired),sum(o['units'] for o in other_retired))
print('ore by axis',dict(collections.Counter(o['axis'] for o in ore_out)))
for t in templated: print(' ',t['file'],'keys',len(t['candidate_keys']),'tpl',len(t['templates']),'units',t['units'],'labels',t['labels'],'in_order',t['in_order'],'mapped',len(t['code_mapped_keys']))
