# 1A aggregator, second build (after the buddy check). raw snapshots -> fields_stage.json, stats.json
# usage: python3 build2.py <content index json> <out dir> <raw dir> [<raw dir> ...]
import sys, json, glob, os, re, collections, statistics
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import textindex as T
from pageid import page_id
CONTENT, OUT = sys.argv[1:3]; RAWS = sys.argv[3:]
ix = T.Index(CONTENT); sx = T.Source()
APP = '/home/user/elementum/Elementum_App/'; ST = T.STATION
STEMS = 'jia yi bing ding wu ji geng xin ren gui'.split(); ELS = 'wood fire earth metal water'.split()
ANIMALS = 'rat ox tiger rabbit dragon snake horse goat sheep monkey rooster dog pig'.split()
MONTHS = 'jan feb mar apr may jun jul aug sep sept oct nov dec january february march april june july august september october november december'.split()
DAYS = 'monday tuesday wednesday thursday friday saturday sunday mon tue wed thu fri sat sun'.split()
FNS = 'body mind expression action order'.split(); DOMS = 'career wealth love family health mind social growth'.split()
VOCAB = set(STEMS + ELS + ANIMALS + MONTHS + DAYS + FNS + 'over meets feed feeds shape shapes it them seat seats part step more years decade decades page pages cards local yang yin year month day hour gate pillar the a an and to of your you age ages born am pm min mins read left card now today week this next last before after in on at for th st nd rd is'.split())
# vocabulary of an axis that has no station name key: the word is chart data, its text lives in code
def vocab_of(v):
    t = v.strip(); lw = t.lower()
    if t[:1].isupper() or t.isupper():
        if lw in ELS: return 'ELEMENT name (code: engine element list)'
        if lw in FNS and lw != 'mind': return 'FAMILY name, the five functions (code: fnNoun)'
        if lw in DOMS and lw != 'mind': return 'DOMAIN name (code: DOMAIN_TAXONOMY in src/content/domains.js)'
        if lw == 'mind': return 'FAMILY or DOMAIN name "Mind" (code)'
    return None
def derived(v):
    t = T.N(v)
    if re.fullmatch(r'[\d\s.,:%+\-–—/()×x·°#$~]+', t): return 'number'
    if re.fullmatch(r'[一-鿿·\s　-〿＀-￯]+', t): return 'zh'
    w = T.words(t)
    if not w: return 'symbol' if len(t) <= 3 else None
    if len(t) <= 2: return 'symbol'
    rest = [x for x in w if not x.isdigit() and x not in VOCAB and not re.fullmatch(r'\d+(st|nd|rd|th|s)?', x)]
    if not rest and (any(re.match(r'\d', x) for x in w) or any(x in MONTHS or x in DAYS for x in w)): return 'date/number'
    if not rest: return 'name'
    return None
def tok_classes(path):
    out = []
    for seg in reversed(path.split(' > ')):
        for c in seg.split('::')[0].split('.')[1:]:
            c = re.sub(r'\{[a-z]+\}', '', c).rstrip('-_#')
            if '-' in c or len(c) > 3: out.append(c)
    return out
def url_pat(u):
    if not u: return ''
    if u.startswith('data:'): return 'data:inline'
    p = re.sub(r'(?<![a-z])(' + '|'.join(STEMS) + r')(?![a-z])', '{stem}', u)
    p = re.sub(r'(?<![a-z])(' + '|'.join(ELS) + r')(?![a-z])', '{el}', p)
    return re.sub(r'\d+', '#', p)
