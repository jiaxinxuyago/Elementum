# python3 files_compare.py <dir before> <dir after> : the built files of two builds.
# Which are gone, which are new, which changed their name, which changed their bytes, and, for every file of code that
# changed, whether it is the same code once the names of chunks are taken out (a chunk is named <Name>-<8 characters>.<ext>).
import sys, os, re, hashlib, difflib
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
def norm(b, strip_rev=False):
    t = HASH.sub(r'\1', b.decode('utf-8', 'replace'))
    return REV.sub('revision:*', t) if strip_rev else t
print('\nevery file that changed its name or its bytes, with the names of chunks taken out:')
differ = []
for s in renamed + bytes_only:
    x, y = norm(fa[sa[s]], s == 'sw.js'), norm(fb[sb[s]], s == 'sw.js')
    if x == y: print(f'  same code   {sa[s]}  ->  {sb[s]}')
    else: differ.append(s); print(f'  OTHER CODE  {sa[s]}  ->  {sb[s]}   ({len(fa[sa[s]])} -> {len(fb[sb[s]])} bytes)')
print(f'\n{len(renamed) + len(bytes_only) - len(differ)} of {len(renamed) + len(bytes_only)} changed files hold the same code but for chunk names. {len(differ)} hold other code: ' + ', '.join(differ))
for s in differ:
    x, y = norm(fa[sa[s]], s == 'sw.js'), norm(fb[sb[s]], s == 'sw.js')
    print(f'\n--- what changed in {s} (names of chunks taken out) ---')
    sm = difflib.SequenceMatcher(None, x, y, autojunk=False)
    n = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal': continue
        n += 1
        if n > 40: print('  ... more'); break
        print(f'  {tag}: before {x[max(0,i1-50):i1]!r} [[{x[i1:i2][:300]!r}]]  after [[{y[j1:j2][:300]!r}]]')
sys.exit(0)
