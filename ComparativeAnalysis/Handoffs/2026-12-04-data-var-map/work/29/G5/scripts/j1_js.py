import sys, re; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
p = J + 'JourneyStage.jsx'; s = open(p, encoding='utf8').read()
pairs = []
# DEPTH_WORDS: each body is read from code.journeyData.words_sheet (checked equal to the station before the switch)
for k in ['seat', 'gate', 'decade', 'star']:
    m = re.search(r"(  %s: \{ label: '[A-Za-z]+', tint: 't-core', pill: 'core', icon: null, body: )('[^\n]*') \},\n" % k, s)
    pairs.append((m.group(1) + m.group(2) + ' },\n', m.group(1) + f"frame('code.journeyData.words_sheet', '{k}')" + ' },\n'))
pairs += [
  ('<span className="role-pill fric"><Use id="ar-down" />Release</span>\n        : s.roleKind', '<span className="role-pill fric"><Use id="ar-down" />{roleWord(\'release\')}</span>\n        : s.roleKind'),
  ('? <span className="role-pill cat"><Use id="ar-up" />Grow</span>', '? <span className="role-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>'),
  ('<span className="serifline el-artclaim">{s.elName} is your {s.fnLabel}.</span>', '<span className="serifline el-artclaim">{relationParts(s.elName, s.fnLabel)}.</span>'),
  ("domains: v5Top.length === 2 && v5Top[0].seats.length === v5Top[1].seats.length ? `${v5Top[0].domain} and ${v5Top[1].domain} carry the most weight in your life` : `${v5Top[0]?.domain} carries the most weight in your life`,",
   "domains: (v5Top.length === 2 && v5Top[0].seats.length === v5Top[1].seats.length ? frame('code.DomainsViews.claim', 'pair', { first: `${v5Top[0].domain}`, second: `${v5Top[1].domain}` }) : frame('code.DomainsViews.claim', 'single', { domain: `${v5Top[0]?.domain}` })).replace(/\\.$/, ''),"),
  ("chapters: `You are in your ${depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name.replace(/^The /, '') || ''}`,",
   "chapters: frame('code.JourneyStage.v5Next', '-', { chapter: `${depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name.replace(/^The /, '') || ''}` }),"),
  ('<span className="idg-t"><b>{m.core.name}</b> is your <b>{fnNoun(m.core)}</b> · it runs', '<span className="idg-t">{relationParts(<b>{m.core.name}</b>, <b>{fnNoun(m.core)}</b>)} · it runs'),
  ('<span className="ik-is">is your</span>', '<span className="ik-is">{relationIs()}</span>', 2),
  ('<button className="role-pill cat" onClick={() => setFnOpen(\'cat\')}><Use id="ar-up" />Grow</button>', '<button className="role-pill cat" onClick={() => setFnOpen(\'cat\')}><Use id="ar-up" />{roleWord(\'grow\')}</button>'),
  ('<button className="role-pill fric" onClick={() => setFnOpen(\'fric\')}><Use id="ar-down" />Release</button>', '<button className="role-pill fric" onClick={() => setFnOpen(\'fric\')}><Use id="ar-down" />{roleWord(\'release\')}</button>'),
  ("? 'friction' : 'catalyst'}`} />{elScreen.elName} is your {elScreen.fnLabel}.</span>", "? 'friction' : 'catalyst'}`} />{relationParts(elScreen.elName, elScreen.fnLabel)}.</span>", 2),
  ('title={`${elScreen.elName} is your ${elScreen.fnLabel}`}', 'title={relationText(elScreen.elName, elScreen.fnLabel)}'),
  ('<span className="el-chardir-lab">Release</span>', '<span className="el-chardir-lab">{roleWord(\'release\')}</span>'),
  ('<span className="el-chardir-lab">Grow</span>', '<span className="el-chardir-lab">{roleWord(\'grow\')}</span>'),
  ("<span className=\"bl el-back\">{(domFrom === 'element' || domFrom === 'elsec') && elScreen ? `${elScreen.name} · ` : 'YOUR DOMAINS · '}{domView.domain.toUpperCase()}</span>",
   "<span className=\"bl el-back\">{domainBack((domFrom === 'element' || domFrom === 'elsec') && elScreen ? `${elScreen.name} · ` : null, domView.domain)}</span>"),
  ("<span className=\"bl el-back\">{domFrom === 'element' && elScreen ? `${elScreen.name} · ` : 'YOUR DOMAINS · '}{domPage.domain.toUpperCase()}</span>",
   "<span className=\"bl el-back\">{domainBack(domFrom === 'element' && elScreen ? `${elScreen.name} · ` : null, domPage.domain)}</span>"),
  ('<span className="wp-ey">{kwOpen.elName} is your {kwOpen.fnLabel}</span>', '<span className="wp-ey">{relationParts(kwOpen.elName, kwOpen.fnLabel)}</span>'),
  ('<span className="role-pill fric sn-gpill"><UseX id="ar-down" />Release</span>', '<span className="role-pill fric sn-gpill"><UseX id="ar-down" />{roleWord(\'release\')}</span>'),
  ('<span className="role-pill cat sn-gpill"><UseX id="ar-up" />Grow</span>', '<span className="role-pill cat sn-gpill"><UseX id="ar-up" />{roleWord(\'grow\')}</span>'),
  ("<span className=\"sn-gl\">{merged ? 'Keep' : 'Your five energies'}</span>", "<span className=\"sn-gl\">{merged ? roleWord('keep') : 'Your five energies'}</span>"),
  ('<span className="sc-pill cat"><Use id="ar-up" />Grow</span>', '<span className="sc-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>'),
  ('<span className="sc-pill fric"><Use id="ar-down" />Release</span>', '<span className="sc-pill fric"><Use id="ar-down" />{roleWord(\'release\')}</span>'),
]
apply(p, pairs, imports_line="import { roleWord, relationParts, relationText, relationIs, frame, domainBack } from './journeyWords.js';")
