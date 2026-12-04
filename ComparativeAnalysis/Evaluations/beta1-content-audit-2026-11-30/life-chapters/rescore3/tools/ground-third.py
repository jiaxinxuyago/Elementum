# Final pass, item 3: which ground keys a page needs a third time, counted in page order (each chapter, then its
# current decade, then the later chapters), over a pages.json. Reads only.  python3 ground-third.py <pages.json>
import json, sys, re, collections
pages = [p for p in json.load(open(sys.argv[1])) if p['id'] != 'L999']
third = collections.Counter(); where = collections.defaultdict(list); twice = collections.Counter()
for p in pages:
    seen = collections.Counter()
    for s in p['sections']:
        k = s.get('key') or ''
        if '· ground.' not in k: continue
        base = re.sub(r'\.[bc]$', '', k); seen[base] += 1
        if seen[base] == 2: twice[base] += 1
        if seen[base] == 3: third[base] += 1; where[base].append(p['id'])
print('pages', len(pages))
print('second use, by key:', dict(twice))
for k, n in third.most_common(): print('third use:', k, n, where[k])
