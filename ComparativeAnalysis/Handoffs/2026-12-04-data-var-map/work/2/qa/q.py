#!/usr/bin/env python3
"""Lookup helper: q.py v <regex> | a <regex> | o <regex> | k"""
import json,sys,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
VJ=json.load(open(H+'/datamap/variables.json')); A=json.load(open(H+'/datamap/axes.json')); O=json.load(open(H+'/datamap/obsolete.json'))['obsolete']
m=sys.argv[1]; rx=re.compile(sys.argv[2]) if len(sys.argv)>2 else None; N=int(sys.argv[3]) if len(sys.argv)>3 else 300
if m=='v':
    for v in VJ['variables']:
        if rx.search(v['id']):
            s=v['source']; print(f"{v['id']} | {v['type']} | {v['axis']}×{v['count']} f{v['forms']}({v['form_axis']}) a{v['alternates']} u{v['units']} w{v['written']} {v['status']} | per={v.get('per')} | {s['kind']}:{s.get('path')} · {str(s.get('key'))[:120]} | flags {','.join(v['flags'])} | pages {len(v['pages'])} {v['pages'][:4]} | {(v.get('notes') or '')[:N]}")
elif m=='a':
    for a in A['axes']:
        if rx.search(a['id']): print(json.dumps({k:a[k] for k in a if k not in ('used_by',)},ensure_ascii=False)[:N*6])
elif m=='o':
    for o in O:
        if rx.search(o['id']): print(json.dumps(o,ensure_ascii=False)[:N*3])
elif m=='k':
    for k in VJ['keys']: print(json.dumps(k,ensure_ascii=False)[:N])
elif m=='al':
    print(json.dumps(A.get('aliases'),ensure_ascii=False)[:3000])
