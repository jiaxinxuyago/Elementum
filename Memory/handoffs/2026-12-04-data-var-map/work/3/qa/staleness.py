"""Check 5: proves --check fails for each kind of staleness, on a temp COPY of the repo (never the real tree).
Usage: python3 staleness.py <temp repo root>. Each case changes one thing, runs --check, prints the exit code and the first lines, then restores."""
import json, os, re, shutil, subprocess, sys
T = os.path.abspath(sys.argv[1]); assert '/scratchpad/' in T, 'run this on the temp copy only'
APP = T + '/Elementum_App'; DM = T + '/Reading/Database/datamap/'
R03 = T + '/Reading/Documents/REA_03_Reading_Generation_Schema.md'; R03A = T + '/Reading/Documents/REA_03A_Data_Variable_Map_Pages.md'; R01 = T + '/Reading/Documents/REA_01_Archetype_System.md'
SLIM = APP + '/src/components/dev/dataVarMap.generated.json'; XL = T + '/Reading/Database/REA_03_generation_schema.xlsx'; GEN = DM + '_generated.json'
BK = T + '/../bk'; os.makedirs(BK, exist_ok=True)
def run(extra=()):
    p = subprocess.run(['node', 'tools/build-data-var-map.mjs', '--check', *extra], cwd=APP, capture_output=True, text=True)
    out = (p.stdout + p.stderr).strip().split('\n')
    return p.returncode, out
results = []
def case(name, files, mutate, expect_fail=True, show=7):
    saved = {}
    for f in files:
        saved[f] = open(f, 'rb').read() if os.path.exists(f) else None
    try:
        mutate()
        code, out = run()
    finally:
        for f, b in saved.items():
            if b is None:
                if os.path.exists(f): os.remove(f)
            else: open(f, 'wb').write(b)
    ok = (code != 0) == expect_fail
    results.append((name, code, ok))
    print(f"\n[{'as it should' if ok else 'WRONG'}] {name}: exit {code}" + ('' if expect_fail else ' (a pass is the right answer here)'))
    for l in out[:show]: print('      ' + l[:230])
    if len(out) > show: print(f'      ... {len(out) - show} more lines')
