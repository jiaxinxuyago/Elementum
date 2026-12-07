import json, re, sys, os, collections
sys.path.insert(0, '.')
from batches18 import S as S18, R as R18
AUD = json.load(open('/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json'))
rows = {r['id']: r for r in AUD['variables']}
A = [r for r in rows.values() if r['cls'] == 'A']
fam = collections.defaultdict(list)
for r in A: fam[r['generator']].append(r['id'])
S18d = {b[0]: b for b in S18}; R18d = {b[0]: b for b in R18}
ST = 'Reading/Database/templates/by_axis/json/'
# ---- the batches of B26 on the one content file ----
B = []
def add(id, wave, title, vars_bc, vars_a, station, app, tools, needs, how, proof):
  B.append(dict(id=id, wave=wave, title=title, vars=vars_bc, a=vars_a, station=station, app=app, tools=tools, needs=needs, how=how, proof=proof))
add('L0', 0, 'Loading rails: own chunk, eager slice, proof harness', [], [], [],
  ['src/content/readingContentEager.js (new)', 'src/content/reading-content.eager.json (new, generated)'],
  ['vite.config.js (manualChunks: reading-content.json alone in a chunk named reading-content)', 'tools/build-reading-content.mjs (writes the eager slice, and a size guard in --check)', 'tools/export-reading-templates.mjs (a twin screen that reads the loader counts as in step)', 'tools/qa-words-same.mjs (new: the proof harness)', 'eslint.config.js (no-restricted-imports: no eager file imports readingContentLoader.js)'],
  [], 'See section 3 and 4. No screen reads the loader yet.',
  'The dist is byte for byte main\'s (nothing imports the loader, the eager slice or the new chunk rule yet). The harness run main against main gives the control noise per route, kept in the notes for every later batch.')
s_vars = {
 'S1': [v for v in S18d['S1'][2]],
 'S2': S18d['S2'][2], 'S3': S18d['S3'][2],
 'S4': [v for v in S18d['S4'][2] if v not in ('tpl_hour_chip · pattern', 'tpl_relation_row · pattern')] + ['POSITION.term', 'POSITION.term_zh', 'POSITION.slot_zh', 'tpl_hour_chip · pattern', 'tpl_relation_row · pattern'],
 'S5': S18d['S5'][2], 'S6': S18d['S6'][2], 'S7': S18d['S7'][2], 'S8': S18d['S8'][2],
}
s_station = {
 'S1': [ST + 'FAMILY/{core,drive,duty,root,voice}.json', ST + 'ELEMENT/{wood,fire,earth,metal,water}.json', ST + 'GOD/*.json (10)', ST + 'STEM/*.json (10, element_intro only)'],
 'S2': [ST + 'TEMPLATED/tpl_depth.json', ST + 'TEMPLATED/tpl_chapters.json'],
 'S3': [ST + 'TEMPLATED/tpl_domains.json', ST + 'TEMPLATED/tpl_stars.json', ST + 'TEMPLATED/tpl_year.json'],
 'S4': [ST + 'TEMPLATED/tpl_almanac.json', ST + 'TEMPLATED/tpl_compat.json'],
 'S5': [ST + 'TEMPLATED/tpl_journey.json (new)', ST + 'TEMPLATED/tpl_hour_finder.json (new)'],
 'S6': [ST + f for f in S18d['S6'][3]], 'S7': [ST + f for f in S18d['S7'][3]], 'S8': [ST + f for f in S18d['S8'][3]],
}
s_title = {'S1': 'Member axes: FAMILY, ELEMENT, GOD keys, STEM element_intro', 'S2': 'tpl_depth and tpl_chapters keys', 'S3': 'tpl_domains, tpl_stars and tpl_year keys', 'S4': 'tpl_almanac and tpl_compat keys, and the 5 code-sourced (B) records', 'S5': 'New tpl_journey and tpl_hour_finder', 'S6': '00_ station files, part 1', 'S7': '00_ station files, part 2', 'S8': '00_ station files, part 3'}
s_note = {
 'S1': 'STEM element_intro is the live copy of `__ore.elementIntro` (the ore stays). FAMILY, ELEMENT, GOD take one new key in each member file.',
 'S3': 'The year tool gates every tpl_year unit by voice (REA_20 section 6): run its --gate on the lock line first. If the gate refuses an interface line, the line goes to tpl_almanac in S4 instead, which the director rules before S3 starts.',
 'S4': 'New tpl_almanac keys must not start with "TEMPLATED tpl_almanac · head." or "PUSH · " (build-push-copy picks those up for the push worker). The 5 (B) variables whose map source is code (POSITION.term, term_zh, slot_zh, tpl_hour_chip, tpl_relation_row) change only their record in variables.json: their station files already hold the live words (B28 part 5), so no station file is touched.',
 'S6': 'The day and pair measure frames go into the existing `day_measures.json` and `pair_measures.json` (B27 made them for the MEASURES slots), beside `__to_write`. The station holds the frames with their {slots}, not the 142 and 53 sentences.',
 'S7': 'Q35: the structure names, element and domain names keep their keys in the engine and contract, the station holds the display words only.',
 'S8': 'Q35: BOND_KIND, REACTION_ID and the 64 hexagram names keep their keys in the engine, the station holds the display words only.',
}
for k in ['S1','S2','S3','S4','S5','S6','S7','S8']:
  add(k, 1, s_title[k], s_vars[k], [], s_station[k], [], ['Reading/Database/datamap/variables.json (only the records of its own variables)'], ['L0'],
    s_note.get(k, '') ,
    'Every new unit, read back with `unit()` at its map address, equals the code words for every member (a script imports the code table, 0 differences). The 7,610 units already in the file are unchanged (bag of words by variable). The four map steps, the twin tool (the md mirror of each new or changed station file), `build-reading-content.mjs --check`. Dist: every file but the reading-content chunk and the files that name its hash is byte for byte main\'s, and that chunk differs only by the new units (no screen reads them yet).')
