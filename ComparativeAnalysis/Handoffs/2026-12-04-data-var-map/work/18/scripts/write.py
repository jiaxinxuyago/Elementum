import json, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from batches import S, R
WT, OUT = sys.argv[1], sys.argv[2]
DB = WT + '/Reading/Database/'
rows = json.load(open(os.path.dirname(__file__) + '/rows.json'))
V = {x['id']: x for x in json.load(open(DB + 'datamap/variables.json'))['variables']}
tpl = {}
for root, ds, fs in os.walk(DB + 'templates/by_axis/json'):
  for f in fs:
    if f.endswith('.template.json'):
      d = json.load(open(os.path.join(root, f))); tpl[d['$template']] = d
def esc(s): return str(s).replace('|', '\\|').replace('\n', ' ')
cnt = collections.Counter(r['cls'] for r in rows)
byt = collections.defaultdict(collections.Counter)
for r in rows: byt[r['cls']][r['type']] += 1
B = [r for r in rows if r['cls'] == 'B']; Cr = [r for r in rows if r['cls'] == 'C']; A = [r for r in rows if r['cls'] == 'A']; P = [r for r in rows if r['cls'] == 'P']
bdis = [r for r in B if not r['agree']]
bunchecked = [r for r in B if not r.get('checked_by_check')]
# Q32
q32 = []
for r in rows:
  if r['written'] < r['units']:
    d = tpl[r['id']]; emp = [s['slot'] for s in d['slots'] if s['state'] == 'empty']
    q32.append((r, emp))
L = []
w = L.append
w('# B25 audit: where the words of each reading variable live')
w('')
w('Auditor of item B25, 7 December 2026. Read only, against origin/main `d5aa8c5f` in a worktree of my own. Source: `Reading/Database/datamap/variables.json` (359 variables, 293 of type text.vocab, text.reading, text.template, text.teaser). Every class below was checked in the code, not taken from the map. The per-variable record is `audit.json`. The plan is `PLAN.md`.')
w('')
w('## Counts')
w('')
w('| Class | What it means | Variables | vocab | reading | template | teaser |')
w('|---|---|---|---|---|---|---|')
names = {'A': 'A station JSON is the one source, the app reads it through a generator whose output `npm run check` checks', 'B': 'A station JSON exists, the app reads a hand-typed copy (or both)', 'C': 'No station JSON: the words live only in app code', 'D': 'Written by the engine at run time, no fixed words, or a pattern made only of other variables', 'P': 'Planned, no words anywhere yet (does not fit A to D)'}
for k in 'ABCDP':
  c = byt[k]; w(f"| {k} | {names[k]} | {cnt.get(k,0)} | {c['text.vocab']} | {c['text.reading']} | {c['text.template']} | {c['text.teaser']} |")
