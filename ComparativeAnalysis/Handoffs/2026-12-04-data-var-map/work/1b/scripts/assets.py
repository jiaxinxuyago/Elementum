#!/usr/bin/env python3
# CB5 · every image and icon asset the app can show. Read-only on the repo.
import os, re, json, glob, collections
from PIL import Image
APP = '/home/user/elementum/Elementum_App'; PUB = APP + '/public'; OUT = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/tmp/'
STEMS = ['jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui']; ELS = ['wood', 'fire', 'earth', 'metal', 'water']
STEM_EL = dict(jia='wood', yi='wood', bing='fire', ding='fire', wu='earth', ji='earth', geng='metal', xin='metal', ren='water', gui='water')
GODS = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印']
FEEDS = dict(water='wood', wood='fire', fire='earth', earth='metal', metal='water'); CHECKS = dict(fire='metal', metal='wood', wood='earth', earth='water', water='fire')
ANIMALS = {2025: ('wood', 'snake'), 2026: ('fire', 'horse'), 2027: ('fire', 'goat'), 2028: ('earth', 'monkey')}
fams = []
def fam(name, pattern, axes, cells, helper, used, fallback, note=''):
    have = [c for c in cells if os.path.exists(PUB + c)]; miss = [c for c in cells if not os.path.exists(PUB + c)]
    dims = collections.Counter(); weight = 0
    for c in have:
        weight += os.path.getsize(PUB + c)
        try:
            with Image.open(PUB + c) as im: dims[f'{im.size[0]}x{im.size[1]}'] += 1
        except Exception: dims['unreadable'] += 1
    fams.append(dict(family=name, pattern=pattern, axes=axes, needed=len(cells), exist=len(have), missing=len(miss), missing_files=[m.split('/')[-1] for m in miss], pixel_sizes=dict(dims), bytes=weight, avg_kb=round(weight / 1024 / len(have), 1) if have else 0, helper=helper, used=used, fallback=fallback, note=note))
