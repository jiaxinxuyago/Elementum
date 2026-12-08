# B26 S3: switch the map records of the S3 variables from code to the station.
# python3 switch-records.py <repo root>
import json, sys, collections
root = sys.argv[1]
P = f'{root}/Reading/Database/datamap/variables.json'
d = json.load(open(P))
st = {}
for f in ['tpl_domains', 'tpl_stars']:
    st[f] = json.load(open(f'{root}/Reading/Database/templates/by_axis/json/TEMPLATED/{f}.json'))
# variable -> (station file, key)
SW = {
 'code.DomainsViews.claim': ('tpl_domains', 'claim'),
 'code.depthResolve.domain_intro': ('tpl_domains', 'domain_intro'),
 'code.DepthViews.seatHead': ('tpl_domains', 'seat_head'),
 'code.depthResolve.seat_meta': ('tpl_domains', 'seat_meta'),
 'code.depthResolve.gap_label': ('tpl_domains', 'gap_label'),
 'code.depthResolve.period_label': ('tpl_domains', 'period_label'),
 'code.domainsResolve.notes': ('tpl_domains', 'notes'),
 'code.DepthViews.domain_frames': ('tpl_domains', 'frames'),
 'code.depthResolve.star_where': ('tpl_stars', 'star_where'),
 'code.DepthViews.stars_years_lock': ('tpl_stars', 'years_lock'),
}

# every code place that still holds the words: file:line symbol (the forms it holds). The app reads these copies
# until the B26 batch of each file switches it (the director, 8 December: S1 makes codeCopies.mjs read them).
RD = ' The app reads this code copy until its B26 batch switches the screen.'
ALSO = {
 'code.DomainsViews.claim': [
  'components/journey/DomainsViews.jsx:72 claim (hubClaim: single, pair, even.' + RD + ')',
  'components/journey/DepthViews.jsx:117 (single and pair in JSX, no full stop, the names in bold)',
  'components/journey/V5Views.jsx:164 (single and pair, no full stop)',
  'components/journey/JourneyStage.jsx:598 domains (v5Next.domains: single and pair, no full stop)'],
 'code.depthResolve.domain_intro': [
  'components/reading/depthResolve.js:395 intro (resolveDomainView: rules_one, rules_many, rules_none.' + RD + ')',
  'components/reading/depthResolve.js:393 where (resolveDomainView: sits_one, sits_both, sits_all, split_first_one, split_first_many, split_next)'],
 'code.DepthViews.seatHead': [
  'components/journey/DepthViews.jsx:236 seatHead (DomainPaper: one, many, none.' + RD + ')',
  'components/journey/DepthViews.jsx:307 (DomainReadingCards, the live page: one, many, in JSX)'],
 'code.depthResolve.seat_meta': [
  'components/reading/depthResolve.js:362 meta (resolveDomainView blocks[].meta: from, from_year, plain_view, tense_now.' + RD + ')',
  'components/reading/depthResolve.js:78 (gateTense: tense_coming, the tense key shown as a word)',
  'components/reading/depthResolve.js:79 (gateTense: tense_now and tense_lived, the tense keys shown as words)'],
 'code.depthResolve.gap_label': [
  'components/reading/depthResolve.js:387 label (resolveDomainView, the gap block.' + RD + ')'],
 'code.depthResolve.period_label': [
  'components/reading/depthResolve.js:93 decLabel (decade.' + RD + ')',
  'components/reading/depthResolve.js:399 label (byDecade: decade_now)',
  'components/reading/depthResolve.js:402 label (byYear: year)'],
 'code.domainsResolve.notes': [
  'components/reading/domainsResolve.js:185 notes (resolveDomains: later_none.' + RD + ')',
  'components/reading/domainsResolve.js:186 notes (love_before35, love_from35)',
  'components/reading/domainsResolve.js:187 notes (later_none, all_open)',
  'components/reading/domainsResolve.js:188 notes (hour_with_seats, hour_no_seat)'],
 'code.DepthViews.domain_frames': [
  'components/journey/DepthViews.jsx:268 (DomainPaper: eyebrow.' + RD + ')',
  'components/journey/DepthViews.jsx:240 Door (DomainPaper: door)',
  'components/journey/DepthViews.jsx:258 Lock (DomainPaper: seats_lock)',
  'components/journey/DepthViews.jsx:281 lockPage (DomainPaper: decade_lock and decade_none)',
  'components/journey/DepthViews.jsx:282 lockPage (DomainPaper: year_lock and year_none)',
  'components/journey/DepthViews.jsx:182 (DomainScrolls: read)',
  'components/journey/DepthViews.jsx:293 (DomainReadingCards, the live page: eyebrow_caps)',
  'components/journey/DepthViews.jsx:315 (DomainReadingCards: seat_lock)',
  'components/journey/DepthViews.jsx:318 Lock (DomainReadingCards: seats_lock)',
  'components/journey/DepthViews.jsx:322 (DomainReadingCards: door, with " ›" after it)',
  'components/journey/DepthViews.jsx:327 (DomainReadingCards: decade_none)',
  'components/journey/DepthViews.jsx:329 Lock (DomainReadingCards: decade_lock)',
  'components/journey/DepthViews.jsx:333 (DomainReadingCards: year_none)',
  'components/journey/DepthViews.jsx:335 Lock (DomainReadingCards: year_lock)',
  'components/journey/JourneyStage.jsx:1619 (back, the domain view)',
  'components/journey/JourneyStage.jsx:1674 (back, the domain page)'],
 'code.depthResolve.star_where': [
  'components/reading/depthResolve.js:106 gateWhere (gate, gate_now, gate_from.' + RD + ')',
  'components/reading/depthResolve.js:125 where (resolveStars, several gates: the gate names joined by " · ")',
  'components/reading/depthResolve.js:152 where (resolveStars arriving: decade)',
  'components/reading/depthResolve.js:162 where (resolveStars arriving: decades)'],
 'code.DepthViews.stars_years_lock': [
  'components/journey/DepthViews.jsx:403 Lock (StarsPaper.' + RD + ')',
  'components/journey/DepthViews.jsx:456 Lock (the cards view)'],
}
# A name right after the line number must be on that line (the recount warns when it moved): checked here.
import re as _re
for _k, _v in ALSO.items():
    for _e in _v:
        _m = _re.match(r'^(\S+?):(\d+) (\S+)', _e)
        if _m and not _m.group(3).startswith('('):
            _line = open(f'{root}/Elementum_App/src/{_m.group(1)}').read().split('\n')[int(_m.group(2)) - 1]
            if _m.group(3) not in _line: raise SystemExit(f'{_k}: {_m.group(3)} is not on line {_m.group(2)} of {_m.group(1)}')
