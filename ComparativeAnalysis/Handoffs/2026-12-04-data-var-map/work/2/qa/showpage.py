#!/usr/bin/env python3
import json,sys,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
P={p['id']:p for p in json.load(open(H+'/datamap/pages.json'))['pages']}
N=int(sys.argv[2]) if len(sys.argv)>2 else 170
for pid in sys.argv[1].split(','):
    p=P[pid]; print('==',pid,'|',p['kind'],'|',p['component'],p['file'],'| tiers',p['tiers'],'| reach:',p['reach'][:160]); print('   signal:',json.dumps(p['signal'],ensure_ascii=False)[:400])
    if p.get('note'): print('   note:',p['note'][:300])
    for i,f in enumerate(p['fields']):
        vs=' + '.join(f"{e['var']} [{e['axis']}×{e['count']}]"+(f" when:{e['when'][:50]}" if e.get('when') else '') for e in f['vars'])
        print(f" {i+1}. {f['field']} | {f['type']} | from {f['from']}{' lock:'+','.join(f['locked_for']) if f['locked_for'] else ''}{' SING' if f['singleton'] else ''}{' ALL' if f.get('all_shown') else ''} | {vs} | sel: {f.get('sel','')[-70:]} | {''.join(x[0] for x in f['flags'])} | {(f.get('note') or '')[:N]}")
    fx=p.get('fixed') or {}
    print('   fixed:',{k:len(v) for k,v in fx.items()}, 'labels:',json.dumps(fx.get('labels',[])[:40],ensure_ascii=False)[:600])