w(f"| | Total | {len(rows)} | | | | |")
w('')
w(f"- (A) {len(A)}: {sum(1 for r in A if r.get('planned'))} of them are planned units in `tpl_almanac.json` whose generator is in place (GOD month_line, ENERGY day_portrait, month_portrait). By generator: " + ', '.join(f"`{g}` {n}" for g, n in collections.Counter(r['generator'] for r in A).most_common()) + '.')
w(f"- (B) {len(B)}: {len(B)-len(bdis)} agree with the station word for word today, {len(bdis)} do not ({', '.join('`'+r['id']+'`' for r in bdis)}). {len(B)-len(bunchecked)} are compared field by field by `tools/export-reading-templates.mjs` inside `npm run check` (exit 0 today: \"every code-mapped field in sync across 248 files\"). {len(bunchecked)} have no check that compares the copy the app reads. I compared them with `work/18/scripts/cmp.mjs` (result `work/18/scripts/cmp_out.json`).")
w(f"- (C) {len(Cr)}: the 79 code variables of the map without a station copy, and the 3 the map types `engine` (`code.dayMetrics.labels`, `code.compatMetrics.labels`, `code.almanac.RARITY`). Those 3 are fixed literals in engine files, so they are C, not D.")
w('- (D) 0. Every code variable carries at least one fixed word of its own (\"decade\", \"to\", \"now\", \"is your\", a Chinese sign). None is made only of other variables, and none is free text the engine writes.')
w(f"- (P) {len(P)}: the 6 MEASURES variables with no station file, `ELEMENT_GOD.edge_latent` and `MEASURES.function_line`. The last two have a station home, but its app module is a hand copy (`k2.js`, `metrics.js`), so they wait for R4 and R1 of the plan before anything is written.")
w('')
w('## What I found that the map does not say')
w('')
w('1. Two station twins disagree with the live words. `tpl_hour_chip` station: "Cast without your hour — close, not exact. Discover it →", JSX (`ReadingPillarChartCard.jsx:115`): "Cast without your hour. Close, not exact. Discover it →". `tpl_relation_row` station: "{El} is your {Relation}", while the JSX has two live forms, "{name} is your {fn}." and "{name} is your {fn}" (and a third, "{name} is your {fn} energy.", in `EnergyJourney.jsx:65` and `MergedViews.jsx:567, 578`). `npm run check` stays green on both because `export-reading-templates.mjs` compares the station with literals typed in the tool itself (lines 366 and 373), not with the app.')
w('2. Five copies the app reads have no check at all: `CONDITION.term` (journeyData `CONDITION`), `REMEDY.term` (journeyData `APPROACH`: the export tool compares its own literals), `STEM.archetype_name` in `WelcomeScreen.jsx WELCOME_PLATES` and `UpgradeModal.jsx ARCHETYPE_NAMES`, the cta of `tpl_type · circle` typed in `CompatB1.jsx:206`, and `STEM_CARD_DATA[].identity.elementIntro` (the station holds it only in `__ore`). All five agree today.')
w('3. `TG_PATTERN.fused_line` is read from two places: the generated `domains.js` (domainsResolve.js:123) and the hand copy `tgPatterns.js` (positionsResolve.js:90). They agree.')
w('4. `src/content/pairs.js` says it is \"REGENERATED WHOLESALE from the station\", and `k2.js` says \"station-regenerated\". No tool in the repo does it: both are hand copies held in step only by the export check.')
w('5. The map\'s duplicate lists are short of the code. Found beside them: element names in `EnergyJourney.jsx:24 EL_NAME`, `BlueprintFigures.jsx:23 NAME`, `depthResolve.js:32 STEM_EL`. Gate names in `DomainsViews.jsx:23` and `chaptersResolve.js:27 GATE_NAME`. The function names in `journeyData.js:39 FAMILY_FN`. They are in the C table and the plan.')
w('6. The three `engine` variables are fixed words (`engine/dayMetrics.js:153` `bar(\'drive\', \'Drive\', ...)`, `engine/compatMetrics.js:162`, `engine/almanac/index.js:47 RARITY`).')
w('')
w('## md mirrors')
w('')
w('Every station JSON has its md mirror: 253 station files under `by_axis/json/` (README and `_ORDER.json` aside, placeholder templates aside), 253 mirrors under `by_axis/md/`, 0 missing. `node tools/build-template-twins.mjs` run in my worktree left `git status` clean, so every mirror is current. The 359 placeholder templates (`*.template.json`) have no md mirror, by design of the twin tool (`build-template-twins.mjs:67`). The twin tool mirrors only files directly inside an axis folder: a station file put in `00_NAMED/<AXIS>/` or `00_NEW_AXES/1_TO_WRITE/<AXIS>/` would get no mirror today (plan batch S0).')
w('')
w('## Table of (B): a station JSON exists, the app reads a copy')
w('')
w('| Variable | Status | App file and symbol | Units | Station file (exists) | Agrees today | Checked by npm run check | Note |')
w('|---|---|---|---|---|---|---|---|')
for r in B:
  note = 'Dormant: cannot show today.' if r['status'] == 'dormant' else ''
  if r['id'] == 'code.archetypeSource.STEM_CARD_DATA.elementIntro': note = 'Mentor context only, never drawn (ruling F). The station holds it only in __ore: it needs a live key.'
  if r['id'].startswith('POSITION.term') or r['id'] == 'POSITION.slot_zh': note = 'The code builds the 70 names from GOD.persona_name and the gate. The station holds the results.'
  if r['id'] == 'tpl_relation_row · pattern': note = 'The live words have two forms (with and without the full stop), the station has neither.'
  ev = r['evidence'] if isinstance(r['evidence'], str) else json.dumps(r['evidence'], ensure_ascii=False)
  w(f"| `{esc(r['id'])}` | {r['status']} | {esc(' · '.join(r['app']))} | {r['units']} | `{esc(r['station'])}` | {'yes' if r['agree'] else '**no**: ' + esc(ev)} | {'yes' if r.get('checked_by_check') else 'no'} | {esc(note)} |")
