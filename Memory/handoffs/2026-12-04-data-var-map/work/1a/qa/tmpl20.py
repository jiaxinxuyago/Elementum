# checker: template-level comparison (slot = kind + last segment + parent segment) for 24 page templates
import json,re,collections,sys
import compare as C
ff=C.ff; snaps=C.snaps
def k2(sel):
    segs=re.sub(r'::(before|after|placeholder)$','',sel).split(' > '); return (C.nseg(segs[-1]), C.nseg(segs[-2]) if len(segs)>1 else '')
KIND={'t':'text','i':'icon','g':'image','m':'mark','c':'mark'}
u=lambda s:(s.get('sig') or {}).get('u','') or ''; ey=lambda s:(s.get('sig') or {}).get('ey','') or ''; kids=lambda s:(s.get('sig') or {}).get('kids','') or ''
T=[('reading.catalogue',lambda s:s['id']=='reading.catalogue'),('reading.sheet',lambda s:s['id']=='reading.sheet'),('reading.wordsheet',lambda s:s['id']=='reading.wordsheet'),
('reading.energy',lambda s:s['id']=='reading.energy'),('reading.energy.own.hold',lambda s:s['id']=='reading.energy.own' and 'enp-hold' in u(s)),('reading.energy.own.why',lambda s:s['id']=='reading.energy.own' and 'enp-why' in u(s)),
('reading.energy.fn.measures',lambda s:s['id']=='reading.energy.fn' and 'fnp-measures' in u(s)),('reading.energy.fn.keywords',lambda s:s['id']=='reading.energy.fn' and 'fnp-kwpage' in u(s)),
('reading.dm.run',lambda s:s['id']=='reading.dm' and 'dmr-p3' in u(s)),('reading.dm.energies',lambda s:s['id']=='reading.dm' and ('dmr-p5' in u(s) or 'dmr-p6' in u(s))),
('reading.daymaster.five',lambda s:s['id']=='reading.daymaster' and 'dmp-five' in u(s) and s.get('card')==3 and 'hash' in s and s['hash']==''),
('guidance.domain.open',lambda s:s['id']=='guidance.domain' and s.get('card')==0 and s.get('sub','').endswith('t0')),
('guidance.chapters.open',lambda s:s['id']=='guidance.chapters' and ey(s)=='Your life chapters'),
('guidance.stars.open',lambda s:s['id']=='guidance.stars' and ey(s)=='Your stars'),
('guidance.blueprint.structure',lambda s:s['id']=='guidance.blueprint' and 'Your structure' in ey(s)),('guidance.blueprint.season',lambda s:s['id']=='guidance.blueprint' and 'season' in ey(s)),
('almanac.day',lambda s:s['id']=='almanac.day'),('almanac.hub',lambda s:s['id']=='almanac.hub'),('almanac.month',lambda s:s['id']=='almanac.month'),('almanac.year',lambda s:s['id']=='almanac.year'),
('compat.reveal',lambda s:s['id']=='compat.reveal'),('compat.fit.reading',lambda s:s['id']=='compat.fit' and 'cmp-leaf-read' in u(s)),
('profile.chart',lambda s:s['id']=='profile.chart'),('upgrade.sheet',lambda s:s['id']=='upgrade.sheet'),('firstrun.step4',lambda s:s['id']=='firstrun.step4'),('revelation.naming',lambda s:s['id']=='revelation.naming'),('reading.share',lambda s:s['id']=='reading.share'),('codex.hub',lambda s:s['id']=='codex.hub')]
tot=[0,0,0]
for pid,sel in T:
    cf=[x for x in ff if x['page']==pid]
    ck=collections.defaultdict(list)
    for x in cf: ck[(x['kind'],)+k2(x['sel'])].append(x)
    mine=collections.defaultdict(list); ns=0; runs=set()
    for s in snaps:
        if '>' in s['id'] or not sel(s): continue
        ns+=1; runs.add(s['tier'])
        for it in s['items']:
            if it['k']=='c': continue
            mine[(KIND[it['k']],)+k2(it['s'])].append((s['chart']+'/'+s['tier'],it))
    cs=set(k[1] for k in ck)
    miss={k:v for k,v in mine.items() if k not in ck and not (k[0]=='text' and any(C.nseg(z) in set(kk[1] for kk in ck if kk[0]=='text') for z in v[0][1]['s'].split(' > ')[-3:-1])) and not (k[0] in('icon','mark','image') and any((q,k[1],k[2]) in ck for q in ('icon','mark','image')))}
    ms=set(k[1] for k in mine)
    gone={k:v for k,v in ck.items() if k not in mine and k[1] not in ms and any(t in v[0]['tiers'] for t in runs) and v[0]['seen'][0]/max(1,v[0]['seen'][1])>0.5}
    tot[0]+=1; tot[1]+=len(miss); tot[2]+=len(gone)
    print(f'## {pid}: my snapshots {ns} tiers {sorted(runs)} | census fields {len(cf)} | on screen, no field at this slot {len(miss)} | census field (seen on most snapshots) not on my screen {len(gone)}')
    for k,v in sorted(miss.items(),key=lambda z:-len(z[1]))[:9]:
        it=v[0][1]; print('     +',k,'| n',len(v),'|',json.dumps(it.get('t') or it.get('v') or it.get('a'),ensure_ascii=False)[:80])
    for k,v in list(gone.items())[:6]:
        x=v[0]; print('     -',k,'|',x['field'][:36],x['seen'],json.dumps(x['samples'][:2],ensure_ascii=False)[:70])
print('templates',tot[0],'| slots on screen with no field',tot[1],'| fields not on screen',tot[2])
