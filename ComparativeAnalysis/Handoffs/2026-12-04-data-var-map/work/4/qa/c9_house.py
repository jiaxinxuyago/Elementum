#!/usr/bin/env python3
# Check 9: house rules in what Phase 4 wrote: the fixed strings of stationViews.mjs, the two READMEs,
# and the generated files once the text taken from the source and from the station is set aside.
import re, json, glob, os
R = '/home/user/elementum'
WORDS = re.compile(r'\b(fate|destiny|lucky|fortune|verdict)\b', re.I)
def scan(name, text, allow_ident=True):
    out = []
    for i, line in enumerate(text.split('\n'), 1):
        probe = re.sub(r'`[^`]*`', '``', line)           # code spans are names, not prose
        if '—' in probe: out.append((i, 'em dash', line.strip()[:140]))
        if ';' in probe: out.append((i, 'semicolon', line.strip()[:140]))
        if WORDS.search(probe): out.append((i, 'word', line.strip()[:140]))
        if re.search(r'(?<![\w*])\*[^*\s][^*]*\*(?![\w*])', probe) or re.search(r'(?<![\w`])_[A-Za-z][^_`|]*_(?![\w`])', probe): out.append((i, 'italic?', line.strip()[:140]))
    print(f'{name}: {len(out)} hits')
    for o in out[:25]: print('   ', o)
# 1. the two hand-written READMEs
for f in ['Reading/Database/README.md', 'Reading/Database/datamap/README.md']:
    scan(f, open(f'{R}/{f}', encoding='utf8').read())
# 2. the fixed strings of the writer: every string literal and template literal
src = open(f'{R}/Elementum_App/tools/datamap/stationViews.mjs', encoding='utf8').read()
code = '\n'.join(l for l in src.split('\n') if not l.lstrip().startswith('//'))
lits = re.findall(r"'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.|\$\{[^}]*\})*)`|\"((?:[^\"\\\n]|\\.)*)\"", code)
strings = [a or b or c for a, b, c in lits]
prose = [s for s in strings if ' ' in s and len(s) > 12]
hits = []
for s in prose:
    p = re.sub(r'\$\{[^}]*\}', '', s)
    if 'STEM_BAND_PATTERN ×150' in s or 'parked until its data ruling' in s: continue   # the earlier note, kept as it was
    if '—' in p: hits.append(('em dash', s[:120]))
    if ';' in p: hits.append(('semicolon', s[:120]))
    if WORDS.search(re.sub(r'`[^`]*`|tpl_[a-z_]+|[a-z]+_verdict', '', p)): hits.append(('word', s[:120]))
    if re.search(r'(?<![\w*])\*[^*\s][^*]*\*(?![\w*])', p): hits.append(('italic', s[:120]))
print('stationViews.mjs prose strings', len(prose), 'hits', len(hits)); [print('   ', h) for h in hits[:20]]
# comments of the writer and of the twin tool's new lines
com = '\n'.join(l for l in src.split('\n') if l.lstrip().startswith('//'))
scan('stationViews.mjs comments', com)
# 3. the generated files, with the source's and the station's own words set aside:
#    keep only lines that hold no table cell (the fixed sentences and headings of the writer)
T = f'{R}/Reading/Database/templates'
files = glob.glob(f'{T}/by_axis/json/**/README.md', recursive=True) + [f'{T}/by_axis/json/_AXES.md', f'{T}/by_variable/_INDEX.md'] + glob.glob(f'{T}/by_variable/md/*.md')
total = 0; seen = {}
for f in files:
    for line in open(f, encoding='utf8').read().split('\n'):
        if line.startswith('|') or line.startswith('- ') or line.startswith('> #') or line.startswith('> This axis') or line.startswith('*'): continue   # rows repeat the source or the station
        if line.startswith('# ') or line.startswith('## ') and '×' in line or line.startswith('### ') and '×' in line: continue  # a title carries the axis name of the source
        probe = re.sub(r'`[^`]*`', '``', line)
        for kind, hit in (('em dash', '—' in probe), ('semicolon', ';' in probe), ('word', bool(WORDS.search(probe)))):
            if hit: total += 1; seen.setdefault((kind, line.strip()[:150]), []).append(os.path.relpath(f, T))
print('generated files scanned', len(files), 'fixed-sentence lines with a hit', total, 'distinct', len(seen))
for (kind, line), fl in list(seen.items())[:25]: print('   ', kind, '|', len(fl), 'files e.g.', fl[0], '|', line)