w('')
w('## Table of (C): words only in app code')
w('')
w('The station file is the one each should get: the folder is the one the map gives its axis (where its placeholder template sits today), the name follows the closest existing pattern. A member axis with a station folder (FAMILY, ELEMENT, GOD) takes a new key in each member file, as `CONDITION/<member>.json` does. A TEMPLATED variable takes a key in the tpl file of its page family, or a new tpl file. A class named in REA_01 takes one file in its `00_NAMED/<AXIS>/` folder, keyed by member.')
w('')
w('| Variable | Status | App file and symbol | Other code copies | Units | Station file it should get | Not plain reading content, because |')
w('|---|---|---|---|---|---|---|')
for r in Cr:
  w(f"| `{esc(r['id'])}` | {r['status']} | {esc(' · '.join(r['app']))} | {esc(' · '.join(r['also'])) or '-'} | {r['units']} | `{esc(r['station_should'])}` | {esc(r['reason']) or '-'} |")
w('')
nr = [r for r in Cr if r['reason'] and ('Interface' in r['reason'] or 'Mentor' in r['reason'] or 'Dormant' in r['reason'] or 'data more than words' in r['reason'])]
w(f"Plainly: of the 82, {sum(1 for r in Cr if 'Interface' in r['reason'])} are interface words more than a reading (lock prompts, quiz questions, page frames, a profile value, pointers), {sum(1 for r in Cr if 'Mentor' in r['reason'])} are sent only to the Mentor and never drawn, {sum(1 for r in Cr if 'Dormant' in r['reason'])} are dormant, and {sum(1 for r in Cr if 'data more than words' in r['reason'] or 'double as' in r['reason'] or 'classical' in r['reason'].lower())} are classical characters or names, or words that double as engine keys. None is dropped: the map types all of them as reading text, so the plan covers all of them, and the director can strike any of them.")
w('')
w('## Table of (A), by station file')
w('')
w('| Station file | Generator | Generated module | Variables |')
w('|---|---|---|---|')
ga = collections.defaultdict(list)
for r in A: ga[(r['station'].split(' :: ')[0], r['generator'], r['app'][0])].append(r['id'])
for (f, g, m), ids in sorted(ga.items()):
  w(f"| `{f}` | `{g}` | {esc(m)} | {len(ids)} |")
w('')
w('Each generator has a `--check` in `npm run check`, and each passed on d5aa8c5f (domains.js 70 seats, depth.js 534 units, depthChaptersEnergy.js 607, depthStars.js 287, almanac.js 384, year.js 1225, dmPools.js 10 stems).')
w('')
w('## Q32: the empty marked slots')
w('')
tot = sum(r['units'] - r['written'] for r, e in q32)
w(f"{len(q32)} reading variables have fewer units written than the map counts: {tot} units in all, the director\'s 678. Each already has a placeholder template with one slot per member, state `empty`, value \"\" and never read by the app (\"The reading code does not read this file yet\"). The slots below are copied from those templates. What Q32 adds, as B27 reads it, is the same empty marked entry inside the station file the app reads, never shown.")
w('')
w('| Variable | Status | Units | Written | Missing | Template | The empty slots, exactly |')
w('|---|---|---|---|---|---|---|')
for r, emp in q32:
  w(f"| `{esc(r['id'])}` | {r['status']} | {r['units']} | {r['written']} | {r['units']-r['written']} | `{esc(r['template'])}` | {esc(', '.join(emp))} |")
w('')
w('The 6 MEASURES variables with no station file (all members missing):')
w('')
for r in P:
  if r['id'].startswith('MEASURES.') and r['id'] != 'MEASURES.function_line':
    emp = [s['slot'] for s in tpl[r['id']]['slots'] if s['state'] == 'empty']
    w(f"- `{r['id']}` ({V[r['id']]['axis']}, {r['units']} units), template `{r['template']}`: {', '.join(emp)}.")
