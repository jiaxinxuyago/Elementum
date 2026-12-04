# Final pass, item 1: assigns a time opener from the bank to each coming-decade line so that, on the rescore2 pages, no
# page opens three of its units on the same three words (the per-page check), no opener leads more than a third of the
# lines, and no two lines of one function share a five-word run at their opening (the gate). Prints the assignment as JSON.
#   python3 tools/opener-assign.py <bodies.json> <pages.json>     bodies: {key: body that starts "You ..."}
import json, sys, re, random, collections
bodies = json.load(open(sys.argv[1])); pages = [p for p in json.load(open(sys.argv[2])) if p['id'] != 'L999']
FIXED = {'ENERGY order · decade.release.coming.a': 'In that decade you', 'ENERGY mind · decade.grow.late.coming.b': 'In that decade you'}
BANK = ['In that decade you', 'By then you', 'When that decade opens, you', 'Once that decade starts, you', 'Through those ten years you', 'Later on, you']
three = lambda o: ' '.join(o.lower().replace(',', '').split()[:3])
fill = lambda t: t.replace('{el}', 'Metal')
def first_sentence(t): return t.split('. ')[0]
def ok(key, o):
    t = o + ' ' + bodies[key][4:]  # body without "You "
    s = first_sentence(fill(t)); words = len(re.findall(r"[A-Za-z']+", fill(t)))
    return s.count(',') <= 2 and words <= 38
def run5(key, o):
    w = re.findall(r"[a-z']+", fill(o + ' ' + bodies[key][4:]).lower()); return ' '.join(w[:5]), ' '.join(w[1:6]), ' '.join(w[2:7])
seq = []
for p in pages:
    ks = [s['key'] for s in p['sections'] if s.get('key') and re.search(r'decade\.(grow|release)\.(late\.)?coming\.[ab]$', s['key'])]
    if len(ks) >= 3: seq.append(ks)
keys = list(bodies) + list(FIXED)
fn = lambda k: re.match(r'ENERGY (\w+)', k)[1]
def cost(a):
    c = 0
    for ks in seq:
        n = collections.Counter(three(a[k]) for k in ks); c += sum(100 for v in n.values() if v >= 3)
    tot = collections.Counter(a.values())
    c += sum(1000 for v in tot.values() if v * 3 > len(a))
    by = collections.defaultdict(set)
    for k in keys:
        for r in run5(k, a[k]) if k in bodies else []:
            if r in by[fn(k)]: c += 1000
            by[fn(k)].add(r)
    for k in bodies:
        if not ok(k, a[k]): c += 1000
    return c
random.seed(int(sys.argv[3]) if len(sys.argv) > 3 else 7)
best = None
for restart in range(30):
    a = dict(FIXED); a.update({k: random.choice([o for o in BANK if ok(k, o)] or BANK) for k in bodies})
    cur = cost(a)
    for it in range(4000):
        k = random.choice(list(bodies)); o = random.choice(BANK); old = a[k]
        if o == old: continue
        a[k] = o; c2 = cost(a)
        if c2 <= cur: cur = c2
        else: a[k] = old
        if cur == 0: break
    if best is None or cur < best[0]: best = (cur, dict(a))
    if best[0] == 0: break
print(json.dumps({'cost': best[0], 'counts': collections.Counter(best[1].values()), 'assign': {k: v for k, v in best[1].items() if k in bodies}}, indent=1, ensure_ascii=False))
