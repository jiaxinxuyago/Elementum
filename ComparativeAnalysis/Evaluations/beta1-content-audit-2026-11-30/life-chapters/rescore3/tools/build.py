# Life Chapters final pass (2026-12-04): builds rescore3/batch.json and rescore3/batch-new-keys.json from the texts below,
# reading every `old` from the live station now, and writes the gate overlays beside this script (base.json, overlay.json,
# overlay-new.json, almanac-land.json). Edits nothing else. Not to be rerun after landing (the olds would be the new texts).
#   python3 tools/build.py
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); R3 = os.path.dirname(HERE); LC = os.path.dirname(R3)
ROOT = os.path.abspath(os.path.join(LC, '../../../..'))
FILE = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json'
st = json.load(open(os.path.join(ROOT, FILE), encoding='utf8'))['candidates']['units']
samples = {x['key'] for g in json.load(open(os.path.join(LC, 'samples.json'))) for x in g['samples']}
E = 'ENERGY '; T = 'TEMPLATED tpl_chapters · '; A = 'TEMPLATED tpl_almanac · '

# ── item 1: every coming decade opens on a time phrase from the bank, the reader the subject (Q4-002) ──
# bank: "In that decade you", "By then you", "When that decade opens, you", "Once that decade starts, you",
# "Through those ten years you", "Later on, you". The two owner samples already open "In that decade" and are not rows.
# The opener of each line was assigned by tools/opener-assign.py (no page of rescore2 opens three units on one opener).
COMING = {
 'action · decade.grow.coming.a': 'By then you find {el} through practical work that asks for steady care, a trade, a household or savings you tend. You give it that care week by week and keep your own accounts.',
 'action · decade.grow.coming.b': 'Later on, you come across {el} in chances that open sideways, a neighbour\'s idea or a skill someone asks you for. You follow up the ones that suit you and look in places you had passed over.',
 'action · decade.grow.late.coming.a': 'By then you keep up what you have built with {el}, a house, a plot or a set of accounts. You spend with a clear head and choose where to be generous.',
 'action · decade.grow.late.coming.b': 'Through those ten years you take up {el} in practical chances, a plan with friends or a use for something you own. You say yes to the ones you have the time and strength to finish.',
 'action · decade.release.coming.a': 'Once that decade starts, you are pulled in several directions at once by {el}, with demands from every side. You keep your footing by taking one task, finishing it and only then picking up the next.',
 'action · decade.release.coming.b': 'Later on, you have more to earn and more to spend with {el}, and every gain costs you an afternoon. You take on less and turn down the offers that cost more than they give.',
 'action · decade.release.late.coming.a': 'Later on, you meet {el} in offers, schemes and calls on your money from every direction. You say no to most of them and keep your days for what you want.',
 'action · decade.release.late.coming.b': 'In that decade you meet {el} in the busy running of a house, with things to fix and move and pay for at once. You do the one that matters most each day and let the rest wait.',
 'body · decade.grow.coming.a': 'Later on, you take in {el} and find a sturdier sense of yourself. You stand by your own judgement wherever you are, and approval matters less to you.',
 'body · decade.grow.coming.b': 'Once that decade starts, you sharpen up with {el} among friends and rivals who keep you on your toes. You compete in the open and enjoy the contest whichever way it goes.',
 'body · decade.grow.late.coming.a': 'Later on, you gain {el} in a firmer will and a say in your own affairs. You keep your position in an argument and choose company that treats you as an equal.',
 'body · decade.grow.late.coming.b': 'When that decade opens, you find {el} in old friends and new ones who meet you as an equal. You take your seat where the family decisions get made and say your piece.',
 'body · decade.release.coming.a': 'Later on, you get more {el} than your chart needs, a grip that holds harder than the moment asks. You loosen it by giving way on the first small point before you decide the matter.',
 'body · decade.release.coming.b': 'In that decade you show {el} in a habit of holding on to your own way at home. You find that a slower answer eases it and that a draw is worth more than a win.',
 'body · decade.release.late.coming.a': 'Through those ten years you get the urge from {el} to carry every load and win every point. You hand the heavier jobs to whoever offers and save your strength for the tasks you choose.',
 'body · decade.release.late.coming.b': 'Later on, you dig in with {el}, a stubborn streak that friends and the people after you notice. You let more quarrels go once you give way on the small things and step back for a day.',
 'expression · decade.grow.coming.a': 'Once that decade starts, you find an outlet in {el}, one your chart takes to. You say what you think the moment you think it, and the words come out whole.',
 'expression · decade.grow.coming.b': 'In that decade you have a skill ready to show with {el}, and people keen to learn it. You teach, make or perform for them and say yes when they ask to see more.',
 'expression · decade.grow.late.coming.a': 'In that decade you take pleasure in {el} by showing someone younger how a thing is made. You teach by doing as much as by telling and take your time over each step.',
 'expression · decade.grow.late.coming.b': 'By then you get an appetite from {el} for new tastes, new places and an evening out for no reason. You go when you are asked and come home with a story to tell.',
 'expression · decade.release.coming.a': 'In that decade you find a voice in {el} that runs faster than your patience. You keep your standing by hearing the other person out and sending the shorter reply.',
 'expression · decade.release.coming.b': 'By then you have ideas from {el} that you want to say aloud before they are ready. You try each one on a single listener first and wait for what comes back.',
 'expression · decade.release.late.coming.a': 'When that decade opens, you live with {el} as a restless wish to say what you have kept to yourself. You ask first how the other person is, then choose your moment and say it kindly.',
 'expression · decade.release.late.coming.b': 'In that decade you get more to say and more to make from {el} than your days hold. You check with a friend before you start, then let half of it go and enjoy the rest for longer.',
 'mind · decade.grow.coming.a': 'By then you get the chance with {el} to study something for its own sake. You read, ask and turn things over, and your own life starts to make sense to you.',
 'mind · decade.grow.coming.b': 'Once that decade starts, you take {el} as help offered freely by people further along than you. You accept support without keeping score and rest when you are tired.',
 'mind · decade.grow.late.coming.a': 'Through those ten years you find {el} in unhurried time for learning a new language, an instrument or a subject that pulls at you. You read slowly and teach a little of what you know to someone younger.',
 'mind · decade.release.coming.a': 'Later on, you hear {el} as advice you did not ask for, from people who mean well. You trust your own reading of things once you have built or repaired something that day.',
 'mind · decade.release.coming.b': 'By then you meet {el} as full shelves of reading and plans that stall before they start. You get unstuck by making or mending one small thing before you plan another.',
 'mind · decade.release.late.coming.a': 'By then you spend long afternoons with {el}, turning the past over and over. You keep the thinking in its place with one job a day, a loaf baked or a border weeded.',
 'mind · decade.release.late.coming.b': 'In that decade you watch plans for the house and the garden stay on paper, with {el} behind the delay. You get them moving by doing the first plain step yourself, a post set or a cupboard cleared.',
 'order · decade.grow.coming.a': 'Through those ten years you put {el} to use as pressure, a hard deadline or a role with stakes. You think more clearly with the clock running.',
 'order · decade.grow.coming.b': 'In that decade you earn a name with {el}, one that arrives before you do, among people who expect you to lead. You take charge when asked and learn what leading costs you in evenings and patience.',
 'order · decade.grow.late.coming.a': 'Once that decade starts, you settle into {el} as an order to your days, with a place for each thing and a reason to rise early. You keep the rhythm for your own sake, and it steadies you.',
 'order · decade.grow.late.coming.b': 'In that decade you come by {el} through a name people respect, as friends and younger relatives turn to you for a fair word. You answer plainly, and your judgement settles more than one quarrel.',
 'order · decade.release.coming.b': 'By then you find your name on more things as {el} turns a brighter spotlight on you. You get through by working to your own clock and keeping a free day each week for yourself.',
 'order · decade.release.late.coming.a': 'By then you shoulder {el} in a role you did not ask for, keeping everyone else\'s plans in order. You do it in your own time and turn down whatever belongs to someone else.',
 'order · decade.release.late.coming.b': 'In that decade you carry {el} as a name to live up to, with eyes on how you hold it. You set it down each evening with someone close who wants you and not your name.',
}

