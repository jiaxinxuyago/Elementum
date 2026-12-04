# 1A aggregator: raw walk snapshots -> fields_raw.json, walk_log.txt, stats.json
# usage: python3 build.py <raw dir> <content index json> <out dir>
import sys, json, glob, os, re, collections, statistics
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import textindex as T
from pageid import page_id
RAW, CONTENT, OUT = sys.argv[1:4]
DROP_P1_DOORS = False   # pass 2 probes only what pass 1 did not, so nothing is counted twice
ix = T.Index(CONTENT); sx = T.Source()
STEMS = 'jia yi bing ding wu ji geng xin ren gui'.split(); ELS = 'wood fire earth metal water'.split()
ANIMALS = 'rat ox tiger rabbit dragon snake horse goat sheep monkey rooster dog pig'.split()
MONTHS = 'jan feb mar apr may jun jul aug sep sept oct nov dec january february march april june july august september october november december'.split()
DAYS = 'monday tuesday wednesday thursday friday saturday sunday mon tue wed thu fri sat sun'.split()
VOCAB = set(STEMS + ELS + ANIMALS + MONTHS + DAYS + 'body mind expression action order over meets feed feeds shape shapes it them seat seats part step more years decade decades page pages cards local yang yin year month day hour gate pillar the a an and to of your you age ages born am pm min mins read left card now today week this next last before after in on at for th st nd rd is'.split())
def derived(v):
    t = T.N(v)
    if re.fullmatch(r'[\d\s.,:%+\-–—/()×x·°#$]+', t): return 'number'
    if re.fullmatch(r'[一-鿿·\s]+', t): return 'zh'
    w = T.words(t)
    if not w: return 'symbol' if len(t) <= 3 else None
    if len(t) <= 2: return 'symbol'
    rest = [x for x in w if not x.isdigit() and x not in VOCAB and not re.fullmatch(r'\d+(st|nd|rd|th|s)?', x)]
    if not rest and (any(x.isdigit() or re.match(r'\d', x) for x in w) or any(x in MONTHS or x in DAYS for x in w)): return 'date/number'
    if not rest: return 'name'
    return None
def tok_classes(path):
    own = path.split(' > ')[-1].split('::')[0]; out = []
    for seg in reversed(path.split(' > ')):
        seg = seg.split('::')[0]
        for c in seg.split('.')[1:]:
            c = c.replace('{el}', '').rstrip('-_#')
            if '-' in c or len(c) > 3: out.append(c)
    return out
def url_pat(u):
    if not u: return ''
    if u.startswith('data:'): return 'data:inline'
    p = re.sub(r'(?<![a-z])(' + '|'.join(STEMS) + r')(?![a-z])', '{stem}', u)
    p = re.sub(r'(?<![a-z])(' + '|'.join(ELS) + r')(?![a-z])', '{el}', p)
    p = re.sub(r'\d+', '#', p)
    return p
def icon_pat(i):
    p = re.sub(r'(?<![a-z])(' + '|'.join(ELS) + r')(?![a-z])', '{el}', i)
    return re.sub(r'\d+', '#', p)
# ---- load ---------------------------------------------------------------
snaps = []; runs = {}; logs = []
for f in sorted(glob.glob(os.path.join(RAW, '*.jsonl'))):
    base = os.path.basename(f)[:-6]; n = 0
    for line in open(f):
        line = line.strip()
        if not line.endswith('}'): continue
        try: r = json.loads(line)
        except Exception: continue
        if not r['id'].endswith('>pop') and any('mo-modal' in it['p'] for it in r['items']):
            m = {**r, 'id': r['id'] + '>pop', 'sig': {'pop': 'mo-modal / mo-modal-sheet', 'h': ' '.join(it['t'] for it in r['items'] if it['k'] == 't' and 'mo-modal' in it['p'])[:70], 'from': 'page snapshot'}, 'items': [it for it in r['items'] if 'mo-modal' in it['p']]}
            r['items'] = [it for it in r['items'] if 'mo-modal' not in it['p']]
            m['_pid'] = page_id(m); m['_job'] = base; snaps.append(m); n += 1
        if DROP_P1_DOORS and not base.startswith('p2-') and (r['id'].endswith('>pop') and (r.get('sig') or {}).get('from') != 'page snapshot' or str((r.get('sig') or {}).get('st', '')).startswith('open:')): continue
        r['_pid'] = page_id(r); r['_job'] = base; snaps.append(r); n += 1
    lg = os.path.join(RAW, base + '.log.json')
    L = json.load(open(lg)) if os.path.exists(lg) else None
    runs[base] = {'snaps': n, 'done': bool(L), 'missed': (L or {}).get('missed', []), 'errs': (L or {}).get('errs', []), 'log': (L or {}).get('log', []), 'doors': (L or {}).get('doors', []), 'run': (L or {}).get('run')}
