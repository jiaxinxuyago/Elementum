# 2P4 bookkeeping. Page definitions (p_*.py) call P(), F(), N(), OB(). build() writes every output again.
# The pattern follows scripts_1/lib.py (builder 2P1), so the four page files share one shape.
import json, os, glob, re, datetime
W='/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/'
OUT=W+'2/'
RAW=json.load(open(W+'1a/fields_raw.json'))['fields']
PG=json.load(open(W+'1a/pages.json'))
META={p['id']:p for p in PG['pages']}
MINE=lambda i: i.startswith('almanac.year') or i=='profile' or i.startswith('profile.') or i.startswith('upgrade.')
ORDER_ALL=[p['id'] for p in PG['pages'] if MINE(p['id'])]
FALLBACK=[i for i in ORDER_ALL if i.startswith('almanac.year.fallback.')]
ORDER=[i for i in ORDER_ALL if i not in FALLBACK]
BYPAGE={}
for r in RAW: BYPAGE.setdefault(r['page'],{})[r['ord']]=r
bv=json.load(open(OUT+'base/variables.json')); ba=json.load(open(OUT+'base/axes.json'))
BASE={x['id']:x for x in bv['variables']}; AXES={x['id']:x for x in ba['axes']}
# ruling 26: the four year compounds are not axes. If the base still names one, read it as the chart class, each year sign.
PER_MAP={'JIAZI_FAMILY_ENERGY_STATE':('FAMILY_ENERGY_STATE',17),'JIAZI_FAMILY_PERIOD_POLE':('FAMILY_PERIOD_POLE',13),'JIAZI_POLE':('POLE',3),'JIAZI_LANDING':('EVENT_KIND_GATE',25)}
NEED={}; OTHERS={}
for f in sorted(glob.glob(OUT+'vars_needed_*.json')):
    if f.endswith('_4.json'): continue
    try:
        j=json.load(open(f))
        for x in (j.get('variables') if isinstance(j,dict) else j): OTHERS.setdefault(x['id'],x)
        for x in (j.get('axes_needed',[]) if isinstance(j,dict) else []):
            if x['id'] not in AXES: AXES[x['id']]=dict(x,proposed_by=os.path.basename(f))
    except Exception as e: print('could not read',f,e)
PAGES={}; OBS=[]; OBS_TRACE={}
DATA_CLS=('VARIES','STATION','DERIVED','CODE-BUILT','CODE-DRAWN','UNPROVEN')
def N(id,type,name,axis,count,source,proof,forms=1,form_axis=None,alternates=1,units=None,written=None,status='live',outcomes=None,flags=None,flag_note=None,notes='',extra=None):
    if id in BASE: raise SystemExit('already in base: '+id)
    u=units if units is not None else count*forms*alternates
    r={'id':id,'type':type,'name':name,'axis':axis,'count':count,'forms':forms,'form_axis':form_axis,'alternates':alternates,'units':u,
       'written':(u if written is None else written),'status':status,'source':source}
    if outcomes is not None: r['outcomes']=outcomes
    fl=list(flags or []); fn=dict(flag_note or {})
    ax=AXES.get(axis)
    if ax:
        for a in ax.get('flags',[]):
            if a not in fl: fl.append(a); fn.setdefault(a,(ax.get('flag_note') or {}).get(a,''))
    r.update({'pages':[],'flags':fl,'flag_note':fn,'notes':notes,'proof':proof})
    if extra: r.update(extra)
    if id in OTHERS: r['also_proposed_by']=True
    NEED[id]=r
def var(id): return BASE.get(id) or NEED.get(id) or OTHERS.get(id)
def F(name,type,vars,ords,frm='free',locked=None,singleton=False,sel=None,flags=None,note=''):
    return dict(name=name,type=type,vars=vars,ords=list(ords) if isinstance(ords,(list,tuple,range)) else [ords],frm=frm,locked=locked or [],singleton=singleton,sel=sel,flags=flags or [],note=note)
def P(id,signal,fields,fix=(),labels=(),marks=None,note=None,kind=None,fixed_extra=None,drop_labels=()):
    """fix: ords of a data class that are filed under fixed on purpose. labels: strings to add. marks: ord -> name."""
    PAGES[id]=dict(signal=signal,fields=fields,fix=set(fix),labels=list(labels),marks=marks or {},note=note,kind=kind,fixed_extra=fixed_extra or {},drop=set(drop_labels))
