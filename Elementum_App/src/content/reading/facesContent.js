// ===================================================================
// ELEMENTUM · FACES card + reading content (per Ten-God persona)
// ===================================================================
// The collapsed/expanded face-card copy for the P6–P10 FACES pages and
// the full persona readings for P12/P13, authored to the deliverable's
// fidelity (reading/The Five Energies Journey - Full.html). Wood (正财 The
// Steward + 偏财 The Horizon) is the verbatim reference; the other eight
// personas are authored in the same voice and length.
//
// Keyed by the Ten-God 汉字 (NOT by element): a Ten God's persona is the
// same reading regardless of whose chart it sits in — 比肩 is always The
// Twin (identity & autonomy). Only the element that CARRIES the god, and
// its strength, change per user. So these maps are Day-Master-independent.
//
// Persona display names live in content/tgNames.js (TG_PERSONA); this file
// carries the keywords, "what it rules" domain, the card reading teaser,
// and the full persona reading (read-lede tail + R paragraphs + pull + X).
// ===================================================================

import { unit } from '../readingContentLoader.js';

export const FACE_CARD = {
  '比肩': { kw: ['Independent', 'Resolute', 'Self-made'], ruleT: 'Identity & autonomy', ruleB: 'standing on your own.', teaser: 'You trust your own counsel first. Self-reliance is a strength, and now and then a wall others can’t get past. You begin without waiting for permission and finish without needing rescue. The art is knowing the moment standing alone costs more than it’s worth.' },
  '劫财': { kw: ['Driven', 'Competitive', 'Bold'], ruleT: 'Ambition & rivalry', ruleB: 'the spur of a worthy opponent.', teaser: 'You rise to a contest. Comparison sharpens you, though it can also spend the energy you meant to keep. Put an equal in front of you and you find a gear you forgot you had. Just watch that the race doesn’t cost more than the finish line pays.' },
  '正印': { kw: ['Grounding', 'Nurturing', 'Patient'], ruleT: 'Steady support', ruleB: 'the roots that hold you.', teaser: 'You learn deeply and keep what you learn. Support, given or received, is never wasted on you. You’re nourished by what others hurry past, and steadied by roots that run long and quiet. The watch is for when “not ready yet” quietly becomes a place to stay.' },
  '偏印': { kw: ['Intuitive', 'Unorthodox', 'Transmuting'], ruleT: 'Unorthodox insight', ruleB: 'nourishment from the unexpected.', teaser: 'You feed on the strange and the oblique. Understanding tends to arrive sideways, rarely on cue. You turn raw, unpromising material into sense the way few others can. Original and self-sufficient, you think best alone. Just don’t let the wondering become a place you never leave.' },
  '食神': { kw: ['Fluent', 'Generous', 'Easeful'], ruleT: 'Natural expression', ruleB: 'making that flows without strain.', teaser: 'Ideas come easily and you give them away gladly. Creation, for you, is play before it is ever work. You make gatherings lighter and tables fuller without seeming to try. The one caution is drift. When everything flows, it’s easy to coast past your best.' },
  '伤官': { kw: ['Brilliant', 'Unruly', 'Daring'], ruleT: 'Brilliant expression', ruleB: 'talent that bends the rules.', teaser: 'You dazzle when you break form. The same spark that wins the crowd can unsettle the ones who run it. You’d rather be brilliant than merely correct, and often you’re both. The craft is aiming it where invention is wanted, not just where rules happen to be.' },
  '正财': { kw: ['Steady', 'Accruing', 'Enduring'], ruleT: 'Steady holdings', ruleB: 'wealth tended and kept.', teaser: 'Worth, to you, is built slowly and kept. Security is something earned in steady, deliberate increments. You trust the slow ledger over the quick win, and it makes you dependable with what matters. The only real risk is holding a thing so tightly it stops growing.' },
  '偏财': { kw: ['Expansive', 'Sensing', 'Distant'], ruleT: 'Windfall & opportunity', ruleB: 'wealth that arrives in waves.', teaser: 'You read money as movement, pulled toward the deal on the horizon more than the one already in hand. Opportunity registers at a distance, and you back the bet others hesitate on. Windfall energizes you. Routine quietly bores you. The skill is choosing which horizons are actually worth crossing.' },
  '七杀': { kw: ['Forging', 'Relentless', 'Decisive'], ruleT: 'Raw challenge', ruleB: 'the pressure that forges you.', teaser: 'Pressure never asks your permission. You’re sharpened by the trials you would never have chosen. You meet the hard thing head-on where others flinch, decisive and hard to rattle. The watch is for when force becomes a reflex on what only needed a lighter hand.' },
  '正官': { kw: ['Principled', 'Measured', 'Ordered'], ruleT: 'Order & duty', ruleB: 'the structure you answer to.', teaser: 'A discipline to grow into: measured authority that holds the line without forcing it. People trust you with responsibility because you carry it evenly. You’d rather be fair than feared, and it shows. The caution is rigidity, keeping the rule after it has outlived its reason.' },
};

// The element's meaning relative to the Day Master, by Ten-God FAMILY — so
// it stays correct for any Day Master (Wood is 财/wealth for a Metal DM, but
// 比劫/self for a Wood DM). `domain` is the bold clause; `clause` is the
// poetic tail that fills out the fd-card one-line brief (P6–P10).
export const FAMILY_BRIEF = {
  '比肩': 'you', '劫财': 'you',
  '正印': 'your support & nourishment', '偏印': 'your support & nourishment',
  '食神': 'your output & expression', '伤官': 'your output & expression',
  '正财': 'your wealth & desire', '偏财': 'your wealth & desire',
  '七杀': 'your authority & structure', '正官': 'your authority & structure',
};

