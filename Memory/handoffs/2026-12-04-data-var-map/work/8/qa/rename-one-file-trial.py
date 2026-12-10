# For each class a page signal names that is a whole token in more than one JS file: rename it in one file alone,
# run the guard, put the file back. Usage: python3 rename-one-file-trial.py <scratch copy root>
import json,re,subprocess,sys,glob
T=sys.argv[1]; APP=T+'/Elementum_App'
pages=json.load(open(T+'/Reading/Database/datamap/pages.json'))['pages']
sig={}
for p in pages:
    t=p['signal']['test']; sels=[t.get('visible')] + (t.get('absent') or []) + ([t['text']['sel']] if t.get('text') else []) + [x['sel'] for x in (t.get('no_text') or [])]
    for s in filter(None,sels):
        for c in re.findall(r'\.(-?[_a-zA-Z][\w-]*)',s): sig.setdefault(c,set()).add(p['id'])
files=[f for f in glob.glob(APP+'/src/**/*.js*',recursive=True) if '/components/dev/' not in f and f.endswith(('.js','.jsx'))]
src={f:open(f).read() for f in files}
n=0; bit=0; quiet=[]
for c in sorted(sig):
    rx=re.compile(r'(?<![\w.-])'+re.escape(c)+r'(?![\w-])')
    if not re.search(r'[-_\d]',c): continue   # a plain word (on, open, come) is in the prose of many files: left out
    hold=[f for f,s in src.items() if rx.search(s)]
    if len(hold)<2: continue
    for f in hold:
        open(f,'w').write(rx.sub(c+'zz',src[f]))
        r=subprocess.run(['node','tools/qa-schema-static.mjs'],cwd=APP,capture_output=True,text=True)
        open(f,'w').write(src[f]); n+=1
        named=len([l for l in r.stdout.split('\n') if l.startswith('FAIL')])
        if r.returncode==1: bit+=1
        else: quiet.append(c+' in '+f.split('/src/')[1])
        print(('exit %d' % r.returncode), str(named).rjust(3), 'pages named ', c, 'in', f.split('/src/')[1], flush=True)
print('renames of one file alone:', n, ' exit 1:', bit, ' exit 0:', len(quiet))
