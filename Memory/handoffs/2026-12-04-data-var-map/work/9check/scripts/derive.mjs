// Independent re-derivation of member lists from the station's keys and the engine tables.
import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const AXJ=path.join(ROOT,'Reading/Database/templates/by_axis/json'); const SRC=path.join(ROOT,'Elementum_App/src')
const axes=JSON.parse(fs.readFileSync(path.join(ROOT,'Reading/Database/datamap/axes.json'),'utf8')).axes; const AX=Object.fromEntries(axes.map(a=>[a.id,a]))
const J=(f)=>JSON.parse(fs.readFileSync(path.join(AXJ,f),'utf8'))
const files=(d)=>fs.readdirSync(path.join(AXJ,d)).filter(f=>f.endsWith('.json')&&!f.endsWith('.template.json'))
const cmp=(id,mine,note='')=>{const have=AX[id].members.map(String); const a=new Set(have), b=new Set(mine); const onlyMap=have.filter(x=>!b.has(x)), onlyMine=[...b].filter(x=>!a.has(x));
 console.log(`${id.padEnd(30)} map ${have.length} (distinct ${a.size}) mine ${b.size}  only in map: ${onlyMap.length?onlyMap.slice(0,12).join(', '):'-'}  only mine: ${onlyMine.length?onlyMine.slice(0,12).join(', '):'-'} ${note}`)}
const STEMS='甲乙丙丁戊己庚辛壬癸'.split(''), BR='子丑寅卯辰巳午未申酉戌亥'.split('')
const stemPy={jia:'甲',yi:'乙',bing:'丙',ding:'丁',wu:'戊',ji:'己',geng:'庚',xin:'辛',ren:'壬',gui:'癸'}, brPy={zi:'子',chou:'丑',yin:'寅',mao:'卯',chen:'辰',si:'巳',wu:'午',wei:'未',shen:'申',you:'酉',xu:'戌',hai:'亥'}
// 1 STEM_MONTH: (a) station tpl_depth SEASON keys  (b) engine SEASON_TABLE
const depth=J('TEMPLATED/tpl_depth.json').candidates.units
{const st=Object.keys(depth).map(k=>/^SEASON (\w+)\.(\w+) · reading$/.exec(k)).filter(Boolean).map(m=>`${stemPy[m[1]]}_${brPy[m[2]]}`); cmp('STEM_MONTH',st,'[station tpl_depth SEASON keys]')
 const {SEASON_TABLE}=await import(path.join(SRC,'engine/depth/seasonTable.js')); const en=Object.entries(SEASON_TABLE).flatMap(([s,r])=>Object.keys(r).map(b=>`${s}_${b}`)); cmp('STEM_MONTH',en,'[engine SEASON_TABLE]')
 const prod=STEMS.flatMap(s=>BR.map(b=>`${s}_${b}`)); cmp('STEM_MONTH',prod,'[10 x 12]'); console.log('   order equals 10x12 product order:',JSON.stringify(prod)===JSON.stringify(AX.STEM_MONTH.members))}
// 2 GOD_POSITION_DOMAIN and GOD_POSITION: station POSITION files
{const gp=[], gpd=[]; for(const f of files('POSITION')){const j=J('POSITION/'+f); const seat=f.replace(/\.json$/,''); gp.push(seat); for(const d of Object.keys(j.candidates.domain_readings||{})) { const v=j.candidates.domain_readings[d]; if(v!==''&&v!=null) gpd.push(`${seat}_${d}`)} }
 cmp('GOD_POSITION',gp,'[station POSITION file names]'); cmp('GOD_POSITION_DOMAIN',gpd,'[station POSITION domain_readings keys]')
 // each cell: is the domain one the god rules (RULING) and is `domains` field consistent
 const alm=await import(path.join(SRC,'engine/almanac/index.js')); const RUL=alm.RULING; const GID=alm.GOD_ID||{}; const inv=Object.fromEntries(Object.entries(GID).map(([k,v])=>[v,k]))
 let odd=[]; for(const m of AX.GOD_POSITION_DOMAIN.members){const [g,gate,kind,d]=m.split('_'); const zh=inv[g]||Object.keys(RUL).find(z=>GID[z]===g); const rules=RUL[zh]; if(!rules) {odd.push('nogod:'+m);continue} if(!rules.includes(d)&&d!=='Love') odd.push(m)}
 console.log('   cells whose domain is not ruled by the god (Love aside):',odd.length,odd.slice(0,10).join(', ')); const love=AX.GOD_POSITION_DOMAIN.members.filter(m=>m.endsWith('_Love')); console.log('   Love cells:',love.length, [...new Set(love.map(m=>m.split('_').slice(1,3).join('_')))].join(','))
 const g=Object.entries(RUL).flatMap(([z,l])=>l.map(d=>`${z}.${d}`)); cmp('GOD_DOMAIN',g,'[engine RULING]')}