w('')
w('Two cases where \"missing\" is not plain:')
w('')
w('- `tpl_year · lived.animal`: the map counts 25 units and 13 written for the sign 乙巳, but the other 12 cells of 乙巳 can never be reached (a bind and a harm are always outranked by a punish in a Snake year, a repeat never leads). The template\'s 25 empty slots are the cells of the next sign due, 丙午. So 12 of the 678 are cells no chart reaches.')
w('- The year variables written per sign (`per` JIAZI, 60 signs): the map counts the units of one sign, and the template holds only the slots of the sign due next. \"An entry for every archetype\" taken literally means 60 signs of slots for each of them. That needs a ruling before B27.')
w('')
w('## What does not fit the ruling cleanly')
w('')
w('1. Q31 and the live site. The rules say every app change sits behind DP2 and elementum.life must not change. An app that reads the JSON instead of its hand copy is a change of code path on the live build, with the same words. Keeping both paths behind DP2 keeps the hand copy, which Q31 forbids. The plan proves the live words byte for byte the same and asks the director to rule that such a switch may go live with that proof.')
n00 = sum(1 for r in Cr if r['template'].startswith('00_'))
w(f'2. {n00} of the 82 (C) variables belong to classes whose folder is under `00_NAMED/` or `00_NEW_AXES/`. The datamap README says a `00_` folder is not a station folder, the twin tool does not mirror files there, and the Q8 ruling for the 76 named classes was \"content stays\". Q31 is later and says each reading content gets its JSON, so the plan puts a station file in the folder the map gives, after S0 teaches the twin tool those folders. The other choice for the director is a real station folder `by_axis/json/<AXIS>/` instead.')
nkey = [r['id'] for r in Cr if 'data more than words' in r['reason'] or 'double as' in r['reason'] or 'classical' in r['reason'].lower()]
w('3. Several (C) tables hold words that are also keys of the engine or the contract (element names, domain names, the twelve stages, the Chinese bond and reaction signs, the 64 hexagram names). The plan keeps every key in code and moves only the printed words. If the director rules these are data, not reading content, ' + str(len(nkey)) + ' variables leave the plan: ' + ', '.join('`'+i+'`' for i in nkey) + '.')
w('4. `code.dayMetrics.facts` (142) and `code.compatMetrics.facts` (53) are sentences the engine builds from frames. A station file can hold the frames, not the 142 and 53 sentences, so its unit count will differ from the map.')
w('5. Mentor-only content (`RELATIONS`, `PERSONA_READING`, `ELEMENT_HOURS`, `elementIntro`) is reading words never drawn. Q31 covers it as written. Its proof is the Mentor payload, not a screen.')
w('6. The six (B) content modules `pairs.js`, `k2.js`, `metrics.js`, `ladder.js`, `mergedReading.js`, `stemVariants.js` carry headers that call them station transcriptions \"by hand\" (REA_05 section 1.3, the 2026-08-04 ruling \"never an auto-pipeline\"). Q31 reverses that ruling for reading words: REA_05 needs a line.')
open(OUT + '/AUDIT.md', 'w').write('\n'.join(L) + '\n')

# PLAN
P2 = []; w = P2.append
allb = S + R
w('# B26 plan: every reading variable read from its station JSON')
w('')
w('From the B25 audit (`AUDIT.md`, `audit.json`). Every (B) and (C) variable, 163 in all, ends with its words in a station JSON (with its md mirror) and the app reading that JSON through a generated module. Live words stay byte for byte the same.')
w('')
w('## How the work is cut')
w('')
w('- **S batches** touch the station and the tools only. Each writes the missing station keys or files from today\'s code words, and a generator that writes either a new module under `src/content/gen/` that nothing imports yet, or keys that no code reads yet into an existing generated module. The live words cannot change.')
w('- **R, E and J batches** touch app files only. Each switches its files from the hand copy to the generated words. R: content modules and resolvers. E: engine tables. J: inline screen labels.')
w('- **M** applies the map changes last: one file, `variables.json`, is shared by every variable, so no other batch edits it. Each batch leaves its map change as a patch in its notes.')
w('- No two batches edit the same app file, station file or tool (checked by `work/18/scripts/build.py`: 0 clashes). A variable whose words are copied in several app files is switched by each batch that owns one of those files. That is why a few variables appear in more than one R, E or J batch.')
w('- Order, by risk: S0, then S1 to S8 (any order, in parallel), then R1 to R9 (content tables first), then E1 and E2 (engine), then J1 to J4 (inline screen labels), then M. An R, E or J batch starts only when the S batches it names are merged.')
w('- Size: every batch is 14 variables or fewer but three single-file batches: R2 `mergedReading.js` (23), R3 `ladder.js` (18), R8 `depthResolve.js` (19). One file cannot be split between batches. R2 and R3 are plain transcriptions the export check already maps field by field. R8 is the riskiest batch of the plan: it gets the most careful checker.')
w('- Package.json and the check line are touched once, by S0, through a runner that loads one file per generator from `tools/station-modules/`.')
w('')
w('## The proof kit (every batch)')
w('')
w('1. Values: a script in the batch\'s notes imports the old table (from a main worktree) and the new generated value, and compares each with `JSON.stringify`: 0 differences. For a template, it fills the station template with the slots of 22 invented charts and compares with the string the old code builds. Invented charts only: never the real birth in the rules.')
w('2. Live build: `npm run build` without VITE_DEVTOOLS on main and on the batch. S batches that add only new modules: `diff -r dist` empty. Batches that extend an imported generated module: the dist differs only by the added keys, listed. R, E, J batches: the rendered text of every live screen identical to main (the capture of `work/16/live` or `tools/qa-route-sweep.mjs` and `tools/qa-journey-sweep.mjs` over the same invented charts), and the string literals of the bundle a superset of main\'s at most by key names.')
w('3. Engine and Mentor: `qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo` unchanged. For the Mentor content, the payload of `consultantPayload.js` for 22 invented charts identical to main.')
w('4. Gates of the rules: eslint 0 errors, `npm run check` exit 0, the four map steps (the third writes 0), the generator\'s own `--check`, no DevBar, data-devbar or dataVarMap in the live build.')
w('')
w('## The batches')
w('')
w('| Batch | What | Variables | Station files | App files and tools | Needs |')
w('|---|---|---|---|---|---|')
for b in S:
  w(f"| {b[0]} | {esc(b[1])} | {len(b[2])} | {len(b[3])} | {len(b[4])} | {'-' if b[0]=='S0' else 'S0'} |")
