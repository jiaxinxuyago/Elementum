#!/usr/bin/env python3
# CB · assemble coverage.json from the measured outputs. Writes only under the scratch folder.
import json
S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb/'
E = json.load(open(S + 'rows-energy.json')); INV = json.load(open(S + 'inventory.json')); AS = json.load(open(S + 'assets.json')); SP = json.load(open(S + 'spread.json'))
rows = []
BY_DESIGN = {'mechanism base (yin)': 'a yin line is written only where the classical reading differs. The yang line shows otherwise (rule R3)',
             'the turn, energy to grow (yin)': 'same: the yang turn shows (rule R3)', 'the turn, energy to release (yin)': 'same: the yang turn shows (rule R3)',
             'the turn by amount: carry.unrooted': 'written for the five own-element pairs only, the only pairs that can be unrooted',
             'the turn by amount: carry.wide': 'not written for the five own-element pairs, which cannot reach it', 'the turn by amount: carry.missing': 'same', 'the turn by amount: carry.spared': 'same',
             'what Balanced means: mechanism, gifts, costs, scenes, what helps': 'a Balanced chart has nothing to grow or release, so the two lines do not exist by design',
             'the face through each energy, written for the stem': 'retired by owner ruling EF1 A (2026-11-14). The ladder replaced it on screen. Not needed'}
for r in E['rows']:
    bd = BY_DESIGN.get(r['field'])
    needed = r['written'] if bd else r['needed']
    rows.append(dict(kind='reading', page=r['page'], field=r['field'], source=r['source'], axes=r['axes'], needed=needed, written=r['written'], missing=needed - r['written'],
                     fallback=bd or (r.get('note') or 'none needed: every cell is written'), avgWords=r['avgWords'], package='none', mark='MEASURED cover-energy.mjs', keyspace=r['needed']))
def add(page, field, source, axes, needed, written, fallback, avg, package, mark, kind='reading'):
    rows.append(dict(kind=kind, page=page, field=field, source=source, axes=axes, needed=needed, written=written, missing=needed - written, fallback=fallback, avgWords=avg, package=package, mark=mark))
