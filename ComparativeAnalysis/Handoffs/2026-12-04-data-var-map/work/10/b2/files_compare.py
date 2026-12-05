# python3 files_compare.py <dir before> <dir after> : the built files of two builds.
# Which are gone, which are new, which changed their name, which changed their bytes, and, for every file of code that
# changed, whether it is the same code once the names of chunks are taken out (a chunk is named <Name>-<8 characters>.<ext>).
import sys, os, re, hashlib
A, B = sys.argv[1:3]
def files(d):
    out = {}
    for root, _, fs in os.walk(d):
        for f in fs:
            p = os.path.join(root, f); out[os.path.relpath(p, d)] = open(p, 'rb').read()
    return out
HASH = re.compile(r'-[A-Za-z0-9_-]{8}(\.(?:js|css|json))')
stem = lambda n: HASH.sub(r'\1', n)
fa, fb = files(A), files(B)
def keyed(f):   # two chunks can share a name without its hash (content-*.js): they are told apart by size, larger first
    groups = {}
    for n in f: groups.setdefault(stem(n), []).append(n)
    out = {}
    for s, ns in groups.items():
        ns.sort(key=lambda n: (-len(f[n]), n))
        for i, n in enumerate(ns): out[s if len(ns) == 1 else f'{s} #{i + 1}'] = n
    return out
sa = keyed(fa); sb = keyed(fb)
gone = sorted(set(sa) - set(sb)); new = sorted(set(sb) - set(sa)); both = sorted(set(sa) & set(sb))
same = [s for s in both if sa[s] == sb[s] and fa[sa[s]] == fb[sb[s]]]
renamed = [s for s in both if sa[s] != sb[s]]
bytes_only = [s for s in both if sa[s] == sb[s] and fa[sa[s]] != fb[sb[s]]]
print(f'before: {len(fa)} files   after: {len(fb)} files')
print(f'gone: {len(gone)}  ' + ', '.join(sa[s] for s in gone))
print(f'new: {len(new)}  ' + ', '.join(sb[s] for s in new))
print(f'same name and same bytes: {len(same)}')
print(f'renamed (the hash in the name changed): {len(renamed)}')
print(f'same name, other bytes: {len(bytes_only)}  ' + ', '.join(bytes_only))
# the revision a precache list gives a file is a hash of its bytes: taken out with the names
REV = re.compile(r'revision:"[0-9a-f]{32}"|revision:null')
# With --aliases the short names one chunk gives its exports are taken out too. The bundler hands every export of a chunk
# a short name by its place in the list ("Ct as require_react"), so a chunk that stops exporting one thing renames the rest.
# What is kept of an import or export list is the real names, in order of name.
ALIASES = '--aliases' in sys.argv
LIST = re.compile(r'(import|export)\s*\{([^}]*)\}')
def real_names(m):
    items = [i.strip() for i in m.group(2).split(',') if i.strip()]
    if m.group(1) == 'import': items = [re.sub(r'^[\w$]+ as ', '', i) for i in items]      # short as real
    else: items = [re.sub(r' as [\w$]+$', '', i) for i in items]                            # real as short
    return m.group(1) + ' { ' + ', '.join(sorted(items)) + ' }'
def norm(b, strip_rev=False):
    t = HASH.sub(r'\1', b.decode('utf-8', 'replace'))
    if ALIASES: t = LIST.sub(real_names, t)
    return REV.sub('revision:*', t) if strip_rev else t
print('\nevery file that changed its name or its bytes, with the names of chunks taken out' + (' and the short names of exports taken out:' if ALIASES else ':'))
differ = []
for s in renamed + bytes_only:
    x, y = norm(fa[sa[s]], s == 'sw.js'), norm(fb[sb[s]], s == 'sw.js')
    if x == y: print(f'  same code   {sa[s]}  ->  {sb[s]}')
    else: differ.append(s); print(f'  OTHER CODE  {sa[s]}  ->  {sb[s]}   ({len(fa[sa[s]])} -> {len(fb[sb[s]])} bytes)')
print(f'\n{len(renamed) + len(bytes_only) - len(differ)} of {len(renamed) + len(bytes_only)} changed files hold the same code but for {'chunk names and the short names of exports' if ALIASES else 'chunk names'}. {len(differ)} hold other code: ' + ', '.join(differ))
if '--summary' in sys.argv: sys.exit(0)   # the lists only, no piece by piece difference
import subprocess, tempfile
SPLIT = re.compile(r'(?<=[;,{}])')
for s in differ:
    x, y = norm(fa[sa[s]], s == 'sw.js'), norm(fb[sb[s]], s == 'sw.js')
    print(f'\n--- what changed in {s} (names of chunks taken out, the code cut into pieces at ; , {{ }}) ---')
    with tempfile.TemporaryDirectory() as d:
        open(d + '/before', 'w').write('\n'.join(SPLIT.split(x)) + '\n'); open(d + '/after', 'w').write('\n'.join(SPLIT.split(y)) + '\n')
        out = subprocess.run(['diff', '--unchanged-line-format=', '--old-line-format=  before: %L', '--new-line-format=  after:  %L', d + '/before', d + '/after'], capture_output=True, text=True).stdout
    lines = out.splitlines()
    print(f'  {sum(1 for l in lines if l.startswith("  before"))} pieces only before, {sum(1 for l in lines if l.startswith("  after"))} pieces only after')
    for l in lines[:400]: print(l[:260])
    if len(lines) > 400: print(f'  ... {len(lines) - 400} more lines')
sys.exit(0)
