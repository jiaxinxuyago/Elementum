# python3 update_source.py <worktree root> : F18 in the map source. The guided reading (reading.dm.who, reading.dm.line) now draws
# the seven-section page's taichi marks: the fields, the variable's pages, the page notes, and one bare line number in a proof.
import json, sys
root = sys.argv[1]; D = f'{root}/Reading/Database/datamap'
def load(n): return json.load(open(f'{D}/{n}.json'))
def save(n, d): open(f'{D}/{n}.json', 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
# keep the file's own layout: check that a load and save without changes gives the same bytes
for n in ('pages', 'variables'):
    raw = open(f'{D}/{n}.json').read(); assert json.dumps(json.loads(raw), indent=2, ensure_ascii=False) + '\n' == raw, n
pages = load('pages'); P = {p['id']: p for p in pages['pages']}
def mark(field, sel, singleton, note):
    return {"field": field, "vars": [{"var": "icon.inline-yy", "type": "icon", "axis": "POLARITY", "count": 2, "flags": []}],
            "type": "icon", "from": "free", "locked_for": [], "singleton": singleton, "sel": sel, "flags": [], "flag_note": {}, "note": note}
def insert_after(pid, after, f):
    fs = P[pid]['fields']; i = [x['field'] for x in fs].index(after)
    assert f['field'] not in [x['field'] for x in fs]; fs.insert(i + 1, f)
insert_after('reading.dm.who', 'Overview', mark('Taichi mark inside the overview',
    'section.paper.dmr-page.dmr-p1 > p.paper-p > span.tai-word > svg.taichi.{pol}', False,
    'WithTaichi sets the mark before each word Yin or Yang in the text, as the seven-section page does (reading.daymaster.sign). Dev link only (F18, owner Q28, RunSequence.jsx:169).'))
insert_after('reading.dm.line', 'Element line', mark('Taichi mark: the yin or yang side',
    'div.dmr > section.paper.dmr-page.dmr-pline > h2.paper-h2.dmr-elline > svg.taichi.{pol}.dmp-tai', True,
    'One mark before the element line, as the seven-section page draws it (reading.daymaster.head). Dev link only (F18, owner Q28, RunSequence.jsx:177).'))
insert_after('reading.dm.line', 'How your edge is built', mark('Taichi mark inside the edge line',
    'section.paper.dmr-page.dmr-pline > p.paper-p.dmr-edge > span.tai-word > svg.taichi.{pol}', False,
    'WithTaichi sets the mark before each word Yin or Yang in the text, as the seven-section page does (reading.daymaster.edge). Dev link only (F18, owner Q28, RunSequence.jsx:181).'))
old = 'The plate, the taichi marks and the edge painting were not folded.'
n = P['reading.dm.line']['note']; assert old in n
n = n.replace(old, 'The plate and the edge painting were not folded. The taichi marks came in on the dev link with F18 (owner Q28).')
n = n.rstrip('.') + '. icon.inline-yy (reading.daymaster.edge, head, sign).'
P['reading.dm.line']['note'] = n
w = P['reading.dm.who']['note']; P['reading.dm.who']['note'] = w.rstrip('.') + '. icon.inline-yy (reading.daymaster.edge, head, sign).'
save('pages', pages)
var = load('variables')
for v in var['variables']:
    if v['id'] == 'icon.inline-yy':
        i = v['pages'].index('reading.daymaster.sign'); v['pages'][i + 1:i + 1] = ['reading.dm.line', 'reading.dm.who']
    if 'proof' in v and '(line 183)' in str(v.get('proof')):
        v['proof'] = v['proof'].replace('(line 183)', '(line 190)')
save('variables', var)
print('done')