# wave 2 and 3: app files
R = []
def addr(id, wave, title, bc, a, app, needs, how):
  add(id, wave, title, bc, a, [], app, [], needs, how, '')
addr('R1', 2, 'Content modules that are whole station copies', R18d['R1'][2], [], ['src/content/' + f.split('/')[-1] for f in R18d['R1'][3]], ['L0'],
  'Each module keeps its export names and shapes, built from the loader instead of typed words (an adapter that holds no words). Its consumers, owned by other batches, do not change.')
addr('R2', 2, 'mergedReading.js', R18d['R2'][2], [], ['src/content/mergedReading.js'], ['L0'], 'Adapter, as R1. 23 variables in one file: a transcription the export check already maps field by field.')
addr('R3', 2, 'ladder.js', R18d['R3'][2], [], ['src/content/ladder.js'], ['L0'], 'Adapter, as R1. LADDER_NOTICE_BAND and LADDER_TRY_POLE are logic and stay. 18 variables in one file.')
addr('R11', 2, 'yearResolve.js (the year lines)', [], fam['tools/build-year-content.mjs'], ['src/components/dashboard/almanac/yearResolve.js'], ['L0'],
  'The resolver\'s one lookup of YEAR_UNITS by station key becomes `unit(variable, member, form, alternate, { sign })`. One helper, 56 variables of one family.')
addr('R4', 3, 'k2, Day Master reading, faces, daily guidance', R18d['R4'][2], [], ['src/content/k2.js', 'src/content/reading/readingContent.js', 'src/content/reading/facesContent.js', 'src/content/dailyGuidance.js'], ['L0', 'S1'],
  'Adapters. The tables of these modules that the map retired (FACE_CARD, ENERGY_CONTENT, GOD_DOMAINS and the like) stay as they are: they are not reading variables of the map.')
