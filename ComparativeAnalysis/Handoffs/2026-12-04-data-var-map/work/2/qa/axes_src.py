#!/usr/bin/env python3
"""QA check 2: open count_source of every axis at the line and show the code line there. Says when the name is not on that line."""
import json,re,os
APP='/home/user/elementum/Elementum_App/'
A=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../datamap/axes.json'))['axes']
out=[]
for a in A:
    cs=a['count_source']; m=re.match(r'^(?:src/)?([\w/.\-]+\.(?:jsx?|mjs)) · ([\w$]+):(\d+)',cs)
    if not m: out.append((a['id'],a['count'],'NO FILE:LINE',cs[:90])); continue
    f,name,ln=m.groups(); p=APP+'src/'+f
    if not os.path.exists(p): out.append((a['id'],a['count'],'FILE MISSING',f)); continue
    L=open(p,encoding='utf-8').read().split('\n'); ln=int(ln)
    line=L[ln-1] if ln<=len(L) else ''
    ok=name in line
    if not ok:
        near=[i+1 for i,x in enumerate(L) if re.search(r'\b'+re.escape(name)+r'\b',x)][:6]
        out.append((a['id'],a['count'],f'NAME NOT ON LINE {f}:{ln} ({name}) found at {near}',line.strip()[:100]))
    else: out.append((a['id'],a['count'],f'ok {f}:{ln}',line.strip()[:150]))
for o in out: print(' | '.join(str(x) for x in o))
