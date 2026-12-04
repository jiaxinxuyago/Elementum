"""Check 8: the dated section of REA_01, its lists against axes.json."""
from common import *
t = open(REA01, encoding='utf-8').read(); b = block(t, 'rea01'); bl = b.split('\n')
r = Rep('REA_01 addendum against axes.json')
new = [a for a in A if 'NEW_AXIS' in a['flags']]; tier = lambda k: [a for a in new if a['new_axis_tier'] == k]
vba = collections.defaultdict(list)
for v in V:
    vba[v['axis']].append(v)
    if v.get('per'): vba[v['per']].append(v)
r.eq('head', next(l for l in bl if l.startswith('The map of')), f"The map of 2026-12-04 holds {len(A)} axes: {sum(1 for a in A if a['status']=='live')} live and {sum(1 for a in A if a['status']=='obsolete')} obsolete. {len(new)} of the live ones had no folder of their own in the station and no name in this document.")
r.chk(all(a['status'] == 'live' for a in new), 'a new axis is not live, and the head sentence says "of the live ones"')
tb = tables(bl)[0][2]
r.eq('to write table', [[uncode(x[0]), x[1], x[2], x[3]] for x in tb], [[a['display'], num(a['count']), norm(a['name']), num(len(vba[a['id']]))] for a in tier('to_write')])
def lst(prefix):
    l = next(l for l in bl if l.startswith(prefix)); body = l.split('.** ', 1)[1].rstrip('.')
    if body.startswith('No content of the new design is keyed by them. '): body = body[len('No content of the new design is keyed by them. '):]
    return [tuple(x.rsplit(' ', 1)) for x in (y.replace('`', '') for y in body.split(', '))], int(re.search(r'\((\d+)\)', l).group(1))
for prefix, want in (('**Axes that are written and need only', tier('to_home')), ('**Parts and sets of outcomes', tier('part_only')), ('**Axes the map retires', [a for a in A if a['status'] == 'obsolete'])):
    got, n = lst(prefix)
    r.eq(prefix + ' list', got, [(a['display'], num(a['count'])) for a in want]); r.eq(prefix + ' count', n, len(want))
ch = [a for a in A if 'AXIS_CHANGED' in a['flags'] and a['status'] != 'obsolete']
got = [unesc(l) for l in bl if l.startswith('- `')]
r.eq('changed axes', got, [f"- `{a['display']}` × {num(a['count'])}: {norm(a['flag_note']['AXIS_CHANGED'])}" for a in ch])
i = t.index('## Addendum 2026-12-04'); r.chk(t.rstrip().endswith('<!-- GENERATED:datamap:rea01 END -->'), 'the addendum is not the end of the file')
old = __import__('subprocess').run(['git', '-C', ROOT, 'show', 'HEAD:Reading/Documents/REA_01_Archetype_System.md'], capture_output=True, text=True).stdout
r.chk(t.startswith(old), 'REA_01 above the addendum is not the text at HEAD, byte for byte')
print('   lines added:', len(t[len(old):].split('\n')) - 1, '· hand-written words:', len(t[i:t.index('<!-- GENERATED:datamap:rea01 START -->')].split()))
sys.exit(1 if r.done() else 0)