addr('R5', 3, 'archetypeSource and the two eager name copies', R18d['R5'][2], [], ['src/content/archetypeSource.js', 'src/components/onboarding/WelcomeScreen.jsx', 'src/components/dashboard/UpgradeModal.jsx'], ['L0', 'S1'],
  'archetypeSource.js builds the six STEM fields and elementIntro from the loader. WelcomeScreen and UpgradeModal are eager (App.jsx:16, :32): they read the ten names from `readingContentEager.js`, never the loader, so Welcome does not wait on the content chunk (PERF-1). The header of archetypeSource names an HTML copy kept as a second editing surface: say whether it is still used.')
addr('R6', 3, 'positions and the element contract', R18d['R6'][2], [], ['src/content/positions.js', 'src/contract/archetypeSchema.js'], ['L0', 'S1', 'S4', 'S7'],
  'POSITION_READINGS domains and the 70 seat names from the loader. GATES, CHAPTERS, DOMAIN_TAXONOMY, ELEMENTS: Q35, the keys stay in code, the printed words come from the loader.')
addr('R7', 3, 'journeyData.js', R18d['R7'][2], fam['tools/build-dm-pools.mjs'], ['src/components/journey/journeyData.js'], ['L0', 'S1', 'S5'],
  'The CONDITION and GOD tables, the glossary, mechTitle and the names read the loader. DM_POOLS (STEM gifts and shadows, class A) is read through the loader too, so dmPools.js has no reader left.')
addr('R8', 4, 'depthResolve.js', R18d['R8'][2], fam['tools/build-depth-content.mjs'] + fam['tools/build-stars-content.mjs'], ['src/components/reading/depthResolve.js'], ['L0', 'S1', 'S2', 'S3', 'S6', 'S7'],
  'The resolver\'s `unit(key, draft)` and `fill()` helpers move from DEPTH_UNITS and STAR_UNITS to the map address. resolveDomainView reads the domains words from the loader, not the DOMAINS_CONTENT it is passed. The fallback rule the B29 check names: a STRUCTURE status note is the path member, else the `|-` member. 19 (B)(C) variables and 22 (A) in one file: the riskiest batch, alone in its wave.')
addr('R9', 4, 'chaptersResolve and domainsResolve', [v for v in R18d['R9'][2] if v not in ('code.almanacResolve.landing_clause', 'code.almanacResolve.ahead')], fam['tools/build-chapters-content.mjs'] + fam['tools/build-domains-content.mjs'], ['src/components/reading/chaptersResolve.js', 'src/components/reading/domainsResolve.js'], ['L0', 'S1', 'S2', 'S3', 'S6', 'S7', 'S8'],
  'Life Chapters reads its units and the shared Almanac landing lines through the loader (`{ missing: \'empty\' }`, as today). domainsResolve reads the domains words from the loader, not the DOMAINS_CONTENT it is passed.')
addr('R10', 4, 'almanacResolve.js', ['code.almanacResolve.LIFT_WORD', 'code.almanacResolve.landing_clause', 'code.almanacResolve.ahead', 'code.chaptersResolve.LAND_VERB'], fam['tools/build-almanac-content.mjs'], ['src/components/dashboard/almanac/almanacResolve.js'], ['L0', 'S4', 'S6', 'S8'],
  'ALMANAC_UNITS, and the DEPTH_UNITS and chapter units it borrows, read through the loader. The push worker copy is untouched (it is built from almanac.js until T).')
for k, w in [('E1', 5), ('E2', 5)]:
  b = R18d[k]; addr(k, w, b[1], b[2], [], ['src/' + f.split('src/')[-1] if 'src/' in f else f for f in b[3]], ['S1', 'S6', 'S7', 'S8'] if k == 'E1' else ['S6', 'S7'],
    'Q35: every key, id and comparison stays in the engine. Only the printed words come from the loader. The engine is imported by the tools too: the loader is plain JS, so they keep working.')
