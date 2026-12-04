# Adds the member lists of the three new axes with the most content to write (Phase 4 check, note 1).
# Read from the station keys, so a writer can read the cells off the card. Run once, from the repo root.
import json,glob,os,re
base='Reading/Database/templates/by_axis/json/'
p='Reading/Database/datamap/axes.json'; raw=open(p,encoding='utf-8').read(); d=json.loads(raw)
ax={x['id']:x for x in d['axes']}
# 1. FAMILY_ENERGY_STATE: the (function, state) cells of the day family of tpl_almanac, less the two the engine never makes
u=json.load(open(base+'TEMPLATED/tpl_almanac.json',encoding='utf-8'))['candidates']['units']
fam_order=ax['FAMILY']['members']; state_order=ax['ENERGY_STATE']['members']
cells=set()
for k in u:
    m=re.match(r'^ENERGY (\w+) · day\.(\w+)\.[ab]$',k)
    if m: cells.add((m.group(1),m.group(2)))
cells-={('mind','even'),('order','even')}
fes=[f'{f}.{s}' for f in fam_order for s in state_order if (f,s) in cells]
assert len(fes)==ax['FAMILY_ENERGY_STATE']['count'],(len(fes),sorted(cells))
# 2. GOD_DOMAIN_PERIOD_SIDE: god by the three parts of life it rules by side, from GOD.decade_lines
gods=ax['GOD']['members']; doms=ax['DOMAIN']['members']; sides=ax['PERIOD_SIDE']['members']
gdp=[]
files={os.path.basename(f)[:-5]:json.load(open(f,encoding='utf-8')) for f in glob.glob(base+'GOD/*.json')}
def god_file(g):
    for name,x in files.items():
        if name==g or x.get('key')==g or x.get('canonical_name')==g or x.get('$archetype')==g: return name,x
    return None,None
for g in gods:
    name,x=god_file(g)
    assert x is not None,g
    dl=x['candidates']['decade_lines']
    for dom in doms:
        hit=[k for k in dl if k.lower()==str(dom).lower()]
        if not hit: continue
        for s in sides:
            assert s in dl[hit[0]],(g,dom,s)
            gdp.append(f'{g}.{hit[0]}.{s}')
assert len(gdp)==ax['GOD_DOMAIN_PERIOD_SIDE']['count'],len(gdp)
# 3. FUNCTION_MEASURE_BAND: a trait by band and side, a style thread by its three stands
fm=ax['FUNCTION_MEASURE']['members']; bands=ax['LEVEL_BAND']['members']; dirs=ax['DIRECTION']['members']
threads=set()
for f in glob.glob(base+'FUNCTION_METRICS/*.json'):
    x=json.load(open(f,encoding='utf-8')); fn=x['candidates']['function'] if isinstance(x['candidates'].get('function'),str) else os.path.basename(f)[:-5]
    for b in x['candidates']['bars']:
        if b.get('ends') or b.get('kind')=='thread' or b.get('thread'): threads.add(f"{os.path.basename(f)[:-5]}.{b['key']}")
assert len(threads)==5,threads
fmb=[]
for m in fm:
    if m in threads: fmb+= [f'{m}.{b}' for b in bands]
    else: fmb+= [f'{m}.{b}.{dd}' for b in bands for dd in dirs]
assert len(fmb)==ax['FUNCTION_MEASURE_BAND']['count'],len(fmb)
def put(i,members,note):
    x=ax[i]; new={}
    for k,v in x.items():
        new[k]=v
        if k=='members_rule': new['members']=members
    if 'members' not in new: new['members']=members
    new['members_note']=note
    x.clear(); x.update(new)
put('FAMILY_ENERGY_STATE',fes,'Function, then the state of the period\'s energy. Read from the station keys of the day family of tpl_almanac, less mind.even and order.even, which the engine never makes.')
put('GOD_DOMAIN_PERIOD_SIDE',gdp,'God, then one of the three parts of life it rules, then the side of the period. Read from GOD.decade_lines.')
put('FUNCTION_MEASURE_BAND',fmb,'A trait: measure, band, side (60). A style thread: measure and stand, where low leans to its first end, mid is even and high leans to its second end (15).')
open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=2)+('\n' if raw.endswith('\n') else ''))
print(len(fes),fes[:4],len(gdp),gdp[:3],len(fmb),fmb[:3],fmb[-3:])
