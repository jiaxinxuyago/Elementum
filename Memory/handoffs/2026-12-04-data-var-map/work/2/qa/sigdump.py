#!/usr/bin/env python3
"""Prints, for the pages of one family, what the walk saw in the DOM: reader id, unit classes, children, guide, eyebrow. usage: sigdump.py <prefix> [width]"""
import json,glob,sys,os,re,collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from pageid_census import page_id
RAW='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa-raw/'
pre=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 150
D=collections.defaultdict(lambda: collections.defaultdict(collections.Counter))
for f in sorted(glob.glob(RAW+'*.jsonl')):
    for line in open(f,encoding='utf-8'):
        r=json.loads(line); pid=page_id(r)
        if not pid.startswith(pre): continue
        s=r.get('sig') or {}; pr=next((i for i in r['items'] if i.get('k')=='probe'),{})
        d=D[pid]
        for k in ('ucls','kids','guide','ey','h','wk','main','st','pop'):
            if s.get(k): d[k][re.sub(r'\d{4}-\d{2}-\d{2}','DATE',str(s[k]))[:W]]+=1
        for k in ('hash','js','jsact','leaf','mains','dlg','phase'):
            if pr.get(k): d['probe.'+k][re.sub(r'\d{4}-\d{2}-\d{2}','DATE',str(pr[k]))[:W]]+=1
for pid,d in D.items():
    print('==',pid)
    for k,c in d.items(): print('   ',k,':',' || '.join(f"{v} ×{n}" for v,n in c.most_common(4)))