print('snapshots', len(snaps), 'jobs', len(runs))
KIND = {'t': 'text', 'i': 'icon', 'g': 'image', 'm': 'mark'}
# ---- aggregate ------------------------------------------------------------
pages = collections.defaultdict(lambda: {'snaps': 0, 'tiers': collections.Counter(), 'charts': set(), 'dates': set(), 'subs': set(), 'states': collections.Counter(), 'jobs': set()})
STATE = [(re.compile(r'\.d-(open|tested|mixed|quiet)(?![\w-])'), '.d-{state}'), (re.compile(r'\.t-(core|cond|cat|fric)(?![\w-])'), '.t-{tone}'), (re.compile(r'\.(catalyst|friction)(?![\w-])'), '.{role}'), (re.compile(r'\.(up|down)(?![\w-])'), '.{dir}'), (re.compile(r'\.(major|need|wm-dim|wm-focus|fut|now|pick|go|line|painted|aged)(?![\w-])'), ''), (re.compile(r'\.(help|test|come)(?![\w-])'), '.{group}'), (re.compile(r'\.dmr-p[1-6](?![\w-])'), '')]
def normp(p):
    for rx, to in STATE: p = rx.sub(to, p)
    return p
DISC = collections.defaultdict(collections.Counter)
F = {}; SEGS = {}
for si, r in enumerate(snaps):
    pid = r['_pid']; run = r['run']; tier = run['tier']; chart = run['chart']
    P = pages[pid]; P['snaps'] += 1; P['tiers'][tier] += 1; P['charts'].add(chart); P['dates'].add(run['date']); P['jobs'].add(r['_job'])
    if r.get('sub'): P['subs'].add(str(r['sub']).split('/')[0])
    sg = r.get('sig') or {}
    if sg.get('from') or str(sg.get('st', '')).startswith('open:'):
        src_lab = r['id'][:-4] if r['id'].endswith('>pop') else r['id']
        DISC[(src_lab, (sg.get('from') or sg.get('st') or '').split(' > ')[-1][:50], 'sheet ' + pid if r['id'].endswith('>pop') else 'opens in place')][tier] += 1
    st = (r.get('sig') or {}).get('st');
    if st: P['states'][str(st)[:40]] += 1
    seen = set()
    for it in r['items']:
        k = it['k']
        if k == 'i' and it.get('mk') and not it.get('use'): k = 'm'
        if it['p'].startswith('nav.tabbar') and pid != 'app.tabbar': continue
        it['p'] = normp(it['p'])
        key = (pid, k, it['p'])
        f = F.get(key)
        if f is None:
            f = F[key] = {'pid': pid, 'k': k, 'p': it['p'], 'n': 0, 'snapset': collections.defaultdict(set), 'ys': [], 'xs': [], 'vals': collections.Counter(), 'vsnaps': collections.defaultdict(set), 'vchart': {}, 'aria': collections.Counter(), 'extra': collections.Counter(), 'via': collections.Counter(), 'act': 0}
        f['n'] += 1; f['snapset'][tier].add(si)
        if len(f['ys']) < 400: f['ys'].append(it['b'][1]); f['xs'].append(it['b'][0])
        if k == 't':
            v = it['t']
            if it.get('sg'): SEGS.setdefault(v, it['sg'])
        elif k == 'i': v = ','.join(it.get('use') or []) or ('svg:' + it.get('fp', '?'))
        elif k == 'g': v = it.get('u') or ''; f['via'][it.get('via', '')] += 1
        else: v = it.get('a') or it.get('c') or ('svg:' + it.get('fp', '?'))
        f['vals'][v] += 1; f['vsnaps'][v].add((tier, si)); f['vchart'].setdefault(v, chart)
        if it.get('a'): f['aria'][it['a']] += 1
        if k == 'm':
            if it.get('c'): f['extra'][it['c']] += 1
            if it.get('d'): f['extra'][json.dumps(it['d'], ensure_ascii=False)[:120]] += 1
        if k == 'i' and it.get('vb'): f['extra']['vb ' + it['vb'] + ' shapes ' + str(it.get('sh', ''))] += 1
        if it.get('act'): f['act'] += 1
        if it.get('src'): f['extra']['src:' + it['src']] += 1