C = '/concept-arts/'
fam('Day Master paintings D1 to D3', C + 'stems/dm/{py}-d{1,2,3}.png', '10 Day Masters x 3 pages', [f'{C}stems/dm/{s}-d{n}.png' for s in STEMS for n in (1, 2, 3)], 'dmArt(stem, n)', 'the six Day Master pages', 'dev marker ArtTodo, else nothing')
fam('Day Master stage', C + 'stems/dm/{py}-stage.png', '10 Day Masters', [f'{C}stems/dm/{s}-stage.png' for s in STEMS], 'dmStage(stem)', 'reveal, Day Master ground', 'nothing')
fam('Stem seal', C + 'stems/{py}.png', '10 Day Masters', [f'{C}stems/{s}.png' for s in STEMS], 'stemSealSrc(stem)', 'identity card, share card', 'nothing')
fam('Stem medallion', C + 'stems/proc/{py}-{el}.png', '10 Day Masters (each with its own element)', [f'{C}stems/proc/{s}-{STEM_EL[s]}.png' for s in STEMS], 'paintSrc, plateOf(stem)', 'welcome, journey wheel centre', 'nothing')
fam('Scroll strip', C + 'pairs/strip_{py}_{el}.png', '10 Day Masters x 5 energies', [f'{C}pairs/strip_{s}_{e}.png' for s in STEMS for e in ELS], 'stripArt(stem, el)', 'energy tile, energy page 1, function pages', 'the energy hero, plus ArtTodo on dev')
fam('Pair painting 3:2', C + 'pairs/pair_{py}_{el}.png', '10 Day Masters x 5 energies', [f'{C}pairs/pair_{s}_{e}.png' for s in STEMS for e in ELS], 'PAIR_ART(stemPy, el)', 'energy page 1, the picture', 'the scroll strip of that Day Master and energy, plus ArtTodo on dev')
fam('Fan painting', C + 'pairs/fan_{py}_{el}.png', '10 Day Masters x 5 energies (only 庚 painted, a test)', [f'{C}pairs/fan_{s}_{e}.png' for s in STEMS for e in ELS], 'none found in src', 'no reader in src', 'n/a')
fam('Energy hero', C + 'energy/hero_{el}_{yang|yin}.png', '5 elements x 2 polarities', [f'{C}energy/hero_{e}_{p}.png' for e in ELS for p in ('yang', 'yin')], 'energyHero(el, stem), periodArt(month|day)', 'energy pages, Almanac month and day tiles', 'library tile')
fam('Function painting', C + 'sections/fn_{fn}.png', '5 functions', [f'{C}sections/fn_{f}.png' for f in ('body', 'mind', 'expression', 'action', 'order')], 'none found in src', 'FN_ART is defined in EnergyJourney.jsx and never called', 'n/a')
fam('Persona painting', C + 'personas/{god}.png', '10 gods', [f'{C}personas/{g}.png' for g in GODS], 'PERSONA_ART(god)', 'persona seal on the energy page (EJ_LIVE)', 'ArtTodo on dev, a hole in the layout otherwise')
fam('Domain painting', C + 'sections/dom_{domain}.png', '8 parts of life', [f'{C}sections/dom_{d}.png' for d in ('career', 'wealth', 'love', 'family', 'social', 'health', 'mind', 'growth')], "sectionArt('dom', name)", 'Domains hub and pages', 'nothing')
fam('Star family painting', C + 'sections/star_{family}.png', '7 star families + the empty state', [f'{C}sections/star_{d}.png' for d in ('protectors', 'learned', 'providers', 'heart', 'movers', 'fierce', 'solitary', 'empty')], "sectionArt('star', STAR_FAMILY[id])", 'Stars', 'nothing')
fam('Life chapter painting', C + 'sections/chapter_{gate}.png', '4 chapters', [f'{C}sections/chapter_{d}.png' for d in ('early', 'rising', 'home', 'late')], "sectionArt('chapter', gate)", 'Life Chapters', 'nothing', 'the decade tile has no painting of its own: 0 files, see the note in ASSETS.md')
pairs = ['same'] + [f'{a}_{b}' for a, b in FEEDS.items()] + [f'{a}_{b}' for a, b in CHECKS.items()]
fam('Compatibility painting', C + 'sections/compat_{a}_{b}.png', '1 same + 5 feeding pairs + 5 checking pairs', [f'{C}sections/compat_{p}.png' for p in pairs], 'compatArt(a, b)', 'compatibility reveal and reading', 'nothing')
fam('Year element painting', C + 'sections/year_{el}.png', '5 elements', [f'{C}sections/year_{e}.png' for e in ELS], "periodArt('year', el), sectionArt('year', el)", 'Almanac hub and Year page', 'nothing')
fam('Year sign painting', C + 'sections/yearsign_{el}_{animal}.png', 'one per year the app can show: 2025 lived, 2026, 2027, 2028', [f'{C}sections/yearsign_{e}_{a}.png' for e, a in ANIMALS.values()], "sectionArt('yearsign', el_animal)", 'Almanac hub tile and Year page', 'the year element painting')
fam('Onboarding step painting', C + 'sections/step_{step}.png', '6 steps', [f'{C}sections/step_{d}.png' for d in ('year', 'month', 'day', 'hour', 'morning', 'place')], 'OnboardingShell step art', 'onboarding', 'nothing')
fam('Guidance and tool paintings', C + 'sections/{guide|tool}_{name}.png', '5 guides + 3 tools', [f'{C}sections/guide_{d}.png' for d in ('codex', 'consultant', 'draw', 'manual', 'selfreport')] + [f'{C}sections/tool_{d}.png' for d in ('codex', 'consultant', 'selfreport')], 'dpArt, sectionArt', 'Guidance hub, tool headers', 'nothing')
fam('Dot signs', C + 'dots/dotf-{el}.png', '5 elements', [f'{C}dots/dotf-{e}.png' for e in ELS], 'DOT(el), InkDot', 'every element mark', 'nothing')
lib = sorted(os.listdir(PUB + '/concept-arts/library'))
fam('Library tiles', C + 'library/{t_el_n_w|p|s, g_hero_n}.png', 'pool, not a variant grid', [f'{C}library/{f}' for f in lib], 'LIBRARY_DIR, SECTION_ART, elementArt', 'older tiles, section heads in the V5 reader', 'n/a')
for d, nm in (('/art', 'Hero and ink headers'), ('/backgrounds', 'Screen backgrounds'), ('/concept-arts/atmospheric', 'Atmospheric depth maps'), ('/icons', 'App icons'), ('/Stem Thumbnail', 'Stem thumbnail'), ('/brush-samples', 'Brush samples'), ('/ChatGPT_Backgrounds_v1/references', 'Background references')):
    fs = sorted(f for f in os.listdir(PUB + d) if re.search(r'\.(png|jpe?g|webp|svg)$', f, re.I))
    fam(nm, d + '/*', 'fixed set', [f'{d}/{f}' for f in fs], 'by file name', '', 'n/a')