done = []
for v in d['variables']:
    i = v['id']
    if i == 'code.AlmanacYearB2.lock_whole_year':
        add = ' B26 S3 (8 December 2026): the year voice gate refused this line (build-year-content.mjs --gate: unknown family "lock", slot {year} not allowed), so it does not go into tpl_year. By the fallback of work/21/PLAN.md S3 it goes to tpl_almanac in batch S4.'
        if 'B26 S3' not in v.get('notes', ''):
            v['notes'] = v.get('notes', '') + add
        done.append((i, 'kept on code, notes'))
        continue
    if i not in SW:
        continue
    f, key = SW[i]
    val = st[f]['candidates'][key]
    forms = sorted(val.keys()) if isinstance(val, dict) else []
    n = max(1, len(forms))
    old = v['source']
    also = []
    if old.get('kind') == 'code':
        also.append(f"{old['path']} ({old['key']})")
        also += old.get('also', [])
    prov = [r for r in st[f]['$provenance'] if isinstance(r, dict) and r.get('batch') == 'B26 S3' and r.get('field') == key][0]
    v['source'] = {'kind': 'station', 'path': f'TEMPLATED/{f}.json', 'key': f'candidates.{key}', 'also': ALSO[i]}
    v['forms'] = n
    v['form_axis'] = 'PART' if n > 1 else None
    v['units'] = n
    v['written'] = n
    v['flag_note']['NOT_IN_STATION'] = f'The station holds the words since B26 S3 (8 December 2026), TEMPLATED/{f}.json, candidates.{key}. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file.'
    note = f" B26 S3 (8 December 2026): the words moved into the station, read from the code: {n} {'unit' if n == 1 else 'units'}" + (f", each a form ({', '.join(forms)})" if forms else '') + '. Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: ' + ', and '.join(also) + '.'
    if 'B26 S3' not in v.get('notes', ''):
        v['notes'] = v.get('notes', '') + note
    done.append((i, f'{f}.{key}', n))
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
for x in done: print(*x)