snap_meta = [(r['run']['tier'], r['run']['chart'], r['_pid']) for r in snaps]
page_tier_snaps = collections.Counter((m[2], m[0]) for m in snap_meta)
# ---- classify ---------------------------------------------------------------
FORMS = {'a', 'b', 'c', 'lived', 'now', 'coming', 'ahead', 'past', 'future', 'grow', 'release', 'keep', 'even', 'full', 'teaser', 'hidden', 'shown'}
def fam(ref):
    # the variable id of the rulings: <AXIS folder>.<key>, or <tpl file>.<AXIS word>:<field> for a templated unit. Built content with no station file: code:<file>:<export>
    src, f, kp = ref
    if src == 'st':
        ax, fn = f.split('/', 1)
        if ax == 'TEMPLATED':
            if kp.startswith('units.'):
                uk = kp[6:]
                if ' \u00b7 ' in uk:
                    head, path = uk.split(' \u00b7 ', 1); segs = [s for s in re.sub(r'\[\d+\]', '', path).split('.') if s and s not in FORMS]
                    return f"{fn[:-5]}.{head.split(' ')[0]}:{segs[0] if segs else ''}"
                segs = [s for s in uk.split('.') if s and not re.search(r'[\u4e00-\u9fff]', s) and s not in FORMS]
                return f"{fn[:-5]}.{'.'.join(segs[:2])}"
            return f"{fn[:-5]}.{re.sub(r'\[\d+\]', '', kp).split('.')[0]}"
        return f"{ax}.{re.sub(r'\[\d+\]', '', kp).split('.')[0]}"
    return f"code:{os.path.basename(f)}:{re.sub(r'\[\d+\]', '', kp).split('.')[0]}"
sub_cache = {}
def subfind(v):
    if v not in sub_cache: sub_cache[v] = sx.find_sub(v)
    return sub_cache[v]
noframe = collections.Counter()
lit_cache = {}
def literal(v):
    if v not in lit_cache:
        h = sx.literal(v) if len(v) <= 90 else None
        if not h and len(v) <= 90:
            v2 = re.sub(r'^[^\w\u4e00-\u9fff]+|[^\w\u4e00-\u9fff]+$', '', v)
            if v2 != v and len(v2) > 3: h = sx.literal(v2)
        lit_cache[v] = h
    return lit_cache[v]
match_cache = {}
def station(v):
    if v in match_cache: return match_cache[v]
    refs, got, tot = ix.match(v)
    if not refs:
        # a label and a colon before a station line, or parts joined by a middle dot
        for part in ([v.split(': ', 1)[1]] if ': ' in v else []) + ([x for x in re.split(r'\s[·—–]\s', v)] if re.search(r'\s[·—–]\s', v) else []):
            r2, g2, t2 = ix.match(part)
            if r2 and len(T.K(part)) > 3: refs = refs + r2; got = max(got, 1)
    if not refs and v in SEGS:
        # the block's own pieces (a term and its line, a label and its value), each tried on its own
        hit = 0
        for sg in SEGS[v]:
            r2, g2, t2 = ix.match(sg)
            if r2 and len(T.words(sg)) >= 3: refs = refs + r2; hit += 1
        if hit: got = hit; tot = len(SEGS[v])
    if got < tot or not refs:
        cr = ix.contained(v)
        if cr: refs = list(refs) + cr; got = max(got, 1)
    refs = sorted(set(refs), key=lambda x: (x[0] != 'st', x[1], x[2]))
    if any(r[0] == 'st' for r in refs): refs = [r for r in refs if r[0] == 'st']
    match_cache[v] = (refs, got, tot); return match_cache[v]
