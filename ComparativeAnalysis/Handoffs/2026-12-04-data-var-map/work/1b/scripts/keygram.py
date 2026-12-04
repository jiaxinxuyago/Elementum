# Phase 1B: the key grammar of the station. Every key token is put in a set by its value and by the place the resolver
# gives it (CTX), never by the size of the set. role: axis (a class of archetypes), form (a tense), alternate (a, b), part (a named part of one variant).
import re, collections
HS='甲乙丙丁戊己庚辛壬癸'; EB='子丑寅卯辰巳午未申酉戌亥'
S=lambda x: set(x.split())
SETS={
 'FAMILY':S('body mind expression action order'),
 'GOD':S('bijian jiecai shishen shangguan piancai zhengcai qisha zhengguan pianyin zhengyin'),
 'STAR':S('tianyi wenchang tiande yuede lu jinyu jiangxing hongluan tianxi huagai yima taohua yangren jiesha wangshen guchen guasu kuigang kongwang'),
 'DOMAIN':S('Career Wealth Love Family Social Health Mind Growth'),
 'GATE':S('year month day hour'),
 'PERIOD':S('day month year decade'),
 'EVENT_KIND':S('clash punish harm bind frame repeat'),
 'BOND':S('bind clash frame harm punish selfpunish'),
 'ENERGY_STATE':S('grow need heavy even core_over core_under core_even'),
 'POLE':S('grow release even keep catalyst friction balanced'),
 'PERIOD_SIDE':S('helping heavy'),
 'STAR_ARRIVAL_PERIOD':S('decade year'),
 'LEVEL_BAND':S('low mid high'),
 'PAIR_RELATION':S('same you-generate they-generate you-control they-control'),
 'BRIDGE':S('high_grow low_release'),
 'SELF_REPORT_CHAPTER':S('Transition Building Thriving Challenging Exploring'),
 'SELF_REPORT_DOMAIN':S('Career Relationships Wealth Health Purpose'),
 'RELATION_ALIAS':S('own feeds tames you_feed you_tame'),
 'GROUND':S('feeds drains presses resists matches'),
 'TENSE':S('coming lived now lived_past early late teen ahead'),
 'ALTERNATE':S('a b'),
 'SHOWN':S('hidden rooted shown'),
 'SEEN_KIND':S('inside plain'),
 'STRENGTH':S('strong weak'),
 'TIER':S('free seeker advisor'),
 'STRUCTURE_STATUS':S('formed strained broken'),
 'FAMILY_KEY':S('self output wealth officer seal resource'),
 'YEAR_REACTION':S('yangren_qisha shishen_qisha sha_yin guansha cai_guansha shangguan_guan guan_yin xiao_shi shishang_cai shangguan_yin bijie_cai cai_yin bijie_bang feeds_heavy'),
 'WORLD_PART':S('asks body ends gathers heard light mood sign turns work'),
 'MEET_KIND':S('birth_same day_opposed day_same decade_same'),
 'TURN_KIND':S('clash double loud'),
 'SEASON_JOB':S('banks cools cuts loosens moistens warms'),
 'MARK':S('birthday decade gate month year'),
 'LEAD_KIND':S('mark return star turned void quiet clash punish harm bind frame repeat'),
 'STEM':S('jia yi bing ding wu ji geng xin ren gui'),
 'BRANCH':S('zi chou yin mao chen si wu wei shen you xu hai'),
 'STRUCTURE':S('zhengguan_ge qisha_ge zhengcai_ge piancai_ge zhengyin_ge pianyin_ge shishen_ge shangguan_ge jianlu_ge yueren_ge yuejie_ge'),
 'TG_PAIRING':S('bi_jie_duo_cai cai_guan_xiang_sheng guan_yin_xiang_sheng sha_yin_xiang_sheng shang_guan_jian_guan shang_guan_pei_yin shi_shang_sheng_cai shishen_zhi_sha xiao_shen_duo_shi'),
 'LUNAR_SIDE':S('before after'),
 'STAR_KIND':S('help test'),
 'STRUCTURE_RULE':S('jie lu main middle none own passed ren residual'),
 'CARRY_STATE':S('catalyst friction wide missing spared thin excess unrooted'),
 'VOLUME':S('absent thin present abundant dominant'),
 'CONDITION':S('Overfueled Underfueled Balanced'),
 'ELEMENT':S('wood fire earth metal water Wood Fire Earth Metal Water'),
}
ROLE=collections.defaultdict(lambda:'axis'); ROLE.update({'PERIOD_SIDE':'axis','STAR_ARRIVAL_PERIOD':'axis','TENSE':'form','ALTERNATE':'alternate','HEXAGRAM_LINE':'form','STRUCTURE_STATUS':'form','TIER':'gate, not an axis','PERIOD':'axis (the page it is written for)','LITERAL':'part','PART':'part'})
# the place the resolver gives a token: (file, family base) -> list of sets by position, None = decide by value. A trailing '*' entry repeats.
ES='ENERGY_STATE'; P='POLE'
CTX={
 ('tpl_almanac','ENERGY · day'):['FAMILY',ES,'ALTERNATE'],('tpl_almanac','ENERGY · month'):['FAMILY',ES,'ALTERNATE'],('tpl_almanac','ENERGY · year'):['FAMILY',ES,'ALTERNATE'],
 ('tpl_almanac','GOD · favours'):['GOD','PERIOD','DOMAIN','PERIOD_SIDE'],
 ('tpl_almanac','PUSH · clash'):['GATE'],('tpl_almanac','PUSH · punish'):['GATE'],('tpl_almanac','PUSH · mark'):['MARK'],('tpl_almanac','TEMPLATED · mark'):['MARK'],
 ('tpl_almanac','STAR · day'):['STAR'],('tpl_almanac','TEMPLATED · echo'):['GATE'],('tpl_almanac','TEMPLATED · favours_land'):['EVENT_KIND','GATE'],('tpl_almanac','TEMPLATED · ground'):['GROUND'],
 ('tpl_almanac','TEMPLATED · head'):['?HEAD0','?HEAD','?HEAD2'],('tpl_almanac','TEMPLATED · land'):['?LAND0','EVENT_KIND','GATE'],('tpl_almanac','TEMPLATED · pillar'):['LEAD_KIND'],('tpl_almanac','TEMPLATED · rule'):['?RULE0',P],
 ('tpl_chapters','ENERGY · chapter'):['FAMILY','GATE',P,'TENSE'],('tpl_chapters','ENERGY · chapter_domain'):['FAMILY','DOMAIN',P],('tpl_chapters','ENERGY · chapter_manual'):['FAMILY',P],
 ('tpl_chapters','ENERGY · decade'):['FAMILY',P,'TENSE','?TA','ALTERNATE'],('tpl_chapters','ENERGY · favours'):['FAMILY','LITERAL','DOMAIN',P],('tpl_chapters','ENERGY · year'):['FAMILY',ES,'ALTERNATE'],
 ('tpl_chapters','TEMPLATED · land'):['PERIOD','EVENT_KIND','GATE','?TA','ALTERNATE'],('tpl_chapters','TEMPLATED · ground'):['GROUND',P,'?TA','ALTERNATE'],
 ('tpl_depth','GOD · missing'):['GOD'],('tpl_depth','GOD · season_need'):['GOD','SHOWN'],('tpl_depth','GOD · seen'):['GOD','SEEN_KIND'],('tpl_depth','GOD · year_domain'):['GOD','DOMAIN'],
 ('tpl_depth','SEASON · reading'):['STEM','BRANCH'],('tpl_depth','STRUCTURE · reading'):['STRUCTURE'],('tpl_depth','STRUCTURE · status'):['?STRUCT','STRUCTURE_STATUS','BREAKER','BREAKER_DETAIL'],
 ('tpl_depth','TEMPLATED · bond'):['?BOND','GATE_SET','TENSE'],('tpl_depth','TEMPLATED · bridge'):['PART'],('tpl_depth','TEMPLATED · rescue'):['FAMILY_KEY','?RESCUE'],('tpl_depth','TEMPLATED · season_job'):['SEASON_JOB','SHOWN'],
 ('tpl_depth','TEMPLATED · season_need'):['LITERAL'],('tpl_depth','TEMPLATED · seat'):['LITERAL'],('tpl_depth','TEMPLATED · seen'):['LITERAL'],('tpl_depth','TEMPLATED · strongest'):['PART'],('tpl_depth','TEMPLATED · structure_rule'):['STRUCTURE_RULE'],
 ('tpl_depth','TEMPLATED · year_bond'):['EVENT_KIND','GATE'],('tpl_depth','TG_PATTERN · blueprint_line'):['TG_PAIRING'],
 ('tpl_stars','STAR · arriving'):['STAR','STAR_ARRIVAL_PERIOD','TENSE'],('tpl_stars','STAR · line'):['STAR','PART'],('tpl_stars','STAR · reading'):['STAR','GATE','TENSE'],('tpl_stars','TEMPLATED · star_void'):['?VOID0','TENSE'],
 ('tpl_year','animal'):['JIAZI','?ANIMAL','GATE'],('tpl_year','closing'):['JIAZI',P],('tpl_year','domain'):['GOD','DOMAIN'],('tpl_year','feel'):['JIAZI','FAMILY',ES],('tpl_year','makeup'):['JIAZI','FAMILY',ES],('tpl_year','mantra'):['JIAZI','FAMILY',ES],
 ('tpl_year','hex'):['?HEX','HEXAGRAM_LINE'],('tpl_year','hexname'):['HEXAGRAM'],('tpl_year','land'):['EVENT_KIND','GATE'],('tpl_year','lunar'):['LUNAR_SIDE'],('tpl_year','meet'):['MEET_KIND'],
 ('tpl_year','react'):['YEAR_REACTION','?REACTFAM','STRENGTH'],('tpl_year','seasons'):['JIAZI','FAMILY',P],('tpl_year','star'):['STAR'],('tpl_year','tease'):['TIER','JIAZI'],('tpl_year','turn'):['TURN_KIND',P],
 ('tpl_year','world'):['JIAZI','WORLD_PART'],('tpl_year','worldname'):['JIAZI'],
 ('tpl_year','title.animal'):['JIAZI'],('tpl_year','title.domain'):['DOMAIN'],('tpl_year','title.land'):['GATE'],('tpl_year','title.meet'):['MEET_KIND'],('tpl_year','title.react'):['YEAR_REACTION','?REACTFAM'],('tpl_year','title.star'):['STAR'],('tpl_year','title.world'):['WORLD_PART'],
}
def special(tag,tok):
    if tag=='?HEAD':   # head.energy.<fn>.<pole> | head.land.<kind>.<gate> | head.mark.<mark> | head.star.<star>
        for c in ('FAMILY','EVENT_KIND','MARK','STAR'):
            if tok in SETS[c]: return c
    if tag=='?HEAD0': return 'LEAD_KIND' if tok in SETS['LEAD_KIND'] else 'PART' if tok in ('energy','land') else None
    if tag=='?VOID0': return 'STAR_KIND' if tok in SETS['STAR_KIND'] else 'LITERAL' if tok=='own' else None
    if tag=='?HEAD2': return 'GATE' if tok in SETS['GATE'] else 'POLE' if tok in SETS['POLE'] else None
    if tag=='?LAND0': return 'PERIOD' if tok in SETS['PERIOD'] else 'LEAD_KIND' if tok in ('quiet','void') else None
    if tag=='?RULE0': return 'FAMILY' if tok in SETS['FAMILY'] else 'POLE' if tok=='even' else None
    if tag=='?TA': return 'ALTERNATE' if tok in SETS['ALTERNATE'] else 'TENSE' if tok in SETS['TENSE'] else None
    if tag=='?STRUCT': return 'STRUCTURE' if tok in SETS['STRUCTURE'] else 'FAMILY_KEY' if tok in SETS['FAMILY_KEY'] else None
    if tag=='?BOND': return 'BOND' if tok in SETS['BOND'] else 'LITERAL' if tok=='none_hard' else None
    if tag=='?RESCUE': return 'TENSE' if tok=='lived' else 'LITERAL' if tok=='none' else None
    if tag=='?ANIMAL': return 'EVENT_KIND' if tok in SETS['EVENT_KIND'] else 'LITERAL' if tok=='none' else None
    if tag=='?HEX': return 'HEXAGRAM' if re.fullmatch(r'\d+',tok) else 'LITERAL' if tok=='none' else None
    if tag=='?REACTFAM': return 'FAMILY_KEY' if tok in SETS['FAMILY_KEY'] else 'LITERAL' if tok=='any' else None
    return None
