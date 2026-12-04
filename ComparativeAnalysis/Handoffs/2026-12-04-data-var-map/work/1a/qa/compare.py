# checker: compare own walk items with the census fields, area by area
import json,re,sys,glob,collections
Q='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa1a/'
ff=json.load(open('../fields_raw.json'))['fields']
pages=[p['id'] for p in json.load(open('../pages.json'))['pages']] if isinstance(json.load(open('../pages.json')),dict) and 'pages' in json.load(open('../pages.json')) else None
def nseg(s):
    s=s.strip()
    s=re.sub(r'::(before|after|placeholder)$','',s)
    if s.startswith('svg~') or s=='svg': return 'svg'
    if '~' in s: return s
    parts=s.split('.')
    return parts[0]+('.'+parts[1] if len(parts)>1 else '')
def key2(sel):
    segs=[x for x in sel.split(' > ')]
    return nseg(segs[-1]), (nseg(segs[-2]) if len(segs)>1 else '')
KIND={'t':'text','i':'icon','g':'image','m':'mark','c':'mark'}
snaps=[]
for f in sorted(glob.glob(Q+'*.jsonl')):
    for l in open(f):
        try:
            _r=json.loads(l)
            if 'items' in _r: _r.setdefault('hash',''); snaps.append(_r)
        except: pass
# drop the welcome overlay my own walker left open over later pages, and the tab bar (its own census page)
W=collections.defaultdict(set)
for sn in snaps:
    if sn['id']=='upgrade.welcome':
        for it in sn['items']: W[(sn['chart'],sn['tier'])].add((it['s'],it.get('t') or it.get('v') or ''))
for sn in snaps:
    if sn['id'] in('upgrade.welcome',): continue
    w=W[(sn['chart'],sn['tier'])]
    sn['items']=[it for it in sn['items'] if (it['s'],it.get('t') or it.get('v') or '') not in w and not (sn['id']!='app.tabbar' and ('nav.tabbar' in it['s'] or 'button.tab' in it['s'] or 'span.tico' in it['s']))]
def area_of(sid):
    sid=sid.replace('>modal','').replace('>scene','')
    return sid
PG=set(x['page'] for x in ff)
def census_for(area):
    if area in PG: return [x for x in ff if x['page']==area]
    return [x for x in ff if x['page'].startswith(area+'.')]
if __name__=='__main__':
    areas=sys.argv[1:] or sorted(set(area_of(s['id']) for s in snaps if '>' not in s['id']))
    for area in areas:
        cf=census_for(area)
        ck=collections.defaultdict(list)
        for x in cf: ck[(x['kind'],key2(x['sel'])[0])].append(x)
        mine=collections.defaultdict(list); anc=collections.defaultdict(set)
        ns=0
        for s in snaps:
            if area_of(s['id'])!=area or '>' in s['id']: continue
            ns+=1
            for it in s['items']:
                k=KIND[it['k']]
                segs=[nseg(z) for z in it['s'].split(' > ')]
                mine[(k,segs[-1])].append((s['chart'],s['tier'],s.get('sub',''),s.get('card',''),it))
                for z in segs: anc[k].add(z)
                anc['any'].add(segs[-1])
        cseg=collections.defaultdict(set)
        for (kk,sg) in ck: cseg[kk].add(sg)
        def covered(k,v):
            if k in ck: return True
            if k[0]=='text':
                return all(any(nseg(z) in cseg['text'] for z in it['s'].split(' > ')[-3:]) for *_,it in v)
            return False
        miss=[(k,v) for k,v in mine.items() if k[0] in ('text','icon','image') and not covered(k,v)]
        # marks: my 'm' (inline svg) must be covered by any census kind at same seg
        allseg=set(k[1] for k in ck)
        mmiss=[(k,v) for k,v in mine.items() if k[0]=='mark' and v[0][4]['k']=='m' and k[1] not in allseg]
        notseen=[(k,v) for k,v in ck.items() if k not in mine and k[1] not in anc['any'] and k[1] not in anc[k[0]] and not any(k[1] in anc[q] for q in anc)]
        print(f'## {area}: my snaps {ns}, census fields {len(cf)}, my keys {len(mine)}, census keys {len(ck)} | on screen no field {len(miss)} | drawn mark no field {len(mmiss)} | census not seen by me {len(notseen)}')
        for k,v in sorted(miss,key=lambda z:-len(z[1]))[:40]:
            ex=v[0][4]; ch=sorted(set((a,b) for a,b,_,_,_ in v))
            print('   MISS',k[0],k[1],'| n',len(v),'|',' > '.join(ex['s'].split(' > ')[-3:])[:80],'|',json.dumps(ex.get('t') or ex.get('v'),ensure_ascii=False)[:90],'|',len(ch),'runs', 'pseudo' if ex.get('pseudo') else '', 'svgtext' if ex.get('svg') else '')
        for k,v in mmiss[:15]:
            ex=v[0][4]; print('   MARK?',k[1],'| n',len(v),'|',' > '.join(ex['s'].split(' > ')[-3:])[:80],'| aria',ex.get('a','')[:60],'| nodes',ex.get('n'))
        for k,v in sorted(notseen,key=lambda z:-z[1][0]['seen'][0])[:40]:
            x=v[0]; print('   NOTSEEN',k[0],k[1],'|',x['page'],'|',x['field'][:40],'| seen',x['seen'],'tiers',''.join(t[0] for t in x['tiers']),'|',json.dumps(x['samples'][:2],ensure_ascii=False)[:90])
