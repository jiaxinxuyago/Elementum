# B26 S4: switch the map records of the S4 variables from code to the station.
# python3 switch-records.py <repo root>
#  - the 9 code.* variables: their words are in tpl_almanac.json and tpl_compat.json (write-station.mjs).
#  - the 5 code-sourced (B) records: their station files already hold the live words (B28 part 5). Only the record
#    changes: the source is the station, the code places go under source.also, and switched_from_code names the batch
#    so the lock holds them as it holds the code.* variables (load.mjs shownFromCode).
import json, sys, re
root = sys.argv[1]
P = f'{root}/Reading/Database/datamap/variables.json'
d = json.load(open(P))
st = {f: json.load(open(f'{root}/Reading/Database/templates/by_axis/json/TEMPLATED/{f}.json')) for f in ['tpl_almanac', 'tpl_compat']}
SW = {
 'code.AlmanacDayB1.condition_head': ('tpl_almanac', 'condition_head'),
 'code.almanacResolve.landing_clause': ('tpl_almanac', 'landing_clause'),
 'code.AlmanacViews.also_touched': ('tpl_almanac', 'also_touched'),
 'code.AlmanacMonthB1.landHead': ('tpl_almanac', 'land_head'),
 'code.AlmanacViews.season_month_line': ('tpl_almanac', 'season_month'),
 'code.AlmanacDayB1.void_line': ('tpl_almanac', 'void_line'),
 'code.almanacResolve.ahead': ('tpl_almanac', 'ahead'),
 'code.AlmanacYearB2.lock_whole_year': ('tpl_almanac', 'lock_whole_year'),
 'code.CompatB1.measuresHead': ('tpl_compat', 'measures_head'),
}
B = {
 'POSITION.term': ('POSITION/*.json', 'candidates.term'),
 'POSITION.term_zh': ('POSITION/*.json', 'candidates.term_zh'),
 'POSITION.slot_zh': ('POSITION/*.json', 'candidates.slot_zh'),
 'tpl_hour_chip · pattern': ('TEMPLATED/tpl_hour_chip.json', 'candidates.pattern'),
 'tpl_relation_row · pattern': ('TEMPLATED/tpl_relation_row.json', 'candidates.pattern'),
}
RD = ' The app reads this code copy until its B26 batch switches the screen.'
A = 'components/dashboard/almanac/'
ALSO = {
 'code.AlmanacDayB1.condition_head': [
  A + 'AlmanacDayB1.jsx:311 (the lead of the condition page: top_low, even.' + RD + ')',
  A + 'AlmanacDayB1.jsx:371 (the head of the condition tile: top_low, even)'],
 'code.almanacResolve.landing_clause': [
  A + 'almanacResolve.js:88 clause (landing: the one frame.' + RD + ')'],
 'code.AlmanacViews.also_touched': [
  A + 'AlmanacViews.jsx:351 (TopAreas p.al-also: also, then quiet.' + RD + ')',
  A + 'AlmanacViews.jsx:342 (TopAreas: all_quiet)',
  A + 'AlmanacMonthB1.jsx:141 (p.amb-rest: also, then quiet)',
  A + 'AlmanacYearB2.jsx:315 (p.yc-rest: quiet, then also)'],
 'code.AlmanacMonthB1.landHead': [
  A + 'AlmanacMonthB1.jsx:86 landHead (pair, one, none.' + RD + ')'],
 'code.AlmanacViews.season_month_line': [
  A + 'AlmanacViews.jsx:391 (Workings, the season card: brings, trace, none.' + RD + ')'],
 'code.AlmanacDayB1.void_line': [
  A + 'AlmanacDayB1.jsx:251 voidRow (the day page.' + RD + ')',
  A + 'AlmanacViews.jsx:294 (the day reading, Void row)',
  A + 'AlmanacViews.jsx:403 (the day reading, Void row)'],
 'code.almanacResolve.ahead': [
  A + 'almanacResolve.js:189 ahead (resolveAlmanac: year.' + RD + ')',
  A + 'almanacResolve.js:191 ahead (gate)',
  A + 'almanacResolve.js:192 ahead (decade)'],
 'code.AlmanacYearB2.lock_whole_year': [
  A + 'AlmanacYearB2.jsx:140 lockLine (the Advisor lock of the year page.' + RD + ')'],
 'code.CompatB1.measuresHead': [
  'components/dashboard/tabs/CompatB1.jsx:78 measuresHead (highest, top_low, even, even_between.' + RD + ')',
  'components/dashboard/tabs/CompatB1.jsx:74 FORM (the give more and lead words of you_give, they_give, you_lead, they_lead)',
  'components/dashboard/tabs/CompatB1.jsx:75 say (the You and They words of you_give, they_give, you_lead, they_lead)'],
 'POSITION.term': [
  'content/positions.js:47 positionTerm (builds the 70 names from the persona name of the god and the gate name.' + RD + ')',
  'components/reading/positionsResolve.js:59 positionTerm (the call that names each seat of the chart)'],
 'POSITION.term_zh': [
  'content/positions.js:49 positionZh (builds the 70 names from the god and SLOTS[].zh.' + RD + ')',
  'components/reading/positionsResolve.js:60 positionZh (the call that names each seat of the chart)'],
 'POSITION.slot_zh': [
  'content/positions.js:37 SLOTS[].zh (the seven seat names.' + RD + ')',
  'components/reading/positionsResolve.js:55 slotZh (each seat of the chart takes slot.zh)'],
 'tpl_hour_chip · pattern': [
  'components/reading/ReadingPillarChartCard.jsx:116 (div.hour-chip, the sentence in JSX.' + RD + ')'],
 'tpl_relation_row · pattern': [
  'components/journey/LadderViews.jsx:125 (with a full stop.' + RD + ')',
  'components/journey/RunSequence.jsx:93 (in the aria-label, then ". Open its page")',
  'components/journey/RunSequence.jsx:97 (the function as FnText)',
  'components/journey/EnergyJourney.jsx:65 (with " energy.")',
  'components/journey/EnergyJourney.jsx:247 (in the aria-label, then ". Read what it means in you")',
  'components/journey/EnergyJourney.jsx:252 (with a full stop)',
  'components/journey/EnergyJourney.jsx:366 (with a full stop)',
  'components/journey/FunctionReading.jsx:37 (with a full stop)',
  'components/journey/MergedViews.jsx:382 (the function as FnText in focus)',
  'components/journey/MergedViews.jsx:567 (with " energy.")',
  'components/journey/MergedViews.jsx:578 (with " energy.")',
  'components/dashboard/almanac/AlmanacYearB2.jsx:171',
  'components/dashboard/almanac/AlmanacYearB2.jsx:216',
  'components/dashboard/almanac/AlmanacYearB2.jsx:345',
  'components/reading/ReadingDayMasterCard.jsx:35 (in the aria-label, then ", open its reading")',
  'components/reading/ReadingDayMasterCard.jsx:40 (the names in bold)',
  'components/journey/JourneyStage.jsx:562 (with a full stop, the older design)',
  'components/journey/JourneyStage.jsx:1115 (with a full stop, the older design)',
  'components/journey/JourneyStage.jsx:1205 (the LeafReader title, the older design)',
  'components/journey/JourneyStage.jsx:1220 (with a full stop, the older design)',
  'components/journey/JourneyStage.jsx:1727 (the older design)'],
}
# Every place must hold the words on its line, and a name after the line number must be on that line.
WORDS = {
 'code.AlmanacDayB1.condition_head': ['runs highest'], 'code.almanacResolve.landing_clause': ['which stands for'],
 'code.AlmanacViews.also_touched': ['Also touched|Quiet:|are quiet'], 'code.AlmanacMonthB1.landHead': ['the most weight'],
 'code.AlmanacViews.season_month_line': ['This month brings it'], 'code.AlmanacDayB1.void_line': ['A Void day'],
 'code.almanacResolve.ahead': ['year begins|opens, at|A new decade'], 'code.AlmanacYearB2.lock_whole_year': ['The whole of'],
 'code.CompatB1.measuresHead': ['measuresHead|give more|You'], 'POSITION.term': ['positionTerm'], 'POSITION.term_zh': ['positionZh'],
 'POSITION.slot_zh': ['SLOTS|zh'], 'tpl_hour_chip · pattern': ['Cast without your hour'], 'tpl_relation_row · pattern': [' is your '],
}
for k, v in ALSO.items():
    for e in v:
        m = re.match(r'^(\S+?):(\d+)(?: (\S+))?', e)
        line = open(f'{root}/Elementum_App/src/{m.group(1)}').read().split('\n')[int(m.group(2)) - 1]
        if m.group(3) and not m.group(3).startswith('(') and m.group(3).split('[')[0] not in line:
            raise SystemExit(f'{k}: {m.group(3)} is not on line {m.group(2)} of {m.group(1)}')
        if not re.search(WORDS[k][0], line):
            raise SystemExit(f'{k}: the words are not on line {m.group(2)} of {m.group(1)}')
