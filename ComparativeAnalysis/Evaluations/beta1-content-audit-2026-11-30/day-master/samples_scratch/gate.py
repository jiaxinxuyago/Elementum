# Law gate for samples.json, then the real voice audit on a patched copy of the station.
import json, re, os, glob, shutil, subprocess, sys
ROOT='/home/user/Elementum'; ST=ROOT+'/Reading/Database/templates/by_axis/json/'
S=json.load(open('../samples.json'))
HEDGE=r"\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|maybe|could)\b|\byou can\b"
FATE=r"\b(fate|fated|destiny|lucky|luck|fortune|fortunes|verdict)\b"
BANNED=r"\b(delve|tapestry|testament|pivotal|crucial|intricate|robust|seamless|foster|underscore|showcase|leverage|vibrant|nestled|profound|realm|unlock|elevate|resonate|navigate|landscape|journey|trauma|trigger|boundaries|attachment style|regulate|nervous system|karma|cosmic|universe|palace|pillar|ten gods|room|tames?)\b"
SYS=r"\b(gate|gates|seat|seats|pillars?|branch|branches|stems?|officer star|seal|catalyst|friction|core)\b"
ABS=r"\b(never|always|nothing|nobody|everything|everyone)\b"
def wc(s): return len([w for w in s.split() if re.search(r"[a-zA-Z']",w)])
def budget(key):
    if 'yourNature_desc' in key: return (50,75)
    if 'dm_overview' in key: return (55,85)
    if 'dm_mechanism' in key: return (1,30)
    if 'cta_verdict' in key: return (1,30)
    if 'function.advise' in key: return (20,60)
    if 'turn' in key and 'bridge' not in key: return (10,35)
    if '.clause' in key: return (4,18)
    if 'tpl_codex_tests' in key: return (1,22)
    if 'tpl_ladder' in key or 'ladder.overrides' in key: return (1,28)
    if 'tpl_chart_line' in key: return (1,30)
    if 'tpl_type' in key: return (1,22)
    if 'caption' in key: return (1,6)
    if 'scenes' in key: return (1,30)
    return (1,40)
bad=0
COLON_OK=('nature_pair',)   # rung 1 is a ruled definition row with its colon
for r in S:
    n=len(r['samples']); print(r['code'], n, 'samples')
    for s in r['samples']:
        k=s['key']; new=s['new']; old=s['old']; w=wc(new); lo,hi=budget(k)
        def f(msg):
            global bad; bad+=1; print('  FAIL',k[:60],'::',msg)
        if not lo<=w<=hi: f(f'LEN {w} {(lo,hi)}')
        if re.search(r'[—–;]',new): f('PUNCT')
        if ':' in new and not any(c in k for c in COLON_OK): f('COLON')
        if re.search(r'[*_`]',new): f('ITALIC/CHAR')
        for name,rx in (('HEDGE',HEDGE),('FATE',FATE),('BANNED',BANNED),('SYSTEM',SYS)):
            m=re.search(rx,re.sub(r'\{[^}]+\}','',new),re.I)
            if m and not re.search(r'\b'+re.escape(m.group(0))+r'\b',old,re.I): f(f'{name} "{m.group(0)}"')
            elif m: print('  note',k[:50],'::',name,m.group(0),'(also in old)')
        m=re.search(ABS,new,re.I)
        if m: print('  note',k[:50],':: absolute',m.group(0), '(in old too)' if re.search(ABS,old,re.I) else '(NEW)')
        if new==old: f('UNCHANGED')
        so=sorted(re.findall(r"\{[^}$]+\}",old)); sn=sorted(re.findall(r"\{[^}]+\}",new))
        if 'proposed' not in k and 'allies' not in k and so!=sn: f(f'SLOT {so} -> {sn}')
        if 'yourNature_desc' in k:
            if not re.match(r"You\b",new): f('you-open')
            for sent in re.split(r'(?<=[.!?])\s+',new):
                if sent.count(',')>2: f('sentence over two commas')
            last=re.split(r'(?<=[.!?])\s+',new.strip())[-1]
            if wc(last)<8 or not re.search(r'\byou\b',last,re.I): f('close')
        print(f'  ok {w:>3}w  {k[:70]}')
# swap-gram: the new band paragraphs against the other 29 live ones and against each other
def grams(t):
    w=[x for x in re.sub(r"[^a-z' ]",' ',t.lower()).split() if re.search(r"[a-zA-Z']",x)]
    return {' '.join(w[i:i+4]) for i in range(len(w)-3)}
PIN={'甲':'jia','乙':'yi','丙':'bing','丁':'ding','戊':'wu','己':'ji','庚':'geng','辛':'xin','壬':'ren','癸':'gui'}
live={os.path.basename(f)[:-5]: json.load(open(f))['candidates']['yourNature_desc'] for f in glob.glob(ST+'STEM_BAND/*.json')}
newp={}
for r in S:
    for s in r['samples']:
        m=re.match(r'STEM_BAND (.)_(\w+) · yourNature_desc',s['key'])
        if m: newp[f'{PIN[m.group(1)]}_{m.group(2)}']=s['new']
corp={**live,**newp}
for k,t in newp.items():
    for k2,t2 in corp.items():
        if k2==k: continue
        sh=grams(t)&grams(t2)
        if sh: bad+=1; print('  FAIL swap-gram',k,'x',k2,sorted(sh))
print('swap-gram: checked',len(newp),'new paragraphs against',len(corp)-1,'others each')
print('LAW GATE', 'FAIL' if bad else 'PASS', bad)
