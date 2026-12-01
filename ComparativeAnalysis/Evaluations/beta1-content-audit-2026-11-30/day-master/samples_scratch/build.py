# Builds ../samples.json. `old` is read live from the station (or quoted from the code where the text lives in code).
import json, os, re
ROOT = '/home/user/Elementum'
ST = ROOT + '/Reading/Database/templates/by_axis/json/'
def st(path, *keys):
    d = json.load(open(ST + path))['candidates']
    for k in keys: d = d[k]
    return d
code = open(ROOT + '/Elementum_App/src/components/journey/journeyData.js').read()
def code_line(start):
    m = re.search(r'`(' + re.escape(start) + r'[^`]*)`', code); assert m, start; return m.group(1)
cyc = open(ROOT + '/Elementum_App/src/content/cycles.js').read()
assert "'metal>water': 'dew beads on the cold blade'" in cyc
lad = open(ROOT + '/Elementum_App/src/components/journey/LadderViews.jsx').read()
assert 'In you<em>{row.presence}% of your chart</em>' in lad

yi_c = st('STEM_BAND/yi_concentrated.json', 'yourNature_desc')
yi_c_new = yi_c.replace('You are holding more Wood than your days draw on, and the surplus shows up as constant rerouting.',
                        'You take in more than your days draw on, and the surplus shows up as constant rerouting.')
assert yi_c_new != yi_c
yi_ov = st('STEM/yi.json', 'dm_overview')
yi_ov_new = yi_ov.replace('Late spring is its season', 'Mid-spring is its season'); assert yi_ov_new != yi_ov
mj_adv = st('ELEMENT_PAIR/木_金.json', 'function', 'advise_friction')
mj_adv_new = mj_adv.replace('Water feeds the tree from below, and growth returns faster than the knife takes it.',
                            'Water feeds the roots from below, and growth returns faster than the cut takes it.'); assert mj_adv_new != mj_adv
mm_adv = st('ELEMENT_PAIR/木_木.json', 'function', 'advise_catalyst')
mm_adv_new = mm_adv.replace('Hand one errand to someone else this month and leave it with them.', 'Keep one evening a week free, and spend it resting.'); assert mm_adv_new != mm_adv
hh_adv = st('ELEMENT_PAIR/火_火.json', 'function', 'advise_catalyst')
hh_adv_new = hh_adv.replace('Ask one person for help on a job you usually do alone.', 'Do one job this week your own way, from start to finish.'); assert hh_adv_new != hh_adv
ss_adv = st('ELEMENT_PAIR/水_水.json', 'function', 'advise_catalyst')
ss_adv_new = ss_adv.replace('Hand half of one shared task to a peer.', 'Act on your first read of one small decision this week.'); assert ss_adv_new != ss_adv