out = []; unclassified = collections.Counter(); uncl_where = {}
for key, f in F.items():
    pid, k, p = key
    tiers = {t: len(s) for t, s in f['snapset'].items()}
    nsn = sum(tiers.values())
    rec = {'page': pid, 'kind': KIND[k], 'sel': p, 'y': int(statistics.median(f['ys'])), 'x': int(statistics.median(f['xs'])), 'n': f['n'], 'snaps': nsn, 'of': sum(page_tier_snaps[(pid, t)] for t in ('free', 'seeker', 'advisor')), 'tiers': tiers, 'nvals': len(f['vals'])}
    if f['act']: rec['tap'] = 1
    cls_tok, hits = sx.class_at(tok_classes(p))
    if hits: rec['code'] = f"{hits[0][0]}:{hits[0][1]}"; rec['code_cls'] = cls_tok
    # fixed across the walk: in at least nine of ten snapshots of one tier that show the field, over two charts or more
    def fixed(v):
        for t, sset in f['snapset'].items():
            if len(sset) < 3: continue
            have = {si for (tt, si) in f['vsnaps'][v] if tt == t}
            if len(have) >= 0.9 * len(sset) and len({snap_meta[si][1] for si in have}) >= 2: return True
        return False
    few_snaps = max(len(s) for s in f['snapset'].values()) < 3
    mix = collections.Counter(); fams = collections.Counter(); refs_ex = {}; labels = []; samples = []; cov = []
    vals = f['vals'].most_common(); drawn = []
    if k == 't':
        for v, c in vals:
            refs, got, tot = station(v)
            if refs and not (fixed(v) and len(T.words(v)) <= 3):
                cl = 'STATION'; cov.append(got / max(1, tot))
                for fm in {fam(r) for r in refs[:12]}: fams[fm] += 1; refs_ex.setdefault(fm, next(f"{r[1]}#{r[2]}" for r in refs if fam(r) == fm))
            if refs and fixed(v) and len(T.words(v)) <= 3:
                hint = sorted({fam(r) for r in refs[:12]}); rec.setdefault('station_hint', hint[:4]); refs = []
            if refs: pass
            elif fixed(v) or (few_snaps and literal(v) and not derived(v)):
                cl = 'LABEL'; labels.append(v)
            elif derived(v): cl = 'DERIVED'
            else:
                lit = literal(v); fr = None if lit else subfind(v)
                if lit: cl = 'CODE-BUILT'; rec.setdefault('frame', f"{lit[0]}:{lit[1]}")
                elif fr: cl = 'CODE-BUILT'; rec.setdefault('frame', f"{fr[0]}:{fr[1]}")
                elif hits: cl = 'CODE-DRAWN'; noframe[v] += c; uncl_where.setdefault(v, pid)
                else: cl = 'UNCLASSIFIED'; unclassified[v] += c; uncl_where.setdefault(v, pid)
            if cl == 'CODE-DRAWN': drawn.append((v, c))
            if p.endswith('::value') and cl in ('CODE-DRAWN', 'UNCLASSIFIED', 'LABEL'):
                if cl in ('CODE-DRAWN',): drawn.pop(); noframe.pop(v, None)
                unclassified.pop(v, None); cl = 'DERIVED'
            mix[cl] += 1
        if len(drawn) >= 2:
            # the words every drawn value shares, in order: the frame the code fills
            wl = [T.words(v) for v, _ in drawn]; common = [w for w in wl[0] if not w.isdigit() and sum(1 for x in wl if w in x) >= 0.8 * len(wl)]
            if common and (len(common) >= 2 or len(common[0]) >= 5):
                rx = re.compile(r'\b' + r'\b.{0,70}?\b'.join(re.escape(w) for w in common[:5]) + r'\b', re.I); hit = None
                order_files = ([hits[0][0]] if hits else []) + [fn for fn in sx.lines if not (hits and fn == hits[0][0])]
                for fn in order_files:
                    for li, line in enumerate(sx.lines[fn]):
                        st = line.strip()
                        if st.startswith('//') or st.startswith('*'): continue
                        if ('{' in line or '$' in line) and rx.search(line): hit = (fn, li + 1); break
                    if hit: break
                if hit:
                    rec.setdefault('frame', f"{hit[0]}:{hit[1]}"); rec['frame_words'] = ' … '.join(common[:5])
                    mix['CODE-BUILT'] += mix.pop('CODE-DRAWN', 0)
                    for v, c in drawn: noframe.pop(v, None)
        rec['cls'] = mix.most_common(1)[0][0]; rec['mix'] = dict(mix)
        if fams: rec['station'] = [[a, b, refs_ex[a][:110]] for a, b in fams.most_common(8)]
        if cov and min(cov) < 1: rec['station_part'] = round(sum(cov) / len(cov), 2)
        if labels:
            rec['labels'] = [x[:90] for x in labels[:8]]
            lit = literal(labels[0])
            if lit: rec['label_src'] = f"{lit[0]}:{lit[1]}"
        if any(re.search(r'\d\s?%', v) for v, _ in vals[:20]): rec['pct'] = 1
        # samples from different charts
        seenc = set()
        for v, c in vals:
            ch = f['vchart'][v]
            if ch in seenc and len(vals) > 3: continue
            seenc.add(ch); samples.append(v[:150])
            if len(samples) >= 3: break
        if len(samples) < min(3, len(vals)): samples = [v[:150] for v, _ in vals[:3]]
    else:
        fx = sum(1 for v, _ in vals if fixed(v))
        rec['cls'] = 'FIXED' if (fx == len(vals) or (few_snaps and len(vals) == 1)) else 'VARIES'
        pat = collections.Counter((url_pat(v) if k == 'g' else icon_pat(v) if k == 'i' else v[:80]) for v, _ in vals)
        rec['patterns'] = [a for a, _ in pat.most_common(8)]; rec['npat'] = len(pat)
        samples = [v[:120] for v, _ in vals[:3]]
        if f['via']: rec['via'] = dict(f['via'])
        if f['aria']: rec['aria'] = [a[:110] for a, _ in f['aria'].most_common(3)]
        if f['extra']: rec['evidence'] = [a for a, _ in f['extra'].most_common(4)]
    if f['extra'] and k == 't': rec['evidence'] = [a for a, _ in f['extra'].most_common(2)]
    rec['samples'] = samples
    out.append(rec)
