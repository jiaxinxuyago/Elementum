# ed.py: exact replacements in one file, each old string must occur exactly once (or `n` times when given), and the
# file keeps its line count unless the edit list says `lines_added`. Usage: from ed import apply; apply(path, [(old, new), ...])
import sys
def apply(path, pairs, imports_line=None, lines_added=0):
    s = open(path, encoding='utf8').read(); n0 = s.count('\n')
    for p in pairs:
        old, new = p[0], p[1]; want = p[2] if len(p) > 2 else 1
        c = s.count(old)
        if c != want: raise SystemExit(f'{path}: {c} times (want {want}): {old[:120]!r}')
        s = s.replace(old, new)
    if imports_line:
        if imports_line in s: pass
        else:
            if not s.endswith('\n'): s += '\n'
            s += imports_line + '\n'; lines_added += 1
    n1 = s.count('\n')
    if n1 != n0 + lines_added: raise SystemExit(f'{path}: lines {n0} -> {n1}, expected +{lines_added}')
    open(path, 'w', encoding='utf8').write(s)
    print(f'{path.split("/")[-1]}: {len(pairs)} edits, lines {n0} -> {n1}')