def icon_pat(i): return re.sub(r'\d+', '#', re.sub(r'(?<![a-z])(' + '|'.join(ELS) + r')(?![a-z])', '{el}', i))
STATE = [(re.compile(r'\.d-(open|tested|mixed|quiet)(?![\w-])'), '.d-{state}'), (re.compile(r'\.t-(core|cond|cat|fric)(?![\w-])'), '.t-{tone}'), (re.compile(r'\.(catalyst|friction|balanced)(?![\w-])'), '.{role}'), (re.compile(r'\.wm-(balanced|catalyst|friction)(?![\w-])'), '.wm-{role}'), (re.compile(r'\.(up|down|even)(?![\w-])'), '.{dir}'), (re.compile(r'\.(yang|yin)(?![\w-])'), '.{pol}'), (re.compile(r'\.(major|need|wm-dim|wm-focus|fut|now|pick|go|line|painted|aged|locked)(?![\w-])'), ''), (re.compile(r'\.(help|test|come)(?![\w-])'), '.{group}'), (re.compile(r'\.dmr-p[1-6](?![\w-])'), ''), (re.compile(r'\.w[1-3](?![\w-])'), '')]
def normp(p):
    for rx, to in STATE: p = rx.sub(to, p)
    return p
# composite figures: drawn from several chart facts at once, so they vary even where their label does not
COMPOSITE = [(r'wheel\.mg-wheel', "each element's share of the chart, its relation to the Day Master and its pole (grow, release)"), (r'dp-life|lifeline', "the reader's age on the four chapters of life"), (r'mg-dbar', 'the five element shares'), (r'ink-count', 'a count from the chart (seats, stars or guests)'), (r'bpf', 'the four pillars: stems, branches and hidden stems'), (r'al-signs', "the week's days and each day's sign against the chart"), (r'al-five', "the five element shares in the period"), (r'al-land', 'where the period lands on the four gates'), (r'dmr-gauge|mg-dial', 'the condition band and the share taken in against the share spent'), (r'ink-ring', 'the pair score'), (r'yr-hex', "the year's hexagram"), (r'lc-ages|dpp-lifebox', "the reader's age and decade"), (r'rvl-dist', 'the five element shares')]
CM = dict((lab.lower(), key) for key, lab in re.findall(r"key:\s*'([a-zA-Z_]+)',\s*label:\s*'([^']+)'", open(APP + 'src/engine/compatMetrics.js', encoding='utf8').read()))
# ---- load -------------------------------------------------------------------
snaps = []; runs = {}
for RAW in RAWS:
    for f in sorted(glob.glob(os.path.join(RAW, '*.jsonl'))):
        base = os.path.basename(f)[:-6]; n = 0
        if os.path.basename(RAW) == 'all' and re.search(r'-C(-\d{4}-\d\d-\d\d)?$', base): continue   # the first Almanac walk is replaced by the second
        for line in open(f):
            line = line.strip()
            if not line.endswith('}'): continue
            try: r = json.loads(line)
            except Exception: continue
            if not r['id'].endswith('>pop') and (r.get('scope') or '') == '' and any('mo-modal' in it['p'] for it in r['items']): continue   # a sheet was open over the page: the snapshot is not used
            r['_pid'] = page_id(r); r['_job'] = base; snaps.append(r); n += 1
        lg = os.path.join(RAW, base + '.log.json'); L = json.load(open(lg)) if os.path.exists(lg) else None
        runs[os.path.basename(RAW) + '/' + base] = {'snaps': n, 'done': bool(L), 'missed': (L or {}).get('missed', []), 'errs': (L or {}).get('errs', []), 'log': (L or {}).get('log', []), 'doors': (L or {}).get('doors', []), 'check': (L or {}).get('check', [])}
print('snapshots', len(snaps), 'jobs', len(runs))
KIND = {'t': 'text', 'i': 'icon', 'g': 'image', 'm': 'mark'}
pages = collections.defaultdict(lambda: {'snaps': 0, 'tiers': collections.Counter(), 'charts': set(), 'dates': set(), 'subs': set(), 'states': collections.Counter(), 'secs': collections.defaultdict(collections.Counter)})
DISC = collections.defaultdict(collections.Counter); F = {}; SEGS = {}
class Fld:
    __slots__ = ('pid', 'k', 'p', 'n', 'snapset', 'ys', 'xs', 'vals', 'vchart', 'aria', 'extra', 'via', 'act', 'inst', 'instch', 'seqs', 'charts', 'meas')
    def __init__(s, pid, k, p):
        s.pid, s.k, s.p = pid, k, p; s.n = 0; s.snapset = collections.defaultdict(set); s.ys = []; s.xs = []; s.vals = collections.Counter(); s.vchart = {}; s.aria = collections.Counter(); s.extra = collections.Counter(); s.via = collections.Counter(); s.act = 0
        s.inst = collections.defaultdict(collections.Counter); s.instch = collections.defaultdict(set); s.seqs = collections.defaultdict(dict); s.charts = set(); s.meas = collections.Counter()
