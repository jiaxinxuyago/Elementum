import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'EnergyJourney.jsx', [
  ("const EL_NAME = { metal: 'Metal', wood: 'Wood', fire: 'Fire', earth: 'Earth', water: 'Water' };", "const EL_NAME = Object.fromEntries(['metal', 'wood', 'fire', 'earth', 'water'].map((k) => [k, elName(k)]));"),
  ("const HAN = { metal: '金', wood: '木', fire: '火', earth: '土', water: '水' };", "const HAN = Object.fromEntries(['metal', 'wood', 'fire', 'earth', 'water'].map((k) => [k, elHan(k)]));"),
  ("const stateWord = (r, condition) => (r.isCore ? condition : condition === 'Balanced' ? 'Keep' : (r.role === 'friction' || r.coreExcess) ? 'Release' : 'Grow');", "const stateWord = (r, condition) => (r.isCore ? condition : condition === 'Balanced' ? roleWord('keep') : (r.role === 'friction' || r.coreExcess) ? roleWord('release') : roleWord('grow'));"),
  ("const word = k === 'fric' ? `Release${it ? ' it' : ''}` : k === 'cat' ? `Grow${it ? ' it' : ''}` : r.isCore ? condition : 'Keep';", "const word = k === 'fric' ? roleWord('release', it) : k === 'cat' ? roleWord('grow', it) : r.isCore ? condition : roleWord('keep');"),
  ('<p className="ej-nfn">{s.elName} is your {s.fnLabel} energy.</p>', '<p className="ej-nfn">{relationParts(s.elName, s.fnLabel)} energy.</p>'),
  ("const ALL = ['Wealth', 'Family', 'Career', 'Social', 'Health', 'Love', 'Mind', 'Growth'];", "const ALL = ['Wealth', 'Family', 'Career', 'Social', 'Health', 'Love', 'Mind', 'Growth'].map(domainName);"),
  ("aria-label={`${s.elName} is your ${s.fnLabel}. Read what it means in you`}", "aria-label={`${relationText(s.elName, s.fnLabel)}. Read what it means in you`}"),
  ('<b className="ej-tfn">{s.elName} is your {s.fnLabel}.</b>', '<b className="ej-tfn">{relationParts(s.elName, s.fnLabel)}.</b>'),
  ("<ThreadEnds at={at} ends={['Release', 'Grow']} />", "<ThreadEnds at={at} ends={[roleWord('release'), roleWord('grow')]} />"),
  ("className={`el-fnicon ${friction ? 'friction' : 'catalyst'}`} />{s.elName} is your {s.fnLabel}.</>}", "className={`el-fnicon ${friction ? 'friction' : 'catalyst'}`} />{relationParts(s.elName, s.fnLabel)}.</>}"),
  ('<span className="el-chardir-lab">Release</span><span className="el-chardir-track"><i /></span><span className="el-chardir-lab">Grow</span>', '<span className="el-chardir-lab">{roleWord(\'release\')}</span><span className="el-chardir-track"><i /></span><span className="el-chardir-lab">{roleWord(\'grow\')}</span>'),
], imports_line="import { elName, elHan, domainName, roleWord, relationParts, relationText } from './journeyWords.js';")
