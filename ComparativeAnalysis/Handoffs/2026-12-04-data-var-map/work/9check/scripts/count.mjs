import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const AX=path.join(ROOT,'Reading/Database/templates/by_axis/json')
const files=[]; const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); e.isDirectory()?walk(p):e.name.endsWith('.template.json')&&files.push(p)}}; walk(AX)
const vars=JSON.parse(fs.readFileSync(path.join(ROOT,'Reading/Database/datamap/variables.json'),'utf8'))
const V=new Map((vars.variables||vars).map(v=>[v.id,v]))
const tot={templates:0,slots:0,pointer:0,computed:0,empty:0,unreachable:0,filled:0}; const perVar={}; const states={}; const kinds={}
const folders=new Set(); let headerMismatch=[]
for(const f of files){const t=JSON.parse(fs.readFileSync(f,'utf8')); tot.templates++; folders.add(path.dirname(f))
 const c={slots:0,pointer:0,computed:0,empty:0,unreachable:0}
 for(const s of t.slots){const w=Number.isInteger(s.cells)?s.cells:1; c.slots+=w; c[s.state]+=w; states[s.state]=(states[s.state]||0)+1; if(s.at) kinds[s.state+':'+s.at.kind]=(kinds[s.state+':'+s.at.kind]||0)+1; if(s.state==='empty'&&s.value!=='') tot.filled++}
 for(const k of Object.keys(c)) tot[k]+=c[k]
 perVar[t.$template]={...c,file:path.relative(AX,f),mode:t.slots_listed}
 const sc=t.slot_count; if(sc.slots!==c.slots||sc.pointer!==c.pointer||sc.computed!==c.computed||sc.to_write!==c.empty||sc.unreachable!==c.unreachable) headerMismatch.push(f)
 if(!V.has(t.$template)) console.log('template with no variable',f)
}
for(const id of V.keys()) if(!perVar[id]) console.log('variable with no template',id)
console.log(tot,'folders',folders.size,'rows by state',states,kinds,'header slot_count mismatches',headerMismatch.length)
// to write vs the map
let mapMissing=0, diff=[]
for(const [id,v] of V){const computed=v.type==='metric'||v.type==='derived'; const miss=computed?0:Math.max(0,(v.units||0)-(v.written||0)); 
 const e=perVar[id]?.empty??0; if(!v.per){mapMissing+=miss; if(miss!==e) diff.push([id,'map',miss,'tpl',e])} else { if(e||miss) diff.push([id,'PER map units-written',v.units-v.written,'tpl',e,'per_count',v.per_count,'per_written',v.per_written, 'signs',(v.per_signs_written||[]).length]) } }
console.log('map missing over non-per variables',mapMissing); console.log('variables where empty != units-written:'); for(const d of diff) console.log('  ',d.join(' '))
fs.writeFileSync(process.argv[3],JSON.stringify(perVar,null,1))