S = []
S.append(dict(code='DM-1', size='about 55 units (16 "in your chart" patterns, 25 function teasers, about 14 bridge lines), then a trim pass with no new writing',
 rule='A line below the five rungs either fits the amount of the energy the reader holds or says nothing about the amount, and it describes with the pill\'s own words (Grow, Release, Keep) without giving a second command.',
 note='Samples 1 to 3 need a station home that does not exist yet. The proposed home is a new slot template, TEMPLATED tpl_chart_line, beside tpl_dx_line, keyed by the locked relation word, the condition and a low-amount form. {amount} takes rung 3\'s own words ("none" or "very little"). Conservative reading taken: the line names the step as a fact ("is one to release") and never as a command; the other reading, no step word at all, would drop the last clause of sample 1.',
 samples=[
  dict(key='TEMPLATED tpl_chart_line · shapes.underfueled (proposed; today code journeyData.js · buildElementScreen diag, press and Underfueled)',
       where='Energy page, under The relation, the "in your chart" line. An Underfueled reader, on the energy that shapes her (her Order), when she holds a fair amount or more. Today it calls every core a "low flame".',
       old=code_line('Your ${coreName} core is underfueled, and ${r.name} presses on it anyway.'),
       new='{El} shapes you, and your {Core} already spends more than it takes in. Its pressure costs you for now, so {El} is one to release.'),
  dict(key='TEMPLATED tpl_chart_line · feeds.overfueled.low (proposed; today code journeyData.js · buildElementScreen diag, feed and Overfueled)',
       where='The same line, the low-amount form: an Overfueled reader, on the energy that feeds her (her Mind), when she holds none or very little. Page D013, the Oak with Water at 0%, is told today that Water "pours more in".',
       old=code_line('Your ${coreName} core is overfueled, and ${r.name} pours more in.'),
       new='{El} feeds you, and your chart holds {amount} of it. Your {Core} takes in more than it spends, and {El} is not where the surplus comes from.'),
  dict(key='TEMPLATED tpl_chart_line · balanced (proposed; today code journeyData.js · buildElementScreen diag, Balanced)',
       where='The same line on a Balanced page. Today one sentence prints four times, once on each energy that is not the reader\'s own. The new line prints once, on the reader\'s own element.',
       old=code_line('Your ${coreName} core runs balanced, so nothing here needs forcing.'),
       new='Your {Core} takes in about what it spends. All five of your energies are ones to keep as they are.'),
  dict(key='PAIR 木_火 · cta_verdict',
       where='Energy page, the function teaser card under the rungs ("Fire is your Expression"), for the Oak and the Vine. Today it states how much of herself the reader gets out, straight under a rung that says "What you feel and think stays inside".',
       old=st('ELEMENT_PAIR/木_火.json', 'cta_verdict'),
       new='When you show something, it is something you grew first, and people see in one evening what took you months.'),
  dict(key='TEMPLATED tpl_ladder · bridge.mid_grow (proposed; today the pair\'s turn prints, here PAIR 火_金 · mechanism.catalyst_turn)',
       where='Energy page, What it means now, when the reader holds a fair amount of an energy to grow. Page D016, the Candle with Metal at 16%: rung 3 says "You have a fair amount" and this line then says "With too little Metal".',
       old=st('ELEMENT_PAIR/火_金.json', 'mechanism', 'catalyst_turn'),
       new='You hold a fair amount of {El}, and your chart still does better with more of it.',
       note='The bridge replaces the turn\'s first two sentences, and the pair\'s one step stays. On D016 the block reads: "You hold a fair amount of Metal, and your chart still does better with more of it. Pick one solid thing and finish it this month." The mirror, bridge.mid_release, would read: "You hold a fair amount of {El}, and your chart runs easier on less of it."'),
 ]))
S.append(dict(code='DM-2', size='about 33 units (one sentence in each of the 30 band paragraphs, the core "in your chart" line, in_you.Body.absent, the Body share label)',
 rule='The condition is told as what comes into the reader against what goes out, never as an amount of her own element, and the Body share is named as the rest of the chart without the Day Master.',
 note='The label is a wording choice the owner has not made. The sample takes the plainest reading, "not counting your Day Master"; the report\'s phrase is "what stands beside the Day Master". The label lives in code today and needs a station home.',
 samples=[
  dict(key='STEM_BAND 乙_concentrated · yourNature_desc',
       where='How am I running?, the band paragraph, for an Overfueled Vine. Only the second sentence changes. Page D014 prints it beside "Wood, 0% of your chart".',
       old=yi_c, new=yi_c_new),
  dict(key='TEMPLATED tpl_ladder · in_you.Body.absent',
       where='Rung 3 ("In you") on the reader\'s own element, when no other part of the chart carries it. Four of the 30 audit pages.',
       old=st('TEMPLATED/tpl_ladder.json', 'in_you', 'Body', 'absent'),
       new='Your Day Master stands alone here, with no more of its element beside it. When you hold your ground, you hold it on your own.',
       note='The other in_you rows open "You have none of it in your chart." This one leaves that opener on purpose, because it is false of the reader\'s own element.'),
  dict(key='code LadderViews.jsx · the "In you" label, Body row (proposed home TEMPLATED tpl_ladder · share_label.Body)',
       where='The small label beside the percentage on rung 3, on the reader\'s own element only. The other four energies keep "{presence}% of your chart".',
       old='In you · {row.presence}% of your chart',
       new='In you · {presence}% of your chart, not counting your Day Master'),
 ]))