def classify(file,fam,pos,tok):
    base=fam[6:] if fam.startswith('lived.') else fam
    seq=CTX.get((file,base))
    if seq is None: return None
    if pos>=len(seq): return None
    tag=seq[pos]
    if tag.startswith('?'): return special(tag,tok)
    if tag in ('LITERAL','PART','BREAKER','BREAKER_DETAIL','GATE_SET'): return tag
    if tag=='JIAZI': return 'JIAZI' if len(tok)==2 and tok[0] in HS and tok[1] in EB else None
    if tag=='HEXAGRAM': return 'HEXAGRAM' if re.fullmatch(r'\d+',tok) else None
    if tag=='HEXAGRAM_LINE': return 'HEXAGRAM_LINE' if tok in '123456' else None
    return tag if tok in SETS[tag] else None
def family_grammar(file,fam,rows):
    """rows: list of token lists (after the family head, the namespace value first). Returns sets with members, and the tokens no rule took."""
    sets=collections.OrderedDict(); bad=collections.Counter(); groups=collections.OrderedDict()
    for r in rows:
        seq=[]
        for i,tok in enumerate(r):
            c=classify(file,fam,i,tok)
            if c is None: bad[tok]+=1; seq.append('?'); continue
            sets.setdefault(c,set()).add(tok); seq.append(c)
        groups.setdefault(tuple(seq),[]).append(r)
    shapes=[]
    for seq,rs in groups.items():
        per=[len({r[i] for r in rs}) for i in range(len(seq))]; cells=1
        for n in per: cells*=n
        shapes.append(dict(key_shape='.'.join(f'{c}×{n}' if n>1 else c for c,n in zip(seq,per)) or '(the family key alone)',cells=cells,written=len(rs),absent=cells-len(rs)))
    family_grammar.last_shapes=shapes
    out=[]
    for c,v in sets.items():
        d=dict(set=c,n=len(v),role=ROLE[c],members=sorted(v) if len(v)<=14 else sorted(v)[:10]+[f'… {len(v)} in all'])
        if c=='FAMILY_KEY': d.update(set='FAMILY',written_as='the family keys self, output, wealth, officer, seal (aliases of body, expression, action, order, mind, ruling 3)')
        if c=='ALTERNATE' and v=={'b'}: d.update(n=2,note='the first alternate carries no suffix, the second ends in .b')
        if c=='TENSE' and any(len(r)<max(len(x) for x in rows) for r in rows): d['note']='some keys carry no tense token: that key is the default form'
        out.append(d)
    return out,dict(bad)