# pages the three sweeps cover (every line resolved for every chart reached)
add('Almanac hub, day, month, year', 'headline, energy line, rule, ground, landing, marks, lean over pairs', 'TEMPLATED tpl_almanac units (content/almanac.js)', 'function x state x variant, kind x gate, god x part of life x pole', 384, 384, 'a draft line built in code where a unit is absent. The sweep met none', 15.5, 'none', 'MEASURED build-almanac-content --check, qa-reading-coverage 0 of 49,847 day lines failing')
add('Year reading 2025 lived, 2026, 2027', 'all year units', 'TEMPLATED tpl_year units (content/year.js)', 'year sign x function x state, hexagram x line, reaction, part of life', 1225, 1225, 'a section with a missing unit is left out', 57.3, 'none', 'MEASURED build-year-content --check, qa-year-coverage 4,860 charts every unit found')
add('Guidance: Domains', 'seat lines, decade lines, gap and waiting lines, pairing lines', 'POSITION domain_climb, GOD decade_lines, TEMPLATED tpl_domains, TG_PATTERN domain_lines', '70 seats x parts of life x tense, 10 gods x decades', 803, 803, 'none needed', 34.9, 'none', 'MEASURED qa-domains-coverage 0 missing keys')
add('Guidance: Blueprint, season, structure', 'all depth units', 'TEMPLATED tpl_depth units (content/depth.js)', '120 season cells, 11 structures x states, bonds', 494, 494, 'none needed', 33.6, 'none', 'MEASURED build-depth-content --check, qa-reading-coverage 0 of 12,159')
add('Guidance: Life Chapters', 'all chapter units', 'TEMPLATED tpl_chapters units', '5 functions x gate x pole x tense, decades', 484, 484, 'none needed', 30.7, 'none', 'MEASURED build-chapters-content --check, 0 of 20,805')
add('Guidance: Stars', 'all star units', 'TEMPLATED tpl_stars units', '19 stars x seat x tense', 283, 283, 'none needed', 39.9, 'none', 'MEASURED build-stars-content --check, 0 of 14,761')
add('Compatibility', 'pair archetype, headline, reading', 'TEMPLATED tpl_compat pairs', '15 unordered element pairs', 15, 15, 'none needed', 32.1, 'none', 'MEASURED inventory.py')
add('Compatibility', 'teaser by relation', 'TEMPLATED tpl_compat teaser', '5 relations', 5, 5, 'none needed', 11.2, 'none', 'MEASURED inventory.py')
# the gaps
add('Function page (measures)', 'a line for each measure at each band', 'FUNCTION_METRICS retired_gloss (retired 2026-10-15)', '10 trait measures x 2 poles x 3 bands + 5 style measures x 3 bands', 75, 0, 'the bar, N of 5 or Leans X, and the ask line. 75 retired drafts exist', 12.3, 'P1 revive', 'MEASURED inventory.py')
add('Almanac day (measures)', 'a line for each day measure at each band, two variants', 'none in the station', '5 measures x 3 bands x 2 variants', 30, 0, 'Drive borrows the day line on 100.0% of days. Mood shows no words on 100.0%. Stamina, Intimacy, Instinct vs Intellect show no words on 75.2%, 72.8%, 75.2%', 12.3, 'P1 write', 'MEASURED measure-lines.mjs. Variant count ASSUMED A9')
add('Almanac day (measures)', 'the one line that says what a day measure measures', 'none in the station', '5 measures', 5, 0, 'none shown', 8.7, 'P1 write', 'MEASURED')
add('Compatibility (measures)', 'a line for each measure at each band or stand', 'none in the station. 9 sentences built in engine/compatMetrics.js', '5 levels x 3 bands + 2 threads x 3 stands', 21, 0, 'Chemistry, Comfort, Who leads show no words on 100.0% of pairs. Trust shows a code sentence on 53.4%. Growth, Lasting, Who gives show a code sentence on 100.0%', 12.3, 'P1 write', 'MEASURED measure-lines.mjs')
add('Compatibility (measures)', 'the one line that says what a pair measure measures', 'none in the station', '7 measures', 7, 0, 'none shown', 8.7, 'P1 write', 'MEASURED')
add('Domain page (measures)', 'a line for Weight, This year, How it comes at each band', 'none in the station. Cue words in DepthViews.jsx', '3 measures x 3 bands', 9, 0, 'a cue word built in code', 12.3, 'P1 write', 'MEASURED')
add('Domain page (measures)', 'the one line that says what a domain measure measures', 'none in the station', '3 measures', 3, 0, 'none shown', 8.7, 'P1 write', 'MEASURED')
add('Almanac month (parts of life)', 'the fuller line for a part of life', 'none in the station (the slot r.line exists in the page)', '10 gods x 3 ruled parts of life x 2 poles', 60, 0, 'the lean over pair, 6.4 words. 0 of 6,400 month rows carry a fuller line', 24.7, 'P2 write', 'MEASURED measure-lines.mjs. Length ASSUMED A3')
add('Function remedy page', 'the edge lead for an energy to grow that the chart holds thin or absent', 'none in the station (ELEMENT_GOD edge.lead is written for an energy the chart holds)', '50 element by god cells', 50, 0, 'the edge block is held back. 318 of 3,466 rows to grow (9.2%) show no edge', 43.3, 'P3 write', 'MEASURED cover-energy.mjs')
add('Year reading, the year before', 'the lived form of 丙午, needed from 2027-02-04', 'TEMPLATED tpl_year lived.*', 'the per-year families of one year sign', 111, 0, 'the section is left out', 59.3, 'P4 write', 'MEASURED inventory of lived.乙巳: 111 units, 6,578 words')
add('Year reading, the year after', '戊申, needed from 2027-07-01', 'TEMPLATED tpl_year', 'the per-year families of one year sign', 114, 0, 'the section is left out', 58.7, 'P5 write', 'MEASURED 114 units for 丙午 and for 丁未. Words ASSUMED A4')
# words a reader sees that are built in code (rule R2)
for f, src, n, fb in [('stand words: N of 5, Leans X, Between the two', 'MetricBars.jsx, AlmanacDayB1.jsx', 3, 'built in code'), ('thread stands: You clearly to Them clearly', 'CompatB1.jsx WHERE', 5, 'built in code'), ('measure headline: X runs highest, Y lowest, Even on every measure, You give more, They lead', 'AlmanacDayB1.jsx, CompatB1.jsx measuresHead', 5, 'built in code'), ('lift words: Weighs on you to Lifts you', 'almanacResolve.js LIFT_WORD', 5, 'built in code'), ('year cue words: Quiet, Open, Tested, Mixed', 'DepthViews.jsx YEAR_CUE', 4, 'built in code'), ('tie said lines: You feed them and four more', 'CompatB1.jsx TIE', 5, 'built in code'), ('pair fact sentences shown as the line', 'engine/compatMetrics.js facts', 9, 'built in code')]:
    add('Derived in code', f, src, 'fixed', n, 0, fb, None, 'M methods (move to the station)', 'MEASURED by reading the file')
