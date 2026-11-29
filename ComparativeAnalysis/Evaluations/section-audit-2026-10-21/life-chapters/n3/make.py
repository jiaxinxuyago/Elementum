# N3 A (owner 2026-11-29): welcome words in the grow lines that claimed a lack (M8: only the scarcest energy is a lack)
import json
B={u['key']:u for u in json.load(open('base.json'))['units']}
R={
"ENERGY action · chapter.month.grow.now":("and your chart has been waiting for it.","and your chart puts it to good use."),
"ENERGY action · chapter.year.grow.lived":("and your chart was hungry for it.","and your chart took to it at once."),
"ENERGY action · decade.grow.now":("the Action your chart is hungry for,","the Action your chart welcomes,"),
"ENERGY body · chapter.day.grow.lived":("when your chart ran short of it.","and your chart was the better for it."),
"ENERGY body · chapter.day.grow.now":("and your chart is short of it.","and your chart takes it in gladly."),
"ENERGY body · chapter.hour.grow.coming":("with a chart that has long gone without it.","and your chart takes to it gladly."),
"ENERGY body · chapter.hour.grow.now":("and your chart has been hungry for it.","and your chart makes good use of it."),
"ENERGY body · chapter.month.grow.coming":("just when your chart runs short of it.","and your chart is ready for it."),
"ENERGY body · chapter.month.grow.lived":("the strength your chart had always lacked.","a strength your chart made good use of."),
"ENERGY body · chapter.month.grow.now":("at a time your chart is low on it.","and your chart thrives on it."),
"ENERGY body · chapter.year.grow.lived":("when your chart was thin on it.","and your chart grew stronger with it."),
"ENERGY body · chapter_manual.grow":("tops up a strength your chart has always run short of.","adds to a strength your chart welcomes."),
"ENERGY body · decade.grow.early.a":("a strength your chart was short of,","a strength your chart was glad of,"),
"ENERGY body · decade.grow.late.lived.a":("a strength your chart had wanted.","a strength your chart welcomed."),
"ENERGY body · decade.grow.late.now":("the backbone your chart has wanted,","a backbone your chart welcomes,"),
"ENERGY body · decade.grow.lived.a":("You found a firmness in yourself that had been missing before.","You found a firmness in yourself and kept it."),
"ENERGY body · decade.grow.now":("and your chart has gone short of it.","and your chart is glad of it."),
"ENERGY expression · chapter.month.grow.now":("and your chart has been waiting for exactly this.","and your chart comes alive with it."),
"ENERGY expression · chapter_manual.grow":("an outlet your chart has long been short of.","an outlet your chart enjoys."),
"ENERGY expression · decade.grow.coming.a":("the outlet your chart is short of.","an outlet your chart welcomes."),
"ENERGY expression · decade.grow.late.now":("a voice your chart has wanted.","a voice your chart is glad of."),
"ENERGY expression · decade.grow.now":("the Expression your chart has waited for,","the Expression your chart welcomes,"),
"ENERGY mind · chapter.month.grow.lived":("and your chart was thirsty for it.","and your chart took it in gladly."),
"ENERGY mind · decade.grow.late.now":("a Mind your chart runs short of,","a Mind your chart welcomes,"),
"ENERGY mind · decade.grow.now":("the Mind your chart has gone without,","the Mind your chart welcomes,"),
"ENERGY order · chapter.month.grow.now":("and your chart is short of it.","and your chart takes to it."),
"ENERGY order · decade.grow.now":("the Order your chart runs short of.","the Order your chart welcomes."),
}
out=[]
for k,(a,b) in R.items():
  t=B[k]['text']; assert a in t,(k,a); out.append({"key":k,"kind":B[k]['kind'],"text":t.replace(a,b)})
json.dump({"units":out},open('out-n3.json','w'),indent=1,ensure_ascii=False)
m={k:dict(u) for k,u in B.items()}
for u in out: m[u['key']]=u
json.dump({"units":list(m.values())},open('/tmp/claude-0/sim3.json','w'),ensure_ascii=False)
print(len(out))
