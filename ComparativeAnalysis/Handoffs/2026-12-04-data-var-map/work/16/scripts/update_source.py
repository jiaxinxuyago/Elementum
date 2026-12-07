# python3 update_source.py <repo root> : F12 in the map source. The name door opens the guided reading on the dev link,
# three pages folded into it (reading.dm.line, reading.dm.nature, reading.dm.type), one field added to reading.dm.core,
# the next card moved to the new last page, the seven-section page's door and notes said again. Idempotent: run once.
import json, sys, copy, re
root = sys.argv[1]
PF = f'{root}/Reading/Database/datamap/pages.json'; VF = f'{root}/Reading/Database/datamap/variables.json'
D = json.load(open(PF)); V = json.load(open(VF))
pages = D['pages']; P = {p['id']: p for p in pages}
VAR = {v['id']: v for v in V['variables']}
assert 'reading.dm.type' not in P, 'already applied'
fld = lambda pid, name: copy.deepcopy(next(f for f in P[pid]['fields'] if f['field'] == name))
ABSENT = ['.rvl-overlay', '.mg-fr']
def page(pid, name, cls, how, fields, labels, icons, images, note):
    return {'id': pid, 'name': name, 'area': 'reading', 'kind': 'reading', 'component': 'RunSequence', 'file': 'src/components/journey/RunSequence.jsx',
            'reach': "the seal in the wheel or the name on the catalogue (.v5-iddoor), __journeyGo('run'), Next", 'tiers': ['free', 'seeker', 'advisor'],
            'signal': {'route': None, 'screen': 'run', 'reader': 'run', 'selector': f'section.{cls}', 'text': None,
                       'test': {'screen': 'run', 'reader': '^run$', 'visible': f'section.{cls}', 'absent': ABSENT},
                       'how': f"journey screen run (the seal in the wheel or the name on the catalogue, __journeyGo('run')), card reader id run, page section.{cls}: {how}"},
            'fields': fields, 'fixed': {'labels': labels, 'icons': icons, 'images': images, 'marks': []}, 'note': note}
def at(f, sel, note=None, field=None):
    f['sel'] = sel
    if note is not None: f['note'] = note
    if field: f['field'] = field
    return f
progress = lambda: fld('reading.dm.who', 'Reader progress (page k of n, minutes)')
back = lambda: fld('reading.dm.who', 'Back row: Day Master name')
FOLDED = 'Folded from the seven-section Day Master page on the dev link (F12, owner Q13)'
S = 'div.jstage > div.dmr > section.paper.dmr-page'

line = page('reading.dm.line', 'Day Master reading: the Day Master in its own lines, and its edge', 'dmr-pline',
  'the Day Master in its own lines and how its edge is built, the second page (F12)',
  [progress(), back(),
   at(fld('reading.daymaster.head', 'Element line'), f'{S}.dmr-pline > h2.paper-h2.dmr-elline', f'The row element_line. {FOLDED}, reading.daymaster.head.'),
   at(fld('reading.daymaster.head', 'Recognition line'), f'{S}.dmr-pline > p.paper-p.dmr-recog', f'The row recognition. Shown only where page 2 does not show it (RunSequence.jsx claimsOnCore). {FOLDED}, reading.daymaster.head.'),
   at(fld('reading.daymaster.head', 'Manifesto'), f'{S}.dmr-pline > p.paper-lead.dmr-mani', f'{FOLDED}, reading.daymaster.head.'),
   at(fld('reading.daymaster.head', 'Foot line: what a Day Master is'), f'{S}.dmr-pline > p.paper-p.dmr-foot', f'One line for every reader. {FOLDED}, reading.daymaster.head.'),
   at(fld('reading.daymaster.edge', 'How your edge is built'), f'{S}.dmr-pline > p.paper-p.dmr-edge', f'DM_READING[stem].edge. {FOLDED}, reading.daymaster.edge. Its painting was not folded.')],
  ['Your Day Master', 'How your edge is built', 'Tap to go on'], ['jny-ico-chev-l', 'jny-ico-arrow-r'], ['ground plate (inline jpeg)'],
  'The head card and the edge card of the seven-section Day Master page (reading.daymaster.head, reading.daymaster.edge), folded into this reading on the dev link (F12, owner Q13). The plate, the taichi marks and the edge painting were not folded.')