for si, r in enumerate(snaps):
    pid = r['_pid']; run = r['run']; tier = run['tier']; chart = run['chart']; cd = chart + '@' + run['date'][:10] + '/' + str(r.get('sub', ''))
    P = pages[pid]; P['snaps'] += 1; P['tiers'][tier] += 1; P['charts'].add(chart); P['dates'].add(run['date'][:10])
    if r.get('sub'): P['subs'].add(str(r['sub']).split('/')[0])
    sg = r.get('sig') or {}
    for sname in sg.get('secs') or []: P['secs'][tier][re.sub(r'\d+', '#', sname)[:40]] += 1
    if sg.get('from') or str(sg.get('st', '')).startswith('open:') or sg.get('wi'):
        src_lab = r['id'][:-4] if r['id'].endswith('>pop') else r['id']
        DISC[(src_lab, (sg.get('from') or sg.get('st') or 'the workings door').split(' > ')[-1][:50], 'sheet ' + pid if r['id'].endswith('>pop') else ('adds page ' + pid if sg.get('wi') else 'opens in place'))][tier] += 1
    if sg.get('st'): P['states'][str(sg['st'])[:40]] += 1
    ordn = collections.Counter()
    for it in r['items']:
        k = it['k']
        if k == 'i' and it.get('cm') is not None: lab_ = it['cm'] or (it.get('a') or '').split(':')[0]; it['use'] = ['cm-' + CM.get(lab_.lower(), re.sub(r'\W+', '-', lab_.lower()).strip('-'))]; it.pop('mk', None)
        if k == 'i' and it['p'].endswith('svg.cm-ico') and it.get('cm') is None: continue   # the first walk took the measure icons as marks: the second walk's records stand
        if k == 'i' and it.get('mk') and not it.get('use'): k = 'm'
        if it['p'].startswith('nav.tabbar') and pid != 'app.tabbar': continue
        p = normp(it['p']); key = (pid, k, p); f = F.get(key)
        if f is None: f = F[key] = Fld(pid, k, p)
        f.n += 1; f.snapset[tier].add(si); f.charts.add(chart)
        if len(f.ys) < 400: f.ys.append(it['b'][1]); f.xs.append(it['b'][0])
        if k == 't':
            v = it['t']
            if it.get('sg'): SEGS.setdefault(v, it['sg'])
        elif k == 'i': v = ','.join(it.get('use') or []) or ('svg:' + it.get('fp', '?'))
        elif k == 'g': v = it.get('u') or ''; f.via[it.get('via', '')] += 1
        else:
            d = it.get('d') or {}
            v = (it.get('a') or it.get('c') or ('svg:' + it.get('fp', '?'))) + ((' | ' + d['style']) if d.get('style') else '') + ((' | ' + d['vars']) if d.get('vars') else '')
            if it.get('ml'): f.meas[it['ml']] += 1
        f.vals[v] += 1; f.vchart.setdefault(v, chart)
        o = ordn[key]; ordn[key] += 1
        f.inst[(o, tier)][v] += 1; f.instch[(o, tier, v)].add(cd)
        f.seqs[tier].setdefault(si, []).append(v)
        if it.get('a'): f.aria[it['a']] += 1
        if k == 'm' and it.get('c'): f.extra[it['c']] += 1
        if k == 'i' and it.get('vb'): f.extra['vb ' + it['vb'] + ' shapes ' + str(it.get('sh', ''))] += 1
        if it.get('act'): f.act += 1
        if it.get('src'): f.extra['src:' + it['src']] += 1
