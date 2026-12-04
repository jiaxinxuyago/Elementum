#!/usr/bin/env python3
"""QA check 1 and 7. Reads the QA walks (charts the census did not use) and compares each item on screen with the census, the trace and the map.
Prints: pages reached, slots on screen the census never saw, slots traced to fixed whose value changes with the chart, fields seen under their `from` tier,
and for each page signal the other pages it also matches."""
import json,glob,os,re,sys,collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from pageid_census import page_id
RAW='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa-raw/'
L=lambda p: json.load(open(p,encoding='utf-8'))
PJ=L(H+'/../datamap/pages.json'); P={p['id']:p for p in PJ['pages']}; FOLD={f['id']:f['into'] for f in PJ.get('folded_pages',[])}
T=L(H+'/../trace.json')['trace']; RF=L(H+'/../../1a/fields_raw.json')['fields']
O={o['id'] for o in L(H+'/../datamap/obsolete.json')['obsolete']}
STATE=[(re.compile(r'\.d-(open|tested|mixed|quiet)(?![\w-])'), '.d-{state}'), (re.compile(r'\.t-(core|cond|cat|fric)(?![\w-])'), '.t-{tone}'), (re.compile(r'\.(catalyst|friction|balanced)(?![\w-])'), '.{role}'), (re.compile(r'\.wm-(balanced|catalyst|friction)(?![\w-])'), '.wm-{role}'), (re.compile(r'\.(up|down|even)(?![\w-])'), '.{dir}'), (re.compile(r'\.(yang|yin)(?![\w-])'), '.{pol}'), (re.compile(r'\.(major|need|wm-dim|wm-focus|fut|now|pick|go|line|painted|aged|locked)(?![\w-])'), ''), (re.compile(r'\.(help|test|come)(?![\w-])'), '.{group}'), (re.compile(r'\.dmr-p[1-6](?![\w-])'), ''), (re.compile(r'\.w[1-3](?![\w-])'), '')]
def normp(p):
    for rx,to in STATE: p=rx.sub(to,p)
    return p
KIND={'t':'text','i':'icon','g':'image','m':'mark'}
tr={(t['page'],t['ord']):t for t in T}
raw=collections.defaultdict(list)
for r in RF: raw[(r['page'],r['kind'],r['sel'])].append(r)
snaps=[]
for f in sorted(glob.glob(RAW+'*.jsonl')):
    for line in open(f,encoding='utf-8'):
        try: r=json.loads(line)
        except Exception: continue
        try: pid=page_id(r)
        except Exception as e: pid=r['id']+'?'
        r['pid']=FOLD.get(pid,pid); snaps.append(r)
print('snapshots',len(snaps),'runs',sorted({(s['run']['chart'],s['run']['tier']) for s in snaps}))
seen=collections.Counter(s['pid'] for s in snaps)
print('map pages reached',sum(1 for p in P if seen[p]),'of',len(P)); print('  not reached:',[p for p in P if not seen[p]])
print('  page ids of the walk that are not map pages:',{k:v for k,v in seen.items() if k not in P})
# items
F=collections.defaultdict(lambda:{'vals':collections.defaultdict(set),'tiers':set(),'n':0})
pt=collections.defaultdict(set)
for s in snaps:
    pid=s['pid']; ch=s['run']['chart']; tier=s['run']['tier']; pt[pid].add(tier)
    for it in s['items']:
        k=it.get('k')
        if k=='probe' or k not in KIND: continue
        if it['p'].startswith('nav.tabbar') and pid!='app.tabbar': continue
        if k=='i' and it.get('mk') and not it.get('use'): k='m'
        if k=='t': v=it['t']
        elif k=='i': v=','.join(it.get('use') or []) or ('svg:'+it.get('fp','?'))
        elif k=='g': v=it.get('u') or ''
        else:
            d=it.get('d') or {}; v=(it.get('a') or it.get('c') or ('svg:'+it.get('fp','?')))+((' | '+d['style']) if d.get('style') else '')+((' | '+d['vars']) if d.get('vars') else '')
        key=(pid,KIND[k],normp(it['p'])); f=F[key]; f['vals'][ch].add(v); f['tiers'].add(tier); f['n']+=1
