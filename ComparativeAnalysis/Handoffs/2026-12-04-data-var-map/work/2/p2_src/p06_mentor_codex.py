# The Mentor (AIConsultantScreen.jsx, context from consultantPayload.js) and the Codex (CodexScreen.jsx).
from lib import page, F, V, R
page('guidance.mentor', signal={'route': 'app-consultant', 'selector': 'h1 "Your Mentor"'}, fields=[
    F('Conversation: your messages', [V('derived.reader_input')], 'derived', [], frm='advisor', sel='div.el-frame div[style*="justify-content: flex-end"] > div',
      note='Each message the reader sends, as a bubble on the right (Bubble, AIConsultantScreen.jsx:313). The walk did not send a message. Read from the code.'),
    F('Conversation: the Mentor\'s answers', ['derived.mentor_reply'], 'derived', [], frm='advisor', sel='div.el-frame div[style*="justify-content: flex-start"] > div',
      note='Each answer streams in from the model and stays as a bubble on the left (AIConsultantScreen.jsx:174 to 219 and 264). The first bubble is a fixed greeting, listed under labels. Free and Seeker get the line "Your Mentor opens with Advisor access." in its place.'),
    F('Mentor context (sent to the model, never drawn)', [
        V('code.dailyGuidance.RELATIONS', when='today\'s guidance: label, tone, narrative, do and avoid, by what today\'s stem is to the Day Master'),
        V('code.dailyGuidance.ELEMENT_HOURS', when='today\'s best hours, by today\'s element'),
        V('code.facesContent.PERSONA_READING', when='the reading of each element\'s lead persona'),
        V('code.archetypeSource.STEM_CARD_DATA.elementIntro', when='the Day Master\'s element intro'),
        V('STEM.manifesto', when='the Day Master\'s manifesto'), V('STEM.archetype_name', when='the archetype name of the Day Master and of each pillar\'s stem'),
        V('STEM.dm_claims', when='the Day Master\'s two claims'), V('STEM.dm_mechanism', when='the Day Master\'s mechanism line'),
        V('GOD.persona_name', when='every god is sent by its persona name'),
        V('derived.birth_chart', when='the pillars, the gods by seat, the faces of each element'), V('metric.element_share.percent', when='the composition of the chart'),
        V('derived.date', when='today, the month, the year and the twelve months of the year, with the level of each'), V('derived.age', when='the decade the reader is in, the one before and the one after'),
      ], 'text.reading', [], frm='advisor', sel=None,
      note='Ruling 16. buildConsultantPayload (consultantPayload.js:44) serialises the chart and the written lines below into the context the model reads. Nothing of it is drawn. Also sent: the legacy label of the Day Master (its polarity, element and archetype name in one string, STEM_CARD_DATA identity.archetypeLabel, line 76), and, for a reader who owns a Self-Report, the composed report (line 162, parked by ruling GD14, ruling 22).'),
], fixed=R(1, 13), chrome=False, declared=True, extra_fixed={'labels': [
    "I've read your chart, your Manual, and your Self-Report. I know where you actually are right now, not just what the chart says. Tell me what's on your mind.",
    '✓ Self-Report', 'Your Mentor opens with Advisor access.', 'Your Mentor reads from your account. Sign in on the Profile tab first, then come back with your question.',
    'Your Mentor is momentarily unavailable. Try again shortly.', 'Your Mentor is momentarily unavailable. Try again in a moment.', 'the privacy policy']},
    notes='A utility page. Every string on it is fixed. What varies is the conversation, which is typed by the reader and written by the model, and the context sent with each message. The consent card and the context row still name the Energy Manual, which has no door in the new design.')

ENT = 'code.CodexScreen.ENTRIES'
def codex(pid, ords, fixed, extra=''):
    page(pid, signal={'route': 'app-codex', 'selector': '[data-codex]' + (' with an entry opened by a tap' if pid.endswith('entry') else ', the list as it opens')}, chrome=False, declared=True, fields=[
        F('Entry title and sign', [ENT], 'text.reading', ords['title'], note='The eight rows of the list: the Chinese sign and the title of each entry (CodexScreen.jsx:176 to 181). All eight show at once. Five carry "◆ Seeker".'),
        F('Entry definition', [ENT], 'text.reading', ords['def'], note='e.def: one or two sentences, shown to every tier when the entry is open (CodexScreen.jsx:203).'),
        F('Entry explanation', [ENT], 'text.reading', ords['body'], frm='free', locked_for=['free'],
          note='e.body: two paragraphs (CodexScreen.jsx:206 to 231). For the five Seeker entries Free sees them blurred, with the button "Unlock with Seeker". The three basic entries are open to Free.'),
        F('In your chart line', ['code.CodexScreen.ref', V('derived.birth_chart', when='the pillars, the Day Master, the count of each element'), V('GOD.persona_name', when='The Council: the personas on the three stems'),
                                V('code.archetypeSchema.ELEMENTS', when='the element names'), V('derived.age', when='Life Chapters: the ages of the current decade')], 'text.template', ords['ref'], singleton=True,
          note='e.ref(chart): one sentence an entry, built from the reader\'s chart (CodexScreen.jsx:37 to 126). The Void entry has none.' + extra),
    ], fixed=fixed, notes='Every string of the Codex is code text in CodexScreen.jsx, with no station file (ruling 12, NOT_IN_STATION). The entries do not vary with the chart. Only the line "In your chart" does.')
codex('codex.entry', {'title': [14, 15], 'def': [5, 6], 'body': [10, 11, 12], 'ref': [8, 9]}, [1, 2, 3, 4, 7, 13, 16, 17, 18])
codex('codex.hub', {'title': [10, 11], 'def': [5], 'body': [6], 'ref': [8]}, [1, 2, 3, 4, 7, 9, 12], extra=' The list opens with the first entry, What is BaZi?, unfolded, so this page shows the four pillars line.')
