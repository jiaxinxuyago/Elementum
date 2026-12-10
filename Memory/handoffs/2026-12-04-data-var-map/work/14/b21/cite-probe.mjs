import fs from 'node:fs'
import path from 'node:path'
const WT = process.argv[2]
const APP = path.join(WT, 'Elementum_App')
const D = path.join(WT, 'Reading/Database/datamap')
const src = ['axes.json','variables.json','pages.json','obsolete.json'].map(f=>fs.readFileSync(path.join(D,f),'utf8'))
const byRel=new Map(), byBase=new Map()
const walk=(dir,rel)=>{for(const d of fs.readdirSync(dir,{withFileTypes:true})){if(d.name==='node_modules'||d.name==='dist'||d.name.startsWith('.'))continue;const p=path.join(dir,d.name),r=rel?`${rel}/${d.name}`:d.name;if(d.isDirectory())walk(p,r);else if(/\.(jsx?|mjs|css)$/.test(d.name)){byRel.set(r,p);(byBase.get(d.name)||byBase.set(d.name,[]).get(d.name)).push(r)}}}
for(const t of ['src','tools','workers','functions']) if(fs.existsSync(path.join(APP,t))) walk(path.join(APP,t),t)
const resolve=(c)=>{const clean=c.replace(/^Elementum_App\//,'');for(const t of [clean,`src/${clean}`,`src/components/${clean}`,`src/engine/${clean}`,`src/content/${clean}`]) if(byRel.has(t)) return [t];const e=[...byRel.keys()].filter(r=>r.endsWith('/'+clean));if(e.length)return e;return byBase.get(clean.split('/').pop())||[]}
const RE1=/((?:[\w.-]+\/)*[\w.-]+\.(?:jsx|mjs|js|css))`?:(\d+)(?:(?: to |-)(\d+))?`?\s+`?([A-Za-z_$][\w$]*)/g
const RE2=/`?([A-Za-z_$][\w$]*)`?\s*\(((?:[\w.-]+\/)*[\w.-]+\.(?:jsx|mjs|js|css))`?:(\d+)(?:(?: to |-)(\d+))?/g
const RE = process.argv[4]==="2" ? RE2 : RE1
const looksCode=(n)=>/[a-z][A-Z]/.test(n)||n.includes('_')||/^[A-Z][A-Z0-9]{2,}$/.test(n)
let n=0,ok=0,bad=[]
const W=Number(process.argv[3]||0)
for (const s of src) { const text = JSON.parse(JSON.stringify(s)); for (let m of s.matchAll(RE)) { if (RE===RE2) m=[m[0],m[2],m[3],m[4],m[1]]; const name=m[4]; if(!looksCode(name)) continue; const f=resolve(m[1]); if(f.length!==1) continue; n++; const lines=fs.readFileSync(byRel.get(f[0]),'utf8').split('\n'); const a=Number(m[2]), b=Number(m[3]||m[2]); const has=(i)=>lines[i-1]!=null&&lines[i-1].includes(name); let hit=false; for(let i=a-W;i<=b+W;i++) if(has(i)) hit=true; if(hit) ok++; else { const at=lines.map((l,i)=>l.includes(name)?i+1:0).filter(Boolean); bad.push(`${m[1]}:${m[2]}${m[3]?'-'+m[3]:''} ${name} -> now ${at.slice(0,4).join(',')||'nowhere'}`) } } }
console.log('checked',n,'hold',ok,'not',bad.length); console.log(bad.join('\n'))
