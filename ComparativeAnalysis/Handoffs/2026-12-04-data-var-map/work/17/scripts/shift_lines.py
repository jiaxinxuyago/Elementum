# python3 shift_lines.py <main root> <worktree root> : the map source cites lines of RunSequence.jsx and JourneyStage.jsx. F12 added
# lines to both, so each cited line number is carried to where the same line of code stands now (difflib on the two versions).
# A citation that was already off on main stays as far off as it was: only the shift F12 made is taken out.
import difflib, json, re, sys
main, wt = sys.argv[1:3]
FILES = {'RunSequence.jsx': 'Elementum_App/src/components/journey/RunSequence.jsx', 'JourneyStage.jsx': 'Elementum_App/src/components/journey/JourneyStage.jsx'}
maps = {}
for k, rel in FILES.items():
    a = open(f'{main}/{rel}').read().split('\n'); b = open(f'{wt}/{rel}').read().split('\n')
    m = {}
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == 'equal':
            for d in range(i2 - i1): m[i1 + d + 1] = j1 + d + 1
    # an old line that was changed in place keeps the number of the nearest equal line before it, plus its distance
    def f(n, m=m):
        if n in m: return m[n]
        p = max([x for x in m if x < n] or [0]); return (m[p] if p else 0) + (n - p)
    maps[k] = f
pat = re.compile(r'(RunSequence\.jsx|JourneyStage\.jsx):(\d+)((?: to \d+)|(?: and :\d+))?')
def fix(s):
    def r(mo):
        k, n, tail = mo.group(1), int(mo.group(2)), mo.group(3) or ''
        out = f'{k}:{maps[k](n)}'
        if tail:
            t = re.match(r' (to |and :)(\d+)', tail); out += f' {t.group(1)}{maps[k](int(t.group(2)))}'
        return out
    return pat.sub(r, s)
changed = 0
for fn in ['pages.json', 'variables.json', 'obsolete.json', 'axes.json']:
    p = f'{wt}/Reading/Database/datamap/{fn}'; s = open(p).read(); t = fix(s)
    if t != s:
        n = sum(1 for x, y in zip(pat.findall(s), pat.findall(t)) if x != y); changed += n
        open(p, 'w').write(t); print(fn, n, 'citations moved')
print('moved', changed)
