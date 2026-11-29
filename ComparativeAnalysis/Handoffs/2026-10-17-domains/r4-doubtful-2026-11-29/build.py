# The R4 doubtful cases (Domains open item 6, owner 2026-11-29 "Do the ten remaining items now"): fifteen readings of
# 穷通宝鉴 where the base text (A, Wikisource) and the 徐乐吾 评注本 (X) disagree, from
# ComparativeAnalysis/Handoffs/2026-10-17-domains/research/qiongtong-conditions.md, "Doubtful cases". python3 build.py
import html, json, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
M = {'寅': 'early spring', '卯': 'mid-spring', '辰': 'late spring', '巳': 'early summer', '午': 'midsummer', '未': 'late summer',
     '申': 'early autumn', '酉': 'mid-autumn', '戌': 'late autumn', '亥': 'early winter', '子': 'midwinter', '丑': 'late winter'}
S = {'甲': 'yang Wood', '乙': 'yin Wood', '丙': 'yang Fire', '丁': 'yin Fire', '戊': 'yang Earth', '己': 'yin Earth', '庚': 'yang Metal', '辛': 'yin Metal', '壬': 'yang Water', '癸': 'yin Water'}
def cell(dm, *mb): return f"{dm} {S[dm]} born in {' or '.join(f'{b} ({M[b]})' for b in mb)}"
C = [
 dict(c=cell('甲', '卯'), stem='丁', a='Only when the chart has no 庚. The base text\'s body: "或无庚金，有丁透，亦属文星".',
      b='Always, as the second need after 庚. The base text\'s closing line: "如有丁透，大富大贵之命也"; X: "先看庚、次取丁".', rec='B', why='Both closing readings treat 丁 as a general second; only one line of the body makes it conditional.'),
 dict(c=cell('甲', '未'), stem='癸', a='A need in the first half of the month only. X: "大暑前，无癸不能取贵…大暑后，无癸见庚丁，亦可取贵"; the summary table: 上半月同五月用癸.',
      b='Optional support all month. The base text: "先丁后庚，无癸亦可".', rec='A', why='X and the summary table split the month outright; the base text does not contradict it.'),
 dict(c=cell('甲', '亥'), stem='戊', a='Only when 壬 shows. The base text: "忌壬水泛身，须戊土制之"; X\'s commentary: "壬水不透，不必用戊土也".',
      b='Always. X\'s 原文: "戊土亦不可少".', rec='A', why='The base text and X\'s commentary agree; only X\'s 原文 line reads it as always.'),
 dict(c=cell('乙', '午'), stem='丙', a='A need in the second half of the month. The base text: "上半月属阳，仍用癸水。下半月属阴…丙癸齐用".',
      b='The second need in both halves. X: "上半月属阳，先癸次丙".', rec='A', why='The base text splits the month in so many words.'),
 dict(c=cell('乙', '亥'), stem='戊 (a primary need)', a='Only when Water is heavy. The base text\'s paragraph: "或水多无戊…或一点壬水，即多见戊土，亦为不妙"; X: "丙为尊，或壬多，用戊土".',
      b='Always, second after 丙. The base text\'s opening line: "取丙为用，戊土次之".', rec='A', why='The base text\'s own paragraph and X both tie 戊 to heavy Water.'),
 dict(c=cell('丁', '午'), stem='甲 and 癸', a='甲 only when Water is strong (X: "壬癸太旺用甲木"; the base text also needs no Fire frame, which the codes cannot say). 癸 only when no 壬 shows (X only: "或支无壬水，得一癸透").',
      b='Keep 甲 as coded; print 癸 whenever it shows, as the base text says only "得一癸透，名独杀当权".', rec='A', why='The coding is the closest the condition codes can say; the base text does not exclude X\'s condition on 癸.'),
 dict(c=cell('丁', '亥', '丑'), stem='戊', a='When one 壬 shows.',
      b='Only when two 壬 show, as the text says: "或时月二壬争合，取戊破之". A small engine change: a count of shown stems.', rec='B', why='One shown 壬 makes 戊 a need for charts the text does not mean; two is what it says.', c3='Optional, reading the month rule "癸戊权宜酌用" as discretionary for both 癸 and 戊.'),
 dict(c=cell('己', '亥', '子', '丑'), stem='甲', a='Only when Earth is heavy. The base text: "或一派戊己，取甲制之"; X: "即使土旺用甲木制之".',
      b='Optional, reading the base text\'s "甲木参酌" on its own.', rec='A', why='Both texts name the heavy-Earth case as the reason for 甲.'),
 dict(c=cell('己', '戌'), stem='辛', a='Optional (酌用). The base text: "九月土盛，宜甲木疏之，余皆酌用".',
      b='Optional for 癸 and 丙 as well, reading "余皆酌用" for every other stem.', rec='A', why='X keeps 癸 and 丙 as regular supports ("癸丙为辅，最为普通也"); only 辛 lacks a second source.'),
 dict(c=cell('壬', '酉'), stem='庚', a='Only when the chart has no 甲. The base text\'s body: "设见庚破，又属常人……无甲用金".',
      b='Always, second after 甲. The base text\'s closing line: "专用甲木，庚金次之".', rec='A', why='The body\'s condition sits between the base text\'s closing line and X, whose closing line drops 庚 ("乃破格也").', c3='Drop 庚, as X\'s closing line does.'),
 dict(c=cell('壬', '亥'), stem='庚', a='Only when 甲 shows. X: "庚金为应病与药之用也"; with 丙 and 戊 both shown "无须再用庚金制甲矣".',
      b='Always, second. The base text\'s closing line: "次取庚金".', rec='A', why='X gives the reason: 庚 is the cure for 甲, so it is needed when 甲 is there.'),
 dict(c=f"{cell('壬', '丑')}, and 癸 yin Water born in 丑 (late winter)", stem='丁', a='Only when 辛 shows, to free 丙. The base text: "即丙透遇辛，亦不为妙，见丁颇吉"; X: "或丙遭辛合，须见丁制，乃吉".',
      b='Always a helper for 壬. The base text\'s closing line for 壬: "先取丙火，丁甲为佐".', rec='A', why='The body and X use 丁 only for this case, and X\'s closing line for 壬 names no 丁.'),
 dict(c=cell('丙', '子'), stem='己', a='Only when the chart has no 戊. The base text: "无戊见己，异路功名".',
      b='Only when 戊 is plentiful. X reads the same line as "多戊见己".', rec='A', why='The two editions read the opposite case; the base text is the one the season table is built on.'),
 dict(c=cell('戊', '午'), stem='癸', a='Optional (酌用). The base text: "用癸力微"; X: "用癸恐其力微".',
      b='A weak but regular support.', rec='A', why='Both texts call its use weak, which is what optional means here.'),
 dict(c='Three cells where the text names two stems and the code counts one: 甲 born in 申 (戊 when 癸 shows; X also counts 壬), 乙 born in 子 (戊 when 壬 shows; the text also counts 癸), 庚 born in 辰 (壬 with 丙 shown; the text also counts 丁)',
      stem='戊, 戊 and 壬', a='The one stem the code names.', b='Either of the two stems the text names. A small engine change: read the alternative condition sets the research already keeps.', rec='B', why='The text names both stems; counting one misses charts it means. (庚 born in 午 and 戊 born in 寅 or 卯 stay as coded.)'),
]
for i, x in enumerate(C, 1): x['code'] = f'R4-{i}'
json.dump(C, open(HERE + 'cases.json', 'w'), ensure_ascii=False, indent=1)
def opt(code, v, t, rec):
    return (f'<button type="button" class="opt" aria-pressed="{str(v == rec).lower()}" data-v="{v}"><span class="l">{v}</span>'
            f'<span class="t">{html.escape(t)}{"<span class=rec>Recommended</span>" if v == rec else ""}</span></button>')
