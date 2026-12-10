import json,collections,re
S='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad'
for d in ['main_live','main_dev5','main_dev_2t']:
    sc=json.load(open(f'{S}/L0b/proof/{d}/screens.json'))
    txt={k:r.get('text','')+'\n'+r.get('labels','') for k,r in sc.items() if 'text' in r}
    def n(p): return sum(1 for t in txt.values() if re.search(p,t))
    print('==',d,len(sc))
    for p in ['Your Day Master is now','A more exact reading','The Candle','The Rain','hour unknown','Ask anything about your path','Start typing a city','Their name','Rendering your card','Image saved','Founding','Seeker','Unlock','\\$','Sign in','Email','Password','Install','Welcome to']:
        print('   %-32s %d screens'%(p,n(p)))
    w=[k for k in txt if k.split('|')[2]=='welcome' and k.endswith('|')]
    for k in w: print('   welcome start text:',json.dumps(txt[k][:400],ensure_ascii=False))
    # depth-1 taps tried on capped routes
    for root in ['reveal','app-reading','app-daymaster']:
        for tier in sorted(set(r['tier'] for r in sc.values())):
            ks=[r for r in sc.values() if r['root']==root and r['tier']==tier]
            d1=set(r['steps'][0] for r in ks if r['steps'] and r['steps'][0]!='next')
            d2=set((r['steps'][0],[s for s in r['steps'] if s!='next'][1]) for r in ks if len([s for s in r['steps'] if s!='next'])>=2)
            print('   %s %s: %d records, first taps tried %d, second-level taps tried %d, max depth %d'%(root,tier,len(ks),len(d1),len(d2),max(r['depth'] for r in ks)))
