# the checker's mutations of readingContentCore.js and of the early slice (in the checker's own checkout, restored after)
import subprocess,sys
app=sys.argv[1]; p=app+'/src/content/readingContentCore.js'; src=open(p,encoding='utf8').read()
ep=app+'/src/content/reading-content.eager.json'; esrc=open(ep,encoding='utf8').read()
def run():
    r=subprocess.run(['node','tools/qa-reading-content.mjs'],cwd=app,capture_output=True,text=True)
    red=[l[2:92] for l in r.stdout.split('\n') if l.startswith('✗ ') and 'qa-reading-content:' not in l]
    return r.returncode,red
M=[
 ('a miss falls back to the first member', "if (typeof words !== 'string') {", "if (typeof words !== 'string' && m && Object.keys(m).length) { const k = Object.keys(m)[0]; const f0 = m[k][form] || Object.values(m[k])[0]; return Object.values(f0)[0]; }\n      if (typeof words !== 'string') {"),
 ('a miss is not reported', "if (onMiss && missing === undefined && !optional) onMiss(", "if (false) onMiss("),
 ('a miss is reported though the caller passed optional', "if (onMiss && missing === undefined && !optional) onMiss(", "if (onMiss && missing === undefined) onMiss("),
 ('a miss is reported though the caller passed missing', "if (onMiss && missing === undefined && !optional) onMiss(", "if (onMiss && !optional) onMiss("),
 ('a miss gives an empty string', "onMiss({ variable, member, form, alternate, sign });\n        return null;", "onMiss({ variable, member, form, alternate, sign });\n        return '';"),
 ('the alternate is ignored', "own(m[member][form], alternate) ? m[member][form][alternate] : undefined", "own(m[member], form) ? Object.values(m[member][form])[0] : undefined"),
 ('the sign is ignored', "const m = ofSign(variable, sign);", "const m = ofSign(variable, has(variable) ? Object.keys(vars[variable])[0] : sign);"),
 ('nothing is frozen', "const vars = freeze(data.variables);", "const vars = data.variables;"),
 ('members() shows members out of reach', "return Object.keys(m).filter((x) => outOfReach || !Object.entries", "return Object.keys(m).filter((x) => true || !Object.entries"),
 ('isOutOfReach() is always false', "Boolean(off.get(variable)?.has(JSON.stringify([sign, member, form, alternate])))", "false"),
 ('a token with no value becomes nothing', "missing === 'empty' ? '' : token", "''"),
 ('own keys not asked: a key of Object.prototype is read', "const own = (o, k) => o != null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);", "const own = (o, k) => o != null && typeof o === 'object' && k in o;"),
]
try:
    for name,a,b in M:
        if src.count(a)!=1: print('?? not applied (%d): %s'%(src.count(a),name)); continue
        open(p,'w',encoding='utf8').write(src.replace(a,b)); rc,red=run()
        print('%s -> exit %d, %d red%s'%(name,rc,len(red),(': '+red[0]) if red else '  <-- NO CHECK HOLDS THIS'))
finally:
    open(p,'w',encoding='utf8').write(src)
try:
    open(ep,'w',encoding='utf8').write(esrc.replace('"The Oak"','"The Elm"',1)); rc,red=run()
    print('one name changed in the early slice -> exit %d, %d red%s'%(rc,len(red),(': '+red[0]) if red else '  <-- NO CHECK HOLDS THIS'))
finally:
    open(ep,'w',encoding='utf8').write(esrc)
rc,red=run(); print('restored -> exit %d'%rc)