// 3 ELEMENT_PAIR_CARRY_STATE: station ELEMENT_PAIR files, carry and carry_yin keys
{const out=[], withYin=[]; for(const f of files('ELEMENT_PAIR')){const j=J('ELEMENT_PAIR/'+f); const pair=f.replace(/\.json$/,''); for(const s of Object.keys(j.candidates.carry||{})) if(s!=='catalyst'&&s!=='friction') out.push(`${pair}_${s}`); for(const s of Object.keys(j.candidates.carry_yin||{})) if(s!=='catalyst'&&s!=='friction') withYin.push(`${pair}_${s}`)}
 cmp('ELEMENT_PAIR_CARRY_STATE',out,'[station ELEMENT_PAIR carry keys, less catalyst and friction]'); console.log('   carry_yin states not in carry:',withYin.filter(x=>!out.includes(x)).join(',')||'-');
 const all=[]; for(const f of files('ELEMENT_PAIR')){const j=J('ELEMENT_PAIR/'+f); for(const s of Object.keys(j.candidates.carry||{})) all.push(s)}; const c={}; for(const s of all)c[s]=(c[s]||0)+1; console.log('   carry state counts over 25 pairs:',JSON.stringify(c))}
// 4 TG_PAIRING_DOMAIN: station TG_PATTERN files
{const out=[]; for(const f of files('TG_PATTERN')){const j=J('TG_PATTERN/'+f); const k=f.replace(/\.json$/,''); const t=j.candidates.targets||j.targets||j.candidates.domains; if(!t){console.log('   no targets in',f,Object.keys(j.candidates).join(','));continue} for(const d of (Array.isArray(t)?t:Object.keys(t))) out.push(`${k}_${d}`)} cmp('TG_PAIRING_DOMAIN',out,'[station TG_PATTERN targets]')}
// 5 STAR_GATE: station tpl_stars
{const u=J('TEMPLATED/tpl_stars.json').candidates.units; const out=[...new Set(Object.keys(u).map(k=>/^STAR (\S+) · reading\.([^.]+)/.exec(k)).filter(Boolean).map(m=>`${m[1]}_${m[2]}`))]; cmp('STAR_GATE',out,'[station tpl_stars STAR reading keys]')
 const by={}; for(const m of AX.STAR_GATE.members){const [s,g]=m.split('_'); (by[s] ||= []).push(g)} console.log('   stars with fewer than 4 gates:',Object.entries(by).filter(([s,g])=>g.length<4).map(([s,g])=>s+':'+g.join('/')).join('  '))}
// 6 DOMAIN_GATE: station tpl_domains gaps
{const d=J('TEMPLATED/tpl_domains.json').candidates; console.log('   tpl_domains candidates keys:',Object.keys(d).join(',')); const gaps=d.gaps||d.gap; if(gaps){const out=Object.entries(gaps).flatMap(([a,r])=>Object.keys(r).map(g=>`${a}_${g}`)); cmp('DOMAIN_GATE',out,'[station tpl_domains gaps]')}}
// 7 BOND_GATE_SET: station tpl_depth bond keys
{const out=[...new Set(Object.keys(depth).map(k=>/ · bond\.([^.]+)\.([^.]+)/.exec(k)).filter(Boolean).filter(m=>m[1]!=='none_hard').map(m=>`${m[1]}_${m[2]}`))]; cmp('BOND_GATE_SET',out,'[station tpl_depth bond keys]')
 const by={}; for(const m of AX.BOND_GATE_SET.members){const i=m.indexOf('_'); (by[m.slice(0,i)] ||= []).push(m.slice(i+1))} for(const [b,l] of Object.entries(by)) console.log('   ',b,l.length,l.join(' '))}
// 8 YEAR_REACTION_FAMILY(_STRENGTH): station tpl_year react keys, and engine TABLE
{const u=J('TEMPLATED/tpl_year.json').candidates.units; const k3=[...new Set(Object.keys(u).map(k=>/^react\.([^.]+\.[^.]+\.[^.]+)$/.exec(k)).filter(Boolean).map(m=>m[1]))]; const k2=[...new Set(Object.keys(u).map(k=>/^react\.([^.]+\.[^.]+)/.exec(k)).filter(Boolean).map(m=>m[1]))]
 cmp('YEAR_REACTION_FAMILY',k2,'[station tpl_year react keys]'); cmp('YEAR_REACTION_FAMILY_STRENGTH',k3,'[station tpl_year react keys, all 44 written]')}
// 9 ELEMENT_PAIR_OTHER, CONDITION_FAMILY, LANDING simple products
{const E=AX.ELEMENT.members; cmp('ELEMENT_PAIR_OTHER',E.flatMap(a=>E.filter(b=>b!==a).map(b=>`${a}_${b}`)),'[5 x 5 less same]'); cmp('CONDITION_FAMILY',AX.CONDITION.members.flatMap(c=>AX.FAMILY.members.filter(f=>f!=='body').map(f=>`${c}_${f}`)),'[3 x 4 non-core functions]')
 cmp('ELEMENT_GOD',fs.readdirSync(path.join(AXJ,'ELEMENT_GOD')).filter(f=>f.endsWith('.json')&&!f.endsWith('.template.json')).map(f=>f.replace(/\.json$/,'')),'[station ELEMENT_GOD file names]')
 cmp('STEM_ELEMENT',fs.readdirSync(path.join(ROOT,'Elementum_App/public/concept-arts/pairs')).map(f=>/^strip_([a-z]+)_([a-z]+)\.png$/.exec(f)).filter(Boolean).map(m=>`${m[1]}_${m[2]}`),'[picture files]')}