snap_meta = [(r['run']['tier'], r['run']['chart'], r['_pid']) for r in snaps]
page_tier_snaps = collections.Counter((m[2], m[0]) for m in snap_meta)
# ---- one string in one slot instance, on every chart, date, tier and input ---------------------
def constancy(f):
    """value -> 'yes' (one string at its slot instance over two charts or more), 'unproven' (one string, fewer than two charts), 'no'"""
    res = {}; always = {}
    for tier, seqs in f.seqs.items():
        L = list(seqs.values()); cnt = collections.Counter()
        for s in L:
            for v in set(s):
                if s.count(v) == 1: cnt[v] += 1
        al = [v for v, c in cnt.items() if c == len(L)]
        orders = {tuple(x for x in s if x in al) for s in L}
        always[tier] = set(al) if len(orders) == 1 else set()
    for v in f.vals:
        ch = set(); ok = True; tiers_seen = set()
        for (o, t), cnt in f.inst.items():
            if v in cnt:
                tiers_seen.add(t)
                if len(cnt) > 1: ok = False
                ch |= f.instch[(o, t, v)]
        if not ok: ok = all(v in always.get(t, ()) for t in tiers_seen)   # the slot shifts by a row, the string and its order among the fixed strings do not
        charts = {c.split('@')[0] for c in ch}; inputs = ch
        res[v] = 'no' if not ok else ('yes' if len(charts) >= 2 and len(inputs) >= 2 else 'unproven')
    return res
def fam(ref):
    src, f, kp = ref; kp0 = re.sub(r'\[\d+\]', '', kp)
    if src == 'st':
        ax, fn = f.split('/', 1)
        if ax == 'TEMPLATED':
            if kp.startswith('units.'):
                uk = kp[6:]
                if ' · ' in uk:
                    head, path = uk.split(' · ', 1); segs = [s for s in re.sub(r'\[\d+\]', '', path).split('.') if s]
                    return f"{fn[:-5]}.{head.split(' ')[0]}:{segs[0] if segs else ''}"
                segs = [s for s in uk.split('.') if s and not re.search(r'[一-鿿]', s)]
                return f"{fn[:-5]}.{'.'.join(segs[:2])}"
            return f"{fn[:-5]}.{kp0.split('.')[0]}"
        return f"{ax}.{kp0.split('.')[0]}"
    return f"code:{os.path.basename(f)}:{kp0.split('.')[0]}"
# either-or measure names: the two ends of a style bar joined by "or" (MetricBars.jsx)
ENDS = {}
for fn in sorted(os.listdir(ST + '/FUNCTION_METRICS')):
    if not fn.endswith('.json'): continue
    for i, b in enumerate(json.load(open(ST + '/FUNCTION_METRICS/' + fn)).get('candidates', {}).get('bars', [])):
        e = b.get('ends') if isinstance(b, dict) else None
        if isinstance(e, (list, tuple)) and len(e) == 2:
            ENDS[f"{e[0]} or {e[1]}"] = ('st', 'FUNCTION_METRICS/' + fn, f'bars[{i}].ends'); ENDS[f"{e[1]} or {e[0]}"] = ENDS[f"{e[0]} or {e[1]}"]
NAMES = set()
for fn in os.listdir(ST + '/STEM'):
    if fn.endswith('.json'):
        nm = json.load(open(ST + '/STEM/' + fn)).get('candidates', {}).get('archetype_name')
        if isinstance(nm, str): NAMES.add(re.sub(r'^The ', '', nm))
def plural_names(v):
    parts = [x.strip() for x in v.split('&')]
    return all(any(x in (n + 's', n + 'es', n[:-1] + 'ies', n) and x != n for n in NAMES) for x in parts) and bool(parts[0])
