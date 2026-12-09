# the checker's mutations of the part 6 tool: each puts one fault back, the self test must go red
import subprocess,sys,os
app=sys.argv[1]; src=open(app+'/tools/qa-words-same.mjs',encoding='utf8').read()
M=[
 ('mA the control holds the screen, B need not read what it reads', "textDiff0.filter((k) => k in C && words(B, k) === words(C, k))", "textDiff0.filter((k) => k in C)"),
 ('mB a screen the control lacks is noise', "textDiff0.filter((k) => k in C && words(B, k) === words(C, k))", "textDiff0.filter((k) => !(k in C) || words(B, k) === words(C, k))"),
 ('mC a route asked for and not walked is no fault', "if (!n[`${c}|${t}|${r}`] && !absent.has(r)) out.push(", "if (false) out.push("),
 ('mD a kept job of another dist is read back', "if (r.dist !== want.dist) return", "if (false) return"),
 ('mE two runs with nothing in common pass', "if (!both.length) fails.push(", "if (false) fails.push("),
 ('mE2 a run with no screen is no fault', "if (!Object.keys(screens).length) out.push('the run holds no screen');", ""),
 ('mF sizes: a file not found is no failure', "if (lost.size) fails.push(", "if (false) fails.push("),
 ('mF2 sizes: an empty start-up load is no failure', "if (!eager.size) fails.push(", "if (false) fails.push("),
 ('mG runs of different capture logic pass', "else if (new Set(logics).size > 1) fails.push(", "else if (false) fails.push("),
 ('mH a screen only in B is noise whenever the control holds it', "onlyB0.filter((k) => k in C && words(B, k) === words(C, k))", "onlyB0.filter((k) => true)"),
 ('mI a kept job of other routes is read back', "if (JSON.stringify(r.routes) !== JSON.stringify(want.routes)) return", "if (false) return"),
 ('mJ a walk that stopped is no fault', "for (const s of meta.stopped || []) out.push(", "for (const s of []) out.push("),
 ('mK a kept job with no record is read back', "if (!r) return 'it holds no record", "if (false) return 'it holds no record"),
 ('mL a kept job of another capture logic is read back', "if (r.logic !== want.logic) return", "if (false) return"),
 ('mM a screen only in A is noise whatever the control holds', "onlyA0.filter((k) => !(k in C))", "onlyA0.filter((k) => true)"),
 ('mN the never list is the old one (substring, first 60 characters)', "const never = (full) => /[$¥€£]/.test(full) || (full.length <= 60 && NEVER.test(full));", "const never = (full) => /sign ?out|send|reset|forget/i.test(full.slice(0, 60));"),
 ('mO placeholders and values are not read', "for (const a of ['aria-label', 'alt', 'title', 'placeholder'])", "for (const a of ['aria-label', 'alt', 'title'])"),
 ('mP sessionStorage is not cleared', "localStorage.clear(); sessionStorage.clear();", "localStorage.clear();"),
 ('mQ a job with a stopped route: capture exit code not set', "if (faults.length) { console.log('✗ the capture is not sound.", "if (false) { console.log('✗ the capture is not sound."),
]
mut=app+'/tools/qa-words-same.mut.mjs'
for name,a,b in M:
    if src.count(a)!=1: print('?? not applied (%d places): %s'%(src.count(a),name)); continue
    open(mut,'w',encoding='utf8').write(src.replace(a,b))
    r=subprocess.run(['node','tools/qa-words-same.selftest.mjs'],cwd=app,env={**os.environ,'QWS_TOOL':mut},capture_output=True,text=True)
    red=[l.strip()[2:70] for l in r.stdout.split('\n') if l.startswith('  ✗')]
    print('%s -> self test exit %d, %d red%s'%(name,r.returncode,len(red),(': '+' | '.join(red)) if red else '  <-- NO TEST HOLDS THIS'))
os.remove(mut)
