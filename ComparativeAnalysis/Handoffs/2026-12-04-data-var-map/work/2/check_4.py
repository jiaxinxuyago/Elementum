#!/usr/bin/env python3
# check_4.py: the self-check of page builder 2P4. Reads the outputs only. Exit 0 means pass.
import json, os, re, sys, glob, collections
W=os.path.dirname(os.path.abspath(__file__))+'/'
R=W+'../1a/'
raw=[x for x in json.load(open(R+'fields_raw.json'))['fields']]
mine=lambda i: i.startswith('almanac.year') or i=='profile' or i.startswith('profile.') or i.startswith('upgrade.')
raw=[x for x in raw if mine(x['page'])]
order=[p['id'] for p in json.load(open(R+'pages.json'))['pages'] if mine(p['id'])]
pages=json.load(open(W+'pages_4.json'))['pages']
trace=json.load(open(W+'trace_4.json'))['trace']
need=json.load(open(W+'vars_needed_4.json'))['variables']
obs=json.load(open(W+'obsolete_pages_4.json'))['obsolete']
base={x['id']:x for x in json.load(open(W+'base/variables.json'))['variables']}
axes={x['id']:x for x in json.load(open(W+'base/axes.json'))['axes']}
allneed={}
for f in sorted(glob.glob(W+'vars_needed_*.json')):
    j=json.load(open(f))
    for x in (j['variables'] if isinstance(j,dict) else j): allneed.setdefault(x['id'],x)
    for x in (j.get('axes_needed',[]) if isinstance(j,dict) else []): axes.setdefault(x['id'],x)   # an axis another builder proposes
errs=[]; E=errs.append
TYPES={'text.teaser','text.reading','text.vocab','text.template','metric','icon','image','derived'}
FLAGS={'NEW_AXIS','SPECIAL_FAMILY','COUNT_UNPROVEN','AXIS_CHANGED','NO_DOOR','NOT_IN_STATION'}
BAD=re.compile(r'—|;|\b(fate|destiny|lucky|fortune|verdict)\b',re.I)
GEN=re.compile(r'\(\d+px|~\d+/\d+|^(frame|section|t|l|sc|li|d|tbody|tfn|tcol|sg|barlab): ')
# 1. every raw field has one place
want=collections.Counter((x['page'],x['ord']) for x in raw)
got=collections.Counter((t['page'],t['ord']) for t in trace)
for k in want:
    if got[k]!=1: E(f'raw field {k} is in the trace {got[k]} times')
for k in got:
    if k not in want: E(f'trace row {k} is not a raw field of the area')
# 2. pages
pid_done={p['id'] for p in pages}; ob_ids={o['id'] for o in obs}
for i in order:
    if i.startswith('almanac.year.fallback.'):
        if i not in ob_ids: E(f'{i}: no obsolete row (ruling 24)')
        if i in pid_done: E(f'{i}: bound as a page, against ruling 24')
    elif i not in pid_done: E(f'{i}: page not written')
if 'almanac.year.old' not in ob_ids: E('almanac.year.old: no obsolete row')
if [p['id'] for p in pages]!=[i for i in order if i in pid_done]: E('pages are not in the order of work/1a/pages.json')
fieldnames={}
nf=0; types=collections.Counter(); flagc=collections.Counter(); usedvars=collections.Counter()
for p in pages:
    for k in ('id','name','area','kind','component','file','reach','tiers','signal','fields','fixed'):
        if k not in p: E(f'{p["id"]}: key {k} missing')
    if not p['fields'] and not any(p['fixed'][k] for k in p['fixed']): E(f'{p["id"]}: no fields and no fixed items')
    names=set()
    for f in p['fields']:
        nf+=1; n=f.get('field','')
        if not n: E(f'{p["id"]}: a field with no name')
        if n in names: E(f'{p["id"]}: field name twice: {n}')
        names.add(n)
        if GEN.search(n): E(f'{p["id"]}: generated name left: {n}')
        if f.get('type') not in TYPES: E(f'{p["id"]} / {n}: type {f.get("type")}')
        if f.get('from') not in ('free','seeker','advisor'): E(f'{p["id"]} / {n}: from {f.get("from")}')
        if not f.get('sel'): E(f'{p["id"]} / {n}: no sel')
        if not isinstance(f.get('singleton'),bool): E(f'{p["id"]} / {n}: singleton')
        if not f.get('vars'): E(f'{p["id"]} / {n}: no vars')
        if BAD.search(n) or BAD.search(f.get('note','')): E(f'{p["id"]} / {n}: a word or mark that is not plain: {BAD.search(n+" "+f.get("note","")).group(0)}')
        types[f['type']]+=1
        must=set()
        for v in f.get('vars',[]):
            vid=v.get('var'); usedvars[vid]+=1
            rec=base.get(vid) or allneed.get(vid)
            if not rec: E(f'{p["id"]} / {n}: var {vid} is in no base and no vars_needed file'); continue
            if 'axis' not in v or 'count' not in v: E(f'{p["id"]} / {n}: var {vid} lacks axis or count'); continue
            if v['axis']!=rec['axis'] or v['count']!=rec['count']: E(f'{p["id"]} / {n}: {vid} is {v["axis"]} × {v["count"]} here and {rec["axis"]} × {rec["count"]} in its record')
            if rec.get('per') and v.get('per')!=rec['per']: E(f'{p["id"]} / {n}: {vid} lacks per {rec["per"]} (ruling 26)')
            if v['axis'].startswith('JIAZI_'): E(f'{p["id"]} / {n}: {vid} is bound to a year compound (ruling 26)')
            ax=axes.get(v['axis'])
            if v['axis']!='NONE' and not ax: E(f'{p["id"]} / {n}: axis {v["axis"]} not in base axes')
            if ax and ax['count']!=v['count']: E(f'{p["id"]} / {n}: {vid} count {v["count"]} is not the axis count {ax["count"]}')
            must|=set(rec.get('flags',[]))
            if ax: must|=set(ax.get('flags',[]))
            if v.get('per') and axes.get(v['per']): must|=set(axes[v['per']].get('flags',[]))
        for fl in f.get('flags',[]):
            flagc[fl]+=1
            if fl not in FLAGS: E(f'{p["id"]} / {n}: flag {fl}')
            if fl+':' not in f.get('note','') and fl not in f.get('note',''): E(f'{p["id"]} / {n}: flag {fl} with no line in the note')
        miss=must-set(f.get('flags',[]))
        if miss: E(f'{p["id"]} / {n}: flags of its variables not carried: {sorted(miss)}')
    fieldnames[p['id']]=names
    for k in ('labels','icons','images','marks'):
        if k not in p['fixed']: E(f'{p["id"]}: fixed.{k} missing')
