#!/usr/bin/env python3
"""QA check 7: scores the working signals of preds.js on every snapshot of the second batch of walks (sig-raw) and the extra reaches.
For each page: snapshots of its own that the signal holds on, and snapshots of other pages it also holds on."""
import json,glob,os,sys,collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from pageid_census import page_id
RAW='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/sig-raw/'
PJ=json.load(open(H+'/../datamap/pages.json')); P={p['id']:p for p in PJ['pages']}; FOLD={f['id']:f['into'] for f in PJ.get('folded_pages',[])}
own=collections.Counter(); hit=collections.Counter(); other=collections.defaultdict(collections.Counter); multi=collections.Counter(); none=collections.Counter(); runs=set()
for f in sorted(glob.glob(RAW+'*.jsonl')):
    for line in open(f,encoding='utf-8'):
        r=json.loads(line); pid=page_id(r); pid=FOLD.get(pid,pid)
        pr=next((i for i in r['items'] if i.get('k')=='probe'),None)
        if not pr or 'hit2' not in pr or pid not in P: continue
        if pid=='app.tabbar': continue
        runs.add((r['run']['chart'],r['run']['tier'])); own[pid]+=1; h=set(pr['hit2'])
        if pid in h: hit[pid]+=1
        for q in h:
            if q!=pid: other[q][pid]+=1
        if not h: none[pid]+=1
tested=[q for q in P if own[q]]; exact=[q for q in tested if hit[q]==own[q] and not other[q]]
print('runs',sorted(runs)); print('pages with a snapshot',len(tested),'| working signal holds on every own snapshot and on no other page',len(exact))
for q in tested:
    if q in exact: continue
    print('  NOT EXACT',q,'own',own[q],'hit',hit[q],'also',dict(other[q]))
print('pages with no snapshot in this batch:',[q for q in P if not own[q]])
json.dump({'exact':exact,'tested':tested,'own':own,'hit':hit},open(H+'/preds_test_out.json','w'),indent=1)
