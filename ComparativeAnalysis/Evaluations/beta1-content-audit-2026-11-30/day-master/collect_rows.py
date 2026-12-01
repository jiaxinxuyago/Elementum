# Parses the finding tables of audit/*.md into audit_rows.json (one row per auditor finding).   python3 collect_rows.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
rows = []
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    for line in open(f, encoding='utf8'):
        if not line.startswith('|'): continue
        c = [x.strip() for x in re.split(r'(?<!\\)\|', line.strip().strip('|'))]
        if len(c) >= 8 and re.match(r'^(G[A-E]|X)-\d+', c[0]):
            m = re.search(r'MAJOR|MINOR|TWEAK', c[1])
            rows.append(dict(id=c[0], sev=m.group(0) if m else c[1], flag=c[1], crit=c[2], pages=c[3], key=c[4], quote=c[5], problem=c[6], fix=' | '.join(c[7:]), src=os.path.basename(f)[:-3]))
json.dump(rows, open(HERE + 'audit_rows.json', 'w'), ensure_ascii=False, indent=1)
print(len(rows), dict(collections.Counter(r['sev'] for r in rows)))