# 3. trace points at real places
for t in trace:
    if t['to']=='field':
        if t['field'] not in fieldnames.get(t['page'],()): E(f'trace {t["page"]} {t["ord"]}: field {t["field"]} not on the page')
    elif t['to']=='fixed':
        if t['page'] not in fieldnames: E(f'trace {t["page"]} {t["ord"]}: page not written')
    elif t['to']=='obsolete':
        if t['row'] not in ob_ids: E(f'trace {t["page"]} {t["ord"]}: obsolete row {t["row"]} missing')
    else: E(f'trace {t["page"]} {t["ord"]}: to {t["to"]}')
# 4. needed variables
for v in need:
    for k in ('id','type','name','axis','count','forms','alternates','units','written','status','source','flags','flag_note','notes','proof'):
        if k not in v: E(f'need {v.get("id")}: key {k} missing')
    if v['id'] in base: E(f'need {v["id"]}: already in the base')
    if v['type'] not in TYPES: E(f'need {v["id"]}: type {v["type"]}')
    if v['axis']!='NONE' and v['axis'] not in axes: E(f'need {v["id"]}: axis {v["axis"]} not in base axes')
    if v['axis'] in axes and axes[v['axis']]['count']!=v['count']: E(f'need {v["id"]}: count {v["count"]} is not the axis count')
    if v['id'] not in usedvars: E(f'need {v["id"]}: no field draws it')
    if not v['proof']: E(f'need {v["id"]}: no proof')
    if v['source'].get('kind')=='code' and v['type'].startswith('text') and 'NOT_IN_STATION' not in v['flags']: E(f'need {v["id"]}: code text without NOT_IN_STATION')
    for fl in v['flags']:
        if not v['flag_note'].get(fl): E(f'need {v["id"]}: flag {fl} has no flag_note')
    t=' '.join([v['name'],v['notes'],v['proof']])
    if BAD.search(t): E(f'need {v["id"]}: a word or mark that is not plain: {BAD.search(t).group(0)}')
for o in obs:
    for k in ('id','what','lives_in','status','why','replaced_by','flags','card_shape','draws'):
        if k not in o: E(f'obsolete {o.get("id")}: key {k} missing')
    if o['status']!='old_design_only': E(f'obsolete {o["id"]}: status {o["status"]}')
    t=' '.join(str(o.get(k) or '') for k in ('why','draws','card_shape','for_the_owner'))
    if BAD.search(t): E(f'obsolete {o["id"]}: a word or mark that is not plain: {BAD.search(t).group(0)}')
for fn in ('disputes_4.md','PROGRESS_4.md'):
    if not os.path.exists(W+fn): E(fn+' missing')
    else:
        t=open(W+fn).read()
        m=BAD.search(t)
        if m: E(f'{fn}: a word or mark that is not plain: {m.group(0)}')
tr=collections.Counter(t['to'] for t in trace)
print(f'2P4 check: pages {len(pages)} of {len([i for i in order if not i.startswith("almanac.year.fallback.")])}, obsolete rows {len(obs)}, raw fields {len(raw)}, trace {len(trace)} ({dict(tr)})')
print(f'fields {nf} by type {dict(types)}')
print(f'vars drawn {len(usedvars)} (base {sum(1 for v in usedvars if v in base)}, needed by me {sum(1 for v in usedvars if v in {x["id"] for x in need})}, needed by others {sum(1 for v in usedvars if v not in base and v not in {x["id"] for x in need})}), my vars_needed {len(need)} by type {dict(collections.Counter(v["type"] for v in need))}')
print(f'flags on fields {dict(flagc)}')
if errs:
    print(f'FAIL: {len(errs)} errors')
    for e in errs[:80]: print('  ',e)
    sys.exit(1)
print('PASS')
