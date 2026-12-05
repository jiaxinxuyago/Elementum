# python3 precache.py <build before> <build after> : the service worker's precache list of two builds.
# An entry is the file's url and a revision (a hash of its bytes, or null when the name holds the hash).
import sys, re, hashlib
HASH = re.compile(r'-[A-Za-z0-9_-]{8}(\.(?:js|css|json))')
def entries(d):
    t = open(d + '/sw.js').read()
    return sorted(re.findall(r'\{url:"([^"]+)",revision:(null|"[0-9a-f]+")\}', t)), hashlib.sha256(t.encode()).hexdigest()[:16]
a, ha = entries(sys.argv[1]); b, hb = entries(sys.argv[2])
sa = sorted(HASH.sub(r'\1', u) for u, _ in a); sb = sorted(HASH.sub(r'\1', u) for u, _ in b)
print(f'{len(a)} entries before, {len(b)} after. sw.js sha256 {ha} -> {hb}' + (' (the same file)' if ha == hb else ''))
print(f'  same list of files once the hash is taken out of each name: {sa == sb}')
print(f'  entries with exactly the same url and revision: {len(set(a) & set(b))}')
print(f'  only before: {sorted(set(sa) - set(sb))}   only after: {sorted(set(sb) - set(sa))}')
print(f'  DevBar in the list: before {any("DevBar" in u for u, _ in a)}, after {any("DevBar" in u for u, _ in b)}.  dataVarMap: before {any("dataVarMap" in u for u, _ in a)}, after {any("dataVarMap" in u for u, _ in b)}')