S.append(dict(code='DM-3', size='about 10 new lines in tpl_codex_tests and tpl_ladder',
 rule='When an engine rule decides the condition or a test, one plain line on How am I running? says which fact decided.',
 note='The guard lines use "takes from" and "adds to" for every relation, so one line is true whether the heavy energy is one the reader feeds, shapes or is shaped by. A verb per relation would be three lines in place of one. {pct} is the share the page already prints. "Clash" is used as a plain word and the same sentence says what it does.',
 samples=[
  dict(key='TEMPLATED tpl_codex_tests · reason.guard_spends (proposed; today reason.root_only prints)',
       where='How am I running?, From the Codex, the score line, on a chart that scores 3 or 4 of 7 and runs Underfueled because one spending energy holds 40% or more. Page D004 (the Oak, Earth 50%) reads the same today as a Balanced page with the same score.',
       old=st('TEMPLATED/tpl_codex_tests.json', 'reason', 'root_only'),
       new='That is the middle of the scale. {DomEl} holds {pct}% of your chart and takes from your {Core}, so you run Underfueled.'),
  dict(key='TEMPLATED tpl_codex_tests · reason.guard_feeds (proposed, new line)',
       where='The mirror of the line above: a middle score that runs Overfueled because one feeding energy, or the reader\'s own element, holds 40% or more.',
       old='',
       new='That is the middle of the scale. {DomEl} holds {pct}% of your chart and adds to your {Core}, so you run Overfueled.',
       note='No line exists today. The ordinary reason line prints, the same as on a Balanced page.'),
  dict(key='TEMPLATED tpl_codex_tests · root.uprooted (proposed; today root.fail prints)',
       where='From the Codex, the Root test, when the reader\'s element is in the lower half of the chart and a clash cancels it. Pages D002 and D027.',
       old=st('TEMPLATED/tpl_codex_tests.json', 'root', 'fail'),
       new='{Core} sits in the lower half of your chart, and a clash there knocks it loose, so it cannot hold you up.'),
 ]))
S.append(dict(code='DM-4', size='3 lines',
 rule='The allies line takes its count from the chart and calls the other stems "elements in the upper half of your chart", and a page with no birth hour says so once.',
 note='{N} and {Of} are already filled by the engine (2026-12-01). "Upper half" pairs with the root line\'s "lower half". With no hour and no ally the fail line renders "None of the two other elements"; if that reads badly, the engine passes "Neither" for {N}.',
 samples=[
  dict(key='TEMPLATED tpl_codex_tests · allies.pass', where='How am I running?, From the Codex, the Allies test when it passes.',
       old=st('TEMPLATED/tpl_codex_tests.json', 'allies', 'pass'),
       new='{N} of the {Of} other elements in the upper half of your chart back {Core}.'),
  dict(key='TEMPLATED tpl_codex_tests · allies.fail', where='The Allies test when it does not pass. Page D013, no birth hour, says "three" today.',
       old=st('TEMPLATED/tpl_codex_tests.json', 'allies', 'fail'),
       new='{N} of the {Of} other elements in the upper half of your chart backs {Core}. It takes two.'),
  dict(key='TEMPLATED tpl_codex_tests · no_hour (proposed, new line)', where='How am I running?, one line above the three tests, only on a chart with no birth hour.',
       old='',
       new='You gave no birth hour, so this page reads your year, month and day and leaves the hour out.',
       note='No line exists today on this screen.'),
 ]))