NAMEKEYS = set('archetype_name term term_zh name_en name_zh persona_name gate slot_zh relation_noun shadow_noun keyword label relation_labels stem_keywords adj_chips adj_catalyst adj_friction face_kw pinyin_display energy_tile_tag canonical_name team_nouns family_teams name mode needs word words chips catalyst friction'.split())
match_cache = {}
def station(v):
    if v in match_cache: return match_cache[v]
    if v in ENDS: match_cache[v] = ([ENDS[v]], 1, 1); return match_cache[v]
    refs, got, tot = ix.match(v)
    if not refs:
        for part in ([v.split(': ', 1)[1]] if ': ' in v else []) + (re.split(r'\s[·—–]\s', v) if re.search(r'\s[·—–]\s', v) else []):
            r2 = ix.match(part)[0]
            if r2 and len(T.K(part)) > 3 and not vocab_of(part): refs = list(refs) + r2; got = max(got, 1)
    if not refs and v in SEGS:
        hit = 0
        for sg in SEGS[v]:
            r2 = ix.match(sg)[0]
            if r2 and len(T.words(sg)) >= 3: refs = list(refs) + r2; hit += 1
        if hit: got = hit; tot = len(SEGS[v])
    if got < tot or not refs:
        cr = ix.contained(v)
        if cr: refs = list(refs) + cr; got = max(got, 1)
    refs = sorted(set(refs), key=lambda x: (x[0] != 'st', x[1], x[2]))
    if any(r[0] == 'st' for r in refs): refs = [r for r in refs if r[0] == 'st']
    match_cache[v] = (refs, got, tot); return match_cache[v]
lit_cache = {}; sub_cache = {}
def literal(v):
    if v not in lit_cache:
        h = sx.literal(v) if len(v) <= 90 else None
        if not h and len(v) <= 90:
            v2 = re.sub(r'^[^\w一-鿿]+|[^\w一-鿿]+$', '', v)
            if v2 != v and len(v2) > 3: h = sx.literal(v2)
        lit_cache[v] = h
    return lit_cache[v]
def subfind(v):
    if v not in sub_cache: sub_cache[v] = sx.find_sub(v)
    return sub_cache[v]
