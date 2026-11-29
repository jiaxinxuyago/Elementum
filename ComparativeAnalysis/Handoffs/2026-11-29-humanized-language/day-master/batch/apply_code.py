# Applies old->new to the app's content code only: longest first, escaping the new text for the quote that wraps the match.
import json,sys,re
A='/home/user/Elementum/Elementum_App/src/'; pairs={}
for f in sys.argv[1:]:
    for x in json.load(open(f)):
        if x['new']!=x['text']: pairs[x['text']]=x['new']
code=[A+'content/k2.js',A+'content/pairs.js',A+'content/tgPatterns.js',A+'content/archetypeSource.js',A+'content/stemVariants.js',A+'components/journey/journeyData.js']
hit={k:0 for k in pairs}
for f in code:
    s=open(f).read(); o=s
    for old in sorted(pairs,key=len,reverse=True):
        new=pairs[old]
        for q in ("'",'"','`'):
            a=q+(old.replace('\\','\\\\').replace(q,'\\'+q))+q
            if a in s:
                b=q+(new.replace('\\','\\\\').replace(q,'\\'+q))+q
                hit[old]+=s.count(a); s=s.replace(a,b)
    if s!=o: open(f,'w').write(s)
m=[k for k,v in hit.items() if not v]
print('pairs',len(pairs),'code misses',len(m)); [print('  MISS',k[:110]) for k in m[:15]]