# ── items 4 to 7: whole-unit rows (key, item, new, note) ──
ROWS = [
 # item 4: AM3, no amount word in the Body current decade (Q4-003)
 (E + 'body · decade.release.now', 4, 'This decade you live with {el}, your own energy, though your chart leans away from it. It makes you stubborn with equals, and every meeting at work turns into a test of will. You do better when you let a colleague\'s plan stand and put your weight behind it.', 'Q4-003 (ruling AM3): "a surplus of your own energy" out; the direction is said, not an amount.'),
 # item 4: N3, no lack claim in a grow line (Q1-025, Q4-004)
 (E + 'action · year.need', 4, 'This whole year you take in {el}, the energy of Action, the reach your chart needs. You put your effort into offers and practical plans, and each one asks you to follow it up the same week.', 'Q4-004 (ruling N3 A, M8): "runs short of" out, "needs" kept for the scarcest energy. Owner sample: changed only as item 4 (N3) requires.'),
 (E + 'expression · year.need', 4, 'This year you meet {el}, the energy of Expression, as the outlet your chart needs. You let words you held back find their way out, then show what you make beyond your own circle.', 'Q4-004 (ruling N3 A, M8).'),
 (E + 'mind · year.need', 4, 'All through this year you live with {el}, the energy of Mind, the support your chart needs. You take your questions to people who know the answers and stay until you understand them.', 'Q1-025, Q4-004 (ruling N3 A, M8).'),
 (E + 'order · year.need', 4, 'All year you meet {el}, the energy of Order and the frame your chart needs. You give your strength a shape inside clear tasks and fair rules, keeping your word in the small things.', 'Q4-004 (ruling N3 A, M8).'),
 # item 4: M5, no workplace in the .late Month Gate landings (Q1-021, Q4-010)
 (A + 'land.year.punish.month.late', 4, 'You protect your goodwill this year by taking your time, as the people you share a task with look more closely at what you do.', 'Q1-021, Q4-010 (ruling M5): "those you work beside" out.'),
 (A + 'land.year.punish.month.late.b', 4, 'You notice the people beside you in a shared task looking harder at it this year, and answer each question without hurry.', 'Q4-010 (ruling M5): "the people who share your work" out.'),
 (A + 'land.year.clash.month.late', 4, 'Pressed this year to change the part you play, you decide step by step which tasks to keep.', 'Q4-010 (ruling M5): "which work to keep" out.'),
 (A + 'land.year.bind.month.late', 4, 'Through this year you are pulled deeper into a shared task you chose and weigh how much to promise the people beside you.', 'Q4-010 (ruling M5): "the work you choose" out.'),
 (A + 'land.year.frame.month.late', 4, 'You see friends and younger hands gather this year around a cause you care about, then choose how much of it to hand on.', 'Ruling M5: "work you care about" out, so no .late Month Gate landing assumes a working life.'),
 (A + 'land.year.frame.month.late.b', 4, 'You find others rallying to a project you hold dear this year, and pass part of it to those who want to learn.', 'Ruling M5: "work you care about" out.'),
 (A + 'land.year.repeat.month.late', 4, 'Once more this year, you take up a piece of unfinished business and give it short spells, keeping your rest whole.', 'Q1-021, Q4-010 (ruling M5): "in your work" out, and the odd idiom "spells that leave your rest alone" (Q1-021).'),
 # item 5: the garbled opening (Q1-011, Q4-005)
 (E + 'action · chapter.month.release.now', 5, 'Since your late teens you have lived with {el}, the energy of Action, which works against your chart. Offers and side plans come at you, along with people who want your time. You stay on top of it by finishing what you started before you take on the next thing.', 'Q1-011, Q4-005: "more to chase than you catch with {el}" out; the close of Q4-005 ("You stay on top of it") also clears one "get through by" (Q4-006).'),
 # item 6: the child year lines, openers varied (no opener leads more than a third of the first-year child lines)
 (E + 'action · year.need.early', 6, 'From the first weeks of this year you get going with {el}, the energy of Action, a push you could use more of. You start the things you keep talking about, following each one up the same week.', 'Opener varied ("This year you" was 9 of 19 first-year child lines).'),
 (E + 'body · year.core_over.early', 6, 'Over this year you meet {el}, your own energy, as extra fight your chart does not need. You want to win each game and each argument, then find it goes better when you let someone else choose first.', 'Opener varied.'),
 (E + 'expression · year.need.early', 6, 'Term by term you reach for {el}, the energy of Expression, an outlet you could use more of. You share the drawings, songs or stories you kept to yourself and let friends see them.', 'Opener varied.'),
 (E + 'mind · year.heavy.early', 6, 'Through the school year you meet {el}, the energy of Mind, as worry that slows you down. You think a plan over for days, then start once you make one small part of it.', 'Opener varied.'),
 (E + 'mind · year.need.early', 6, 'Day to day this year you look to {el}, the energy of Mind, for help you could use more of. You bring your questions to a teacher or someone at home and keep asking until it makes sense.', 'Opener varied.'),
 (E + 'expression · year.heavy.early', 6, 'Day after day this year you live with {el}, the energy of Expression, and speak before you think. You catch yourself answering back before you have thought, then hear your friend out before you reply.', 'Opener varied ("All year you" opened three year lines on L089).'),
 (E + 'order · year.heavy.early', '6, 7', 'At school this year you work with {el}, the energy of Order, under strict rules and a push for high marks. You do your best to get things right, then let go of it with a friend who makes you laugh.', 'Q1-017 (TWEAK, "under strict rules and high marks"), written with item 6\'s opener.'),
 # item 7: the TWEAKs with an exact replacement that needs no new decision
 (E + 'expression · chapter.month.release.now', 7, 'Since your late teens you have lived with {el}, the energy of Expression, while your chart wants less of it. Your voice has outrun your position, and some of the people in charge have bristled at it. You are learning to ask what they want before you object, and to let a day of silence keep your place.', 'Q1-010.'),
 (E + 'order · chapter.year.grow.now', 7, 'Since your first years you have had {el}, the energy of Order, which steadies your chart at home and at school. You keep set hours and have a teacher who notices your best work. You like knowing what is asked of you, because it gives you something to rise to.', 'Q1-012.'),
 (E + 'body · year.core_over.b.early', 7, 'You start a second year of {el} with more fight in you than your chart needs. You cool old squabbles with friends by giving way first and taking some time on your own.', 'Q1-013.'),
 (E + 'order · year.need.early', 7, 'This year you look for {el}, the energy of Order, a routine you could use more of. You give your week a shape with a set time for homework, sticking to what you promise.', 'Q1-014, with "routine" for the auditor\'s "frame": "energy of Order, a frame" is already in order · year.grow.early (the gate\'s five-word rule).'),
 (E + 'expression · year.grow', 7, 'From the start of this year you have {el}, the energy of Expression, as a voice you like using. You say and make what you mean, enjoying the making as much as the result.', 'Q1-015, Q4-021.'),
 (E + 'body · year.core_even', 7, 'Through the year you have {el} as the energy of Body, enough to stand level with anyone. You meet equals as one of them, noticing which arguments you no longer need to win.', 'Q1-016, Q4-022.'),
 (T + 'ground.matches.release.b', 7, 'You meet the strain here with nothing to soften it, since the {g} underneath matches the {e} above it.', 'Q1-020 (the locked word "matches"); the auditor\'s {el} written back as the station\'s {e}.'),
 (E + 'action · favours.decade.Family.release', 7, 'Turning up to help|paying for help', 'Q1-027.'),
 (A + 'land.year.frame.year.early', 7, 'You get pulled into a plan your whole family shares this year, then choose the part you want to play.', 'Q1-036.'),
 (E + 'order · chapter.year.release.lived', 7, 'In your early years you came up against {el}, the energy of Order, and your chart did better without it. Your first home asked a great deal of you, strict routines and an older relative who expected more than you could give. You found your ease in hours that were your own, and keeping them became a quiet strength.', 'Q1-037.'),
 (E + 'order · chapter.day.grow.now', 7, 'Since your mid-thirties you have kept house with {el}, the energy of Order, which your chart welcomes. You hold a clear place there, with duties that are plainly yours and habits that keep the household steady. Each morning you know what the day asks of you, and the week stands straighter for it.', 'Q4-023.'),
 (E + 'order · chapter.day.release.coming.early', 7, 'From your mid-thirties you run a busy home with {el}, the energy of Order, more of it than your chart wants. The household asks a lot of you, with a full calendar and plenty of rules to keep. You stay calm by keeping a day each week that nobody else plans.', 'Q4-024.'),
 (E + 'body · chapter.day.grow.coming.early', 7, 'From your mid-thirties you build a home of your own with {el}, your own energy, and your chart grows stronger for it. You run things the way you like there and say what you want for the place. You meet those years surer of what is yours.', 'Q4-025.'),
 (E + 'mind · chapter.day.grow.coming.early', 7, 'From your mid-thirties you settle into a home of your own with {el}, the energy of Mind, and your chart welcomes it. You find a quiet place there to rest, read and think. You come home from a full day and get your strength back.', 'Q4-026.'),
 (E + 'order · year.grow.b', 7, 'Into one more year with {el}, you keep the frame you built. You let last year\'s duties settle into habit, then give the newer ones your full attention.', 'Q4-027.'),
 (E + 'body · chapter.year.grow.lived', 7, 'In your first fifteen years you met {el}, your own energy, and your chart grew stronger for it. Children your age gave you someone to keep up with, in games you had to push your way into. You ended those years steadier on your own feet than when you started.', 'Q4-028.'),
 (A + 'land.year.clash.year', 7, 'All this year, you meet pressure from your family to change an old arrangement and talk it through one conversation after another.', 'Q4-029.'),
 (E + 'action · chapter_domain.Health.release', 7, 'In Health, you have more energy once the list stops growing and you let one errand wait a day.', 'Q4-031.'),
 (E + 'action · year.heavy', 7, 'Month after month this year you meet {el}, the energy of Action, in more to chase than suits you. You face more tasks than days to give them, then keep your week in hand with a short list and a firm no.', 'Q4-033.'),
]

