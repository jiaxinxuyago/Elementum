import fs from 'node:fs';
const { checkPage } = await import('/home/user/Elementum/ComparativeAnalysis/Prompts/audit/page-check.mjs');
const ST='/home/user/Elementum/Reading/Database/templates/by_axis/json/POSITION/';
const W=JSON.parse(fs.readFileSync('/home/user/Elementum/ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/rescore/batch/overlay.json','utf8')).units.reduce((a,u)=>(a[u.key]={new:u.text},a),{});
const res={};
for (const ov of [false,true]) {
  const tally={}; let pages=0, clean=0; const flag={becauseDup:0,wio:0,recReadBecause:0};
  for (const f of fs.readdirSync(ST).filter(x=>x.endsWith('.json')).sort()) {
    const seat=f.slice(0,-5); const c=JSON.parse(fs.readFileSync(ST+f,'utf8')).candidates;
    const g=(p)=>{ const k=`POSITION ${seat} · ${p}`; if (ov && W[k]) return W[k].new; const parts=p.split('.'); let o=c; for (const x of parts) o=o?.[x]; return o; };
    for (const d of Object.keys(c.domain_climb||{})) {
      const secs=[['headline',`domain_climb.${d}.headline`],['rec',`domain_climb.${d}.recognition`],['lived',`domain_climb.${d}.lived`],['teaser','teaser'],['reading','reading'],['dr',`domain_readings.${d}`],['L','turn_catalyst'],['people','relations'],['S','shadow_line'],['health','health_line']]
        .map(([h,p])=>({head:h,text:g(p)||''})).filter(s=>s.text);
      const pg={sections:secs,exempt:[]}; const r=checkPage(pg); pages++; if(!r.findings.length) clean++;
      for (const x of r.findings){ const k=x.replace(/ ×\d+.*/,'').replace(/\d+%.*/,''); tally[k]=(tally[k]||0)+1; }
      const rec=g(`domain_climb.${d}.recognition`), rd=g('reading');
      if (/(^|\. )(Because|Since)\b/.test(rec) && /(^|\. )(Because|Since)\b/.test(rd)) flag.recReadBecause++;
    }
    const n=['shadow_line','turn_catalyst','turn_friction'].filter(p=>/^(When|If|Once|Whenever|Until)\b/.test(g(p))).length; if(n>1) flag.wio++;
  }
  const top=Object.entries(tally).sort((a,b)=>b[1]-a[1]);
  res[ov?'overlay':'live']={pages,clean,flag,because:tally['joint "because"']||0,since:tally['joint "since"']||0,andyou:tally['joint "and you"']||0,youOpen:tally['"You" opens ']||0,openers:top.filter(([k])=>k.startsWith('opener')).slice(0,6),closes:top.filter(([k])=>k.startsWith('close')).slice(0,4)};
}
console.log(JSON.stringify(res,null,1));