for b in R:
  w(f"| {b[0]} | {esc(b[1])} | {len(b[2])} | {'0' if b[0]!='M' else len(b[3])} | {len(b[3]) if b[0]!='M' else 0} | {', '.join(b[4]) if b[4] else 'all'} |")
w('')
for b in S:
  w(f"### {b[0]} · {b[1]}")
  w('')
  if b[2]: w('Variables: ' + ', '.join('`'+v+'`' for v in b[2]) + '.')
  w('')
  if b[3]: w('Station files (under `Reading/Database/templates/by_axis/json/` where not written out): ' + ', '.join('`'+f+'`' for f in b[3]) + '.')
  w('')
  w('Edits: ' + ', '.join('`'+f+'`' for f in b[4]) + '.')
  w('')
  w('Generator: ' + b[5])
  w('')
  w('Proof: ' + b[6])
  w('')
for b in R:
  w(f"### {b[0]} · {b[1]}")
  w('')
  if b[2]: w('Variables: ' + ', '.join('`'+v+'`' for v in b[2]) + '.')
  w('')
  w(('Files: ' if b[0] != 'M' else 'Files: ') + ', '.join('`'+('Elementum_App/' if b[0] != 'M' else '')+f+'`' for f in b[3]) + '.')
  w('')
  if b[4]: w('Needs: ' + ', '.join(b[4]) + ' merged.')
  w('')
  w('Generator: ' + b[5])
  w('')
  if b[0][0] in 'RJE':
    w('Proof: the proof kit, items 1, 2 and 4' + (', and 3' if b[0][0] == 'E' or b[0] in ('R4', 'R5') else '') + '. ' + ('Show the dev link too (DP2): the switch must not change it either.' if b[0][0] == 'J' else ''))
  else:
    w('Proof: the four map steps exit 0, the third writes 0, `--check` exit 0, and the counts in REA_03 move only by the moved variables (source kind code to station).')
  w('')
w('## Before B26 starts')
w('')
w('1. The director rules on AUDIT.md \"What does not fit\" items 1 to 3: live switch with proof, the home of the 00_ classes, and whether engine keys and classical names are reading content.')
w('2. B27 (Q32 slots) waits for S0: the empty marked entries go into the same station files, and the generators must leave an entry with state empty out of every generated module, so it is never shown. That rule belongs in S0\'s runner.')
open(OUT + '/PLAN.md', 'w').write('\n'.join(P2) + '\n')

# audit.json
aj = {'base': 'origin/main d5aa8c5f', 'made': '2026-12-07', 'counts': dict(cnt), 'b_disagree': [r['id'] for r in bdis],
  'md_mirrors': {'station_json': 253, 'md': 253, 'missing': 0, 'templates_without_md_by_design': 359},
  'q32_missing_units': tot,
  'variables': rows,
  'q32': [{'id': r['id'], 'units': r['units'], 'written': r['written'], 'missing': r['units'] - r['written'], 'template': r['template'], 'empty_slots': e} for r, e in q32],
  'batches': [{'id': b[0], 'what': b[1], 'variables': b[2], 'station_files': b[3], 'edits': b[4]} for b in S] + [{'id': b[0], 'what': b[1], 'variables': b[2], 'files': b[3], 'needs': b[4]} for b in R]}
json.dump(aj, open(OUT + '/audit.json', 'w'), ensure_ascii=False, indent=1)
open(OUT + '/audit.json', 'a').write('\n')
print('written', cnt, len(bdis), tot)