def jedit(path, fn):
    d = json.load(open(path, encoding='utf-8')); fn(d); open(path, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
def sub(path, a, b, count=1):
    t = open(path, encoding='utf-8').read(); assert a in t, (path, a); open(path, 'w', encoding='utf-8').write(t.replace(a, b, count))
code, out = run(); print('baseline: exit', code); [print('      ' + l) for l in out]
assert code == 0
# --- the JSON as the tool has it today, re-serialised: does a whitespace-only change of the source count as stale?
AXF, VF, PF, OF = DM + 'axes.json', DM + 'variables.json', DM + 'pages.json', DM + 'obsolete.json'
# 1a a count changed on the axis alone
def m():
    def f(d):
        a = next(a for a in d['axes'] if a['id'] == 'DAY_SIGN'); a['count'] = 9
    jedit(AXF, f)
case('1a. axes.json: DAY_SIGN count 8 to 9 on the axis alone (the source no longer agrees with itself)', [AXF], m)
# 1b a count changed everywhere it is written, so the source holds every rule
def m():
    def fa(d):
        a = next(a for a in d['axes'] if a['id'] == 'DAY_SIGN'); a['count'] = 9; a['members'] = a['members'] + ['sign-extra']
    jedit(AXF, fa)
    def fv(d):
        for v in d['variables']:
            if v['axis'] == 'DAY_SIGN':
                v['count'] = 9; v['shown_as'] = v['shown_as'].replace('× 8', '× 9'); v['units'] = 9 * v['forms'] * v['alternates']
                if v['type'] not in ('metric', 'derived'): v['written'] = v['units']
    jedit(VF, fv)
    def fp(d):
        for p in d['pages']:
            for f in p['fields']:
                for e in f['vars']:
                    if e['axis'] == 'DAY_SIGN': e['count'] = 9
    jedit(PF, fp)
case('1b. DAY_SIGN count 8 to 9 on the axis, its variables and its bindings (a valid source, every output stale)', [AXF, VF, PF], m, show=14)
# 2 a field renamed
def m():
    def fp(d):
        p = next(p for p in d['pages'] if p['id'] == 'reading.catalogue'); f = next(f for f in p['fields'] if f['field'] == 'Dominance wheel'); f['field'] = 'Dominance wheel (renamed)'
    jedit(PF, fp)
case('2. pages.json: one field renamed on reading.catalogue', [PF], m, show=12)
# 3 a row hand-edited inside a generated block of REA_03
case('3a. REA_03: a count hand-edited in the axes block (STEM 10 to 12)', [R03], lambda: sub(R03, '| `STEM` | The ten Day Masters | 10 |', '| `STEM` | The ten Day Masters | 12 |'))
case('3b. REA_03: a number hand-edited in the totals block', [R03], lambda: sub(R03, '| `text.reading` | 137 | 122 | 2 | 11 | 2 | 6,440 |', '| `text.reading` | 137 | 122 | 2 | 11 | 2 | 6,400 |'))
case('3c. REA_03: one row deleted from the obsolete block', [R03], lambda: sub(R03, [l for l in open(R03, encoding='utf-8').read().split('\n') if l.startswith('| `CONDITION.cond_tail`')][0] + '\n', ''))
case('3d. REA_03: a word hand-edited OUTSIDE the marks, in the hand-written §10', [R03], lambda: sub(R03, '2. **Derived is sacred.**', '2. **Derived is sacred, mostly.**'), expect_fail=False)
case('3e. REA_03: a row of §4b removed (the tool refuses to build)', [R03], lambda: sub(R03, [l for l in open(R03, encoding='utf-8').read().split('\n') if re.match(r'^\| [金木水火土]_', l)][3] + '\n', ''))
case('3f. REA_01: a count hand-edited in its generated block', [R01], lambda: sub(R01, '`BRANCH` 12,', '`BRANCH` 13,'))
# 4 REA_03A
case('4. REA_03A: one row hand-edited (STEM × 10 to STEM × 11)', [R03A], lambda: sub(R03A, '| Identity: Day Master name - STEM.archetype_name - STEM × 10 |', '| Identity: Day Master name - STEM.archetype_name - STEM × 11 |'))
# 5 slim copy
case('5. slim copy: one count edited', [SLIM], lambda: sub(SLIM, '"count":10', '"count":11'))
# 6 an axis card
CARD = T + '/Reading/Database/templates/by_axis/json/STEM/README.md'
card_txt = open(CARD, encoding='utf-8').read()
m6 = re.search(r'\d+', card_txt[card_txt.index('\n'):])
case('6a. an axis card (by_axis/json/STEM/README.md): one digit edited', [CARD], lambda: open(CARD, 'w', encoding='utf-8').write(card_txt.replace('10', '11', 1)))
CARD2 = T + '/Reading/Database/templates/by_axis/md/_NEW_AXES/1_TO_WRITE/JIAZI/README.md'
case('6b. the md twin of a new axis card (by_axis/md/_NEW_AXES/1_TO_WRITE/JIAZI/README.md): deleted', [CARD2], lambda: os.remove(CARD2))
# 7 the workbook
def wb_hash_wrong():
    js = "import E from 'exceljs';const w=new E.Workbook();await w.xlsx.readFile(process.argv[2]);w.getWorksheet('_meta').getCell('B1').value='0'.repeat(64);await w.xlsx.writeFile(process.argv[2]);"
    open(APP + '/_qa_tmp.mjs', 'w').write(js); subprocess.run(['node', '_qa_tmp.mjs', XL], cwd=APP, check=True); os.remove(APP + '/_qa_tmp.mjs')
case('7a. workbook: the hidden hash replaced by zeros', [XL], wb_hash_wrong)
def wb_cell_edit():
    js = "import E from 'exceljs';const w=new E.Workbook();await w.xlsx.readFile(process.argv[2]);w.getWorksheet('Axes').getCell('E4').value=99;await w.xlsx.writeFile(process.argv[2]);"
    open(APP + '/_qa_tmp.mjs', 'w').write(js); subprocess.run(['node', '_qa_tmp.mjs', XL], cwd=APP, check=True); os.remove(APP + '/_qa_tmp.mjs')
case('7b. workbook: one cell hand-edited (Axes!E4, the count of STEM, set to 99), hidden hash left alone', [XL], wb_cell_edit)
case('7c. workbook: replaced by the archived older workbook (no hidden sheet)', [XL], lambda: shutil.copy(T + '/Reading/Database/_archive/REA_03_generation_schema_2026-12-04.xlsx', XL))
# 8 a generated file deleted
for nm, f in (('REA_03A', R03A), ('the slim copy', SLIM), ('the workbook', XL), ('_generated.json', GEN), ('REA_03 itself', R03)):
    case(f'8. deleted: {nm}', [f], (lambda f=f: os.remove(f)))
case('8f. _generated.json: the workbook hash edited', [GEN], lambda: sub(GEN, '"Reading/Database/REA_03_generation_schema.xlsx": "', '"Reading/Database/REA_03_generation_schema.xlsx": "00'))
# 9 the source made invalid
def m():
    def fp(d):
        d['pages'][5]['fields'][0]['vars'][0]['var'] = 'no.such.variable'
    jedit(PF, fp)
case('9a. pages.json: a field whose var does not exist', [PF], m)
case('9b. variables.json: not JSON', [VF], lambda: open(VF, 'a').write('}'))
case('9c. obsolete.json: missing', [OF], lambda: os.remove(OF))
def m():
    def fo(d): d['obsolete'][0]['units'] = (d['obsolete'][0].get('units') or 0) + 1
    jedit(OF, fo)
case('9d. obsolete.json: the units of one row changed', [OF], m)
def m():
    def fv(d):
        v = next(v for v in d['variables'] if v['id'] == 'STEM.manifesto'); v['name'] = v['name'] + ' (edited)'
    jedit(VF, fv)
case('9e. variables.json: the name of one variable changed', [VF], m, show=10)
# 9f a whitespace-only change of a source file
case('9f. axes.json: one blank line added at the end (no value changed)', [AXF], lambda: open(AXF, 'a').write('\n'), show=6)
# 10 a station text edit alone
ST = T + '/Reading/Database/templates/by_axis/json/STEM/geng.json'
def m():
    t = open(ST, encoding='utf-8').read(); d = json.loads(t); k = 'manifesto'; d['candidates'][k] = (d['candidates'][k] if isinstance(d['candidates'][k], str) else json.dumps(d['candidates'][k])) + ' EDITED'
    open(ST, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
case('10a. station text edit alone: STEM/geng.json candidates.manifesto reworded', [ST], m, expect_fail=False)
ST2 = T + '/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json'
def m():
    t = open(ST2, encoding='utf-8').read(); i = t.index('"closing.'); j = t.index('": "', i) + 4; open(ST2, 'w', encoding='utf-8').write(t[:j] + 'EDITED ' + t[j:])
case('10b. station text edit alone: one unit of TEMPLATED/tpl_year.json reworded', [ST2], m, expect_fail=False)
# a writer file missing
W = APP + '/tools/datamap/xlsx.mjs'
case('11. a writer module removed (tools/datamap/xlsx.mjs)', [W], lambda: os.remove(W))
print('\n==== summary')
for n, c, ok in results: print(f"  {'ok   ' if ok else 'WRONG'} exit {c}  {n}")
code, out = run(); print('after restoring everything: exit', code)
sys.exit(0 if all(ok for _, _, ok in results) and code == 0 else 1)