for k in ['J1', 'J2', 'J3', 'J4']:
  b = R18d[k]
  app = list(b[3]); extra = ''
  if k == 'J1': extra = ' JourneyStage stops importing domains.js (R8 and R9 no longer read what it passes).'
  addr(k, 6, b[1], b[2], [], app, {'J1': ['S1', 'S3', 'S4', 'S5', 'S7', 'R8', 'R9'], 'J2': ['S1', 'S2', 'S3', 'S7', 'S8'], 'J3': ['S3', 'S4', 'S6', 'S7', 'S8'], 'J4': ['S4', 'S5', 'S6', 'S8']}[k],
    'Each literal becomes a loader call and a fill.' + extra + (' Most Almanac pages are dev only (ALMANAC_LIVE): the proof names which lines reach elementum.life.' if k == 'J3' else '') + (' The Codex h1 keeps its line break at the same space.' if k == 'J4' else ''))
add('T', 7, 'Retire the six generators and their modules', [], [], [],
  ['src/content/almanac.js, depth.js, depthChaptersEnergy.js, depthStars.js, year.js, domains.js, dmPools.js (deleted, kept in git history)'],
  ['tools/build-domains-content.mjs (deleted: it holds nothing but the transcription)', 'tools/build-dm-pools.mjs (deleted: nothing else)', 'tools/build-almanac-content.mjs, build-depth-content.mjs, build-stars-content.mjs, build-chapters-content.mjs (transcription and --check removed, then moved whole to tools/obsolete/: they still hold --adopt, and chapters --polish and --fix, for the record)', 'tools/build-year-content.mjs (stays live: transcription removed, --gate and --adopt kept, --check gates the station by voice only, for the 丙午 lived lines due by 4 February 2027)', 'tools/build-push-copy.mjs (reads the content file through createReadingContent, same picks)', 'tools/export-reading-templates.mjs (to tools/obsolete/: every table it compared is an adapter over the file, and build-reading-content --check guards drift)', 'tools/qa-depth-golden.mjs, qa-year-coverage.mjs, qa-domains-coverage.mjs, qa-domains-shape.mjs, qa-reading-coverage.mjs, qa-measures-spread.mjs, qa-data-var-map.mjs, datamap/members.mjs (read the loader)', 'package.json (the check line loses the five --check calls and the export check)', 'vite.config.js (the content chunk regex loses the deleted names)', 'Reading/Database/datamap/FOUND_ON_THE_WAY.md (close the "typed twice" rows)'],
  ['every batch above'], 'Nothing reads the seven modules any more (grep in src, tools, workers and ComparativeAnalysis/Prompts outside out/ gives 0).',
  '`workers/push/almanacCopy.js` byte for byte the same after build-push-copy (so the worker needs no deploy). The goldens give the same output through the loader. The full harness (every route, three tiers, both builds) against main.')
# ---- checks ----
def norm(f): return re.sub(r' \(.*$', '', f).strip()
own = {}
for b in B:
  for f in b['app'] + b['station']:
    for g in [x.strip() for x in norm(f).split(',')]:
      if g in own: print('CLASH', g, own[g], b['id'])
      own[g] = b['id']
bc = [r['id'] for r in rows.values() if r['cls'] in 'BC']
sw = set(v for b in B if b['wave'] == 1 for v in b['vars'])
appv = set(v for b in B if b['wave'] >= 2 for v in b['vars'])
need_s = [r['id'] for r in rows.values() if r['cls'] == 'C'] + ['POSITION.term', 'POSITION.term_zh', 'POSITION.slot_zh', 'tpl_hour_chip · pattern', 'tpl_relation_row · pattern', 'code.archetypeSource.STEM_CARD_DATA.elementIntro']
print('station-side missing', [v for v in need_s if v not in sw], 'extra', [v for v in sw if v not in need_s])
print('app-side missing', [v for v in bc if v not in appv])
av = set(v for b in B for v in b['a']); print('A covered', len(av), 'of', len(A), [r['id'] for r in A if r['id'] not in av])
json.dump(B, open('batches21.json', 'w'), ensure_ascii=False, indent=1)
