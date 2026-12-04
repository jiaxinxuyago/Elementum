"""Phase 3 buddy check: shared readers. Reads only."""
import json, os, re, sys, collections
ROOT = os.environ.get('QA_ROOT') or os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../../..'))
DM = ROOT + '/Reading/Database/datamap/'
def load(p): return json.load(open(p, encoding='utf-8'))
AJ = load(DM + 'axes.json'); VJ = load(DM + 'variables.json'); PJ = load(DM + 'pages.json'); OJ = load(DM + 'obsolete.json')
A = AJ['axes']; V = VJ['variables']; P = PJ['pages']; O = OJ['obsolete']
AX = {a['id']: a for a in A}; VAR = {v['id']: v for v in V}
REA03 = ROOT + '/Reading/Documents/REA_03_Reading_Generation_Schema.md'
REA03A = ROOT + '/Reading/Documents/REA_03A_Data_Variable_Map_Pages.md'
REA01 = ROOT + '/Reading/Documents/REA_01_Archetype_System.md'
TIER = {'free': 'Free', 'seeker': 'Seeker', 'advisor': 'Advisor'}
AREA = {'firstrun': 'First run', 'revelation': 'The revelation', 'reading': 'Reading', 'guidance': 'Guidance', 'codex': 'Codex', 'almanac': 'Almanac', 'compat': 'Compatibility', 'profile': 'Profile', 'upgrade': 'Upgrade', 'app': 'App shell'}
def disp(i): return AX[i]['display'] if i in AX else (i or '')
def shown_var(v):
    """My own reading of the display rule (03_PHASES section 5 and 6): AXIS × n, (n to write), each year sign, no axis."""
    if v['axis'] == 'NONE': return 'no axis'
    s = f"{disp(v['axis'])} × {v['count']}"
    if v.get('to_write'): s += f" ({v['to_write']} to write)"
    if v.get('per'): s += ', each year sign'
    return s
def shown_bind(e):
    if e['axis'] == 'NONE': return 'no axis'
    v = VAR[e['var']]
    s = f"{disp(e['axis'])} × {e['count']}"
    if v.get('to_write'): s += f" ({v['to_write']} to write)"
    if e.get('per') or v.get('per'): s += ', each year sign'
    return s
def num(n): return f'{n:,}'
YEAR = ('JIAZI', 'WORLD_YEAR')
def waits(v):
    """What waits on a variable that is not whole (the wording asked for in QA.md S8)."""
    if v['status'] == 'planned': return f"{num(v['units'] - v['written'])} of {num(v['units'])} to write"
    if not v.get('per') and v['axis'] in YEAR:
        a = v['forms'] * v['alternates']; y = round(v['written'] / a)
        return f"{num(v['written'])} written ({y} year{'' if y == 1 else 's'}). {num(a)} due each year"
    return f"{num(v['written'])} of {num(v['units'])} written"
def four(a):
    """The rule of thirty: the samples of a class too large to list."""
    if a.get('members_sample'): return a['members_sample']
    m = a.get('members') or []
    return m[:3] + [m[-1]] if len(m) > 4 else m
def listed(a): return bool(a.get('members')) and len(a['members']) <= 30
def norm(s): return re.sub(r'\r?\n', ' ', str(s if s is not None else '')).strip()
def unesc(c): return c.replace('\\|', '|').replace('\\*', '*').replace('\\<', '<').replace('\\_\\_', '__').strip()
def split_row(line):
    assert line.startswith('|') and line.rstrip().endswith('|'), line[:80]
    cells = []; cur = ''; i = 1; s = line.rstrip()
    while i < len(s):
        ch = s[i]
        if ch == '\\' and i + 1 < len(s) and s[i + 1] == '|': cur += '\\|'; i += 2; continue
        if ch == '|': cells.append(unesc(cur)); cur = ''; i += 1; continue
        cur += ch; i += 1
    return cells
def block(text, name):
    a = f'<!-- GENERATED:datamap:{name} START -->'; b = f'<!-- GENERATED:datamap:{name} END -->'
    assert text.count(a) == 1 and text.count(b) == 1, name
    return text[text.index(a) + len(a):text.index(b)]
def tables(lines):
    """Yield (start_index, header_cells, rows) for each table in a list of lines."""
    i = 0; out = []
    while i < len(lines):
        if lines[i].startswith('|') and i + 1 < len(lines) and re.match(r'^\|(---\|)+$', lines[i + 1].strip()):
            head = split_row(lines[i]); rows = []; j = i + 2
            while j < len(lines) and lines[j].startswith('|'): rows.append(split_row(lines[j])); j += 1
            out.append((i, head, rows)); i = j
        else: i += 1
    return out
def uncode(c):
    c = c.strip()
    return c[1:-1] if c.startswith('`') and c.endswith('`') and len(c) >= 2 else c
class Rep:
    def __init__(self, title): self.title = title; self.bad = []; self.ok = []
    def chk(self, cond, msg):
        if not cond: self.bad.append(msg)
        return cond
    def eq(self, what, got, want):
        if got != want: self.bad.append(f'{what}: document has [{got}] and the source gives [{want}]')
    def done(self, note=''):
        print(f"{'OK  ' if not self.bad else 'DIFF'} {self.title}: {len(self.bad)} differences. {note}")
        for b in self.bad[:25]: print('     ' + b[:600])
        if len(self.bad) > 25: print(f'     and {len(self.bad) - 25} more')
        return len(self.bad)