# ── item 3: new keys, a third version for the ground keys a page needs three times, and the child frame landing's .b ──
NEW = [
 (T + 'ground.presses.grow.c', 3, 'You meet that help halfway, as the {e} gives part of its strength to holding down the {g} underneath.', 'Q4-013 (the auditor\'s "keeping in check" written as the locked "holding down").'),
 (T + 'ground.matches.release.c', 3, 'You take the strain without a break here, since the {g} underneath matches the {e} and adds its weight.', ''),
 (T + 'ground.resists.grow.c', 3, 'You earn that help a step at a time, because the {g} underneath keeps pushing back at the {e}.', ''),
 (T + 'ground.feeds.release.c', 3, 'You find the strain rising again whenever you set it down, as the {g} underneath feeds the {e} without a pause.', ''),
 (A + 'land.year.frame.year.early.b', 3, 'You see your family gather round one shared plan this year, then pick a way to help that suits you.', 'Q1-001 (L105 printed land.year.frame.year.early for 2027 and 2031).'),
]
NEW_NOTE = {
 'ground': 'Read on the third use of its key on one page, counting ground uses in page order (each chapter, then its current decade, then the later chapters); falls back to the base line when missing (chaptersResolve.js). No .lived.c: the third use is never a lived key on the rescore2 pages (tools/ground-third.py).',
 'land': 'Read on the second year card that reads land.year.frame.year.early (the existing .b step in chaptersResolve.js, no code change); falls back to the .early line when missing.',
}