# every image on disk, and which were not claimed by a family
alli = [os.path.join(dp, f)[len(PUB):] for dp, _, fn in os.walk(PUB) for f in fn if re.search(r'\.(png|jpe?g|webp|svg|gif|avif)$', f, re.I)]
claimed = set()
for f in fams:
    pass
tot_bytes = sum(os.path.getsize(PUB + a) for a in alli)
# icons: every <symbol id> in src
SRC = APP + '/src'; ids = collections.defaultdict(list)
for dp, _, fn in os.walk(SRC):
    for f in fn:
        if not re.search(r'\.(jsx?|svg|html)$', f): continue
        p = os.path.join(dp, f); t = open(p, encoding='utf8', errors='ignore').read()
        for m in re.finditer(r'<symbol[^>]*\bid=["\']([^"\']+)["\']', t): ids[m.group(1)].append(p[len(SRC) + 1:])
per = collections.Counter(); 
for i, fl in ids.items():
    for f in set(fl): per[f] += 1
dups = {i: sorted(set(fl)) for i, fl in ids.items() if len(set(fl)) > 1}
same_file_dups = {i: fl[0] for i, fl in ids.items() if len(fl) > len(set(fl))}
uses = collections.Counter()
for dp, _, fn in os.walk(SRC):
    for f in fn:
        if not re.search(r'\.jsx?$', f): continue
        t = open(os.path.join(dp, f), encoding='utf8', errors='ignore').read()
        for m in re.finditer(r'(?:href|id)=\{?["\'`]#?((?:ic|ico|fn|dm|cm|dom|star|el|seal|tier)[-_][A-Za-z0-9_-]+)', t): uses[m.group(1)] += 1
json.dump(dict(families=fams, images_on_disk=len(alli), bytes=tot_bytes, icon_ids=len(ids), icons_per_file=dict(per), duplicates=dups, same_file_duplicates=same_file_dups), open(OUT + 'assets.json', 'w'), ensure_ascii=False, indent=1)
print('IMAGES ON DISK under public/', len(alli), 'weight MB', round(tot_bytes / 1048576, 1))
print(f"{'family':34s} need have miss  avgKB  pixel sizes")
for f in fams: print(f"{f['family'][:34]:34s} {f['needed']:4d} {f['exist']:4d} {f['missing']:4d} {f['avg_kb']:6.0f}  {f['pixel_sizes']}  {('MISSING: ' + ', '.join(f['missing_files'][:6]) + (' …' if len(f['missing_files']) > 6 else '')) if f['missing'] else ''}")
print('\nICONS: distinct symbol ids', len(ids)); 
for f, n in per.most_common(): print(f'  {n:4d}  {f}')
print('ids defined in more than one file:', len(dups))
byfiles = collections.Counter(tuple(v) for v in dups.values())
for k, n in byfiles.most_common(12): print(f'  {n:3d} ids shared by: ' + ' + '.join(k))
print('sample duplicate ids:', list(dups)[:24])

# icon names across the five sources (the jny- prefix is the journey sprite's namespace)
def _ids(path, pat=r'<symbol[^>]*?\bid=\\?["\']([A-Za-z0-9_-]+)'):
    return sorted(set(re.findall(pat, open(path, encoding='utf8').read())))
ICON = {'journey sprite': _ids(SRC + '/components/journey/journeyDefs.js'), 'reading sprite': _ids(SRC + '/components/reading/ReadingSprite.jsx'), 'public/icons.svg': _ids(PUB + '/icons.svg')}
for name, f, var, pre in (('day measure icons', '/components/dashboard/almanac/dayMeasureIcons.js', 'PATHS', 'dm-'), ('compat measure icons', '/components/dashboard/tabs/compatMeasureIcons.jsx', 'CM_PATHS', 'cm-')):
    m = re.search(r'const ' + var + r' = \{(.*?)\n\};', open(SRC + f, encoding='utf8').read(), re.S)
    ICON[name] = [pre + x for x in re.findall(r'^\s*([a-z_]+):', m.group(1), re.M)] if m else []
where = collections.defaultdict(list)
for k, v in ICON.items():
    for i in v: where[re.sub(r'^jny-', '', i)].append(k)
print('icon names', len(where), '| icon names defined in more than one place', sum(1 for v in where.values() if len(v) > 1))