def card(x):
    opts = [('A', 'Now: ' + x['a']), ('B', x['b'])] + ([('C', x['c3'])] if x.get('c3') else [])
    opts.sort(key=lambda o: o[0] != x['rec'])
    return (f'<section class="card" aria-label="{x["code"]}"><div class="code"><b>{x["code"]}</b><span>{html.escape(x["stem"])}</span></div>'
            f'<p class="q">{html.escape(x["c"])}. When does {html.escape(x["stem"])} count as a season need?</p>'
            f'<div class="opts" data-code="{x["code"]}">{"".join(opt(x["code"], v, t, x["rec"]) for v, t in opts)}</div>'
            f'<p class="note">Why the recommendation: {html.escape(x["why"])}</p></section>')
style = open(HERE + 'style.html', encoding='utf8').read()
init = ', '.join(f"'{x['code']}': '{x['rec']}'" for x in C)
page = f'''<title>Season Rule Rulings</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=EB+Garamond:wght@400;500;600&display=swap">
{style}
<div class="wrap">
<header><span class="ey">Elementum · the Blueprint · 29 November</span><h1>Fifteen season rules where the two editions disagree</h1>
<p class="lede">The Blueprint lists what a reader's birth season asks for, from 穷通宝鉴 (you ruled R4 A on 14 November). In these fifteen places the base text (A, Wikisource) and the 徐乐吾 commentary edition (X) read a stem's condition differently, so I picked one reading. Each card is one stem for one Day Master and birth month, which is about 1 chart in 120. A is what the app does now. Engine rulings are yours (PM_04 rule 4).</p></header>
{"".join(card(x) for x in C)}
<p class="note">Source: <code>ComparativeAnalysis/Handoffs/2026-10-17-domains/research/qiongtong-conditions.md</code>, "Doubtful cases" 1 to 15, with every quote checked against the texts. Choosing B on R4-1 is a data change; B on R4-7 and R4-15 needs a small engine change, built and tested before it ships.</p>
</div>
<div class="bar"><div class="in"><output id="ans"></output><button type="button" id="copy">Copy</button></div></div>
<script>
(function () {{
  var sel = {{ {init} }}, order = Object.keys(sel);
  function upd() {{ document.getElementById('ans').textContent = order.map(function (k) {{ return k + ' ' + sel[k]; }}).join(', '); }}
  document.querySelectorAll('.opts').forEach(function (g) {{
    g.addEventListener('click', function (e) {{ var b = e.target.closest('.opt'); if (!b) return;
      g.querySelectorAll('.opt').forEach(function (x) {{ x.setAttribute('aria-pressed', String(x === b)); }});
      sel[g.dataset.code] = b.dataset.v; upd(); }});
  }});
  upd();
  document.getElementById('copy').addEventListener('click', function () {{
    var t = document.getElementById('ans').textContent, btn = this;
    function done() {{ btn.textContent = 'Copied'; setTimeout(function () {{ btn.textContent = 'Copy'; }}, 1500); }}
    function pick() {{ var r = document.createRange(); r.selectNodeContents(document.getElementById('ans')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected'; }}
    try {{ navigator.clipboard.writeText(t).then(done, pick); }} catch (e) {{ pick(); }}
  }});
}})();
</script>
'''
open(HERE + 'R4_DOUBTFUL_CASES.html', 'w', encoding='utf8').write(page)
print(len(C), 'cases; recommended', ', '.join(f"{x['code']} {x['rec']}" for x in C))
