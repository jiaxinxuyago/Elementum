# The re-audit's TWEAKs (step 6 of the audit method, PM_04 D2: TWEAKs are the session's to adopt), landed through the
# station. Run from the repo root: python3 <here>/land_tweaks.py [--dry]
# Input: tweaks.json (built from the ten group reports; one change per unit, the first auditor's fix where two wrote one).
# Each change: the station value must still read as the auditor saw it; the old text goes to
# candidates.__ore.retired_2026-11-29_reaudit with a $provenance row; seat fields are mirrored in positions.js (curly
# apostrophes, the file's style). Then every tpl_depth unit takes the straight apostrophe, the majority there (BB-45).
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
ST = ROOT + 'Reading/Database/templates/by_axis/json/'
JS = ROOT + 'Elementum_App/src/content/positions.js'
ORE = 'retired_2026-11-29_reaudit'
dry = '--dry' in sys.argv
C = json.load(open(HERE + (sys.argv[sys.argv.index('--in') + 1] if '--in' in sys.argv else 'tweaks.json'), encoding='utf8'))
files = {}; js = open(JS, encoding='utf8').read(); n = jsn = 0
def load(f): return files.setdefault(f, json.load(open(ST + f, encoding='utf8')))
curl = lambda t: re.sub(r"(s)'(\s|[.,!?]|$)", r'\1’\2', re.sub(r"(\w)'(\w)", r'\1’\2', t))
for ch in C:
    st = load(ch['file']); c = st['candidates']
    if ch['path'].startswith('units.'): holder, last = c['units'], ch['path'][6:]
    else:
        holder = c; ks = ch['path'].split('.')
        for k in ks[:-1]: holder = holder[k]
        last = ks[-1]
    old = holder[last]
    if old != ch['now']: raise SystemExit(f"{ch['key']}: the station changed since the audit read it")
    new = ch['new']
    in_js = ch['file'].startswith('POSITION/') and not ch['path'].startswith('domain_climb')
    if in_js: new = curl(new)
    holder[last] = new
    c.setdefault('__ore', {}).setdefault(ORE, {})[ch['path']] = old
    st.setdefault('$provenance', []).append({'field': ch['path'], 'adopted_from': 'ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/audit/' + ch['report'], 'date': '2026-11-29',
        'ruling': f"re-audit TWEAK {ch['id']} (PM_04 D2; owner 2026-11-29 \"Do the ten remaining items now\"): {ch['what']}"})
    n += 1
    if in_js:
        src = old if js.count(old) == 1 else old.replace("'", "\\'")  # a few strings escape a straight apostrophe
        if js.count(src) != 1: raise SystemExit(f"{ch['key']}: positions.js holds the old text {js.count(src)} times")
        if '\\' in new or "'" in new or '\n' in new: raise SystemExit(f"{ch['key']}: text would break positions.js")
        js = js.replace(src, new); jsn += 1
# BB-45: one apostrophe across the Blueprint's units
dep = load('TEMPLATED/tpl_depth.json'); u = dep['candidates']['units']; ap = 0
for k, v in list(u.items()):
    if '’' in v:
        dep['candidates'].setdefault('__ore', {}).setdefault(ORE, {}).setdefault('units.' + k, v); u[k] = v.replace('’', "'"); ap += 1
if ap: dep.setdefault('$provenance', []).append({'field': f'units ({ap} keys)', 'adopted_from': 'ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/audit/group-BB.md', 'date': '2026-11-29', 'ruling': 're-audit TWEAK BB-45: the straight apostrophe, the majority in tpl_depth, so one page never mixes the two'})
print(f'{n} units changed ({jsn} mirrored in positions.js) in {len(files)} station files; {ap} tpl_depth units take the straight apostrophe' + (' (dry run)' if dry else ''))
if not dry:
    for f, st in files.items(): open(ST + f, 'w', encoding='utf8').write(json.dumps(st, ensure_ascii=False, indent=2) + '\n')
    open(JS, 'w', encoding='utf8').write(js)
