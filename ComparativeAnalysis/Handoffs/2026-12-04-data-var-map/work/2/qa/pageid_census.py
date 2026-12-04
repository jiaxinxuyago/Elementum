# Page template ids: from the walker's label and the page's own DOM signature.
import re
def slug(s, n=3):
    w = re.findall(r'[a-z]+', re.sub(r"[’']", '', (s or '').lower()))
    w = [x for x in w if x not in ('the', 'a', 'an', 'your', 'of', 'and', 'to', 'in', 'it', 'is', 'you', 'this', 'that', 'how', 'what', 'where')]
    return '-'.join(w[:n]) or 'page'
def page_id(rec):
    lab = rec['id']; s = rec.get('sig') or {}; u = s.get('ucls', '') or ''; ey = s.get('ey', '') or ''; h = s.get('h', '') or ''; kids = s.get('kids', '') or ''; guide = (s.get('guide', '') or '').lower(); sub = rec.get('sub', '') or ''
    # the pages an Advisor door adds to a reader are templates of their own
    wk = s.get('wk', '') or ''
    base = lab[:-5] if lab.endswith('.work') else lab[:-4] if lab.endswith('.why') else lab
    if base in ('almanac.day.sits', 'almanac.month.sits') and 'alp-work' in wk:
        m = re.search(r'\bw(\d)\b', wk); return base + '.work.' + {'1': 'energy', '2': 'land', '3': 'five'}.get(m.group(1) if m else '', 'page')
    if base == 'almanac.day.cond' and 'adb-why' in wk:
        return base + '.why.' + ('1' if (s.get('wi') == 1 or re.match(r'what each measure', ey, re.I)) else '2')
    if lab in ('almanac.day.sits.work', 'almanac.month.sits.work', 'almanac.day.cond.why'): return lab + '.page'
    if lab == 'almanac.year.other' or (lab.startswith('almanac.year') and not lab.endswith('>pop') and s.get('main') and not re.search(r'\byc\b', s.get('main', ''))):
        d = (rec.get('run') or {}).get('date', 'today')
        if d != 'today' and d[:10] < '2026-02-04': return 'almanac.year.old'
        toks = [t for t in u.split() if t not in ('al-card', 'paper', 'alp')]
        return 'almanac.year.fallback.' + (re.sub(r'^al-', '', toks[0]) if toks else ('page' if u else 'top'))
    if lab.endswith('>pop'):
        pop = s.get('pop', ''); aria = s.get('aria', '') or ''; ph = s.get('h', '') or ''
        if 'mo-modal' in pop:
            tx = ' '.join(i.get('t', '') for i in rec.get('items', []) if i.get('k') == 't')[:400]
            if re.search(r'sign in', aria, re.I) or re.search(r'Create account|Continue with Google|Already have an account', tx): return 'profile.auth'
            if re.search(r'sign in|create (an |your )?account|password|magic link|email', ph, re.I) and not re.search(r'seeker|advisor', ph[:40], re.I): return 'profile.auth'
            return 'upgrade.sheet'
        if 'scov' in pop: return 'reading.share'
        if 'mg-fr' in pop:
            m = re.search(r'\bt-([a-z]+)', pop); return 'revelation.story.' + (m.group(1) if m else 'card')
        if 'el-domsheet' in pop: return 'reading.energy.fn.domainsheet'
        if 'wp-dotcard' in pop: return 'reading.dotcard'
        if 'wordpop' in pop or 'wp-sheet' in pop:
            if 'What this word means' in aria or ph.startswith('In your reading'): return 'reading.wordsheet'
            if ', in your ' in aria: return 'reading.energy.fn.keywordsheet'
            return 'reading.wordsheet'
        return lab[:-4] + '.pop.' + slug(pop.split('/')[-1], 2)
    if lab == 'reading.energy.own':
        return lab + ('.hold' if 'enp-hold' in u else '.why' if 'enp-why' in u else '.nature')
    if lab == 'reading.energy.fn':
        if 'fnp-kwpage' in u: return lab + '.keywords'
        if 'fnp-measures' in u: return lab + '.measures'
        if 'fnp-remedy' in u: return lab + ('.where' if re.match(r'where', ey, re.I) else '.remedy')
        return lab + '.open'
    if lab == 'reading.dm':
        m = re.search(r'dmr-p(\d)', u); names = {'1': 'who', '2': 'core', '3': 'run', '4': 'condition', '5': 'energies', '6': 'energies'}
        return lab + '.' + (names.get(m.group(1), 'p' + m.group(1)) if m else 'page')
    if lab == 'reading.daymaster':
        for c, n in (('dmp-head', 'head'), ('dmp-signcard', 'sign'), ('dmp-five', 'five'), ('dmp-typecard', 'type')):
            if c in u: return lab + '.' + n
        if 'dmp-inked' in u: return lab + '.edge'
        if 'dmp-claims' in kids: return lab + '.claims'
        if 'dmp-try' in kids or 'dmp-doors' in kids: return lab + '.run'
        return lab + '.section'
    if lab == 'guidance.domain':
        if 'dpp-open' in u: return lab + '.open'
        if 'fit-closing' in u: return lab + '.close'
        if 'dpp-lock' in kids: return lab + '.locked'
        if sub.endswith('/t1'): return lab + '.decade'
        if sub.endswith('/t2'): return lab + '.year'
        if re.match(r'how you are', ey, re.I): return lab + '.how'
        return lab + '.seats'
    if lab == 'guidance.chapters':
        if 'lc-open' in u: return lab + '.open'
        if 'fit-closing' in u: return lab + '.close'
        if 'dp-gaprow' in kids: return lab + '.gap'
        for c, n in (('lc-ehead', 'chapter'), ('lc-board', 'board'), ('lc-dec', 'decade'), ('lc-year', 'years'), ('lc-sec', 'sections'), ('lc-line', 'lines'), ('dpp-lock', 'locked')):
            if c in kids: return lab + '.' + n
        return lab + '.page'
    if lab == 'guidance.stars':
        if 'dpp-open' in u: return lab + '.open'
        if 'fit-closing' in u: return lab + '.close'
        if 'dpp-lock' in kids: return lab + '.locked'
        if re.search(r'\byears\b', u): return lab + '.years'
        return lab + '.guests'
    if lab == 'guidance.blueprint':
        if 'dpp-bpopen' in u or 'dpp-open' in u: return lab + '.open'
        if 'fit-closing' in u: return lab + '.close'
        if 'dpp-lock' in kids: return lab + '.locked'
        for rx, n in ((r'your structure', 'structure'), (r'runs on', 'runs'), (r'season', 'season'), (r'unseen', 'unseen'), (r'seen', 'seen'), (r'pairings|clashes', 'pairings')):
            if re.search(rx, ey, re.I): return lab + '.' + n
        return lab + '.' + slug(re.sub(r'^\d+\s*·\s*', '', ey))
    if lab == 'almanac.day.sits':
        if re.match(r'behind|what .* was read from', ey, re.I) or 'adb-why' in kids: return lab + '.behind'
        if re.search(r'al-behind', kids) and not re.search(r'paper-h', kids): return lab + '.behind'
        if re.search(r'sits with you', h, re.I): return lab + '.open'
        if re.search(r'lands', h, re.I): return lab + '.lands'
        if re.search(r'week', h, re.I): return lab + '.week'
        if re.search(r'days to plan', h + ' ' + ey, re.I): return lab + '.days'
        return lab + '.' + slug(h or ey)
    if lab == 'almanac.day.cond':
        if 'adb-why' in kids: return lab + '.behind'
        if 'adb-m' in kids: return lab + '.measures'
        if re.search(r'condition', h, re.I): return lab + '.open'
        if 'al-behind' in kids: return lab + '.behind'
        return lab + '.' + slug(h or ey)
    if lab == 'almanac.month.sits':
        if re.match(r'behind', ey, re.I) or 'adb-why' in kids: return lab + '.behind'
        if re.search(r'sits with you', h, re.I): return lab + '.open'
        if 'al-behind' in kids: return lab + '.behind'
        return lab + '.' + slug(h or ey)
    if lab == 'almanac.month.lands':
        if 'amb-part' in kids: return lab + '.domains'
        if re.search(r'lands', h, re.I): return lab + '.open'
        if 'al-behind' in kids: return lab + '.behind'
        return lab + '.' + slug(h or ey)
    if lab == 'almanac.year.energy':
        if not guide: return lab + '.open'
        for rx, n in ((r'portrait', 'portrait'), (r'reaction', 'reactions'), (r'close', 'close'), (r'sign', 'signs')):
            if re.search(rx, guide): return lab + '.' + n
        return lab + '.' + slug(guide)
    if lab == 'almanac.year.zodiac':
        if not guide: return lab + '.open'
        for rx, n in ((r'animal', 'animal'), (r'star', 'stars'), (r'turning', 'turns'), (r'month', 'months')):
            if re.search(rx, guide): return lab + '.' + n
        return lab + '.' + slug(guide)
    if lab == 'almanac.year.measures':
        return lab + ('.domain' if guide else '.open')
    if lab == 'compat.fit':
        return lab + ('.reading' if 'cmp-leaf-read' in u else '.open')
    if lab == 'compat.meas':
        if re.match(r'each measure', ey, re.I) or 'cmp-measures' in kids: return lab + '.measure'
        if 'cmp-behind' in kids: return lab + '.behind'
        return lab + '.open'
    if lab == 'profile.hour':
        st = s.get('st', '')
        if st == 'step0': return lab + '.intro'
        if any(i.get('t', '').startswith('Your hour resonates') for i in rec.get('items', []) if i.get('k') == 't'): return lab + '.result'
        return lab + '.question'
    if lab == 'revelation.story':
        m = re.search(r'\bt-([a-z]+)', u); return lab + '.' + (m.group(1) if m else 'card')
    return lab