def strict_class(vals):
    """a set of sub keys: the set whose members hold every value, or None."""
    vals=set(vals)
    if not vals: return None
    if all(re.fullmatch(r'[A-Z][a-z]+×[A-Z][a-z]+',v) for v in vals): return 'ELEMENT_PAIR_UNORDERED'
    if all(re.fullmatch(r'[a-z]+>[a-z]+',v) for v in vals): return 'ELEMENT_PAIR'
    order=['DOMAIN','GATE','FAMILY','TENSE','ALTERNATE','VOLUME','CONDITION','ELEMENT','GOD','STAR','EVENT_KIND','GROUND','SHOWN','STRENGTH','TIER','LEVEL_BAND','PAIR_RELATION','BRIDGE','PERIOD_SIDE','SELF_REPORT_CHAPTER','SELF_REPORT_DOMAIN']
    for c in order:
        if vals<=SETS[c]: return c
    if vals<= {'catalyst','friction','balanced'} or vals<={'grow','release','keep'} or vals<={'grow','release','even'}: return 'POLE'
    if vals<=SETS['CARRY_STATE']: return 'CARRY_STATE'
    if vals<= {v.capitalize() for v in SETS['FAMILY']}: return 'FAMILY'
    if vals<=SETS['RELATION_ALIAS'] or vals<=SETS['FAMILY_KEY']: return 'FAMILY'
    return None
ALIAS_NOTE={'RELATION':'written with the relation aliases own, feeds, tames, you_feed, you_tame','KEY':'written with the family keys self, output, wealth, officer, resource'}
def alias_of(vals):
    vals=set(vals)
    if vals<=SETS['RELATION_ALIAS']: return ALIAS_NOTE['RELATION']
    if vals<=SETS['FAMILY_KEY']: return ALIAS_NOTE['KEY']
    return None