S.append(dict(code='DM-5', size='about 95 units (12 rung-1 overrides, 10 Yin captions, a Yin relation and turn for 土_水 and 水_火, about 40 carry and remedy lines, the 28 Yin turns)',
 rule='Every line that names the Day Master\'s object has a Yin version that shows the Yin object, or names neither object, and a Yin turn has the Yang shape: "With too little or too much {El}, you…", then one act with a time on it.',
 note='Sample 2 needs a station field that does not exist (the caption lives in code, keyed by pair, with no Yin form) and a REA_16 §2c row before it is written. Sample 4 takes the "names neither" route because the remedy has no Yin field; it changes one sentence of a locked unit, and the Oak reads the same new sentence.',
 samples=[
  dict(key='STEM 己 · ladder.overrides.nature_pair.Wood (proposed; today TEMPLATED tpl_ladder · nature_pair.Earth.Wood prints)',
       where='Rung 1 on the Field\'s Wood block, straight under the headline "Wood loosens the Field" and the story of clover roots breaking its crust.',
       old=st('TEMPLATED/tpl_ladder.json', 'nature_pair', 'Earth', 'Wood'),
       new='Wood is the growing crop: fine roots that break up a field\'s hard crust.'),
  dict(key='PAIR 金_水 · caption_yin (proposed; today code cycles.js · CYCLE_IMAGE_LINES metal>water)',
       where='The small caption on the Jewel\'s Water sheet and energy page cover, under the story of spring water seeping past the stone.',
       old='dew beads on the cold blade',
       new='cold water seeps from the stone'),
  dict(key='PAIR 木_金 · carry_yin.excess.clause (proposed; today carry.excess.clause prints)',
       where='Energy page, What it means now, on the Vine\'s Metal block when Metal is dominant. Page D002, under the story "The Vine is cut back by the shears each winter".',
       old=st('ELEMENT_PAIR/木_金.json', 'carry', 'excess', 'clause'),
       new='You are a vine cut back harder than it grows, with too few shoots left to climb.',
       note='Its step, carry.excess.remedy ("Put the knife down. Rest, read, let the trunk regrow."), becomes "Put the shears down. Rest, read, let the shoots regrow."'),
  dict(key='PAIR 木_金 · function.advise_friction',
       where='Energy page, The remedy, on the same block ("release Metal through Water"). The second sentence names a tree on the Vine\'s page.',
       old=mj_adv, new=mj_adv_new),
  dict(key='PAIR 水_土 · mechanism_yin.catalyst_turn',
       where='Energy page, What it means now, on the Rain\'s Earth block when Earth is one to grow.',
       old=st('ELEMENT_PAIR/水_土.json', 'mechanism_yin', 'catalyst_turn'),
       new='With too little Earth, you spread wide like rain and soak in nowhere. You start in many places and stay in none. Keep one weekly commitment that someone else sets, for a month.'),
 ]))
S.append(dict(code='DM-6', size='about 21 units (7 band paragraphs, about 10 shared condition lines, low Body rung overrides for 庚 and 辛)',
 rule='A condition changes the dose of a trait and never whether the trait shows, and no shared condition line states a behaviour that a band paragraph or a locked line of any Day Master denies.',
 note='Both paragraphs also follow DM-2: the second sentence is intake against spending. Both were checked by script against the other 29 live paragraphs.',
 samples=[
  dict(key='STEM_BAND 丙_open · yourNature_desc',
       where='How am I running?, the band paragraph, for an Underfueled Sun. Today it is written as the Candle, under "You light up a gathering before you\'ve said anything."',
       old=st('STEM_BAND/bing_open.json', 'yourNature_desc'),
       new='You are the winter sun, out for the whole street and low in the sky. More goes out of you than comes back in, so your warmth still reaches every face and gives out before the evening does. You greet the newcomer at the door, pull the quiet one into the talk, and go home spent. People still take their mood from you, and you pay in flat evenings that they do not see.'),
  dict(key='STEM_BAND 庚_open · yourNature_desc',
       where='The same paragraph for an Underfueled Blade. Today it says "you see the flaw at once and take days to say so", under "People come to you when they need the unsoftened truth."',
       old=st('STEM_BAND/geng_open.json', 'yourNature_desc'),
       new='You keep the sword for the one cut that matters. Your days take more from you than they give back, so you still speak the hard truth and you pick far fewer moments for it. In a meeting you name the single flaw that would sink the plan and let three smaller ones pass. People still come to you for the plain truth, and you carry each one home and feel it for days.'),
  dict(key='CONDITION overfueled · reading.scenes[1][1]',
       where='How am I running?, "You will recognise it", the At rest scene, shown to every Overfueled reader. On the Mountain\'s page it sits under the locked "Steady, solid, unhurried."',
       old=st('CONDITION/overfueled.json', 'reading', 'scenes')[1][1],
       new='You rest better after a full day than after an empty one. On a free weekend you look for one job to do before you sit down.'),
 ]))