# order on the page, top to bottom
out.sort(key=lambda r: (r['page'], r['y'], r['x'], r['sel']))
cur = None; i = 0
for r in out:
    if r['page'] != cur: cur = r['page']; i = 0
    i += 1; r['ord'] = i
json.dump({'disclosures': [[a, b_, c, dict(v)] for (a, b_, c), v in sorted(DISC.items())], 'pages': {k: {'snaps': v['snaps'], 'tiers': dict(v['tiers']), 'charts': sorted(v['charts']), 'dates': sorted(v['dates']), 'subs': sorted(v['subs'])[:20], 'states': dict(v['states'].most_common(12)), 'jobs': len(v['jobs'])} for k, v in sorted(pages.items())}, 'runs': runs, 'unclassified': unclassified.most_common(400), 'noframe': noframe.most_common(400), 'n_noframe_distinct': len(noframe), 'uncl_where': {k: uncl_where[k] for k, _ in (unclassified.most_common(400) + noframe.most_common(400))}, 'n_unclassified_distinct': len(unclassified), 'index': {'station_strings': ix.nst, 'station_files': len(ix.files), 'content_strings': ix.nct, 'templates': len(ix.tpl), 'source_files': len(sx.lines)}}, open(os.path.join(OUT, 'stats.json'), 'w'), ensure_ascii=False)
json.dump(out, open(os.path.join(OUT, 'fields_stage.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('fields', len(out), 'pages', len(pages), 'unclassified distinct', len(unclassified))
print(collections.Counter(r['kind'] for r in out)); print(collections.Counter(r['cls'] for r in out))
