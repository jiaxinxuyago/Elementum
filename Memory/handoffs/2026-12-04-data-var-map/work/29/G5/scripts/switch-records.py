# G5: the map records of the switched variables. Every code place of the G5 files (the 13 JSX files of J1 and J2, and the
# switched lines of depthResolve.js and chaptersResolve.js) leaves source.also. A record left with no code place loses
# also and its lock base (the lock comes off). Prints what it did. Run once: a second run changes nothing.
#   python3 switch-records.py <worktree>
import json, sys, re
W = sys.argv[1]; VP = W + '/Reading/Database/datamap/variables.json'
raw = open(VP, encoding='utf8').read(); doc = json.loads(raw); assert json.dumps(doc, ensure_ascii=False, indent=2) + '\n' == raw
MINE = ['MergedViews', 'WheelMotion', 'JourneyStage', 'RunSequence', 'EnergyJourney', 'LadderViews', 'FunctionReading', 'V5Views', 'DepthViews', 'DomainsViews', 'ChaptersViews', 'GuidanceHub', 'BlueprintFigures']
def mine(s):
    return any(f'components/journey/{m}.jsx' in s for m in MINE) or re.search(r'components/reading/depthResolve\.js:32\b|components/reading/chaptersResolve\.js:(54|60|62|64)\b', s)
out = 0; unlocked = []; kept = []
for r in doc['variables']:
    also = (r.get('source') or {}).get('also')
    if not also: continue
    left = [a for a in also if not mine(a if isinstance(a, str) else json.dumps(a))]
    if len(left) == len(also): continue
    out += len(also) - len(left)
    if left: r['source']['also'] = left; kept.append((r['id'], len(also) - len(left), left))
    else:
        del r['source']['also']
        if 'lock_base' in r: del r['lock_base']; unlocked.append(r['id'])
        note = ' B26 G5 (9 December 2026): the screens of J1 and J2 read these words from the content file (the last code places left source.also), so the lock came off.'
        if note.strip() not in r.get('notes', ''): r['notes'] = (r.get('notes', '') + note).strip()
open(VP, 'w', encoding='utf8').write(json.dumps(doc, ensure_ascii=False, indent=2) + '\n')
print(f'code places out of source.also: {out}')
print(f'locks off ({len(unlocked)}): ' + ', '.join(unlocked))
for i, n, left in kept: print(f'lock kept: {i} ({n} places out, {len(left)} left): ' + ' | '.join(x[:90] for x in left))