def kind(k):
    if '· favours.' in k: return 'favours'
    if '· chapter_domain.' in k: return 'chapter_domain'
    if '· chapter_manual.' in k: return 'manual'
    if '· chapter.' in k: return 'chapter_energy'
    if '· decade.' in k: return 'decade_now' if k.endswith('.now') else 'decade_energy'
    if '· year.' in k: return 'year_energy'
    if '· land.year.' in k: return 'land'
    if '· ground.' in k: return 'ground'
    return '?'

rows, fresh, warn = [], [], []
def add(key, item, new, note):
    old = st.get(key)
    if old is None: warn.append('not in the station: ' + key); return
    if new == old: warn.append('no change: ' + key); return
    if any(r['key'] == key for r in rows): warn.append('written twice: ' + key); return
    n = [note] if note else []
    if key in samples and 'sample' not in note: warn.append('owner sample without a note: ' + key)
    if re.search(r'· (year\.|land\.year\.)', key): n.append("Shared with Your Almanac's Year page.")
    rows.append({'id': '', 'item': str(item), 'key': key, 'file': FILE, 'old': old, 'new': new, 'note': ' '.join(n)})

for k, t in COMING.items():
    add(E + k, 1, t, 'Q4-002: a coming decade opens on a time phrase from the bank, the reader the subject; the body as it stood.')