S.append(dict(code='DM-7', size='3 found, up to 5 cells (木_木, 火_火, 水_水 function.advise_catalyst; 土_土 and 金_金 carry no hand-off)',
 rule='Body to grow means standing on your own footing with rest as its fuel, so the same-element grow advice never tells the reader to hand a task to someone else.',
 note='Only the hand-off sentence changes in each cell. Two lines that bring in other people without handing work over stay as written ("Get two friends together once a month just for fun", "Ask a friend for the whole answer rather than guessing it"). If the owner reads those as peers too, they go in the same batch.',
 samples=[
  dict(key='PAIR 木_木 · function.advise_catalyst', where='Energy page, The advice, on the Oak\'s or the Vine\'s own Wood block when Body is one to grow.', old=mm_adv, new=mm_adv_new),
  dict(key='PAIR 火_火 · function.advise_catalyst', where='The same slot on the Sun\'s or the Candle\'s own Fire block.', old=hh_adv, new=hh_adv_new),
  dict(key='PAIR 水_水 · function.advise_catalyst', where='The same slot on the Ocean\'s or the Rain\'s own Water block.', old=ss_adv, new=ss_adv_new),
 ]))
S.append(dict(code='DM-8', size='8 units in six rows (the Balanced pair, the Blade\'s edge line, the Vine\'s season, two spellings, one colon, "heaviest in more of you")',
 rule='A locked line changes only where it states something false, and only the false words change.',
 note='Conservative reading taken on the two locked stem lines: one phrase changes and the rest of each line stays word for word. The auditors also offered a fuller rewrite of the Blade\'s line ("strength that came from being tested, not from being spared"). The Balanced pair uses the wording the owner was shown on the rulings page. Not sampled because they are mechanical: "Travellers", "harbour", the Jewel\'s colon. "Heaviest in more of you" still needs the owner to pick one of two wordings.',
 samples=[
  dict(key='TEMPLATED tpl_type · circle.balanced', where='The type card and the album, the circle line on a Balanced page.',
       old=st('TEMPLATED/tpl_type.json', 'circle', 'balanced'), new='Your chart runs in balance. {Bond} is your closest match'),
  dict(key='TEMPLATED tpl_type · needs.balanced', where='The type line on a Balanced page, after "{Fn} mode. Your chart is heaviest in {mode},".',
       old=st('TEMPLATED/tpl_type.json', 'needs', 'balanced'), new='and what comes in about matches what goes out.'),
  dict(key='STEM 庚 · dm_mechanism', where='The Day Master page, How your edge is built, for every Blade.',
       old=st('STEM/geng.json', 'dm_mechanism'), new='Yang Metal tempered in fire, strength that grew against resistance, not in its absence.'),
  dict(key='STEM 乙 · dm_overview', where='The Day Master page, The sign, for every Vine. Only the season changes.',
       old=yi_ov, new=yi_ov_new),
 ]))
json.dump(S, open('../samples.json', 'w'), ensure_ascii=False, indent=1)
print('wrote', sum(len(x['samples']) for x in S), 'samples in', len(S), 'rulings')