NOTE_TAIL = ' Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base).'
done = []
for v in d['variables']:
    i = v['id']
    if i in SW:
        f, key = SW[i]
        val = st[f]['candidates'][key]
        forms = sorted(val.keys()) if isinstance(val, dict) else []
        n = max(1, len(forms))
        old = v['source']
        was = f"{old['path']} ({old['key']})" + (f", and {', '.join(old['also'])}" if old.get('also') else '')
        v['source'] = {'kind': 'station', 'path': f'TEMPLATED/{f}.json', 'key': f'candidates.{key}', 'also': ALSO[i]}
        v['forms'] = n
        v['form_axis'] = 'PART' if n > 1 else None
        v['units'] = n
        v['written'] = n
        note = f" B26 S4 (8 December 2026): the words moved into the station, read from the code: {n} {'unit' if n == 1 else 'units'}" + (f", each a form ({', '.join(forms)})" if forms else '') + f', in TEMPLATED/{f}.json candidates.{key}, a key of its own beside units.' + NOTE_TAIL + ' The fill-ins: the $provenance row of the key in the station file. The code before the switch: ' + was + '.'
    elif i in B:
        path, key = B[i]
        old = v['source']
        assert old['kind'] == 'code' and old['twin']['path'] == path and old['twin']['key'] == key, i
        was = f"{old['path']} ({old['key']})"
        v['source'] = {'kind': 'station', 'path': path, 'key': key, 'also': ALSO[i]}
        v['switched_from_code'] = 'B26 S4 (8 December 2026)'
        note = f' B26 S4 (8 December 2026): the station, which holds the live words since B28 part 5, is the source. No station word changed.' + NOTE_TAIL + ' The code before the switch: ' + was + '.'
    else:
        continue
    if 'NOT_IN_STATION' in v['flags']:
        v['flags'].remove('NOT_IN_STATION')
        v['flag_note'].pop('NOT_IN_STATION', None)
    if 'B26 S4' not in v.get('notes', ''):
        v['notes'] = v.get('notes', '') + note
    done.append((i, v['source']['path'], v['source']['key'], v['units']))
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
for x in done: print(*x)
print(len(done), 'records switched')

# POSITION.slot_zh: the station holds the seven seat names once in each of the 70 seat files of its god, so it holds
# 70 words, each editable in its own md twin. With the station as the source each word is a unit: the member is the
# seat, the form the god of the file (the slot the template tool gives each line). The axis stays POSITION x 7, which
# the page field binds (profile.chart). The datamap README, "The recount", step 2: a new form of every cell is a form.
d = json.load(open(P))
for v in d['variables']:
    if v['id'] == 'POSITION.slot_zh' and v['forms'] == 1:
        v['forms'] = 10; v['form_axis'] = 'GOD'; v['units'] = 70; v['written'] = 70
        v['notes'] += ' Each of the 70 seat files holds the name of its seat, so the station holds 70 words: the map counts each one, on its seat (the member) and the god of its file (the form, GOD). The seven names are the same in the ten files of a seat.'
        print('POSITION.slot_zh: 7 seats by 10 gods, 70 units')
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