out = []; unclassified = collections.Counter(); noframe = collections.Counter(); where = {}; nsplit = 0
for key, f in F.items():
    pid, k, p = key
    tiers = {t: len(s) for t, s in f.snapset.items()}
    base = {'page': pid, 'kind': KIND[k], 'sel': p, 'y': int(statistics.median(f.ys)), 'x': int(statistics.median(f.xs)), 'of': sum(page_tier_snaps[(pid, t)] for t in ('free', 'seeker', 'advisor')), 'tiers': tiers, 'charts': len(f.charts)}
    if f.act: base['tap'] = 1
    cls_tok, hits = sx.class_at(tok_classes(p))
    if hits: base['code'] = f"{hits[0][0]}:{hits[0][1]}"
    const = constancy(f); vals = f.vals.most_common()
    def samples_of(vs):
        seenc = set(); sm = []
        for v in vs:
            ch = f.vchart[v]
            if ch in seenc and len(vs) > 3: continue
            seenc.add(ch); sm.append(v[:150])
            if len(sm) >= 3: break
        return sm if len(sm) >= min(3, len(vs)) else [v[:150] for v in vs[:3]]
    if k != 't':
        rec = dict(base); rec['n'] = f.n; rec['snaps'] = sum(tiers.values()); rec['nvals'] = len(vals)
        states = {const[v] for v, _ in vals}
        rec['cls'] = 'VARIES' if 'no' in states else ('UNPROVEN' if ('unproven' in states or len(f.charts) < 2) else 'FIXED')
        for rx, why in COMPOSITE:
            if k == 'm' and re.search(rx, p.split(' > ')[-1] + ' ' + (p.split(' > ')[-2] if ' > ' in p else '')): rec['cls'] = 'VARIES'; rec['driven_by'] = why; break
        if rec['cls'] == 'UNPROVEN': rec['unproven'] = True
        pat = collections.Counter((url_pat(v) if k == 'g' else icon_pat(v) if k == 'i' else re.sub(r'\d+(\.\d+)?', '#', v)[:80]) for v, _ in vals)
        rec['patterns'] = [a for a, _ in pat.most_common(8)]; rec['npat'] = len(pat); rec['samples'] = [v[:120] for v, _ in vals[:3]]
        if f.via: rec['via'] = dict(f.via)
        if f.aria: rec['aria'] = [a[:110] for a, _ in f.aria.most_common(3)]
        if f.meas: rec['measure'] = [a for a, _ in f.meas.most_common(8)]
        elif k == 'm' and f.aria and ':' in f.aria.most_common(1)[0][0]: rec['measure'] = sorted({a.split(':')[0][:30] for a in f.aria})[:8]
        if k == 'm' and 'driven_by' not in rec and rec['cls'] == 'VARIES' and rec.get('measure'): rec['driven_by'] = 'the level or stand of the measure named in `measure`'
        if f.extra: rec['evidence'] = [a for a, _ in f.extra.most_common(4)]
        out.append(rec); continue
    # text: each value gets a class and a source, then the slot is split by source
    groups = collections.defaultdict(list); vfam = {}
    for v, c in vals:
        refs, got, tot = station(v); cst = const[v]; voc = vocab_of(v); src = None
        if refs and len(T.words(v)) <= 2 and v not in ENDS:
            refs = [r for r in refs if re.sub(r'\[\d+\]', '', r[2]).split('.')[0] in NAMEKEYS or re.sub(r'\[\d+\]', '', r[2]).split('.')[-1] in NAMEKEYS]   # a short word is station text only where the key is a name or a label
        if voc: cl = 'DERIVED'; src = ('DERIVED', 'vocab:' + voc)
        elif refs and not (cst == 'yes' and len(T.words(v)) <= 3 and v not in ENDS):
            cl = 'STATION'; vfam[v] = ({fam(r) for r in refs[:16]}, {fam(r): f"{r[1]}#{r[2]}" for r in refs[:16]}, got / max(1, tot)); src = ('STATION', None)
        elif cst == 'yes': cl = 'LABEL'; src = ('LABEL', None)
        elif derived(v) or p.endswith('::value'): cl = 'DERIVED'; src = ('DERIVED', None)
        elif cst == 'unproven': cl = 'UNPROVEN'; src = ('UNPROVEN', None)
        elif plural_names(v): cl = 'CODE-BUILT'; src = ('CODE-BUILT', 'built from STEM.archetype_name (src/components/dashboard/tabs/CompatCircle.jsx)')
        else:
            lit = literal(v); fr = None if lit else subfind(v)
            if lit: cl = 'CODE-BUILT'; src = ('CODE-BUILT', f"{lit[0]}:{lit[1]}")
            elif fr: cl = 'CODE-BUILT'; src = ('CODE-BUILT', f"{fr[0]}:{fr[1]}")
            elif hits: cl = 'CODE-DRAWN'; src = ('CODE-DRAWN', None); noframe[v] += c; where.setdefault(v, pid)
            else: cl = 'UNCLASSIFIED'; src = ('UNCLASSIFIED', None); unclassified[v] += c; where.setdefault(v, pid)
        groups[src[0]].append((v, c, src[1]))
    # the drawn-only values that share a frame
    dr = groups.get('CODE-DRAWN', [])
    if len(dr) >= 2:
        wl = [T.words(v) for v, _, _ in dr]; common = [w for w in wl[0] if not w.isdigit() and sum(1 for x in wl if w in x) >= 0.8 * len(wl)]
        if common and (len(common) >= 2 or len(common[0]) >= 5):
            rx = re.compile(r'\b' + r'\b.{0,70}?\b'.join(re.escape(w) for w in common[:5]) + r'\b', re.I); hit = None
            for fn in ([hits[0][0]] if hits else []) + [x for x in sx.lines if not (hits and x == hits[0][0])]:
                for li, line in enumerate(sx.lines[fn]):
                    st = line.strip()
                    if st.startswith('//') or st.startswith('*'): continue
                    if ('{' in line or '$' in line) and rx.search(line): hit = (fn, li + 1); break
                if hit: break
            if hit:
                groups['CODE-BUILT'] += [(v, c, f"{hit[0]}:{hit[1]}") for v, c, _ in dr]; del groups['CODE-DRAWN']
                for v, c, _ in dr: noframe.pop(v, None)
    # station values: one field for each family that explains them
    parts = []
    stv = [v for v, c, _ in groups.pop('STATION', [])]
    left = list(stv)
    while left:
        cnt = collections.Counter(fm for v in left for fm in vfam[v][0])
        best = sorted(cnt.items(), key=lambda x: (-x[1], x[0].startswith('code:'), x[0]))[0][0]
        mine = [v for v in left if best in vfam[v][0]]; left = [v for v in left if best not in vfam[v][0]]
        cover = sorted(fm for fm in cnt if all(fm in vfam[v][0] for v in mine))
        ex = next(vfam[v][1][best] for v in mine if best in vfam[v][1])
        rec = {'cls': 'STATION', 'vals': mine}
        if len(cover) == 1: rec['station'] = [[best, len(mine), ex[:110]]]
        else: rec['station_candidates'] = [[fm, len(mine), next(vfam[v][1][fm] for v in mine if fm in vfam[v][1])[:110]] for fm in cover[:6]]
        cv = [vfam[v][2] for v in mine]
        if min(cv) < 1: rec['station_part'] = round(sum(cv) / len(cv), 2)
        parts.append(rec)
    for cl, L in groups.items():
        bysrc = collections.defaultdict(list)
        for v, c, s in L: bysrc[s if (cl == 'DERIVED' and s) else None].append((v, s))
        for s, vs in bysrc.items():
            rec = {'cls': cl, 'vals': [v for v, _ in vs]}
            if cl == 'DERIVED' and s: rec['vocab'] = s[6:]
            if cl == 'CODE-BUILT':
                fr = collections.Counter(x for _, x in vs if x).most_common(1)
                if fr: rec['frame'] = fr[0][0]
            if cl == 'LABEL':
                rec['labels'] = [v[:90] for v, _ in vs[:8]]; lit = literal(vs[0][0])
                if lit: rec['label_src'] = f"{lit[0]}:{lit[1]}"
            if cl == 'UNPROVEN': rec['unproven'] = True
            parts.append(rec)
    if len(parts) > 1: nsplit += 1
    for rec0 in parts:
        vs = rec0.pop('vals'); vset = set(vs); rec = dict(base); rec.update(rec0)
        rec['n'] = sum(f.vals[v] for v in vs); rec['nvals'] = len(vs)
        sn = collections.Counter()
        for t, seqs in f.seqs.items(): sn[t] = sum(1 for s in seqs.values() if vset.intersection(s))
        rec['tiers'] = {t: c for t, c in sn.items() if c}; rec['snaps'] = sum(sn.values())
        rec['samples'] = samples_of(vs)
        if len(parts) > 1: rec['part_of'] = p
        if any(re.search(r'\d\s?%', v) for v in vs[:20]): rec['pct'] = 1
        if f.extra: rec['evidence'] = [a for a, _ in f.extra.most_common(2)]
        out.append(rec)