add('Derived in code', 'the facts behind each day measure (Advisor door)', 'engine/dayMetrics.js facts', '142 distinct sentences rendered over 2,000 days', 142, 0, 'built in code', None, 'M methods (move the sentence frames to the station)', 'MEASURED measure-lines.mjs. The count of frames is not measured')
add('Derived in code', 'the facts behind each pair measure (Advisor door)', 'engine/compatMetrics.js facts', '53 distinct sentences rendered over 1,797 pairs', 53, 0, 'built in code', None, 'M methods', 'MEASURED measure-lines.mjs')
# methods
M = [('Element shares', 'engine/calculator.js computeElementComposition, applyBondModifiers. buildEnergyChart roundTo100', 'hard-coded', 'ruled (D13)', 'qa-engine-regression tier B'),
     ('Amount band', 'engine/energyRoles.js volumeOf', 'hard-coded', 'ruled R2 2026-09-16', 'qa-engine-regression tier B'),
     ('Day Master strength: three tests, score, class', 'engine/calculator.js computeDMStrength', 'hard-coded', 'ruled 2026-10-20, E2 2026-10-22', 'qa-engine-regression tier B'),
     ('Condition', 'engine/energyRoles.js resolveBand', 'hard-coded', 'ruled R5 2026-09-16 and 09-17', 'qa-selection-fixtures B11'),
     ('Grow or release', 'engine/energyRoles.js classifyEnergyRoles', 'hard-coded', 'ruled R1. The Balanced default awaits sign-off (code comment)', 'qa-engine-regression tier B'),
     ('Function measures (15)', 'engine/functionMetrics.js', 'station FUNCTION_METRICS scale, transcribed to content/metrics.js. The checker does not compare scale', 'draft 2026-10-14 (REA_19)', 'qa-selection-fixtures M1, shape only'),
     ('Period keywords', 'engine/functionMetrics.js periodKeywords', 'rule hard-coded, words from the station', 'ruled MET 2026-12-02', 'none'),
     ('Lift', 'engine/almanac/index.js liftOf', 'hard-coded', 'ruled EVT-1 rounds 1 to 3', 'qa-almanac-golden'),
     ('Loudness', 'engine/almanac/index.js readPeriod', 'hard-coded', 'ruled S1 A, S2 A', 'qa-almanac-golden'),
     ('Parts of life: level and direction (8)', 'engine/almanac/index.js readPeriod', 'hard-coded', 'ruled G3 A', 'qa-almanac-golden'),
     ('Day measures (5)', 'engine/dayMetrics.js', 'hard-coded', 'names ruled AD4. Rules draft AD2', 'none'),
     ('Compatibility measures (7)', 'engine/compatMetrics.js', 'hard-coded', 'names ruled CM3. Rules draft', 'none'),
     ('Compatibility number in the ring', 'engine/compatibility.js SCORES', 'hard-coded table of 15', 'live, not ruled (DES_04 section 13)', 'none'),
     ('Domain measures (3)', 'components/journey/JourneyStage.jsx domMeasure', 'hard-coded in a component', 'draft MET 2026-12-02', 'none'),
     ('Blueprint figures', 'components/reading/depthResolve.js resolveBlueprint', 'hard-coded', 'ruled (rules v2)', 'qa-depth-golden'),
     ('Stars count', 'engine/depth/stars.js, depthResolve.js resolveStars', 'hard-coded', 'ruled', 'qa-depth-golden'),
     ('Decade strip', 'engine/calculator.js luck pillars, depthResolve.js resolveChapters', 'hard-coded', 'ruled', 'qa-depth-golden'),
     ('Year sign and hexagram', 'engine/almanac/heluo.js, yearSign.js', 'hard-coded', 'ruled YR1 A 2026-12-02 (REA_20)', 'qa-heluo')]
