#!/usr/bin/env python3
"""QA check 7: tests every page signal of pages.json, all keys together (route, journey screen, reader id, selector), on every snapshot of the QA walks.
A signal is wrong when it misses snapshots of its own page, ambiguous when it matches snapshots of another page."""
import json,glob,os,re,sys,collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from pageid_census import page_id
RAW='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa-raw/'
PJ=json.load(open(H+'/../datamap/pages.json')); P={p['id']:p for p in PJ['pages']}; FOLD={f['id']:f['into'] for f in PJ.get('folded_pages',[])}
JS={'catalogue','run','sheet','element','elsec','domain','domains','chapters','stars','blueprint','daymaster','gcat','reveal'}
def rx(reader): return re.compile('^'+re.sub(r'\\\{[A-Za-z]+\\\}','.+',re.escape(reader))+'$')
snaps=[]
for f in sorted(glob.glob(RAW+'*.jsonl')):
    for line in open(f,encoding='utf-8'):
        r=json.loads(line); pid=page_id(r); pid=FOLD.get(pid,pid)
        pr=next((i for i in r['items'] if i.get('k')=='probe'),None)
        if pr and pid in P: snaps.append((pid,pr,(r.get('sig') or {}).get('pop')))
own=collections.Counter(); hit=collections.Counter(); other=collections.defaultdict(collections.Counter); untest=collections.defaultdict(set)
for pid,pr,pop in snaps:
    own[pid]+=1
    hits=set(h for h in pr.get('hit',[]) if not h.startswith('!')); bad=set(h[1:] for h in pr.get('hit',[]) if h.startswith('!'))
    for q,p in P.items():
        s=p['signal']; ok=True; tested=False
        if s['route']: tested=True; ok&=(pr.get('hash')=='#/'+s['route'])
        if s['screen'] and s['screen'] in JS and s['screen'] not in ('reveal','gcat'): tested=True; ok&=(pr.get('js')==s['screen'])
        elif s['screen'] and p['area']=='compat' and s['route']=='compat-friends': tested=True; ok&=(pr.get('phase')==s['screen'])
        elif s['screen']: untest[q].add('screen '+s['screen'])
        if s['reader']: tested=True; ok&=bool(pr.get('leaf') and rx(s['reader']).match(pr['leaf']))
        if s['selector']:
            if q in bad: untest[q].add('selector is not CSS'); 
            else: tested=True; ok&=(q in hits)
        if s['text']: untest[q].add('text')
        if not tested: untest[q].add('nothing testable'); continue
        if ok:
            if q==pid: hit[q]+=1
            else: other[q][pid]+=1
out={}
for q,p in P.items():
    out[q]={'own_snaps':own[q],'own_hit':hit[q],'also':dict(other[q]),'untestable':sorted(untest[q])}
json.dump(out,open(H+'/signal_test_out.json','w'),ensure_ascii=False,indent=1)
good=[q for q in P if own[q] and hit[q]==own[q] and not other[q] and not untest[q]]
print('pages with a snapshot',sum(1 for q in P if own[q]),'| signal exact on every snapshot and on no other page',len(good))
print('GOOD:',', '.join(good))
for q in P:
    o=out[q]
    if q in good: continue
    fl=[]
    if not own[q]: fl.append('no snapshot')
    elif hit[q]<own[q]: fl.append(f"misses own {own[q]-hit[q]}/{own[q]}")
    if o['also']: fl.append('also '+','.join(f"{k}:{v}" for k,v in list(o['also'].items())[:5])+(' ...' if len(o['also'])>5 else ''))
    if o['untestable']: fl.append('untestable: '+'; '.join(o['untestable']))
    print(q,'|',' | '.join(fl)[:230])