for k, i, t, n in ROWS: add(k, i, t, n)
for i, r in enumerate(rows): r['id'] = 'LC-FP%03d' % (i + 1)
for k, i, t, n in NEW:
    if k in st: warn.append('new key already in the station: ' + k); continue
    note = ' '.join(x for x in [n, NEW_NOTE['ground' if '· ground.' in k else 'land']] if x)
    if '· land.year.' in k: note += " Shared with Your Almanac's Year page."
    fresh.append({'id': '', 'item': str(i), 'key': k, 'file': FILE, 'old': '', 'new': t, 'note': note})
for i, r in enumerate(fresh): r['id'] = 'LC-FPN%03d' % (i + 1)

json.dump(rows, open(os.path.join(R3, 'batch.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(fresh, open(os.path.join(R3, 'batch-new-keys.json'), 'w'), indent=1, ensure_ascii=False)
units = lambda lst: {'units': [{'key': u['key'], 'kind': kind(u['key']), 'text': u['new']} for u in lst]}
json.dump({'units': [{'key': k, 'kind': kind(k), 'text': v} for k, v in st.items()]}, open(os.path.join(HERE, 'base.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(units(rows), open(os.path.join(HERE, 'overlay.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(units(fresh), open(os.path.join(HERE, 'overlay-new.json'), 'w'), indent=1, ensure_ascii=False)
land = {k: v for k, v in st.items() if '· land.year.' in k}
for r in rows + fresh:
    if '· land.year.' in r['key']: land[r['key']] = r['new']
json.dump({'units': [{'key': k, 'kind': 'land', 'text': v} for k, v in land.items()]}, open(os.path.join(HERE, 'almanac-land.json'), 'w'), indent=1, ensure_ascii=False)
cnt = {}
for r in rows + fresh:
    for it in r['item'].split(', '): cnt[it] = cnt.get(it, 0) + 1
print(f'batch.json {len(rows)} rows, batch-new-keys.json {len(fresh)} rows; rows by item {dict(sorted(cnt.items()))}')
if warn: print('\n'.join(warn)); sys.exit(1)