for name, code, params, status, test in M:
    rows.append(dict(kind='method', page='Methods', field=name, source=code, axes=params, needed=1, written=1 if 'ruled' in status and 'draft' not in status.lower() and 'not ruled' not in status else 0, missing=0, fallback=status, avgWords=None, package='M methods', mark='MEASURED by reading the code. Test: ' + test))
for f in AS['families']:
    rows.append(dict(kind='asset', page='Assets', field=f['family'], source=f['pattern'], axes=f['axes'], needed=f['needed'], written=f['exist'], missing=f['missing'], fallback=f['fallback'], avgWords=None, package='AS assets' if f['missing'] else 'none', mark='MEASURED assets.py', pixel_sizes=f['pixel_sizes'], avg_kb=f['avg_kb'], helper=f['helper'], missing_files=f['missing_files'], note=f.get('note', '')))
json.dump(dict(generated='2026-12-03', files_walked_under_Reading=INV['nfiles'], rows=rows), open(S + 'coverage.json', 'w'), ensure_ascii=False, indent=1)
R = [r for r in rows if r['kind'] == 'reading' and r['page'] != 'Derived in code']
need = sum(r['needed'] for r in R); wr = sum(r['written'] for r in R); mis = sum(r['missing'] for r in R)
full = sum(1 for r in R if r['missing'] == 0)
print('reading rows', len(R), 'fully written', full, 'with a gap', len(R) - full)
print('cells needed', need, 'written', wr, 'missing', mis, 'share', round(wr * 100 / need, 1))
gap = [r for r in R if r['missing']]
neww = sum(r['missing'] * (r['avgWords'] or 0) for r in gap if 'revive' not in r['package']); newu = sum(r['missing'] for r in gap if 'revive' not in r['package'])
print('new units', newu, 'new words', round(neww), '| revive units', sum(r['missing'] for r in gap if 'revive' in r['package']))
for r in gap: print('  ', r['package'], '|', r['page'], '|', r['field'][:70], r['missing'], r['avgWords'], round(r['missing'] * (r['avgWords'] or 0)))
D = [r for r in rows if r['page'] == 'Derived in code']; print('derived-in-code rows', len(D), 'strings', sum(r['needed'] for r in D))
Mx = [r for r in rows if r['kind'] == 'method']; print('methods', len(Mx), 'ruled', sum(r['written'] for r in Mx), 'draft or unruled', sum(1 for r in Mx if not r['written']), 'no test', sum(1 for r in Mx if r['mark'].endswith('none')))
Ax = [r for r in rows if r['kind'] == 'asset']; print('asset families', len(Ax), 'files needed', sum(r['needed'] for r in Ax), 'exist', sum(r['written'] for r in Ax), 'missing', sum(r['missing'] for r in Ax))
print('rows total', len(rows))
