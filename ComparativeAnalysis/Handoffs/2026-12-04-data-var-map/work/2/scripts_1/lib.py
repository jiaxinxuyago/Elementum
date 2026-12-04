# 2P1 bookkeeping. Page definitions call P(), F(), N(). build() writes the outputs.
import json, os, glob, re, datetime
W='/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/'
OUT=W+'2/'
RAW=json.load(open(W+'1a/fields_raw.json'))['fields']
PG=json.load(open(W+'1a/pages.json'))
META={p['id']:p for p in PG['pages']}
ORDER=[p['id'] for p in PG['pages'] if p['id'].split('.')[0] in ('firstrun','revelation','reading','app')]
BYPAGE={}
for r in RAW: BYPAGE.setdefault(r['page'],{})[r['ord']]=r
def load_base():
    if os.path.exists(OUT+'base/variables.json'):
        v=json.load(open(OUT+'base/variables.json'))['variables']; a=json.load(open(OUT+'base/axes.json'))['axes']
    else: raise SystemExit('no base')
    return {x['id']:x for x in v},{x['id']:x for x in a}
BASE,AXES=load_base()
NEED={}   # my vars_needed
OTHERS={}
for f in glob.glob(OUT+'vars_needed_*.json'):
    if f.endswith('_1.json'): continue
    try:
        j=json.load(open(f)); 
        for x in (j.get('variables') if isinstance(j,dict) else j): OTHERS[x['id']]=x
    except Exception as e: print('could not read',f,e)
PAGES={}; DONE=[]
DATA_CLS=('VARIES','STATION','DERIVED','CODE-BUILT','CODE-DRAWN','UNPROVEN')
def N(id,type,name,axis,count,source,proof,forms=1,form_axis=None,alternates=1,units=None,written=None,status='live',outcomes=None,flags=None,flag_note=None,notes=''):
    if id in BASE: raise SystemExit('already in base: '+id)
    u=units if units is not None else count*forms*alternates
    r={'id':id,'type':type,'name':name,'axis':axis,'count':count,'forms':forms,'form_axis':form_axis,'alternates':alternates,'units':u,
       'written':((0 if type in ('derived','metric') else u) if written is None else written),'status':status,'source':source}
    if outcomes is not None: r['outcomes']=outcomes
    r.update({'pages':[],'flags':flags or [],'flag_note':flag_note or {},'notes':notes,'proof':proof})
    if id in OTHERS: r['also_proposed_by_another_builder']=True
    NEED[id]=r
def var(id):
    return BASE.get(id) or NEED.get(id) or OTHERS.get(id)
def F(name,type,vars,ords,frm='free',locked=None,singleton=False,sel=None,flags=None,note=''):
    return dict(name=name,type=type,vars=vars,ords=list(ords) if isinstance(ords,(list,tuple)) else [ords],frm=frm,locked=locked or [],singleton=singleton,sel=sel,flags=flags or [],note=note)
def P(id,signal,fields,fix_force=(),labels_extra=(),marks_names=None,note=None,kind=None,fixed_extra=None):
    PAGES[id]=dict(signal=signal,fields=fields,fix_force=set(fix_force),labels_extra=list(labels_extra),marks_names=marks_names or {},note=note,kind=kind,fixed_extra=fixed_extra or {})
    DONE.append(id)
def RP(pid,frm='free',locked=None):
    # the card reader's own progress: the dots and the line "k of n · m min" (same field name as builder 2 uses)
    ords=[o for o,r in sorted(BYPAGE[pid].items()) if r['sel'].endswith('div.lf-bar > div.lf-prog') or 'div.lf-meta > span' in r['sel']]
    if not ords: raise SystemExit('no reader chrome on '+pid)
    return F('Reader progress (page k of n, minutes)','derived',['derived.reader_progress'],ords,frm=frm,locked=locked,note='The dots and the line "k of n · m min" of the card reader (V5Reader.jsx:141 and :142). The page count and the minutes change with the chart and the tier.')
def flagline(vid,v):
    out=[]
    fn=v.get('flag_note') or {}
    ax=AXES.get(v['axis'],{})
    for f in v.get('flags',[]):
        t=fn.get(f) or (ax.get('flag_note') or {}).get(f) or ''
        t=t.split('. ')[0].strip().rstrip('.')
        out.append(f+': '+t if t else f)
    return out
