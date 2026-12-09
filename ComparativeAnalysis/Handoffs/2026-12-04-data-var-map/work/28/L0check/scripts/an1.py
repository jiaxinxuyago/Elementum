import json,sys,collections,re
S='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad'
pages=json.load(open('/home/user/elementum/Reading/Database/datamap/pages.json'))['pages']
tested=[p['id'] for p in pages if (p.get('signal') or {}).get('test')]
for d in ['main_live','l0_live','main_dev5','l0_dev5','planted_live']:
    try: sc=json.load(open(f'{S}/L0b/proof/{d}/screens.json'))
    except Exception as e: print(d,'no',e); continue
    by=collections.Counter(); full=collections.Counter(); d1=collections.Counter(); met=collections.Counter()
    for k,r in sc.items():
        by[(r['tier'],r['root'])]+=1
        if 'text' in r: full[(r['tier'],r['root'])]+=1
        for p in r.get('pages') or []: met[p]+=1
    roots=sorted(set(r for _,r in by))
    print('==',d,len(sc),'screens;',sum(1 for r in sc.values() if 'text' in r),'with own text;', sum(1 for r in sc.values() if r.get('same_as')),'same_as;', sum(1 for r in sc.values() if r.get('left_route')),'left_route')
    tiers=sorted(set(t for t,_ in by))
    for root in roots:
        print('   %-18s'%root,' '.join('%s %d/%d'%(t,by[(t,root)],full[(t,root)]) for t in tiers))
    print('   pages with a test:',len(tested),'met:',len([p for p in tested if met[p]]),'not met:',len([p for p in tested if not met[p]]))
    if d in('main_live','main_dev5'):
        print('   NOT MET:',', '.join(p for p in tested if not met[p]))