export const FAMILY_CLAUSE = {
  '比肩': 'the self the other four energies turn around', '劫财': 'the self the other four energies turn around',
  '正印': 'the ground you’re built on', '偏印': 'the ground you’re built on',
  '食神': 'how you meet and remake the world', '伤官': 'how you meet and remake the world',
  '正财': 'everything you treat as worth having and keeping', '偏财': 'everything you treat as worth having and keeping',
  '七杀': 'the structure you answer to and grow into', '正官': 'the structure you answer to and grow into',
};

// Element-page (P11) family copy — the appetite the energy carries (para 1)
// and the "not X alone, but…" reframe (para 2). Composed with presence/role
// and the DM cycle at render time.
export const FAMILY_ELEMENT = {
  '比肩': { appetite: 'identity, autonomy, and the standard you hold yourself to', notAlone: 'not pride alone, but the self the other four energies turn around' },
  '劫财': { appetite: 'drive, contest, and the edge you sharpen against equals', notAlone: 'not pride alone, but the self the other four energies turn around' },
  '正印': { appetite: 'learning, care, and the roots that steady you', notAlone: 'not comfort alone, but everything that feeds and restores you' },
  '偏印': { appetite: 'insight, the oblique, and understanding that transmutes', notAlone: 'not comfort alone, but everything that feeds and restores you' },
  '食神': { appetite: 'making, voice, and the urge to put something into the world', notAlone: 'not talent alone, but everything you shape and send outward' },
  '伤官': { appetite: 'brilliance, invention, and expression that bends the rules', notAlone: 'not talent alone, but everything you shape and send outward' },
  '正财': { appetite: 'value, growth, and the things worth having', notAlone: 'not money alone, but everything you treat as worth acquiring and tending' },
  '偏财': { appetite: 'value, growth, and the things worth having', notAlone: 'not money alone, but everything you treat as worth acquiring and tending' },
  '七杀': { appetite: 'challenge, pressure, and the trials that forge you', notAlone: 'not control alone, but everything that tests you and steadies you' },
  '正官': { appetite: 'order, duty, and the structure worth answering to', notAlone: 'not control alone, but everything that tests you and steadies you' },
};

// Full persona reading (P12/P13), keyed by Ten-God 汉字. Authored to the
// deliverable's length: a read-lede tail ("the one who…"), a 1–2 paragraph
// R layer, a pulled line, and an X ("what to do with it"). Steward + Horizon
// are the verbatim Wood reference; the rest match its voice and shape.
// B26 R4 (9 December 2026): the words (code.facesContent.PERSONA_READING, station GOD/*.json persona_reading) are read
// from the content file through the loader, the ten gods in the order the table has always listed them.
export const PERSONA_READING = Object.fromEntries(['比肩', '劫财', '正印', '偏印', '食神', '伤官', '正财', '偏财', '七杀', '正官'].map((god) => {
  const at = (form) => {
    const words = unit('code.facesContent.PERSONA_READING', god, form);
    if (words == null) throw new Error(`reading content: no unit at code.facesContent.PERSONA_READING > ${god} > ${form}`);
    return words;
  };
  return [god, { ledeTail: at('ledeTail'), r: [at('r.1'), at('r.2')], pull: at('pull'), x: at('x') }];
}));

// Persona reading pages (P12/P13): the life-domains this face rules, plus the
// Seeker gate copy. Authored Wood-first (§8 of the deliverable) — 正财 The
// Steward + 偏财 The Horizon are the reference personas; other gods fall back
// to the R/X + gate reading (no domain deep-dive) until authored. Icons: one
// of dom-wealth | dom-rel | dom-career | dom-health.
export const PERSONA_DOMAINS = {
  '正财': {
    secSub: 'The Steward shapes how you handle money, love, work and your own body. Open any one for its reading.',
    domains: [
      { icon: 'dom-wealth', name: 'Wealth', tease: 'Your home domain — security built in steady layers, and the fear of ever losing it.' },
      { icon: 'dom-rel', name: 'Relationships', tease: 'You love by providing and keeping. Loyalty runs deep; letting go runs hard.' },
      { icon: 'dom-career', name: 'Career', tease: 'You compound mastery. The long game rewards you where the quick pivot would not.' },
      { icon: 'dom-health', name: 'Health', tease: 'How holding-on settles in the body — where steadiness turns to tension. Seeker.', locked: true },
    ],
    gateLabel: 'Seeker — the full Steward reading',
    gateBody: 'Every domain in depth · where holding turns to hoarding · the season it tightens.',
  },
  '偏财': {
    secSub: 'The Horizon shows up most where timing and appetite decide the outcome.',
    domains: [
      { icon: 'dom-wealth', name: 'Wealth', tease: 'Upside over safety — you back the bet others hesitate on, and feel the swings.' },
      { icon: 'dom-career', name: 'Career', tease: 'You thrive on the new venture, the open lane — and stall when the work goes flat.' },
      { icon: 'dom-rel', name: 'Relationships', tease: 'Drawn to the spark of the new — where novelty helps, and where it costs. Seeker.', locked: true },
    ],
    gateLabel: 'Seeker — the full Horizon reading',
    gateBody: 'Every domain in depth · where reaching turns to restlessness · the season it spikes.',
  },
};