def OB(row,pages):
    OBS.append(row)
    for p in pages: OBS_TRACE[p]=row['id']
def first_sentence(t): return (t or '').split('. ')[0].strip().rstrip('.')
def clean(s): return s.replace('—',',').replace(';',',')
GEN=re.compile(r'\(\d+px|~\d+/\d+|^(frame|section|t|l|sc|li|d|tbody|tfn|tcol): ')
def build(quiet=False):
    errs=[]; pages=[]; trace=[]
    for pid in ORDER:
        if pid not in PAGES: continue
        d=PAGES[pid]; m=META[pid]; raw=BYPAGE.get(pid,{})
        used={}; fields=[]; names=set()
        for f in d['fields']:
            if f['name'] in names: errs.append(f'{pid}: field name twice: {f["name"]}')
            if GEN.search(f['name']): errs.append(f'{pid}: generated name: {f["name"]}')
            names.add(f['name'])
            vs=[]; flags=list(f['flags']); fnotes=[]
            for item in f['vars']:
                vid,when=(item,None) if isinstance(item,str) else item
                v=var(vid)
                if not v: errs.append(f'{pid} / {f["name"]}: unknown var {vid}'); continue
                axis,count,per=v['axis'],v['count'],v.get('per')
                if axis in PER_MAP: axis,count=PER_MAP[axis]; per='JIAZI'
                e={'var':vid,'axis':axis,'count':count}
                if per: e['per']=per
                if when: e['when']=when
                vs.append(e)
                vflags=list(v.get('flags',[]))
                ax=AXES.get(axis)
                if ax is None and axis!='NONE': errs.append(f'{pid} / {f["name"]}: axis {axis} of {vid} not in base axes')
                axl=[ax] if ax else []
                if per and AXES.get(per): axl.append(AXES[per])
                for a in axl:
                    for fl in a.get('flags',[]):
                        if fl not in vflags: vflags.append(fl)
                if ax and ax['count']!=count and not (axis=='EVENT_KIND_GATE' and count==25): errs.append(f'{pid} / {f["name"]}: {vid} count {count} is not axis {axis} count {ax["count"]}')
                for fl in vflags:
                    if fl not in flags: flags.append(fl)
                    t=(v.get('flag_note') or {}).get(fl) or ''
                    if not t:
                        for a in axl:
                            t=(a.get('flag_note') or {}).get(fl) or ''
                            if t: break
                    t=first_sentence(t)
                    line=fl+': '+t if t else fl
                    if line not in fnotes and not (not t and any(l.startswith(fl+':') for l in fnotes)): fnotes.append(line)
            for o in f['ords']:
                if o not in raw: errs.append(f'{pid} / {f["name"]}: no raw ord {o}'); continue
                if o in used: errs.append(f'{pid}: ord {o} used twice ({used[o]} and {f["name"]})')
                used[o]=f['name']
            sel=f['sel'] or (raw[f['ords'][0]]['sel'] if f['ords'] and f['ords'][0] in raw else None)
            if not sel: errs.append(f'{pid} / {f["name"]}: no sel')
            note=f['note']
            if fnotes: note=(note.rstrip()+' ' if note else '')+'Flags: '+'. '.join(fnotes)+'.'
            RANK={'free':0,'seeker':1,'advisor':2}; pt=m['tiers'] or ['free','seeker','advisor']
            low=min(pt,key=lambda t:RANK[t]); frm=f['frm'] if RANK[f['frm']]>=RANK[low] else low   # a field is never seen below the lowest tier of its page
            rec={'field':f['name'],'vars':vs,'type':f['type'],'from':frm}
            if f['locked']: rec['locked_for']=f['locked']
            rec.update({'singleton':f['singleton'],'sel':sel,'flags':flags,'note':clean(note)})
            fields.append(rec)
            for o in f['ords']: trace.append({'page':pid,'ord':o,'to':'field','field':f['name'],'folded':len(f['ords'])>1})
        fixed={'labels':[],'icons':[],'images':[],'marks':[]}
        for o in sorted(raw):
            if o in used: continue
            r=raw[o]
            if r['cls'] in DATA_CLS and o not in d['fix']:
                errs.append(f'{pid}: ord {o} is {r["cls"]}, has no field and is not in fix: {r["field"]} {str(r.get("samples"))[:80]}')
            lst={'text':'labels','icon':'icons','image':'images','mark':'marks'}[r['kind']]
            vals=r.get('labels') or r.get('samples') or []
            if o in d['marks']: vals=[d['marks'][o]] if isinstance(d['marks'][o],str) else list(d['marks'][o])
            elif r['kind']=='mark': vals=[re.sub(r'\s+mark$','',r['field'].split(': ')[-1])]
            for vv in vals:
                if vv in d['drop']: continue
                if vv not in fixed[lst]: fixed[lst].append(vv)
            trace.append({'page':pid,'ord':o,'to':'fixed','list':lst})
        for l in d['labels']:
            if l not in fixed['labels']: fixed['labels'].append(l)
        for rd,nm in (('energy','The energy'),('zodiac','The zodiac'),('measures','The measures')):
            if pid.startswith('almanac.year.'+rd+'.'): fixed['labels'].insert(0,'{Year name} · '+nm)
        norm=[]
        for l in fixed['labels']:
            l=re.sub(r'^Part \d+ of \d+$','Part {k} of {n}',l)
            if l not in norm: norm.append(l)
        fixed['labels']=norm
        fixed['marks']=['Reader progress dots' if x=='progress dots' else x for x in fixed['marks']]
        for k,vv in d['fixed_extra'].items():
            for x in vv:
                if x not in fixed[k]: fixed[k].append(x)
        area=pid.split('.')[0]
        rec={'id':pid,'name':m['name'],'area':area,'kind':d['kind'] or m['kind'],'component':m['component'],'file':m['file'],'reach':m['reach'],'tiers':m['tiers'] or ['free','seeker','advisor'],'signal':d['signal'],'fields':fields,'fixed':fixed}
        if d['note']: rec['note']=clean(d['note'])
        pages.append(rec)
    for pid in FALLBACK:
        if pid not in OBS_TRACE: continue
        for o in sorted(BYPAGE.get(pid,{})): trace.append({'page':pid,'ord':o,'to':'obsolete','row':OBS_TRACE[pid]})
    json.dump({'pages':pages},open(OUT+'pages_4.json','w'),ensure_ascii=False,indent=2)
    json.dump({'trace':trace},open(OUT+'trace_4.json','w'),ensure_ascii=False,indent=1)
    json.dump({'variables':list(NEED.values()),'axes_needed':[]},open(OUT+'vars_needed_4.json','w'),ensure_ascii=False,indent=2)
    json.dump({'obsolete':OBS},open(OUT+'obsolete_pages_4.json','w'),ensure_ascii=False,indent=2)
    stamp=datetime.datetime.utcnow().strftime('%H:%M'); old={}
    if os.path.exists(OUT+'PROGRESS_4.md'):
        for l in open(OUT+'PROGRESS_4.md'):
            mm=re.match(r'- (\S+) done (\S+)',l)
            if mm: old[mm.group(1)]=mm.group(2)
    with open(OUT+'PROGRESS_4.md','w') as fh:
        fh.write('# 2P4 progress\n\nOne line a page, in the order of work/1a/pages.json. The page definitions are scripts in work/2/scripts_4 (lib.py and p_*.py). build.py writes every output again from them, so a restart loses nothing: run `python3 work/2/scripts_4/build.py`, then `python3 work/2/check_4.py`.\n\n')
        for pid in ORDER_ALL:
            if pid in PAGES: fh.write(f'- {pid} done {old.get(pid,stamp)} ({len(PAGES[pid]["fields"])} fields, {len(BYPAGE.get(pid,{}))} raw)\n')
            elif pid in OBS_TRACE: fh.write(f'- {pid} done {old.get(pid,stamp)} (obsolete row {OBS_TRACE[pid]}, {len(BYPAGE.get(pid,{}))} raw, ruling 24)\n')
        left=[p for p in ORDER_ALL if p not in PAGES and p not in OBS_TRACE]
        fh.write('\nLeft: '+(', '.join(left) if left else 'none')+'\n')
    nf=sum(len(p['fields']) for p in pages)
    if not quiet: print(f'pages {len(pages)}/{len(ORDER)} (+{len(OBS_TRACE)} obsolete of {len(FALLBACK)}) fields {nf} trace {len(trace)} need {len(NEED)} obsolete rows {len(OBS)} errors {len(errs)}')
    for e in errs[:80]: print('  ERR',e)
    return errs