nature = page('reading.dm.nature', 'Day Master reading: its nature', 'dmr-pnature',
  'its nature, the as line, what you might notice and the contrast, the fourth page (F12)',
  [progress(), back(),
   at(fld('reading.daymaster.claims', 'As line and contrast line'), f'{S}.dmr-pnature > p.paper-lead.dmr-asline', f'The row as_line. {FOLDED}, reading.daymaster.claims.', 'As line'),
   at(fld('reading.daymaster.claims', 'You might notice: three lines'), f'{S}.dmr-pnature > div.dmr-claims > p.paper-p', f'The row behaviour, then the claims. Shown only where page 2 does not show them (RunSequence.jsx claimsOnCore). {FOLDED}, reading.daymaster.claims.', 'You might notice: the lines'),
   at(fld('reading.daymaster.claims', 'As line and contrast line'), f'{S}.dmr-pnature > p.paper-p.dmr-contrast', f'The row contrast. {FOLDED}, reading.daymaster.claims.', 'Contrast line')],
  ['Your nature', 'You might notice', 'Tap to go on'], ['jny-ico-chev-l', 'jny-ico-arrow-r'], ['ground plate (inline jpeg)'],
  'The card Your nature of the seven-section Day Master page (reading.daymaster.claims), folded into this reading on the dev link (F12, owner Q13). The inscription and the baseline nature were already on pages 1 and 2. The nature painting was not folded.')
nature['fields'][3]['vars'][0]['when'] = 'the first line, the row behaviour'

T = f'{S}.dmr-ptype'
nextcard = next(f for f in P['reading.dm.energies']['fields'] if f['field'].startswith('Next card'))
typ = page('reading.dm.type', 'Day Master reading: your type, the step to start with and the circle', 'dmr-ptype',
  'the type, the need, the step and the circle, the last page (F12)',
  [progress(), back(),
   at(fld('reading.daymaster.type', 'Type card: stage painting'), f'{T} > img.dmr-ground', f'dmStage(stem), laid faint under the foot as on page 4. {FOLDED}, reading.daymaster.type.', 'Page ground: stage painting'),
   at(fld('reading.daymaster.type', 'Type label'), f'{T} > span.paper-ey.dmr-typey', f'After the fixed words "Your type ·". {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Mode line'), f'{T} > h2.paper-h2.dmr-mode', f'{FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Need line'), f'{T} > p.paper-p.dmr-need', f'Not drawn on a Balanced chart. {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Type line (a Balanced chart)'), f'{T} > p.ty-line.dmp-tline', f'Drawn in place of the need line, the step and the circle when the chart has no need. {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Start here: the step'), f'{T} > p.paper-p.dmr-step', f'After the pill "Start here". Not drawn on a Balanced chart. {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Circle: plates of the Day Masters who carry the needed energy'), f'{T} > p.paper-p.dmp-circ > span.dmp-cp > img~16/400', f'Two plates. Not drawn on a Balanced chart. {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Circle line'), f'{T} > p.paper-p.dmp-circ > span~16/400', f'The form head. Not drawn on a Balanced chart. {FOLDED}, reading.daymaster.type.'),
   at(fld('reading.daymaster.type', 'Door: who completes your chart'), f'{T} > div.dmr-you > button.mg-link', f'The form cta. One line for every reader. {FOLDED}, reading.daymaster.type.'),
   at(copy.deepcopy(nextcard), nextcard['sel'], 'v5Next.domains (JourneyStage.jsx:596). Drawn at the end of the last page, which is this one since F12.')],
  ['Your type ·', 'Start here', 'Replay your first reading', 'Tap to go on', 'The end of this section', 'Next · Your domains', 'YOUR READING ·'],
  ['jny-ico-chev-l', 'jny-ar-up', 'jny-ico-arrow-r'], ['ground plate (inline jpeg)', '/concept-arts/library/g_hero_3.png'],
  'The card Your type of the seven-section Day Master page (reading.daymaster.type), folded into this reading on the dev link as its last page (F12, owner Q13), with its two doors.')

# the next card leaves the energies pages, and with it the labels and the picture it brought
en = P['reading.dm.energies']
en['fields'] = [f for f in en['fields'] if not f['field'].startswith('Next card')]
en['fixed']['labels'] = [x for x in en['fixed']['labels'] if x not in ('The end of this section', 'Next · Your domains')]
en['fixed']['images'] = [x for x in en['fixed']['images'] if x != '/concept-arts/library/g_hero_3.png']

