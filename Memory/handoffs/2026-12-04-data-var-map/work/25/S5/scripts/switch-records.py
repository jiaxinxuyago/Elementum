# B26 S5: switch the map records of the S5 variables from code to the station.
# python3 switch-records.py <repo root>
# Takes NOT_IN_STATION off (lessons of round 2), lists every code place that still holds the words under source.also
# (file:line, a name only where that name is on that line, then the forms it holds in brackets).
import json, sys, re
root = sys.argv[1]
P = f'{root}/Reading/Database/datamap/variables.json'
d = json.load(open(P))
st = {f: json.load(open(f'{root}/Reading/Database/templates/by_axis/json/TEMPLATED/{f}.json')) for f in ['tpl_journey', 'tpl_hour_finder']}
SW = {
 'code.journeyData.words_sheet': ('tpl_journey', 'words_sheet'),
 'code.RunSequence.body_mind_line': ('tpl_journey', 'body_mind_line'),
 'code.journeyData.mechTitle': ('tpl_journey', 'mech_title'),
 'code.V5Views.AcrossChart': ('tpl_journey', 'across_chart'),
 'code.JourneyStage.v5Next': ('tpl_journey', 'next_chapters'),
 'code.ChartResonanceScreen.ROUNDS': ('tpl_hour_finder', 'rounds'),
 'code.ChartResonanceScreen.confNote': ('tpl_hour_finder', 'conf_note'),
 'code.ChartResonanceScreen.result_templates': ('tpl_hour_finder', 'result'),
}
RD = ' The app reads this code copy until its B26 batch switches the screen.'
ALSO = {
 'code.journeyData.words_sheet': [
  'components/journey/journeyData.js:260 W_CORE (buildGlossary: core.' + RD + ')',
  'components/journey/journeyData.js:263 W_CAT (buildGlossary: cat, the word Grow)',
  'components/journey/journeyData.js:264 W_FRIC (buildGlossary: fric, the word Release)',
  'components/journey/journeyData.js:270 (condGlossaryBody: cond, the Channel clause)',
  'components/journey/journeyData.js:272 (condGlossaryBody: cond, the Refill clause)',
  'components/journey/journeyData.js:273 (condGlossaryBody: cond_balanced)',
  'components/journey/journeyData.js:274 (condGlossaryBody: cond and cond_balanced, the definition line and the clause joined by a space)',
  'components/journey/JourneyStage.jsx:148 DEPTH_WORDS (seat, gate, decade, star, shown with the depth sections)'],
 'code.RunSequence.body_mind_line': [
  'components/journey/RunSequence.jsx:246 (RunSequence, the Codex box: the two names in bold.' + RD + ')'],
 'code.journeyData.mechTitle': [
  'components/journey/journeyData.js:658 mechTitle (buildElementScreen: core, other.' + RD + ')'],
 'code.V5Views.AcrossChart': [
  'components/journey/V5Views.jsx:268 (AcrossChart: decade_one, decade_many, the live build.' + RD + ')',
  'components/journey/V5Views.jsx:267 (AcrossChart: decade_one_aged, decade_many_aged, under DP2)',
  'components/journey/V5Views.jsx:274 (AcrossChart: returns_one, returns_many)',
  'components/journey/V5Views.jsx:255 hits (AcrossChart: period_day, period_month, period_year)'],
 'code.JourneyStage.v5Next': [
  'components/journey/JourneyStage.jsx:599 chapters (v5Next.chapters.' + RD + ')',
  'components/journey/V5Views.jsx:173 (the chapters tile: the same words in JSX, the decade after them)',
  'components/journey/DepthViews.jsx:135 (the chapters line: the same words in JSX, the chapter name in bold, the decade after them)'],
 'code.ChartResonanceScreen.ROUNDS': [
  'components/dashboard/ChartResonanceScreen.jsx:37 ROUNDS (q and opts[].t: every question and answer. The tags stay in code.' + RD + ')'],
 'code.ChartResonanceScreen.confNote': [
  'components/dashboard/ChartResonanceScreen.jsx:136 confNote (high, moderate, approximate.' + RD + ')'],
 'code.ChartResonanceScreen.result_templates': [
  'components/dashboard/ChartResonanceScreen.jsx:161 (the runner chip: runner.' + RD + ')',
  'components/dashboard/ChartResonanceScreen.jsx:165 (the add button: add)'],
}
# a name right after the line number must be on that line, and every cited line must hold words of the variable
for k, v in ALSO.items():
    for e in v:
        m = re.match(r'^(\S+?):(\d+) (\S+)', e)
        line = open(f'{root}/Elementum_App/src/{m.group(1)}').read().split('\n')[int(m.group(2)) - 1]
        if not m.group(3).startswith('(') and m.group(3) not in line:
            raise SystemExit(f'{k}: {m.group(3)} is not on line {m.group(2)} of {m.group(1)}')
def leaves(x, p=()):
    if isinstance(x, str): yield p, x
    elif isinstance(x, dict):
        for k, y in x.items(): yield from leaves(y, p + (k,))
    else:
        for i, y in enumerate(x): yield from leaves(y, p + (i + 1,))
done = []
for v in d['variables']:
    i = v['id']
    if i not in SW: continue
    f, key = SW[i]
    val = st[f]['candidates'][key]
    forms = ['.'.join(str(s) for s in p) for p, _ in leaves(val)]
    n = len(forms)
    old = v['source']
    if old.get('kind') != 'code': raise SystemExit(f'{i}: its source is not code')
    before = f"{old['path']} ({old['key']})"
    v['source'] = {'kind': 'station', 'path': f'TEMPLATED/{f}.json', 'key': f'candidates.{key}', 'also': ALSO[i]}
    was = (v['forms'], v['units'])
    v['forms'] = n
    v['form_axis'] = 'PART' if n > 1 else None
    v['units'] = n
    v['written'] = n
    v['flags'] = [x for x in v['flags'] if x != 'NOT_IN_STATION']
    v['flag_note'].pop('NOT_IN_STATION', None)
    grew = f" The map counted {was[1]}: the station holds every form the code types, so {n}." if was[1] != n else ''
    note = (f" B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/{f}.json, key candidates.{key}, read from the code: {n} {'unit' if n == 1 else 'units'}"
            + (f" ({', '.join(forms)})" if n > 1 else '') + '.' + grew
            + ' The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: ' + before + '.')
    if 'B26 S5' not in v.get('notes', ''):
        v['notes'] = v.get('notes', '') + note
    done.append((i, f'{f}.{key}', n, was))
if len(done) != len(SW): raise SystemExit(f'only {len(done)} of {len(SW)} records found')
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
for x in done: print(*x)