out.sort(key=lambda r: (r['page'], r['y'], r['x'], r['sel'], r['cls'], str(r.get('station') or r.get('station_candidates') or r.get('vocab') or '')))
json.dump({'disclosures': [[a, b_, c, dict(v)] for (a, b_, c), v in sorted(DISC.items())], 'pages': {k: {'snaps': v['snaps'], 'tiers': dict(v['tiers']), 'charts': sorted(v['charts']), 'dates': sorted(v['dates']), 'subs': sorted(v['subs'])[:20], 'states': dict(v['states'].most_common(12)), 'sections_by_tier': {t: [s for s, c in cc.most_common(8) if c >= 0.25 * v['tiers'][t]] for t, cc in v['secs'].items()}} for k, v in sorted(pages.items())}, 'runs': runs, 'unclassified': unclassified.most_common(400), 'noframe': noframe.most_common(400), 'n_noframe_distinct': len(noframe), 'uncl_where': {k: where[k] for k, _ in (unclassified.most_common(400) + noframe.most_common(400))}, 'n_unclassified_distinct': len(unclassified), 'slots_split': nsplit, 'index': {'station_strings': ix.nst, 'station_files': len(ix.files), 'content_strings': ix.nct, 'templates': len(ix.tpl), 'source_files': len(sx.lines)}}, open(os.path.join(OUT, 'stats.json'), 'w'), ensure_ascii=False)
json.dump(out, open(os.path.join(OUT, 'fields_stage.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('fields', len(out), 'pages', len(pages), 'slots split', nsplit, 'unclassified', len(unclassified), 'noframe', len(noframe))
print(dict(collections.Counter(r['kind'] for r in out))); print(dict(collections.Counter(r['cls'] for r in out)))
