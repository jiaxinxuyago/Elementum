"""Check 6: in the temp COPY, drop one member from an engine list and show qa-data-var-map fails. One case for each kind of proof.
Usage: python3 engine_drop.py <temp repo root>"""
import os, subprocess, sys, shutil
T = os.path.abspath(sys.argv[1]); assert '/scratchpad/' in T
APP = T + '/Elementum_App'
def run():
    p = subprocess.run(['node', 'tools/qa-data-var-map.mjs'], cwd=APP, capture_output=True, text=True); return p.returncode, (p.stdout + p.stderr).strip().split('\n')
def case(name, path, old, new, binary_remove=False):
    f = APP + '/' + path
    if binary_remove:
        bk = f + '.qa_bk'; shutil.move(f, bk)
        try: code, out = run()
        finally: shutil.move(bk, f)
    else:
        t = open(f, encoding='utf-8').read(); assert old in t, (path, old)
        open(f, 'w', encoding='utf-8').write(t.replace(old, new, 1))
        try: code, out = run()
        finally: open(f, 'w', encoding='utf-8').write(t)
    tail = [l for l in out if '✗' in l or 'the code gives' in l or 'could not run' in l or l.startswith('✓')]
    print(f"\n[{'fails, as it should' if code else 'PASSES: WRONG'}] {name}: exit {code}")
    for l in tail[:6]: print('      ' + l[:260])
    return code != 0
ok = True
c, o = run(); print('baseline exit', c, '·', o[-1][:200]); assert c == 0
ok &= case('list: K2_FUNCTIONS loses Body (FAMILY 5 to 4)', 'src/content/k2.js', "  { key: 'body', label: 'Body' },\n", '')
ok &= case('text: ROLE_ORDER loses ally (ROLE 5 to 4)', 'src/engine/energyRoles.js', "const ROLE_ORDER = ['core', 'missing', 'catalyst', 'friction', 'ally'];", "const ROLE_ORDER = ['core', 'missing', 'catalyst', 'friction'];")
ok &= case('list: STAR_DAY loses hongluan (STAR_DAY 8 to 7)', 'src/engine/almanac/index.js', ", hongluan: ['Love', 25] }", ' }')
ok &= case('list: TIERS loses advisor (TIER 3 to 2)', 'src/infra/pricing.js', "export const TIERS = ['free', 'seeker', 'advisor'];", "export const TIERS = ['free', 'seeker'];")
strip = sorted(x for x in os.listdir(APP + '/public/concept-arts/pairs') if x.startswith('strip_'))[0]
ok &= case(f'files: one scroll strip removed ({strip}) (STEM·ELEMENT 50 to 49)', 'public/concept-arts/pairs/' + strip, None, None, binary_remove=True)
c, o = run(); print('\nafter restoring: exit', c)
sys.exit(0 if ok and c == 0 else 1)