out={'new':[], 'fixedvary':[], 'tier':[]}
ORDER=['free','seeker','advisor']
fieldtiers=collections.defaultdict(set)
for key,f in F.items():
    pid,kind,sel=key
    if pid not in P: continue
    rows=raw.get(key) or raw.get((next((k for k,v in FOLD.items() if v==pid),pid),kind,sel))
    allv=set().union(*f['vals'].values())
    if not rows:
        out['new'].append((pid,kind,sel,sorted(f['tiers']),f['n'],sorted(allv)[:4])); continue
    dest=[tr[(r['page'],r['ord'])] for r in rows]
    tos={d['to'] for d in dest}
    cs=[c for c in f['vals'] if c!='q4']
    varies=len({frozenset(f['vals'][c]) for c in f['vals']})>1
    if tos=={'fixed'} and varies:
        cen=set(); [cen.update(r.get('samples') or []) for r in rows]
        newv=[v for v in allv if v not in cen]
        out['fixedvary'].append((pid,kind,sel,len(allv),sorted(allv)[:5],'new values:'+str(len(newv))))
    for d in dest:
        if d['to']=='field': fieldtiers[(d.get('at') or FOLD.get(d['page'],d['page']),d['field'])]|=f['tiers']
for (pid,fn),ts in fieldtiers.items():
    fld=next((x for x in P[pid]['fields'] if x['field']==fn),None)
    if not fld: continue
    low=min(ORDER.index(t) for t in ts)
    if low<ORDER.index(fld['from']): out['tier'].append((pid,fn,'from',fld['from'],'seen at',sorted(ts)))
    for t in fld.get('locked_for') or []:
        pass
# fields never seen in the QA walk on pages that were reached at the field's tier
unseen=[]
for pid,p in P.items():
    if not seen[pid]: continue
    for fld in p['fields']:
        if (pid,fld['field']) not in fieldtiers and any(ORDER.index(t)>=ORDER.index(fld['from']) for t in pt[pid]): unseen.append((pid,fld['field'],fld['from'],fld['type']))
json.dump({'new':out['new'],'fixedvary':out['fixedvary'],'tier':out['tier'],'unseen':unseen,'page_tiers':{k:sorted(v) for k,v in pt.items()}},open(H+'/compare_out.json','w'),ensure_ascii=False,indent=1)
print('slots on screen the census never saw',len(out['new']),'| traced to fixed and changing with the chart',len(out['fixedvary']),'| fields seen under their from tier',len(out['tier']),'| fields not seen',len(unseen))
# page tiers against the map
for pid,p in P.items():
    if seen[pid]:
        extra=[t for t in pt[pid] if t not in p['tiers']]
        if extra: print('  page seen at a tier the map does not list:',pid,p['tiers'],sorted(pt[pid]))
# signals
hits=collections.defaultdict(collections.Counter); tot=collections.Counter(); miss=collections.Counter(); bad=set()
info=collections.defaultdict(lambda: collections.defaultdict(set))
for s in snaps:
    pr=next((i for i in s['items'] if i.get('k')=='probe'),None)
    if not pr or s['pid'] not in P: continue
    if s.get('scope') is None and (s.get('sig') or {}).get('pop') : continue
    tot[s['pid']]+=1
    hit=set(h for h in pr.get('hit',[]) if not h.startswith('!')); bad|=set(h[1:] for h in pr.get('hit',[]) if h.startswith('!'))
    if s['pid'] not in hit: miss[s['pid']]+=1
    for h in hit: hits[h][s['pid']]+=1
    for k in ('hash','js','jsact','mains','dlg','phase'): info[s['pid']][k].add(str(pr.get(k)))
    info[s['pid']]['leaf'].add(re.sub(r'\d{4}-\d{2}-\d{2}','DATE',str(pr.get('leaf'))))
sig={}
for pid in P:
    sig[pid]={'snaps':tot[pid],'own_selector_missed':miss[pid],'selector_also_matches':{k:v for k,v in hits[pid].items() if k!=pid},'invalid_css':pid in bad,'probe':{k:sorted(v)[:6] for k,v in info[pid].items()}}
json.dump(sig,open(H+'/signals_out.json','w'),ensure_ascii=False,indent=1)
print('signals: pages with a snapshot',sum(1 for p in P if tot[p]),'| selector not valid CSS',len(bad),'| own selector missed on some snapshot',sum(1 for p in P if miss[p]),'| selector also matches other pages',sum(1 for p in P if sig[p]['selector_also_matches']))