# what the core element is joins page 2
core = P['reading.dm.core']
eh = at(fld('reading.daymaster.sign', 'Headline: what the core element is'), 'div.dmr > section.paper.dmr-page > div.dmr-coreblock > p.paper-p.dmr-elhead', f'Under the core energy\'s name and share. {FOLDED}, reading.daymaster.sign.', 'What the core element is')
i = next(k for k, f in enumerate(core['fields']) if f['field'] == 'Core energy: share brush mark')
core['fields'].insert(i + 1, eh)

# insert the new pages in the order of the ids
for np in (line, nature, typ):
    k = next(k for k, p in enumerate(pages) if p['id'] > np['id'] and p['id'].startswith('reading.')) 
    pages.insert(k, np)
P = {p['id']: p for p in pages}

# the doors, said again
DOOR_DM = "On the dev link the name on the catalogue opens the guided reading reading.dm.* (F12, owner Q13), and this page is reached by the dev door __journeyGo('daymaster'). On elementum.life the name on the catalogue (.v5-iddoor) opens it"
for p in pages:
    if p['id'].startswith('reading.daymaster.'):
        p['reach'] = "the dev door __journeyGo('daymaster') on the dev link, the name on the catalogue (.v5-iddoor) on elementum.life, then Next"
        p['signal']['how'] = p['signal']['how'].replace('(the name door .v5-iddoor on the catalogue)', "(on the dev link the dev door __journeyGo('daymaster'), on elementum.life the name door .v5-iddoor on the catalogue)")
        p['name'] = p['name'].replace('(the name door)', '(the seven-section page)')
    if p['id'].startswith('reading.dm.') and p['id'] not in ('reading.dm.line', 'reading.dm.nature', 'reading.dm.type'):
        p['reach'] = p['reach'].replace("__journeyGo('run')", "the seal in the wheel or the name on the catalogue (.v5-iddoor), __journeyGo('run')", 1)
        p['signal']['how'] = p['signal']['how'].replace("(the seal in the wheel, __journeyGo('run'))", "(the seal in the wheel or the name on the catalogue, __journeyGo('run'))")
cat = P['reading.catalogue']
for f in cat['fields']:
    if f['field'] == 'Identity: Day Master name':
        f['note'] = "The door behind the name. On the dev link it opens the guided Day Master reading (reading.dm.*), as the seal does (F12, owner Q13). On elementum.life it opens the seven-section Day Master page (reading.daymaster.*)."

# the notes on overlap, made again from the fields
def varsof(p):
    out = []
    for f in p['fields']:
        for e in f['vars']:
            if e['var'] not in out: out.append(e['var'])
    return out
DMP = [p for p in pages if p['id'].startswith('reading.daymaster.')]; RSP = [p for p in pages if p['id'].startswith('reading.dm.')]
def overlap(p, others, prefix):
    parts = []
    for v in varsof(p):
        ids = sorted(q['id'][len(prefix):] for q in others if v in varsof(q))
        if ids: parts.append(f"{v} ({prefix}{', '.join(ids)})")
    return '. '.join(parts) + '.' if parts else 'none.'
for p in DMP:
    p['note'] = f"{DOOR_DM}. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: {overlap(p, RSP, 'reading.dm.')}"
for p in RSP:
    lead = p['note'] if p['id'] in ('reading.dm.line', 'reading.dm.nature', 'reading.dm.type') else "This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13)."
    p['note'] = f"{lead} Overlap, the variables this page draws that the seven-section page (reading.daymaster.*) also draws: {overlap(p, DMP, 'reading.daymaster.')}"

# every variable lists the pages that draw it, in the order of pages.json
order = {p['id']: k for k, p in enumerate(pages)}
draws = {}
for p in pages:
    for v in varsof(p): draws.setdefault(v, set()).add(p['id'])
for v in V['variables']:
    have = set(v.get('pages') or [])
    want = draws.get(v['id'], set())
    add = {q for q in want - have if q.startswith('reading.dm.')}
    drop = {q for q in have - want if q.startswith('reading.dm.')}
    if add or drop:
        v['pages'] = sorted((have | add) - drop, key=lambda q: order.get(q, 10**6))
        print('pages of', v['id'], '+', sorted(add), '-', sorted(drop))
open(PF, 'w').write(json.dumps(D, indent=2, ensure_ascii=False) + '\n')
open(VF, 'w').write(json.dumps(V, indent=2, ensure_ascii=False) + '\n')
print('pages now', len(pages))
