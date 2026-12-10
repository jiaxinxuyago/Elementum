"""Check 8: house rules in what Phase 3 wrote by hand. No em dash, no semicolon, no italic, none of fate, destiny, lucky, fortune, verdict.
Exempt: text quoted from the station (ids, keys, the reasons of obsolete rows) and the old hand-written sentences that were not edited."""
from common import *
import subprocess
BAD = re.compile(r'(?<![\w.·_`])(fate|destiny|lucky|fortune|verdict)(?![\w])', re.I)
def hits(s):
    out = []
    if '—' in s or '–' in s: out.append('dash')
    if ';' in s: out.append('semicolon')
    if BAD.search(s): out.append('banned word ' + BAD.search(s).group(0))
    t = re.sub(r'`[^`]*`', '', s); t = re.sub(r'\*\*[^*]+\*\*', '', t)
    if re.search(r'(?<![\w*\\])\*[^*\s][^*]*\*(?![\w*])', t) or re.search(r'(?<![\w\\])_[^_\s][^_]*_(?![\w])', t): out.append('italic')
    return out
tot = 0
# 1. the tools: comments and string literals
APP = ROOT + '/Elementum_App/tools/'
print('== tools: comments and strings')
for f in ('build-data-var-map.mjs', 'datamap/load.mjs', 'datamap/docs.mjs', 'datamap/xlsx.mjs', 'datamap/devModule.mjs', 'qa-data-var-map.mjs'):
    src = open(APP + f, encoding='utf-8').read().split('\n'); n = 0
    for i, l in enumerate(src, 1):
        parts = []
        m = re.search(r'(^|\s)//(.*)$', l)
        if m: parts.append(m.group(2))
        code_part = l[:m.start()] if m else l
        for sm in re.finditer(r"'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`|\"((?:[^\"\\]|\\.)*)\"", code_part): parts.append(next(g for g in sm.groups() if g is not None))
        for p in parts:
            p2 = re.sub(r'\$\{[^}]*\}', '', p)
            if re.fullmatch(r'[\s;,|/\\^$()\[\].*+?:=<>!-]*', p2): continue
            h = [x for x in hits(p2) if not (x == 'semicolon' and re.search(r'[\\\[\]()^$]', p2) and len(p2) < 40)]
            # a regular expression or a test for the characters themselves is not prose
            if h and not re.search(r"includes\('[;—–]'\)|BAD = |fail\('prose'", l): print(f'   {f}:{i}: {h}: {p.strip()[:150]}'); n += 1
    tot += n; print(f'   {f}: {n} hits')
first = open(APP + 'obsolete/build-field-map-xlsx.mjs', encoding='utf-8').readline(); print('   first line of the retired tool:', hits(first) or 'clean')
# 2. the hand-written lines of REA_03 that are new or edited (not in the archive copy), outside the generated blocks
new = open(REA03, encoding='utf-8').read(); old = set(open(ROOT + '/Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md', encoding='utf-8').read().split('\n'))
hand = re.sub(r'<!-- GENERATED:datamap:(\w+) START -->.*?<!-- GENERATED:datamap:\1 END -->', '', new, flags=re.S)
print('== REA_03, hand-written lines that are not in the archive copy')
n = 0; k = 0
for l in hand.split('\n'):
    if not l.strip() or l in old: continue
    k += 1
    # an edited sentence keeps old words: test only the part Phase 3 wrote where the line holds a "Corrected" mark
    h = hits(l)
    if h: print(f'   {h}: {l[:230]}'); n += 1
print(f'   {k} new or edited lines, {n} with a hit'); tot += n
# 3. the generated blocks: every line. A hit is exempt when the same words stand in the source JSON (a quoted note, an id, a key)
print('== generated blocks of REA_03, REA_03A and REA_01: hits whose words are not in the source JSON')
blob = json.dumps([AJ, VJ, PJ, OJ], ensure_ascii=False)
n = 0; ex = collections.Counter()
for name, path in (('REA_03', REA03), ('REA_03A', REA03A), ('REA_01', REA01)):
    t = open(path, encoding='utf-8').read()
    body = '\n'.join(re.findall(r'<!-- GENERATED:datamap:\w+ START -->(.*?)<!-- GENERATED:datamap:\w+ END -->', t, flags=re.S)) if name != 'REA_03A' else t
    for l in body.split('\n'):
        h = hits(l)
        if not h: continue
        cells = [unesc(c) for c in re.split(r'(?<!\\)\|', l)] if l.startswith('|') else [unesc(l)]
        for c in cells:
            hc = hits(c)
            if not hc: continue
            # split the cell into sentences and find those not in the source
            frag = [x for x in re.split(r'(?<=[.:]) ', c) if hits(x)]
            unk = [x for x in frag if json.dumps(x.strip().rstrip('.'), ensure_ascii=False)[1:-1] not in blob and x.strip().rstrip('.') not in blob]
            if unk:
                n += 1
                if n <= 12: print(f'   {name}: {hc}: {unk[0][:200]}')
            else: ex[name + ' ' + ','.join(hc)] += 1
print(f'   {n} hits not found in the source. Exempt (words quoted from the source): {dict(ex)}'); tot += n
# 4. the other hand-written edits: added lines of the diff
print('== added lines of REA_01 (outside its block), REA_05, PM_03, Operations/README.md, JUDGEMENT_CALLS head')
for f in ('Reading/Documents/REA_01_Archetype_System.md', 'Reading/Documents/REA_05_Generation_Architecture.md', 'Operations/Project_Management/PM_03_Day_Log.md', 'Operations/README.md'):
    d = subprocess.run(['git', '-C', os.environ.get('GIT_ROOT', ROOT), 'diff', 'HEAD', '-U0', '--', f], capture_output=True, text=True).stdout.split('\n')
    add = [l[1:] for l in d if l.startswith('+') and not l.startswith('+++')]; rem = [l[1:] for l in d if l.startswith('-') and not l.startswith('---')]
    inblock = False
    for l in add:
        if 'GENERATED:datamap' in l and 'START' in l: inblock = True
        if 'GENERATED:datamap' in l and 'END' in l: inblock = False; continue
        if inblock: continue
        h = hits(l)
        if h:
            # which part is new: words not in any removed line
            import difflib
            base = max(rem, key=lambda r: difflib.SequenceMatcher(None, r, l).ratio()) if rem else ''
            sm = difflib.SequenceMatcher(None, base, l, autojunk=False); newtxt = ' … '.join(l[j1:j2] for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag in ('insert', 'replace'))
            hn = hits(newtxt)
            print(f"   {f.split('/')[-1]}: line has {h}. In the words Phase 3 added: {hn or 'none'}" + (f': {newtxt[:260]}' if hn else ''))
            tot += 1 if hn else 0
jc = open(ROOT + '/Reading/Database/datamap/JUDGEMENT_CALLS.md', encoding='utf-8').read().split('\n')[:8]
for l in jc:
    if hits(l): print('   JUDGEMENT_CALLS head:', hits(l), l[:160]); tot += 1
print('total hits to read:', tot)
