import json,re,subprocess,os,sys,glob
T='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/t2'
APP=T+'/Elementum_App'
pages=json.load(open(T+'/Reading/Database/datamap/pages.json'))['pages']
sig={}; 
def sels(t):
    out=[]
    if t.get('visible'): out.append(t['visible'])
    out+=t.get('absent') or []
    if t.get('text'): out.append(t['text']['sel'])
    out+=[x['sel'] for x in (t.get('no_text') or [])]
    return out
for p in pages:
    for s in sels(p['signal']['test']):
        for c in re.findall(r'\.(-?[_a-zA-Z][\w-]*)',s): sig.setdefault(c,p['id'])
first={}
for p in pages:
    for f in p['fields']:
        sel=f.get('sel') or ''
        if not sel or sel.startswith('(from code)') or '[' in sel: continue
        for st in re.split(r'\s*>\s*|\s+',sel):
            st=re.sub(r'::[a-z]+$','',st)
            if re.match(r'^[a-z0-9]+~',st): continue
            cls=[c for c in st.split('.')[1:] if not re.search(r'[{#]',c)]
            if cls and cls[0] not in sig: first.setdefault(cls[0],(p['id'],f['field']))
files=[f for f in glob.glob(APP+'/src/**/*.js*',recursive=True) if '/components/dev/' not in f and f.endswith(('.js','.jsx'))]
src={f:open(f).read() for f in files}
def run(c):
    rx=re.compile(r'(?<![\w-])'+re.escape(c)+r'(?![\w-])')
    touched=[]
    for f,s in src.items():
        if c in s:
            n=rx.sub(c+'zz',s)
            if n!=s: open(f,'w').write(n); touched.append(f)
    r=subprocess.run(['node','tools/qa-schema-static.mjs'],cwd=APP,capture_output=True,text=True)
    for f in touched: open(f,'w').write(src[f])
    return r.returncode,r.stdout,len(touched)
which=sys.argv[1]
res=[]
if which=='signal':
    for c in sorted(sig):
        code,out,n=run(c); named=('class .'+c) in out or c in out.split('SCHEMA STATIC')[0]
        res.append((c,code,n,named))
        if code!=1: print('NO BITE',c,'files touched',n, out.split('\n')[0][:200],flush=True)
    print('signal classes',len(res),'exit 1:',sum(1 for r in res if r[1]==1),'named:',sum(1 for r in res if r[1]==1 and r[3]))
else:
    import random; random.seed(20261204); pick=random.sample(sorted(first),60)
    for c in pick:
        code,out,n=run(c); warned=('warn ' in out and c in out)
        res.append((c,code,n,warned))
        if not warned or code!=0: print('NO WARNING' if not warned else 'EXIT',c,code,'files touched',n,flush=True)
    print('field-only first classes tried',len(res),'of',len(first),'warned and exit 0:',sum(1 for r in res if r[3] and r[1]==0))
