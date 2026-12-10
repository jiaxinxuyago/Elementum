import re,subprocess,collections
C=re.compile(r'((?:JourneyStage|RunSequence)\.jsx|runSequence\.css|qa-schema-sweep\.mjs):(\d+)')
P={'JourneyStage.jsx':'Elementum_App/src/components/journey/JourneyStage.jsx','RunSequence.jsx':'Elementum_App/src/components/journey/RunSequence.jsx','runSequence.css':'Elementum_App/src/components/journey/runSequence.css','qa-schema-sweep.mjs':'Elementum_App/tools/qa-schema-sweep.mjs'}
cache={}
def L(rev,f,n):
    k=(rev,f)
    if k not in cache: cache[k]=subprocess.run(['git','show',f'{rev}:{P[f]}'],capture_output=True,text=True).stdout.split('\n')
    a=cache[k]; return a[n-1].strip() if 0<n<=len(a) else None
def cites(rev):
    out=collections.Counter()
    for f in ['pages.json','variables.json','obsolete.json']:
        t=subprocess.run(['git','show',f'{rev}:Reading/Database/datamap/{f}'],capture_output=True,text=True).stdout
        for m in C.finditer(t): out[(m.group(1),int(m.group(2)))]+=1
    return out
old=cites('71ab0b9'); new=cites('ff14ac5')
oldlines=collections.Counter()
for (f,n),c in old.items(): oldlines[(f,L('71ab0b9',f,n))]+=c
newlines=collections.Counter()
for (f,n),c in new.items(): newlines[(f,L('ff14ac5',f,n))]+=c
print('old cites',sum(old.values()),'new cites',sum(new.values()))
lost=oldlines-newlines; gained=newlines-oldlines
print('line contents cited before but not after:')
for (f,l),c in lost.items(): print(' -',c,f,(l or 'NONE')[:120])
print('line contents cited after but not before:')
for (f,l),c in gained.items(): print(' +',c,f,(l or 'NONE')[:120])
