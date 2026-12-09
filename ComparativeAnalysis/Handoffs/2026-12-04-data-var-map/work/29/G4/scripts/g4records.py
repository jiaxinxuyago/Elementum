# G4: the records of the batch's own variables in Reading/Database/datamap/variables.json (and pages.json where a
# J word gets a field). python3 g4records.py <worktree> [group ...]
# For each variable: the code places in G4's files leave source.also (the app reads the content file there now).
# A place where the code keeps a key (owner Q35) goes to engine_keys, with its line of today. When no code place is
# left, source.also and lock_base go (the lock comes off by itself). Idempotent: a second run changes nothing.
import json, re, sys
W = sys.argv[1]; GROUPS = sys.argv[2:]
VP = W + '/Reading/Database/datamap/variables.json'; PP = W + '/Reading/Database/datamap/pages.json'; SRC = W + '/Elementum_App/src/'
def load(p):
    raw = open(p, encoding='utf8').read(); d = json.loads(raw)
    assert json.dumps(d, ensure_ascii=False, indent=2) + '\n' == raw, p
    return d
doc = load(VP); V = {r['id']: r for r in doc['variables']}
MINE = re.compile(r'^(engine/dayMetrics\.js|engine/compatMetrics\.js|engine/depth/chartDepth\.js|engine/depth/stars\.js|components/dashboard/tabs/CompatB1\.jsx|components/journey/MetricBars\.jsx|components/dashboard/CodexScreen\.jsx|components/dashboard/tabs/ProfileScreen\.jsx|components/dashboard/ChartResonanceScreen\.jsx|components/reading/ReadingPillarChartCard\.jsx|components/onboarding/OnboardingSteps\.jsx|components/dashboard/CompatFriendSteps\.jsx|components/dashboard/CompatFriendB1\.jsx):')
Q35 = 'By owner Q35 it stays in code.'
def line_of(file, needle, nth=1):
    n = 0
    for i, l in enumerate(open(SRC + file, encoding='utf8').read().split('\n'), 1):
        if needle in l:
            n += 1
            if n == nth: return i
    raise SystemExit('not found: %s in %s' % (needle, file))
def key(file, needle, name, why, nth=1): return '%s:%d %s (%s)' % (file, line_of(file, needle, nth), name, why)
NOTE = ' B26 G4 (9 December 2026): %s'
def edit(id, files, keys=(), note='', more=None):
    """files: a regex of the code places of this batch that leave source.also"""
    r = V[id]; also = r['source'].get('also', [])
    kept = [x for x in also if not re.match(files, x)]
    ek = list(r.get('engine_keys', []))
    for k in keys:
        if k.split(' ')[0] not in [x.split(' ')[0] for x in ek]: ek.append(k)
    if ek: r['engine_keys'] = ek
    if kept: r['source']['also'] = kept
    else:
        r['source'].pop('also', None); r.pop('lock_base', None)
    for k, v in (more or {}).items():
        if v is None: r.pop(k, None)
        else: r[k] = v
    n = NOTE % note
    if n.strip() not in r.get('notes', ''): r['notes'] = (r.get('notes', '') + n).strip()
    return len(also) - len(kept), bool(kept)
out = {}
def on(g): return not GROUPS or g in GROUPS
if on('E2a'):
    out['code.stars.STARS'] = edit('code.stars.STARS', r'^engine/depth/stars\.js:',
        keys=[key('engine/depth/stars.js', "export const STARS = [", 'STARS', "the id of each star (tianyi to guasu, and kuigang, kongwang below): the member of the STAR axis, the address of its two names in the content file. The kind, the base and the rules of each star stay with it. A key of the engine, never printed from here. " + Q35)],
        note='engine/depth/stars.js builds STARS and DAY_PILLAR_STARS with the two names of each star read from the content file by its id, and the Empty Seat of starsOf and arrivingStars the same way. No code copy is left, so the lock is off.')
    out['code.chartDepth.STRUCTURE_NAME'] = edit('code.chartDepth.STRUCTURE_NAME', r'^engine/depth/chartDepth\.js:',
        keys=[key('engine/depth/chartDepth.js', 'export const STRUCTURE_NAME', 'STRUCTURE_NAME', 'the eleven keys of the structures (正官 to 月劫), lines 36 to 38: the member of the STRUCTURE axis, the address of the two names in the content file. A key of the engine, never printed from here. ' + Q35)],
        note='engine/depth/chartDepth.js builds STRUCTURE_NAME (the same export, the same shape) from the content file by its eleven keys. No code copy is left, so the lock is off.')
if on('E2b'):
    r = V['code.compatMetrics.facts']
    out['code.compatMetrics.facts'] = edit('code.compatMetrics.facts', r'^engine/compatMetrics\.js:',
        note='engine/compatMetrics.js reads every frame from the content file, through its early slice (the engine barrel loads with the first screens, so the variable is on the list EAGER of tools/build-reading-content.mjs), and fills it. The J list: the number words that fill {Number} and {seats} of the lasting frames (NUM and nSeats, compatMetrics.js:135), read from the code by script, are in the station under candidates.facts.lasting.number and seats (8 units, forms number.1 to number.4 and seats.1 to seats.4). No code copy is left, so the lock is off.',
        more={'units': 43, 'written': 43, 'units_reason': '43: 35 frames of 56 cells (the station holds the sentence frames with their fill-ins, not the 53 sentences the audit of 2026-12-03 counted over 1,797 pairs: Chemistry 5, Comfort 5, Trust 4, Growth 5, Lasting 8, Who gives 3, Who leads 5), and the 8 number words of the lasting frames (number.1 to 4, seats.1 to 4).'} if r['units'] == 35 else None)
    out['code.compatMetrics.labels'] = edit('code.compatMetrics.labels', r'^engine/compatMetrics\.js:',
        note='engine/compatMetrics.js reads the label and the two ends of each measure from the content file, through its early slice (list EAGER). No code copy is left, so the lock is off.')
    out['code.compatMetrics.TIE_WORD'] = edit('code.compatMetrics.TIE_WORD', r'^engine/compatMetrics\.js:',
        note='engine/compatMetrics.js reads the word of a tie from the content file, through its early slice (list EAGER).')
text = json.dumps(doc, ensure_ascii=False, indent=2) + '\n'
open(VP, 'w', encoding='utf8').write(text)
for k, (n, locked) in out.items(): print('%-48s places out of source.also: %2d   lock: %s' % (k, n, 'stays (other code places)' if locked else 'OFF'))
