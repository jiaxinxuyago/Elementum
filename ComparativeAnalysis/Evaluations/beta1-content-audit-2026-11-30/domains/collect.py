# Step 5a: read the four sealed reports' finding tables into findings-raw.json (one row per finding, as filed).
import re, json, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
out = []
for rep, who in [('sample-D', 'D'), ('sample-B', 'B'), ('sample-S', 'S'), ('cross', 'cross')]:
    for line in open(HERE + f'audit/{rep}.md', encoding='utf8'):
        if not re.match(r'^\|\s*[DBSX]-\d+\s*\|', line): continue
        c = [x.strip() for x in re.split(r'(?<!\\)\|', line.strip().strip('|'))]
        if len(c) != 8: raise SystemExit(f'{rep}: {c[0]} has {len(c)} cells')
        out.append(dict(zip(['id', 'severity', 'criterion', 'pages', 'key', 'quote', 'problem', 'fix'], c)) | {'auditor': who})
json.dump(out, open(HERE + 'findings-raw.json', 'w'), indent=1, ensure_ascii=False)
import collections; print(len(out), collections.Counter((f['auditor'], f['severity']) for f in out))
