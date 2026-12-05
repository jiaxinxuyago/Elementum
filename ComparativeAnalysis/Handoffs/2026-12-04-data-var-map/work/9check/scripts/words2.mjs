import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const AX=path.join(ROOT,'Reading/Database/templates/by_axis/json')
const tpl=[], station=[]; const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); if(e.isDirectory()) walk(p); else if(e.name.endsWith('.template.json')) tpl.push(p); else if(e.name.endsWith('.json')) station.push(p)}}; walk(AX)
const strings=(o,out=[],keyPath='')=>{if(typeof o==='string') out.push([keyPath,o]); else if(Array.isArray(o)) o.forEach((x,i)=>strings(x,out,keyPath+'['+i+']')); else if(o&&typeof o==='object') for(const [k,v] of Object.entries(o)) strings(v,out,keyPath+'.'+k); return out}
const toks=(s)=>s.toLowerCase().split(/\s+/).map(w=>w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')).filter(Boolean)
const N=4
const sh=new Map() // shingle -> source
const exact=new Map()
let nStation=0
for(const f of station){let j; try{j=JSON.parse(fs.readFileSync(f,'utf8'))}catch{continue}
 for(const [k,s] of strings(j)){ if(s.length<12) continue; nStation++; if(s.length>=20) exact.set(s.trim(),path.relative(AX,f)+k); const t=toks(s); for(let i=0;i+N<=t.length;i++){sh.set(t.slice(i,i+N).join(' '),path.relative(AX,f)+k)} }}
// code strings: every quoted string literal in src with >= 5 words
const SRC=path.join(ROOT,'Elementum_App/src'); const codeSh=new Map()
const walk2=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); if(e.isDirectory()) walk2(p); else if(/\.(js|jsx)$/.test(e.name)){const src=fs.readFileSync(p,'utf8'); for(const m of src.matchAll(/'((?:[^'\\\n]|\\.){24,})'|"((?:[^"\\\n]|\\.){24,})"|`((?:[^`\\]|\\.){24,})`/g)){const s=m[1]||m[2]||m[3]; const t=toks(s); for(let i=0;i+7<=t.length;i++) codeSh.set(t.slice(i,i+7).join(' '),path.relative(SRC,p))}}}}; walk2(SRC)
console.log('station files',station.length,'station strings',nStation,'station shingles',sh.size,'code 7-shingles',codeSh.size,'templates',tpl.length)
let hits=0, chits=0, seen=new Set(), maxLen=0, longest=''; const lens={}
for(const f of tpl){const j=JSON.parse(fs.readFileSync(f,'utf8'))
 for(const [k,s] of strings(j)){ if(s.length>maxLen&&k.startsWith('.slots')){maxLen=s.length;longest=path.relative(AX,f)+k+': '+s}
  if(k.startsWith('.slots')){const kk=k.replace(/\[\d+\]/,'[]'); lens[kk]=Math.max(lens[kk]||0,s.length)}
  const t=toks(s); const hit=[]; for(let i=0;i+N<=t.length;i++){const g=t.slice(i,i+N).join(' '); if(sh.has(g)) hit.push([g,sh.get(g)])}
  if(hit.length){const sig=k.replace(/\[\d+\]/g,'[]')+'|'+hit[0][0]; if(!seen.has(sig)){seen.add(sig); hits++; if(hits<=60) console.log('STATION', path.relative(AX,f), k, '::', hit.length,'shingles e.g.', JSON.stringify(hit[0][0]), 'from', hit[0][1])}}
  const ch=[]; for(let i=0;i+7<=t.length;i++){const g=t.slice(i,i+7).join(' '); if(codeSh.has(g)) ch.push([g,codeSh.get(g)])}
  if(ch.length){const sig='C'+k.replace(/\[\d+\]/g,'[]')+'|'+ch[0][0]; if(!seen.has(sig)){seen.add(sig); chits++; if(chits<=40) console.log('CODE', path.relative(AX,f), k, '::', JSON.stringify(ch[0][0]), 'from', ch[0][1])}}
 }}
console.log('distinct station hits',hits,'distinct code hits',chits); console.log('max length of a string by slot field:',lens); console.log('longest slot string:',longest.slice(0,400))
