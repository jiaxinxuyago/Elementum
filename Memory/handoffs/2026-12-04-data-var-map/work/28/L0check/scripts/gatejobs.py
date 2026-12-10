# read only: the finished jobs of the gate's A walks (scratchpad/W1/gate), walked with the final tool of part 6
import json,collections,os,glob
S='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad'
for p in sorted(glob.glob(f'{S}/W1/gate/A_*/jobs/*.json')):
    j=json.load(open(p)); r=j['record']; sc=j['screens']; info=j['info']
    print('==',p.replace(S+'/',''),'| tool',r.get('tool_sha1','')[:12],'logic',r['logic'],'dist',r['dist'][:12],'routes',len(r['routes']),'cap',r['max_states'],'taken',r.get('taken'))
    by=collections.Counter(x['root'] for x in sc.values()); print('   screens',len(sc),'| scripted starts:',{k:by.get(k,0) for k in ('compat-reveal','dm-change-note','upgrade-welcome')})
    print('   not opened:',{k:v['not_opened'] for k,v in info.items() if v.get('not_opened')},'| absent on this build:',[k for k,v in info.items() if v.get('absent')],'| stopped:',{k:v['stopped'] for k,v in info.items() if v.get('stopped')})
    u={k.split('|')[2]:v['untried'] for k,v in info.items() if v.get('untried')}; print('   untried at the cap:',u,'sum',sum(u.values()))
    nv=sorted(set(n for v in info.values() for n in v.get('never',[]))); print('   never tapped:',len(nv),nv)
    pages=set(q for x in sc.values() for q in x.get('pages',[])); print('   compat pages met:',sorted(q for q in pages if q.startswith('compat')))
    for k,x in sc.items():
        if x['root'] in ('dm-change-note','upgrade-welcome'):
            t=x.get('text',''); i=max(t.find('Your Day Master is now'),t.find('Welcome back')); print('   ',k,'|',json.dumps(t[max(0,i):i+60],ensure_ascii=False),'...',json.dumps(t[t.find('Your chart read'):t.find('Your chart read')+34],ensure_ascii=False) if 'Your chart read' in t else '')
    lab=collections.Counter(l for x in sc.values() for l in (x.get('labels') or '').split('\n') if l.startswith(('placeholder=','value=')))
    print('   placeholders and values read:',dict(lab)); print('   waits that ran out, marked on their screens:',sum(1 for x in sc.values() if x.get('wait_ran_out')))