def clean(s):
    return s.replace('—',',').replace(';',',')
def build():
    errs=[]; pages=[]; trace=[]
    for pid in ORDER:
        if pid not in PAGES: continue
        d=PAGES[pid]; m=META[pid]; raw=BYPAGE.get(pid,{})
        used={}; fields=[]; names=set()
        for f in d['fields']:
            if f['name'] in names: errs.append(f'{pid}: field name twice: {f["name"]}')
            names.add(f['name'])
            vs=[]; flags=list(f['flags']); fnotes=[]
            for item in f['vars']:
                vid,when=(item,None) if isinstance(item,str) else item
                v=var(vid)
                if not v: errs.append(f'{pid} / {f["name"]}: unknown var {vid}'); continue
                e={'var':vid,'axis':v['axis'],'count':v['count']}
                if when: e['when']=when
                vs.append(e)
                for fl in v.get('flags',[]):
                    if fl not in flags: flags.append(fl)
                ax=AXES.get(v['axis'])
                if ax is None and v['axis'] not in ('NONE',): errs.append(f'{pid} / {f["name"]}: axis {v["axis"]} of {vid} not in base axes')
                if ax:
                    for fl in ax.get('flags',[]):
                        if fl not in flags: flags.append(fl)
                    if ax['count']!=v['count']: errs.append(f'{pid} / {f["name"]}: {vid} count {v["count"]} is not axis {ax["id"]} count {ax["count"]}')
                for line in flagline(vid,v):
                    if line not in fnotes: fnotes.append(line)
                if ax:
                    for fl in ax.get('flags',[]):
                        if not any(l.startswith(fl) for l in fnotes):
                            t=(ax.get('flag_note') or {}).get(fl,'').split('. ')[0].rstrip('.')
                            fnotes.append(fl+': '+t if t else fl)
            for o in f['ords']:
                if o not in raw: errs.append(f'{pid} / {f["name"]}: no raw ord {o}'); continue
                if o in used: errs.append(f'{pid}: ord {o} used twice ({used[o]} and {f["name"]})')
                used[o]=f['name']
            sel=f['sel'] or (raw[f['ords'][0]]['sel'] if f['ords'] and f['ords'][0] in raw else None)
            if not sel: errs.append(f'{pid} / {f["name"]}: no sel')
            note=f['note']
            if fnotes: note=(note+' ' if note else '')+'Flags: '+'. '.join(fnotes)+'.'
            rec={'field':f['name'],'vars':vs,'type':f['type'],'from':f['frm']}
            rec['locked_for']=f['locked']
            rec.update({'singleton':f['singleton'],'sel':sel,'flags':flags,'note':clean(note)})
            fields.append(rec)
            for i,o in enumerate(f['ords']):
                trace.append({'page':pid,'ord':o,'to':'field','field':f['name'],'folded':len(f['ords'])>1})
        fixed={'labels':[],'icons':[],'images':[],'marks':[]}
        for o in sorted(raw):
            if o in used: continue
            r=raw[o]
            if r['cls'] in DATA_CLS and o not in d['fix_force']:
                errs.append(f'{pid}: ord {o} is {r["cls"]} and has no field and is not in fix_force: {r["field"]} {str(r.get("samples"))[:80]}')
            lst={'text':'labels','icon':'icons','image':'images','mark':'marks'}[r['kind']]
            vals=r.get('labels') or r.get('samples') or []
            if r['kind']=='mark':
                vals=[d['marks_names'].get(o) or re.sub(r'\s+mark$','',r['field'].split(': ')[-1])]
            if r['kind']=='text' and o in d['marks_names']: vals=[d['marks_names'][o]]
            for vv in vals:
                if isinstance(vv,str) and vv.startswith('data:image'): vv='ground plate (inline jpeg)'
                if vv not in fixed[lst]: fixed[lst].append(vv)
            trace.append({'page':pid,'ord':o,'to':'fixed','list':lst})
        for l in d['labels_extra']:
            if l not in fixed['labels']: fixed['labels'].append(l)
        for k,vv in d['fixed_extra'].items():
            for x in vv:
                if x not in fixed[k]: fixed[k].append(x)
        area=pid.split('.')[0]
        rec={'id':pid,'name':m['name'],'area':area,'kind':d['kind'] or m['kind'],'component':m['component'],'file':m['file'],'reach':m['reach'],'tiers':m['tiers'],'signal':d['signal'],'fields':fields,'fixed':fixed}
        if d['note']: rec['note']=clean(d['note'])
        pages.append(rec)
    # the two Day Master readings: say on each page what the other reading also draws
    grp={'A':[p for p in pages if p['id'].startswith('reading.daymaster.')],'B':[p for p in pages if p['id'].startswith('reading.dm.')]}
    skip=('derived.reader_progress',)
    def drawn(ps):
        d={}
        for p in ps:
            for f in p['fields']:
                for v in f['vars']:
                    if v['var'] not in skip: d.setdefault(v['var'],[]).append(p['id'].split('.')[-1])
        return d
    dA,dB=drawn(grp['A']),drawn(grp['B'])
    for key,other,oname,door,odoor in (('A',dB,'reading.dm','behind the name on the catalogue (DayMasterPage, MergedViews.jsx:108)','behind the seal in the wheel (RunSequence.jsx)'),('B',dA,'reading.daymaster','behind the seal in the wheel (RunSequence.jsx)','behind the name on the catalogue (DayMasterPage)')):
        for p in grp[key]:
            mine=[]
            for f in p['fields']:
                for v in f['vars']:
                    if v['var'] in other and v['var'] not in skip and v['var'] not in [m[0] for m in mine]: mine.append((v['var'],sorted(set(other[v['var']]))))
            t=f'Two Day Master readings are live at once. This page belongs to the one {door}. The other, {oname}.*, opens {odoor}. '
            t+=('Overlap, the variables this page draws that the other reading also draws: '+'. '.join(f"{a} ({oname}.{', '.join(b)})" for a,b in mine)+'.') if mine else 'This page draws no variable that the other reading draws.'
            p['note']=clean(t+(' '+p['note'] if p.get('note') else ''))
    json.dump({'pages':pages},open(OUT+'pages_1.json','w'),ensure_ascii=False,indent=2)
    json.dump({'trace':trace},open(OUT+'trace_1.json','w'),ensure_ascii=False,indent=1)
    json.dump({'variables':list(NEED.values())},open(OUT+'vars_needed_1.json','w'),ensure_ascii=False,indent=2)
    stamp=datetime.datetime.utcnow().strftime('%H:%M')
    old={}
    if os.path.exists(OUT+'PROGRESS_1.md'):
        for l in open(OUT+'PROGRESS_1.md'):
            mm=re.match(r'- (\S+) done (\S+)',l)
            if mm: old[mm.group(1)]=mm.group(2)
    with open(OUT+'PROGRESS_1.md','w') as fh:
        fh.write('# 2P1 progress\n\nOne line a page, in the order of work/1a/pages.json. The page definitions are scripts (lib.py, need.py and p_*.py, kept in work/2/scripts_1 and in the scratchpad folder 2p1), and build.py writes every output again from them.\n\n')
        for pid in ORDER:
            if pid in PAGES:
                n=len([f for f in PAGES[pid]['fields']])
                fh.write(f'- {pid} done {old.get(pid,stamp)} ({n} fields, {len(BYPAGE.get(pid,{}))} raw)\n')
        left=[p for p in ORDER if p not in PAGES]
        fh.write('\nLeft: '+(', '.join(left) if left else 'none')+'\n')
        fh.write('\nOther outputs: vars_needed_1.json, trace_1.json, obsolete_pages.json (the three legacy pages), disputes_1.md, check_1.py (run it, it must print PASS).\nTo build again after a restart: python3 work/2/scripts_1/build.py (a copy of the scratchpad scripts. It reads work/1a and work/2/base and writes every 2P1 output but disputes_1.md and check_1.py).\n')
    nf=sum(len(p['fields']) for p in pages)
    print(f'pages {len(pages)}/{len(ORDER)} fields {nf} trace {len(trace)} need {len(NEED)} errors {len(errs)}')
    for e in errs[:60]: print('  ERR',e)
    return errs
