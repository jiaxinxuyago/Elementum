# Pulls every finding row out of audit/*.md into findings-raw.json (id, severity, criterion, pages, key, quote, problem, fix, auditor).
import re, json, glob, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
out = []
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]
    for line in open(f, encoding='utf8'):
        c = [x.strip() for x in re.split(r'(?<!\\)\|', line.strip().strip('|'))]
        if len(c) >= 8 and re.match(r'^\**(S[A-D]|X)-\d{3}\**$', c[0]) and re.sub(r'\*', '', c[1]) in ('MAJOR', 'MINOR', 'TWEAK'):
            out.append({'id': c[0].strip('*'), 'severity': c[1].strip('*'), 'criterion': c[2], 'pages': c[3], 'key': c[4], 'quote': c[5], 'problem': c[6], 'fix': ' | '.join(c[7:]), 'auditor': g})
json.dump(out, open(HERE + 'findings-raw.json', 'w'), indent=1, ensure_ascii=False)
print(len(out))
