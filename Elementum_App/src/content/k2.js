// ===================================================================
// ELEMENTUM · k2 — the ELEMENT_GOD depth corpus (K2 campaign)
// ===================================================================
// Owner construct ruling 2026-08-19 (the energy-page depth breakdown):
//   · grain: ELEMENT_GOD ×50 (element-flavored from day one)
//   · cell: overview (the "what it means" body, replaces the interim
//     mean line) + functional ×1 (owner re-ruling 2026-09-01: ONE line,
//     the god's FAMILY function per GOD_FN — cross-function effects
//     belong to the TG_PATTERN axis) + domain readings (one per the
//     god's ruled domains)
//   · position, layered: GOD_DOMAINS = the god's inherent ruling
//     domains (this file, ×10, free) · palace placement line = engine-
//     derived, PENDING the palace-noun vocabulary ruling
//   · tier: overview + functions + domain MAP free · domain READINGS
//     Seeker-gated
// Station truth: by_axis/json/ELEMENT_GOD/*.json (+ GOD/*.json domains).
// Register: K2 = god cost × element arena (REA_16 §2b-G), humanize gate,
// dashless. Corpus complete ×50 (2026-08-19): 土_偏印 template + 49 batched cells.
// B26 R4 (9 December 2026): the words of the map's variables are read from
// the content file (reading-content.json, built from the station) through
// the loader: the function labels (code.k2.K2_FUNCTIONS) and, in every
// cell, adj (ELEMENT_GOD.adj_chips), fnReading (ELEMENT_GOD.fn_reading) and
// edge (ELEMENT_GOD.edge). overview, functional, domain_readings and
// GOD_DOMAINS are no variables of the map (the new design draws none of
// them) and stay typed here.
// ===================================================================

import { unit } from './readingContentLoader.js';

const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
// The map spells the element of an ELEMENT_GOD_DIRECTION cell in English and the pole as its direction.
const ELEMENT_ID = { '木': 'wood', '火': 'fire', '土': 'earth', '金': 'metal', '水': 'water' };
const DIRECTION = { catalyst: 'grow', friction: 'release' };
const POLES = ['catalyst', 'friction'];
const THREE = [1, 2, 3];
const cellAt = (element, god, pole) => `${ELEMENT_ID[element]}_${god}_${DIRECTION[pole]}`;
// adj: the three chips of each pole
const adjOf = (element, god) => Object.fromEntries(POLES.map((pole) => [pole, THREE.map((n) => need('ELEMENT_GOD.adj_chips', cellAt(element, god, pole), String(n)))]));
// fnReading: for each pole a definition and a ledger of three words, each with its three angles
const fnReadingOf = (element, god) => Object.fromEntries(POLES.map((pole) => {
  const at = (form) => need('ELEMENT_GOD.fn_reading', cellAt(element, god, pole), form);
  return [pole, {
    define: at('define'),
    ledger: THREE.map((n) => ({ word: at(`ledger.${n}.word`), angles: { drive: at(`ledger.${n}.angles.drive`), cost_self: at(`ledger.${n}.angles.cost.self`), cost_others: at(`ledger.${n}.angles.cost.others`) } })),
  }];
}));
// edge: the lead, the three ruling domains it speaks, and the bar it draws on
const edgeOf = (element, god) => {
  const at = (form) => need('ELEMENT_GOD.edge', `${element}_${god}`, form);
  return { lead: at('lead'), domains: THREE.map((n) => at(`domains.${n}`)), metric: at('metric') };
};

// God → its ONE function (owner 2026-09-01: each god owns its FAMILY's
// §5f function; cross-function effects belong to the TG_PATTERN axis).
export const GOD_FN = {
  '比肩': 'body', '劫财': 'body',
  '偏印': 'mind', '正印': 'mind',
  '食神': 'expression', '伤官': 'expression',
  '偏财': 'action', '正财': 'action',
  '七杀': 'order', '正官': 'order',
};

// The five functional categories (owner-ruled set, in render order).
// The label of each (code.k2.K2_FUNCTIONS) is read from the content file: the keys and their order stay here.
export const K2_FUNCTIONS = ['mind', 'expression', 'order', 'action', 'body'].map((key) => ({ key, label: need('code.k2.K2_FUNCTIONS', key) }));

// The god's inherent ruling domains (×10, everyday nouns; the classical
// 六亲 roles kept where they teach: Mother 正印 · Father 偏财 · Children 食神).
// God → its three RULING DOMAINS in the canonical taxonomy ×8 (owner
// 2026-10-15): fixed per god from the locked seat corpus (positions.js), the
// three domains its seven seats declare most, ties broken toward the god's
// nature. THE EDGE rows speak these words and tap into THE DOMAINS at the
// same word. GOD_DOMAINS below keeps the god-flavored nouns for the WHO RUNS
// IT layer and its K2 domain readings, pending the owner's ruling on those.
// Station truth: by_axis/json/GOD/*.json candidates.ruling_domains.
export const GOD_RULING_DOMAINS = {
  '比肩': ['Family', 'Growth', 'Social'],
  '劫财': ['Wealth', 'Social', 'Career'],
  '食神': ['Health', 'Family', 'Career'],
  '伤官': ['Mind', 'Career', 'Social'],
  '偏财': ['Wealth', 'Family', 'Social'],
  '正财': ['Wealth', 'Family', 'Career'],
  '七杀': ['Career', 'Health', 'Growth'],
  '正官': ['Family', 'Social', 'Career'],
  '偏印': ['Mind', 'Growth', 'Career'],
  '正印': ['Family', 'Mind', 'Health'],
};

export const GOD_DOMAINS = {
  '比肩': ['Peers', 'Independence', 'Self-reliance'],
  '劫财': ['Rivalry', 'Shared stakes', 'Boldness'],
  '食神': ['Expression', 'Enjoyment', 'Children'],
  '伤官': ['Talent', 'Performance', 'Defiance'],
  '偏财': ['Opportunity', 'Ventures', 'Father'],
  '正财': ['Wealth', 'Savings', 'Steady love'],
  '七杀': ['Pressure', 'Command', 'Crisis'],
  '正官': ['Career', 'Status', 'Order'],
  '偏印': ['Learning', 'Intuition', 'Solitude'],
  '正印': ['Knowledge', 'Shelter', 'Nurture'],
};

// K2 cells, keyed `${elementHanzi}_${god}` (×50, station-regenerated).
export const K2_CELLS = {
  '木_比肩': {
    overview: 'Your Wood moves as the Twin: growth that stands beside others without leaning on them. You rise the way two trees share a hillside, close enough to shelter each other, rooted enough to stand alone. Ambition, for you, is upward and personal. You measure yourself against your own last season, and quietly against the tree beside you.',
    functional: 'You have a plant’s kind of stamina, quiet and continuous, and you renew it with daylight and outdoor air.',
    adj: adjOf('木', '比肩'),
    fnReading: fnReadingOf('木', '比肩'),
    domain_readings: {
      Peers: 'Your peers are a grove of people growing in the same direction, each at a different speed. Comparing yourself with them feeds you and poisons you. Lean on the group for shelter, and measure your growth only against your own last year.',
      Independence: 'Independence for you means having your own soil, a plot, a craft, and an income that depends on no one else. Secure it early. You do badly when you have to grow in someone else’s garden.',
      'Self-reliance': 'You stay upright through storms that flatten louder people, and afterward you rarely mention the wind. When you have just moved or started over, let someone prop you up. A gardener stakes a new tree, and accepting that is not dependence.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '比肩'),
  },
  '木_劫财': {
    overview: 'Your Wood moves as the Rival: growth that races the grove. Another’s success reads to you as proof of reachable height, and it pulls you upward faster than any plan. You share ground generously and compete on it constantly. Handled well, that doubles every harvest. Handled loosely, the roots start strangling.',
    functional: 'You get your energy from competition and from moving outdoors, and you turn sour when you sit idle.',
    adj: adjOf('木', '劫财'),
    fnReading: fnReadingOf('木', '劫财'),
    domain_readings: {
      Rivalry: 'A worthy competitor makes you grow, the way a good year adds a ring to a tree. Keep each rivalry to a season. A race with no end stops training you and turns into a fight over the same ground.',
      'Shared stakes': 'You share naturally, be it a garden, a venture, or family land that several of you look after. Write down who owns which part before the fruit comes in. Shared ground grows the most and is fought over the hardest.',
      Boldness: 'Your daring comes on like spring, a sudden reach toward a chance others have not noticed yet. Trust it at the start of a venture and slow it down when a contract is on the table. In your excitement you bend into bad deals.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '劫财'),
  },
  '木_食神': {
    overview: 'Your Wood moves as the Artisan: growth that fruits. Everything you tend produces, gardens, projects, people, and the producing feels less like work than like season. You nourish by cultivating: patient feeding, honest pruning, harvests shared at the fence. Your gift ripens on its own schedule. Respect the schedule.',
    functional: 'Your words grow on people slowly and stay. You persuade the way spring does.',
    adj: adjOf('木', '食神'),
    fnReading: fnReadingOf('木', '食神'),
    domain_readings: {
      Expression: 'What you express ends up as something people get to taste and hold, like a garden, a meal, or a finished project. Make producing a rhythm, not an occasion. An orchard bears because bearing is what it does.',
      Enjoyment: 'You enjoy plenty in its natural forms, a full table, a noisy garden, each season marked with its own pleasures. Protect your quiet stretches as well. Your delight needs rest between crops, the way soil does.',
      Children: 'You are patient with children and students. You feed them, give them space, and let them grow at their own speed rather than yours, and you enjoy the raising more than the results.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '食神'),
  },
  '木_伤官': {
    overview: 'Your Wood moves as the Virtuoso: growth that will not stay trellised. You branch where the plan said hedge, flower out of season, and produce originality the way forests produce spring, excessively and without apology. Every constraint reads as a suggestion. Your best work grows exactly where they told you nothing could.',
    functional: 'You express yourself freely and in quantity. Your ideas come faster than any one format has space for.',
    adj: adjOf('木', '伤官'),
    fnReading: fnReadingOf('木', '伤官'),
    domain_readings: {
      Talent: 'You produce new ideas daily, far more than you have use for. A gift like that needs an editor, the way a forest needs clearings. Cut back your own abundance until your best ideas are the ones people see.',
      Performance: 'You perform by revealing something you have grown, often a project no one approved that is suddenly in bloom. Choose your moment. People who doubt seeds are won over when you show them flowers.',
      Defiance: 'You defy things quietly and without stopping, the way a plant grows over a wall and does not argue with it. You win by the time it is done. First make sure the wall you are growing over is not holding up your own ground.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '伤官'),
  },
  '木_偏财': {
    overview: 'Your Wood moves as the Horizon: growth that reaches for distant light. Opportunity, for you, is territory: new markets, new cities, branches extended where no one from home has grown. You expand naturally and prune reluctantly. What you gain comes through the reaching. Roots decide how much of it you keep.',
    functional: 'You move toward opportunity steadily. Each season you reach a little further, and you don’t give ground back.',
    adj: adjOf('木', '偏财'),
    fnReading: fnReadingOf('木', '偏财'),
    domain_readings: {
      Opportunity: 'You see opportunity where a market is unplanted or a niche is unclaimed, and what others call wilderness looks like fertile ground to you. Go and scout it. Test the soil before you move your whole life there.',
      Ventures: 'Your ventures grow in a cluster, several of them feeding off the same skills and contacts. Let each one mature before you start the next. You get into trouble by starting too many too fast, not by starting.',
      Father: 'The man who fathered you, or filled that place, was reaching, enterprising, and restless. Keep the reach wherever it shaped you. If it left you without firm footing, put that down yourself.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '偏财'),
  },
  '木_正财': {
    overview: 'Your Wood moves as the Steward: growth banked in rings. You build worth the way orchards do, planted early, tended patiently, harvested honestly, replanted always. Assets in your care grow. So do people. What you build is cumulative and alive, and it pays you for the seasons you refuse to rush.',
    functional: 'You build year by year. Your steady effort adds up quietly until it has become an estate.',
    adj: adjOf('木', '正财'),
    fnReading: fnReadingOf('木', '正财'),
    domain_readings: {
      Wealth: 'Your wealth works like an orchard, with assets that produce, patient growth, and income that comes in seasons. You like what grows by itself, such as a skill, a plot, or a stake left alone, and you let time do the heaviest lifting.',
      Savings: 'You save like someone filling a granary, putting harvests aside for the winters. Use the oldest of it first and reinvest what is left over. You keep a store so that you have the nerve to plant boldly.',
      'Steady love': 'You love the way a farmer works land, planting devotion deep, looking after it daily, and expecting it to bear for decades. Choose a partner who gardens the same way. Then keep courting them through each season, including the muddy ones.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '正财'),
  },
  '木_七杀': {
    overview: 'Your Wood moves as the General: growth under discipline. Your ambition climbs like bamboo, fast, segmented, unstoppable, turning pressure into height. You command by growing first, taking the arrows meant for everyone behind you. Just remember trees also bend. The rigid campaign is the one that snaps.',
    functional: 'You discipline yourself like a strict coach. You cut the extras, keep the goal, and hold to it for years.',
    adj: adjOf('木', '七杀'),
    fnReading: fnReadingOf('木', '七杀'),
    domain_readings: {
      Pressure: 'Pressure makes you grow faster, and deadlines, competition, and expectations work on you the way sunlight works on a plant. Pick the pressures that build you up, and drop the ones that only wear you down.',
      Command: 'You lead from the front, where you are first up, most exposed, and setting the pace. That inspires people and it also leaves you alone out there. Bring on deputies on purpose so the whole effort does not rest on you.',
      Crisis: 'When a crisis hits, you are the tree people shelter under. You bend, you hold, and you grow back what the storm took. After each one, look after yourself before anyone else, because giving shelter costs you something.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '七杀'),
  },
  '木_正官': {
    overview: 'Your Wood moves as the Magistrate: living order that grows. You build careers and codes like trellises, principled frames that help everything on them climb. Authority suits you when it nurtures. People accept your rules because your rules have leaves. Prune the dead ones each season and the frame stays believed in.',
    functional: 'Order suits you the way a good climate suits a tree. You grow straight inside a sound structure and warp without one.',
    adj: adjOf('木', '正官'),
    fnReading: fnReadingOf('木', '正官'),
    domain_readings: {
      Career: 'Your career grows like a managed forest, a little wider each year, with more responsibility and deeper ties to one good employer. Choose organizations where you would stay a decade. Moving every year throws away the slow gains you are built for.',
      Status: 'Respect builds around you a little each year, until you are the one people come to for advice without quite knowing how it happened. Let it happen. Stay within reach of the people just starting out.',
      Order: 'You set rules the way a gardener sets a trellis, to make growing easier and not to cage anyone. People take up the systems you design willingly. Go back over them each season, before the people using them outgrow the frame.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '正官'),
  },
  '木_偏印': {
    overview: 'Your Wood moves as the Alchemist: knowledge grown rather than gathered. Understanding grafts onto you slowly and lives, ideas cross-pollinating in ways textbooks never planned. Your learning is a garden with strange hybrids. Tend it privately as you must, then let people taste the fruit. It is stranger and better than you think.',
    functional: 'You think by grafting. You join ideas from far apart until something new takes hold and starts to grow.',
    adj: adjOf('木', '偏印'),
    fnReading: fnReadingOf('木', '偏印'),
    domain_readings: {
      Learning: 'You learn slowly and sideways, linking each new thing to what you already know. Formal courses feel too small for you, like a pot around a plant. Let yourself roam across mixed sources, and the combinations you come up with will surprise people.',
      Intuition: 'Your intuition works below your awareness for a long while and then hands you an answer all at once. Let a question rest. An answer you are unable to force overnight comes to you in its own season.',
      Solitude: 'Time alone is your greenhouse, where ideas get protected warmth before they meet the weather. Take that seclusion without guilt. Then bring your finished thoughts out to where other people get to walk among them.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '偏印'),
  },
  '木_正印': {
    overview: 'Your Wood moves as the Sage: living shelter, the teaching tree. Care in you grows canopies, patience wide enough for slow learners, roots that hold ground for whole families. What you know, you plant in people. It is the gentlest power in the system. Just keep one sunny patch that grows things purely for you.',
    functional: 'You think about how people grow. You look at someone and picture who they would become given the right seasons.',
    adj: adjOf('木', '正印'),
    fnReading: fnReadingOf('木', '正印'),
    domain_readings: {
      Knowledge: 'Your knowledge is alive and keeps spreading, and you teach it best by walking someone through it. You learn in order to pass it on. Teaching is how you take in more yourself.',
      Shelter: 'People rest under your patience and grow in your shade. They do not ask who looks after the one doing the sheltering. Arrange your own care, and do not wait for it to be offered.',
      Nurture: 'The care you received goes deep in you, like an old orchard. If you had it early, you lean on it and barely notice. Where there was too little, you grew your own. Look after yourself with the same hands you use for other people.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('木', '正印'),
  },
  '火_比肩': {
    overview: 'Your Fire moves as the Twin: a flame that burns on its own fuel and stands level with every other light. You warm a gathering without needing to lead it, and you bristle when anyone tries to carry you. Two torches burn brighter side by side. That is your theory of company, and mostly it works.',
    functional: 'Your energy is bright and social. Activity feeds you, and standing in someone else’s shadow drains you.',
    adj: adjOf('火', '比肩'),
    fnReading: fnReadingOf('火', '比肩'),
    domain_readings: {
      Peers: 'Your peers are as vivid as you are, with loud tables and sparks flying both ways. Comparison between you heats up into rivalry fast. Choose companions who celebrate your blaze and do not compete with you for air.',
      Independence: 'Your independence is a hearth of your own, a warmth no one dims by leaving. Build a life that stays lit in an empty house. Then company is a pleasure and stops being your fuel supply.',
      'Self-reliance': 'You get yourself going again after setbacks that put other people out, usually overnight. The skill to learn is resting without calling it defeat, the way coals are banked for the night. Then each restart costs you less.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '比肩'),
  },
  '火_劫财': {
    overview: 'Your Fire moves as the Rival: flame that leaps between torches. You catch ambition from the people around you and pass yours back doubled, the most contagious energy in any gathering. Stakes make you luminous. The same draft that spreads your fire can spread it thin, so choose which blazes are actually yours.',
    functional: 'Your energy flares up when you have company and something at stake. Afterward you need real darkness to recover.',
    adj: adjOf('火', '劫财'),
    fnReading: fnReadingOf('火', '劫财'),
    domain_readings: {
      Rivalry: 'A rival close by focuses you more than anything else does. Keep your rivalries playful, with races, games, and friendly scoreboards. That way the heat builds friendship and does not leave damage behind.',
      'Shared stakes': 'You fund things and join in easily, splitting the bill and the risk in one warm gesture. Your enthusiasm signs before your judgment has read the page. Give each shared venture one cool-headed morning of review before you put more in.',
      Boldness: 'Your boldness sets other people off, so its consequences multiply. Lead only the charges worth leading. When you choose what you set alight, you build something people gather around. When you don’t, you build regrets.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '劫财'),
  },
  '火_食神': {
    overview: 'Your Fire moves as the Artisan: warmth that cooks instead of burns. You turn heat into hospitality, talent into entertainment, an ordinary evening into something people retell for years. Pleasure is your medium and generosity your technique. The feast only fails when the cook forgets to eat.',
    functional: 'You express yourself through warm performances. Your stories, meals, and toasts leave the people around you glowing.',
    adj: adjOf('火', '食神'),
    fnReading: fnReadingOf('火', '食神'),
    domain_readings: {
      Expression: 'You express yourself at a lit table, by cooking, performing, hosting, and celebrating. It is real art, so treat it that way. The gatherings you put together are the memories your whole circle keeps.',
      Enjoyment: 'You enjoy things loudly and generously, and your appetite lifts whatever you turn it on. Your discipline is to savor more than you consume, with fewer and better feasts. You taste more when you eat slowly.',
      Children: 'With the young you are the warm hearth, full of fun, food, and festivals. They remember your kitchen as childhood itself. Add one steady ritual to all that sparkle, so they get warmth on a schedule they are able to lean on.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '食神'),
  },
  '火_伤官': {
    overview: 'Your Fire moves as the Virtuoso: light that must be seen. You are the flare, the show, the opinion that ignites the whole street, talent with a spotlight built in. Attention comes to you like oxygen and behaves like it too. Managed, you illuminate everything. Unmanaged, you are magnificent arson.',
    functional: 'You express yourself like fireworks, dazzling, loud, and hard to forget. Now and then you singe the people sitting closest.',
    adj: adjOf('火', '伤官'),
    fnReading: fnReadingOf('火', '伤官'),
    domain_readings: {
      Talent: 'Your gift is bright and public. You perform, you persuade, and you light up an idea until other people finally see it. You need an audience the way a flame needs air. Book the stage and stop apologizing for wanting one.',
      Performance: 'You are at home when you perform, in the pitch, on the stage, at the moment all eyes turn to you. Rehearse enough to deserve the attention you draw. When you bring both brilliance and preparation, it looks effortless from where the audience sits.',
      Defiance: 'When you defy someone, people see it. You say no in public and you burn the bridge. Some bridges deserve it. Count to ten anyway, and keep a list of the ones that lead home, so those stay standing.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '伤官'),
  },
  '火_偏财': {
    overview: 'Your Fire moves as the Horizon: light that spends itself gladly. Opportunity finds you at gatherings, doors open for your laugh, and money arrives in blazes and leaves by the same door. You are the guest every host wants at the table. Learn to pocket the bread, and the feast never really ends.',
    functional: 'You grab chances fast. You shine when the opening is brief, and you get bored by long, steady processes.',
    adj: adjOf('火', '偏财'),
    fnReading: fnReadingOf('火', '偏财'),
    domain_readings: {
      Opportunity: 'Chances come to you through people, as a tip over dinner or a partner you met at a party. Keep circulating, because that is honestly how you earn. Write things down before the evening ends.',
      Ventures: 'Your ventures are at their best at launch, at an opening or a campaign with a crowd watching. Pair each bright start with a caretaker who loves the quiet part afterward. That partnership is where you keep your gains.',
      Father: 'Whoever played the father for you was warm and irregular, with charisma, generosity, or absence arriving in bursts. You inherited his shine and his volatility. Spend the first freely, and insure yourself against the second.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '偏财'),
  },
  '火_正财': {
    overview: 'Your Fire moves as the Steward: a hearth, not a bonfire. You keep warmth the way households keep flame, fed regularly, banked at night, never wasted on show. Your providing glows: steady income, warm table, festivals on schedule. It is the rarest fire, the kind that lasts.',
    functional: 'You keep your work at a heat you are able to sustain. Your output stays consistent, and it doesn’t need rescuing.',
    adj: adjOf('火', '正财'),
    fnReading: fnReadingOf('火', '正财'),
    domain_readings: {
      Wealth: 'You earn brightly, spend on the warmth of your household, and prefer steady to spectacular. Pay for the gatherings and for the investments. A warm home is what your money is for.',
      Savings: 'You save for warmth, building a reserve that keeps the winters kind. Make it automatic so a celebration does not raid the woodpile. You recover fast when you have something banked, and slowly when the grate is empty.',
      'Steady love': 'You love like a kept flame, with daily warmth, faithful attention, and romance on the calendar and off it. Your constancy is the gift. Add a spark on purpose now and then, so neither of you takes the warmth for granted.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '正财'),
  },
  '火_七杀': {
    overview: 'Your Fire moves as the General: heat weaponized into will. You command like a charge, blazing conviction that armies of ordinary people find themselves following. Crisis makes you luminous. Peacetime makes you dangerous to furniture. Aim the cannon, always. Unaimed, this much fire tests every relationship it warms.',
    functional: 'You hold strict discipline where the pressure is highest, and you enforce it on yourself before anyone else feels it.',
    adj: adjOf('火', '七杀'),
    fnReading: fnReadingOf('火', '七杀'),
    domain_readings: {
      Pressure: 'Pressure lights you up, and high stakes turn your heat into focus. When you have no real battle you invent one. Keep a worthy campaign going at any given time, at work or in your body.',
      Command: 'You lead with a vision hot enough to melt objections, and people follow the light. Watch how far your heat reaches. Hand the discipline to cooler heads, because yours would burn people.',
      Crisis: 'In a crisis you move while other people are still weighing it up, and you usually win. Afterward, check who got hurt in the rush, yourself included.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '七杀'),
  },
  '火_正官': {
    overview: 'Your Fire moves as the Magistrate: civic light, authority that illuminates. You carry rules the way lighthouses carry flame, visibly, warmly, for everyone’s navigation. People follow your lead because it brightens rather than binds. Office becomes you. Keep the light public and tended, and rank will keep arriving on its own.',
    functional: 'You carry your standards like a lantern. Other people steer by them, and keeping them lit costs you personally.',
    adj: adjOf('火', '正官'),
    fnReading: fnReadingOf('火', '正官'),
    domain_readings: {
      Career: 'Your career runs on service people get to see, in roles where leading and shedding light are the same act. Teaching, governance, and being the public face of a good system all fit. Look for a platform with real substance behind it.',
      Status: 'Your standing is bright and it is watched, because your warmth draws credit and scrutiny together. Live as if you were lit up, because you are. If your glow is honest, it survives being inspected.',
      Order: 'People follow your rules because you showed them the purpose behind each one. Few people govern that way. Write the rules down as well, so they still work when you are gone.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '正官'),
  },
  '火_偏印': {
    overview: 'Your Fire moves as the Alchemist: illumination in a closed vessel. Your insight comes in flashes, sudden clarity that lights a whole cavern, then dims while you sketch what you saw. You understand things sideways, by vision rather than proof. Keep notebooks. The flashes are real, and unrecorded lightning teaches no one.',
    functional: 'You think in flashes. The whole answer arrives at once, and you work out the proof afterward.',
    adj: adjOf('火', '偏印'),
    fnReading: fnReadingOf('火', '偏印'),
    domain_readings: {
      Learning: 'You learn in bursts. For weeks you take in little, then a spark catches and you get through a whole field in days. Respect that cycle. Keep material stacked and ready for when the spark comes.',
      Intuition: 'Your intuition comes as a vision, sudden and whole, and it is right more often than you know how to explain. Write it down at once. You lose the picture faster than the truth in it stops being true.',
      Solitude: 'You need to be alone to see your own flashes of insight, because a crowd washes them out. Set aside real darkness, with evenings unplugged and questions you hold alone. Then carry what you saw back out to people.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '偏印'),
  },
  '火_正印': {
    overview: 'Your Fire moves as the Sage: hearth-wisdom, knowledge kept warm for others. You learned at somebody’s fireside, or built the fireside you never had, and now people gather at yours, fed soup and stories and courage. Your teaching glows rather than lectures. Keep logs aside for your own cold nights too.',
    functional: 'You think in warm stories. You keep what you know as tales, and they teach people without a lecture.',
    adj: adjOf('火', '正印'),
    fnReading: fnReadingOf('火', '正印'),
    domain_readings: {
      Knowledge: 'You keep what you know as stories, and you pass them on by telling them. You remember what mattered, not what was in the footnotes. Tell them often, because a story left untold goes cold.',
      Shelter: 'People come to you cold and leave believing in themselves, as if they had sat by a fire. That is a rare thing to give. Notice who only visits to warm their hands, and ration your warmth to match.',
      Nurture: 'The nourishing you received glows in you. When it arrived early, you rely on it without a thought. If the home you grew up in was cold, you lit your own fire. Let someone look after you for once.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('火', '正印'),
  },
  '土_比肩': {
    overview: 'Your Earth moves as the Twin: ground that holds its own plot beside everyone else’s. You are the neighbor with the straight fence, generous across it, immovable about where it runs. Belonging matters to you, but merger does not. You stand with people the way hills stand in a range: together, and entirely yourselves.',
    functional: 'Your energy is steady like bedrock. You stay unhurried under long loads, and a regular routine restores you.',
    adj: adjOf('土', '比肩'),
    fnReading: fnReadingOf('土', '比肩'),
    domain_readings: {
      Peers: 'Your friends are solid people like you, with ground of their own and no designs on yours. Swap help with them freely, the way good neighbors do across a fence. The neighbors you still respect at seventy are the real wealth here.',
      Independence: 'For you, independence means owning your ground, with a home, a trade, and a name that stands without a cosigner. You get there because you won’t settle for less. Leave a way in for other people.',
      'Self-reliance': 'You carry your own troubles and take in other people’s overflow, and you don’t complain about either. Twice a year, let someone else do the shoveling on your side. You stay steadier if you stop being the floor under the whole world as well.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '比肩'),
  },
  '土_劫财': {
    overview: 'Your Earth moves as the Rival: ground that expands by wager. You bet acreage where others bet coins, patient about the campaign, bold about the claim. Shared land, family stakes, and joint holdings follow you through life. You win them by daring and keep them by the paperwork you almost skipped.',
    functional: 'You run like heavy machinery. You start slowly, you are formidable once engaged, and you need scheduled idle time.',
    adj: adjOf('土', '劫财'),
    fnReading: fnReadingOf('土', '劫财'),
    domain_readings: {
      Rivalry: 'You compete over territory and you take your time, whether it is a competing shop or a sibling’s share of land. Win by building something better, not by gripping harder what you have. What you gain by improving it stays yours.',
      'Shared stakes': 'Each significant thing you own ends up shared with someone at some point, through family land, a joint venture, or a marriage. Agree early on who holds what, put it in writing, and go over it together once a year. Your wealth grows best where it is shared.',
      Boldness: 'Once in a while you make a daring move that shifts a great deal, like buying land unseen or calmly taking an advantage. Your bets are heavy, so leave time between them. You recover slowly from the ones that go wrong.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '劫财'),
  },
  '土_食神': {
    overview: 'Your Earth moves as the Artisan: ground that sets a table. Nourishment is your native act, the meal made, the household provisioned, the comfort arranged before anyone asked. You produce abundance the way fields do, reliably and without spectacle. People leave your care fed in ways they cannot fully name.',
    functional: 'You show love by providing more than by announcing it. A full pantry is how you tell people you care.',
    adj: adjOf('土', '食神'),
    fnReading: fnReadingOf('土', '食神'),
    domain_readings: {
      Expression: 'You express yourself by keeping a good table and a comfortable home, through cooking and the craft of looking after people. It looks humble, and whole families run on what you make each day.',
      Enjoyment: 'You like the settled pleasures, such as a harvest meal, familiar comforts, and the deep satisfaction of having enough. Enjoy what you have gathered as well as storing it. You filled the pantry for feasts as much as for winters.',
      Children: 'Children grow sturdy in your care because you feed them on time, hold them warmly, and raise them on a steady rhythm. They bring their own children back to your house one day. Build it with that in mind.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '食神'),
  },
  '土_伤官': {
    overview: 'Your Earth moves as the Virtuoso: ground that refuses to stay flat. You produce solid, startling things, the building nobody zoned, the old order reimagined from bedrock. Your rebellion wears work boots. It shows up early, builds the alternative, and lets the results argue. Slow genius, permanent output.',
    functional: 'You express yourself by building. You would rather show people a working model than tell them about the idea.',
    adj: adjOf('土', '伤官'),
    fnReading: fnReadingOf('土', '伤官'),
    domain_readings: {
      Talent: 'Your gift is building for real the things other people only talk about. It grows with patience, so choose projects that deserve years of your life. What you build will outlast the clever remarks made about it.',
      Performance: 'You show what you are worth through results, like a finished bridge on its opening day. Hold the opening and invite people in to see what you built. Even solid work is better for being shown.',
      Defiance: 'You rarely rebel, and when you do it is slow and it changes the whole landscape. Once you finally move against the way something is set up, you replace it. Save that force for what matters and let the small irritations go.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '伤官'),
  },
  '土_偏财': {
    overview: 'Your Earth moves as the Horizon: ground that acquires. You accumulate opportunity the way land accumulates value, steadily, tangibly, with paperwork. Your ventures have foundations, your windfalls become holdings, and your generosity comes deeded. Money stays with you because you give it somewhere to live.',
    functional: 'You go after things carefully. You study the chance, close the deal slowly, and keep what you get.',
    adj: adjOf('土', '偏财'),
    fnReading: fnReadingOf('土', '偏财'),
    domain_readings: {
      Opportunity: 'Your best chances are things you are able to touch, such as property, stock on shelves, or a business with a floor and a set of keys. You are right to distrust what exists only on paper. Walk the ground before you buy it, and buy ground more often than promises.',
      Ventures: 'Put your money into ventures with weight to them, meaning real assets, a real product, and margins that add up. Let them compound and be patient. The dull holdings you keep quietly do better than the exciting stories other people tell.',
      Father: 'Your father, or whoever stood in his place, sits at the base of how you acquire things. He was tied to property and providing, or his absence weighed on you. What he built or failed to build shaped the way you go after things. Build yours on what you have checked for yourself.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '偏财'),
  },
  '土_正财': {
    overview: 'Your Earth moves as the Steward: ground that keeps. This is stewardship in its home element, doubled: holdings maintained, households provisioned, value settled into soil. What enters your care appreciates. The risk is weight for its own sake. Keep the estate serving the family, not the family serving the estate.',
    functional: 'You keep things in repair without a break. You mend the fence, pay the tax on time, and stick to the schedule.',
    adj: adjOf('土', '正财'),
    fnReading: fnReadingOf('土', '正财'),
    domain_readings: {
      Wealth: 'Your wealth sits in solid things like property, goods that last, and businesses you hold the deeds to. This suits you, and what you hold stays held. Spread it just enough that one bad season does not take the whole farm.',
      Savings: 'You save the way rock forms, one layer on top of another, until the reserve is deep. The hard part for you is knowing when you have enough. Set that number, then let what comes in above it pay for the life you are living now.',
      'Steady love': 'You love for good, in the way that leads to marriage. You build the home, share the name, and assume the decades ahead. Say that assumption out loud now and then, because your partner likes to be chosen again.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '正财'),
  },
  '土_七杀': {
    overview: 'Your Earth moves as the General: mass mobilized. Your authority is siege-grade, patient, inevitable, built of logistics and will. You do not charge. You surround, supply, and wait, and what you press eventually yields. People obey your stillness more than others’ shouting. Use that gravity on real fortresses.',
    functional: 'You keep a small number of firm rules, and you don’t make exceptions when you are tired or under pressure.',
    adj: adjOf('土', '七杀'),
    fnReading: fnReadingOf('土', '七杀'),
    domain_readings: {
      Pressure: 'You turn pressure into something to stand on, and loads that flatten other people steady you. The risk is how much you let pile up. Like a mountain, you crack first where it doesn’t show, so check the strain you have started calling normal.',
      Command: 'You lead by not moving. Your standard holds and a decision you have made stays made, which builds a great deal of order around you. Keep one way open for people to ask you to reconsider, or your firmness turns into a wall that shuts them out.',
      Crisis: 'When things fall apart you stay steady, take the shock, and give other people somewhere to stand. Once it is over, look at what it cost you as well. Even solid ground keeps a record of each quake, and so do you.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '七杀'),
  },
  '土_正官': {
    overview: 'Your Earth moves as the Magistrate: bedrock law, order with geological patience. You hold standards the way mountains hold borders, unmoved, unhurried, outlasting every argument. Institutions rest on people like you. The honor is real and so is the load. Survey what you carry, and set down the duties that were never yours.',
    functional: 'You are the wall other people build against. Keeping order is less a duty you perform than part of who you are.',
    adj: adjOf('土', '正官'),
    fnReading: fnReadingOf('土', '正官'),
    domain_readings: {
      Career: 'You do the foundation work in a career, in operations, governance, and the roles that hold the rest up. You advance as people come to trust you over time. Ask for the title once you have earned it, because your habit is to ask for too little.',
      Status: 'Your reputation builds slowly and is very hard to wear away. People work out where they stand by looking at you, the way they would use a landmark. Accept that quietly, and stay easy to reach.',
      Order: 'Your rules feel less like orders and more like the lay of the land, and things stay where you put them. Go back over those rules once a year. Circumstances shift, and you are the last one to shift with them.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '正官'),
  },
  '土_偏印': {
    overview: 'Your Earth carries the Alchemist’s current: nourishment that arrives as understanding rather than comfort. This is ground that reads before it feeds, soil that turns experience over slowly until it becomes insight. It shelters you the way a library shelters, quiet, stocked, slightly apart, and it asks one rent: time alone to do the turning.',
    functional: 'You think slowly and by side routes. You link things other people keep apart and reach conclusions straight logic misses.',
    adj: adjOf('土', '偏印'),
    fnReading: fnReadingOf('土', '偏印'),
    domain_readings: {
      Learning: 'This Earth feeds you best through learning, and the private kind more than the classroom kind. You study an obsession at midnight or enter a field by the side door. Take one strange subject at a time. What you learn this way outlasts what you learned for a grade.',
      Intuition: 'Your hunch shows up before your reasons do, and it usually turns out to be holding up the whole decision. Treat that sudden knowing as a first draft. Trust it enough to write it down, and doubt it enough to check the math by morning.',
      Solitude: 'You need time alone, and you end up taking it whether you plan it or not. When you choose it, your best material comes out of it. When it just happens, you drift away from the people who were waiting for you outside the study.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '偏印'),
  },
  '土_正印': {
    overview: 'Your Earth moves as the Sage: mother ground, nurture in its home element, doubled. You hold people the way land holds houses, unconditionally, for generations, without once mentioning the load. Wisdom settles in you and stays. The whole village builds on your patience. Somewhere in the acreage, keep a field that feeds only you.',
    functional: 'You think across generations. You ask what held the family together before and what will hold it together next.',
    adj: adjOf('土', '正印'),
    fnReading: fnReadingOf('土', '正印'),
    domain_readings: {
      Knowledge: 'What you know has settled in over years, the practical kind of wisdom a whole village comes to ask about. You know what actually works. Write it down, so that you are not the only copy.',
      Shelter: 'You are the home people come back to between each attempt they make at the world. Being that home is sacred work with no closing time. Tell people when you are available and when you are not, because you need rest the way a field needs a fallow year.',
      Nurture: 'The care you were given sits underneath all you do. If it came early, you draw on it without thinking. If it was missing, you became the steady one yourself. Keep one part of your life that is only for you.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('土', '正印'),
  },
  '金_比肩': {
    overview: 'Your Metal moves as the Twin: a standing force that meets the world edge-first and equal. Nothing about you waits for permission. You hold your line the way a blade holds its shape, and you respect exactly the people who hold theirs. Company, for you, is two swords in one sheath: close, parallel, never fused.',
    functional: 'Your energy is even and tempered. You are slow to tire and slow to bend, and working alone restores you.',
    adj: adjOf('金', '比肩'),
    fnReading: fnReadingOf('金', '比肩'),
    domain_readings: {
      Peers: 'The people beside you are as keen as you are. They are rivals you respect, colleagues you measure yourself against, and friends who earned their place. Keep two or three whose standards match yours. You get better by rubbing up against them, and that is your social life.',
      Independence: 'Independence is what you are made of. You do not put it on for show. Protect it without closing yourself off. Alone you stay sharp and unused, and your edge is for work that matters.',
      'Self-reliance': 'You carry your own weight, and the people around you feel it. The practice to add is borrowing well, one tool, one favor, or one opinion at a time. Even your strengths were shaped with other people’s help.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '比肩'),
  },
  '金_劫财': {
    overview: 'Your Metal moves as the Rival: an edge that sharpens against other edges. Competition wakes you up, stakes clarify you, and you cut boldest when something real is on the table. Money and metal both change hands fast around you. The trick of your life is dueling without wounding, and betting without handing over the sword.',
    functional: 'Your energy spikes for contests and crashes after. Build recovery into the schedule like a trainer would.',
    adj: adjOf('金', '劫财'),
    fnReading: fnReadingOf('金', '劫财'),
    domain_readings: {
      Rivalry: 'You sharpen yourself on a rival, and you improve fastest with a named competitor in view. Pick rivals worth becoming, because you take on their shape. End each rivalry the day it stops sharpening you and starts to chip you.',
      'Shared stakes': 'You put money in alongside people easily, in ventures, splits, and loans between friends. You like clean edges, so keep clean paperwork. Your partnerships last when you make the terms as clear-cut as the trust.',
      Boldness: 'Your nerve is a surgeon’s, and you are boldest when the cut is clear. Practice matching the size of the bet to the opening. Use full force on a chance that deserves it, not on each one that glints.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '劫财'),
  },
  '金_食神': {
    overview: 'Your Metal moves as the Artisan: an edge that makes beautiful, useful things instead of wounds. Craft flows out of you calmly, finished on the first pass more often than seems fair. You feed people with precision, the perfectly chosen gift, the exact right word, and your pleasure runs quiet and specific.',
    functional: 'You say precise, kind things that people keep. Your compliments are engraved, not sprayed.',
    adj: adjOf('金', '食神'),
    fnReading: fnReadingOf('金', '食神'),
    domain_readings: {
      Expression: 'You express yourself through craftsmanship. You make things exactly, place words cleanly, and show your taste in each piece you put out. You don’t need volume. One finished piece says what an hour of talk does not, so keep finishing pieces.',
      Enjoyment: 'You enjoy things like a connoisseur of the specific, such as the correct knife, the true note, or a single well-made thing. Pay for those pleasures without guilt. Exact enjoyment like this is how you get your edge back.',
      Children: 'With children and the people you mentor, you teach through craft. You show them how your hands do it, trust them with tools early, and keep your standards warm. What they take from you is the quiet confidence of making things properly.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '食神'),
  },
  '金_伤官': {
    overview: 'Your Metal moves as the Virtuoso: an edge that performs. You cut with style, argue like a fencing match, and produce work so sharp it draws blood and applause in the same stroke. Standards bore you unless you set them. Authority irritates you unless it earned itself. The world calls it attitude. It is precision refusing dullness.',
    functional: 'Your wit is sharp and easy to quote. People fear your reviews, and they collect them too.',
    adj: adjOf('金', '伤官'),
    fnReading: fnReadingOf('金', '伤官'),
    domain_readings: {
      Talent: 'Your gift is a level of finish other people are unable to reach. Sign your work, show it, and price it properly. If you keep that brilliance hidden, people read it as arrogance with no proof behind it.',
      Performance: 'You perform with precision, in a flawless delivery or a contest won in front of people. Choose stages that reward exactness, such as competitions, critiques, and crafts. Applause for being sharp is the kind that pays your way.',
      Defiance: 'Your defiance shows up as standards you won’t lower, whoever is asking. Aim it at careless work, not at every person in charge. When you push back, bring the work that proves your point.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '伤官'),
  },
  '金_偏财': {
    overview: 'Your Metal moves as the Horizon: an edge pointed outward. You mint opportunity, spotting value with an assayer’s eye and striking while metal is hot. Deals sharpen you, markets read like open books, and money is a tool you handle without trembling. Your precision is what pays. Fence one treasury it cannot touch.',
    functional: 'You have a sense of timing that other people envy. You approach an opportunity with care and then act decisively.',
    adj: adjOf('金', '偏财'),
    fnReading: fnReadingOf('金', '偏财'),
    domain_readings: {
      Opportunity: 'You spot an opening as clearly as a flaw in ore, in an asset priced too low or a moment others misjudged. Trust your eye and question your appetite. Two ventures you commit to deeply beat ten you only scratch at.',
      Ventures: 'Your ventures do best as precision plays, where you trade on quality, on timing, or on a craft turned into a business. Build each one like a blade, with a defined edge, a clean handle, and a known length. Do that and your record stays one people envy.',
      Father: 'Your father, or a man in his position, stood for standards, trade, or discipline, and you see his mark in how you value things. Settle your accounts with him. Honoring him counts as payment, and so does forgiving him.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '偏财'),
  },
  '金_正财': {
    overview: 'Your Metal moves as the Steward: an edge in service of what it keeps. You maintain value with a craftsman’s discipline, tools oiled, accounts true, promises weighed before signing. Nothing gaudy, everything durable. What passes through your hands leaves better organized, and what stays becomes quietly excellent.',
    functional: 'You do the work with clean precision. You waste no material, redo no work, and account for every screw.',
    adj: adjOf('金', '正财'),
    fnReading: fnReadingOf('金', '正财'),
    domain_readings: {
      Wealth: 'You earn exactly, keep your money in good order, and let it compound without drama. You are not flashy about money, and you hate not knowing where it went. Buy the thing that still earns its place a year on, and treat your own skills the same way.',
      Savings: 'You save like an armorer, keeping a reserve for protection and counting it often. Your savings serve your life, so define what they are there to defend. Inside those lines, spend without guilt.',
      'Steady love': 'You love by keeping things in good repair. You are reliable, you keep promises, and your care does not wear thin. Choose someone who values upkeep. Then schedule delight as faithfully as you schedule the checks.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '正财'),
  },
  '金_七杀': {
    overview: 'Your Metal moves as the General: edge given rank. Pressure organizes you, crisis promotes you, and your will cuts through what committees cannot. This is the sword in its born office, decisive, disciplined, feared a little and needed often. Command the campaigns worth blood. Sheathe everywhere else.',
    functional: 'Your rules are few and firm, like orders in the field. You apply them to your own conduct first.',
    adj: adjOf('金', '七杀'),
    fnReading: fnReadingOf('金', '七杀'),
    domain_readings: {
      Pressure: 'Pressure is your forge, and you harden well under loads that crack other people. Look for arenas with real stakes. Comfort dulls you faster than any opponent does.',
      Command: 'Command fits you the way a sword fits its grip. You are tested in it, and you are dangerous when idle. Take charge when the mission deserves it, and practice the harder skill of handing command over while keeping your edge.',
      Crisis: 'A crisis makes you simple and effective. You sort what matters, decide, and act. People remember your calm longer than the emergency. Keep one habit for afterward, which is to put your tools in order and talk through what you felt.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '七杀'),
  },
  '金_正官': {
    overview: 'Your Metal moves as the Magistrate: the law in its own element. Rules read to you like well-machined parts, and you keep them because precision deserves keeping. Rank finds you early, trust follows, and your signature means something. The discipline is real steel. Just check, yearly, that the code you enforce is still one you believe.',
    functional: 'You are the measure other people set themselves by. You are exact and upright, and honest about your own limits.',
    adj: adjOf('金', '正官'),
    fnReading: fnReadingOf('金', '正官'),
    domain_readings: {
      Career: 'You climb by being correct, with credentials, rank, and a record without dents. Institutions promote you because you are what their rules were written to produce. Pick the ones whose rules are worthy of you.',
      Status: 'You earn your standing slowly and it is hard to tarnish. Protect it without worshiping it. Your reputation is a tool for doing right on a larger scale. It is not the point of the work.',
      Order: 'You produce order the way a mint produces coins, to one standard that people trust and pass around. The systems you touch stay fixed. Leave a little tolerance in each spec, because a perfect fit cracks when conditions change.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '正官'),
  },
  '金_偏印': {
    overview: 'Your Metal moves as the Alchemist: a mind that refines. You take raw knowledge and smelt it, testing claims, discarding slag, keeping only what rings true when struck. Your insight is assay-grade and arrives in solitude. Share the refined ingots. The lonely part of the craft is the furnace, not the life.',
    functional: 'You think by refining. You test an idea, throw out what is wrong in it, and keep what holds.',
    adj: adjOf('金', '偏印'),
    fnReading: fnReadingOf('金', '偏印'),
    domain_readings: {
      Learning: 'You learn by testing, and you strike each teaching against the evidence before you accept it. You take things in slowly and keep them for good. Choose dense material that is worth the effort, because shallow content wastes your time.',
      Intuition: 'You have a feel for what has falsehood mixed into it, the way a metalworker hears an impure alloy. When something rings wrong to you, it is wrong. Trust your ear and check the details later.',
      Solitude: 'Solitude is your workshop, and your insight forms only with the door closed. Protect those hours without apology. Open the shop some evenings, because what you have refined is worth little until you share it.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '偏印'),
  },
  '金_正印': {
    overview: 'Your Metal moves as the Sage: tempered care, nurture with a fine edge of standards. You were shaped by teachings that held you to something, and you shelter others the same way, protection that also sharpens. Knowledge in your keeping stays true. Let some care through unpolished. Warmth needs no proofing.',
    functional: 'You think in tested principles. You keep a piece of knowledge because it held up when it was struck.',
    adj: adjOf('金', '正印'),
    fnReading: fnReadingOf('金', '正印'),
    domain_readings: {
      Knowledge: 'You keep fewer books than most people, and you have tested each of them until it is ready to use at once. You trust what has survived testing. Be strict about what you keep, and reread the masters yearly. Depth is your advantage.',
      Shelter: 'People arrive at your bench bent out of shape and leave straightened. You protect them by making them stronger. Remember that some visitors need only warmth, and that not every crack is asking you to fix it.',
      Nurture: 'What you were given in care holds true in you like steel. Given early, it is a supply you draw from freely. If you went without, you set a standard of your own. Keep your precision, and grade yourself and others more gently.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('金', '正印'),
  },
  '水_比肩': {
    overview: 'Your Water moves as the Twin: a current that keeps its own channel while running beside others. You match people without merging into them, fluent in company, private in depth. Two rivers to the same sea is your model of friendship: shared direction, separate water, and no argument about whose current is whose.',
    functional: 'Your energy runs like a current. You put out even work for weeks, then you need a quiet season to refill.',
    adj: adjOf('水', '比肩'),
    fnReading: fnReadingOf('水', '比肩'),
    domain_readings: {
      Peers: 'Your peers travel beside you, heading the same way by different routes. You pick up companions in each place you pass through. Keep a few for the whole length of the journey, not only the pretty stretches.',
      Independence: 'To be independent, you need your own source, with income, opinions, and moods that no one upstream controls. Protect that source. You are free to bend on all the rest.',
      'Self-reliance': 'You go around the obstacles other people need rescuing from, so smoothly that no one notices there was one. Every so often, say the obstacle out loud. You deserve a witness even when you manage alone.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '比肩'),
  },
  '水_劫财': {
    overview: 'Your Water moves as the Rival: current that races current. You compete the way tides do, quietly, continuously, gaining by inches that look like accidents. Shared flows suit you: pooled funds, joint journeys, split winnings. Just remember that merged water is hard to unmix. Mark what is yours before the confluence.',
    functional: 'Your energy rises and falls like a tide. Learn your own pattern and plan your weeks around it.',
    adj: adjOf('水', '劫财'),
    fnReading: fnReadingOf('水', '劫财'),
    domain_readings: {
      Rivalry: 'You keep your rivalries out of sight. You race without saying so, measure in silence, and gain position without a ripple. Bring one or two into the open. A rivalry you name and laugh about does more for you than ten secret ones.',
      'Shared stakes': 'Money and effort collect around you, in group funds, family money, and blended accounts. You keep track of it all in your head and in the end you forgive all of it. Put firm limits around the sums you must not lose.',
      Boldness: 'You take risks by drifting into them on momentum, more than by announcing them. That carries you a long way. Check now and then that the current you are riding is one you chose.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '劫财'),
  },
  '水_食神': {
    overview: 'Your Water moves as the Artisan: a spring that feeds everything downstream. Your output flows, words, ideas, comfort, care, without visible effort, and people drink from it more than you notice. You nourish by permeating: the right thing said gently, the mood eased, the story that waters a dry week.',
    functional: 'You express yourself fluently and warmly, and you don’t run out. Writing and talking both come to you easily.',
    adj: adjOf('水', '食神'),
    fnReading: fnReadingOf('水', '食神'),
    domain_readings: {
      Expression: 'Writing, conversation, and comfort come out of you daily, like a stream. Producing a lot is natural to you, so give it outlets. Publish it, record it, send it. Your gift pays off once it reaches other people.',
      Enjoyment: 'You enjoy gentle things, like a long bath, slow music, and talk that runs into the night. Treat these as necessities. Without time to be still, you turn stale, like a spring that is not allowed to pool.',
      Children: 'You raise the young in ways they do not see, by listening, softening things, and choosing words that shape them without their noticing. They quote you for life, usually without knowing whose words they are.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '食神'),
  },
  '水_伤官': {
    overview: 'Your Water moves as the Virtuoso: a current too clever for its banks. You express in floods of insight, subversive, fluid, impossible to police, the writer between the lines, the wit that erodes pomposity by morning. Nothing contains you long. The art is choosing what your torrent carves next.',
    functional: 'You express yourself in ways that unsettle and get quoted. You mix satire and insight until they are hard to tell apart.',
    adj: adjOf('水', '伤官'),
    fnReading: fnReadingOf('水', '伤官'),
    domain_readings: {
      Talent: 'Your gift is for crafts where thought has to move around a form, such as writing, strategy, and humor. You resist containers and you need them. Choose loose ones, like essays, seasons, or a series, and pour yourself in.',
      Performance: 'You perform through what travels, the essay that spreads or the remark people repeat. Your stage is any place where words move. Publish more and polish less. People judge you by what you put in motion.',
      Defiance: 'You defy things by wearing them down. You mock authority until it looks small, and you outlast rules you would lose by fighting. It is elegant, and it slowly earns you enemies. Now and then, stand up for something in the open. It does you good.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '伤官'),
  },
  '水_偏财': {
    overview: 'Your Water moves as the Horizon: current that finds every sea. Opportunity reaches you through flow, conversations, crossings, currents of information arriving before the news does. Your wealth is distributive: many streams, wide deltas, money that moves. Dam a portion. Deltas are rich and hard to hold.',
    functional: 'You move easily from one chance to the next. You get in early, leave cleanly, and rarely stay tied to one.',
    adj: adjOf('水', '偏财'),
    fnReading: fnReadingOf('水', '偏财'),
    domain_readings: {
      Opportunity: 'Your chances reach you from far off, through distant markets, information on the move, and a shift no one else has felt yet. Act while it is early. Your advantage is timing, and it does not last.',
      Ventures: 'Choose ventures that move, such as trade, media, and logistics. Hold a portfolio of them in preference to one monument. Keep each one light enough to steer and honest enough to be welcome in any port.',
      Father: 'Your father, or the figure who stood there, was distant or hard to reach, a man of travel or trade whom life carried elsewhere. You get your range from him. A place to tie up and stay is often yours to build.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '偏财'),
  },
  '水_正财': {
    overview: 'Your Water moves as the Steward: current disciplined into irrigation. You manage flows, income streams, schedules, family logistics, with the calm of a well-run canal. Nothing floods, nothing dries. It is unglamorous mastery, and every life around you runs smoother because your channels hold.',
    functional: 'You run things gracefully. Your systems, budgets, and routines keep working without running dry.',
    adj: adjOf('水', '正财'),
    fnReading: fnReadingOf('水', '正财'),
    domain_readings: {
      Wealth: 'You manage wealth as a flow. You direct your salary, spread your income across several streams, and find leaks early. You prosper by routing money, not by risking it. Review where it all goes once a year, and it keeps arriving where you sent it.',
      Savings: 'You save by setting up automatic transfers that quietly fill separate pools. Give each pool a purpose, such as a storm, a harvest, or a joy. Once you do, your discipline becomes something you get to drink from.',
      'Steady love': 'You love by being a reliable supply. You show up daily, see needs coming, and get through storms because you prepared. Choose someone who notices that quiet work. Then break your own schedule with a surprise from time to time.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '正财'),
  },
  '水_七杀': {
    overview: 'Your Water moves as the General: force that arrives as tide. You command indirectly, positioning, timing, the pressure of inevitability, and opponents find themselves outflanked by someone who never raised a voice. Strategy is your sword arm. The deep game, played patiently, with the current doing the marching.',
    functional: 'Your discipline is quiet and complete, like a cold current. People only feel it when they cross you.',
    adj: adjOf('水', '七杀'),
    fnReading: fnReadingOf('水', '七杀'),
    domain_readings: {
      Pressure: 'Pressure sends you deeper. A threat makes you quieter and more exact. Watch for the pressure you keep hidden under the surface, because you need to let a storm out now and again.',
      Command: 'You lead the way a current does. You frame the choices, shape the ground, and let people reach your conclusion by themselves. It is skillful and it unsettles people. Show your thinking sometimes, because trust grows when people see the strategy.',
      Crisis: 'A crisis freezes other people and you keep moving. You reroute at once, stay calm on the surface, and pull hard underneath. You save situations quietly and collect no credit for it. Keep a record of your wins somewhere.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '七杀'),
  },
  '水_正官': {
    overview: 'Your Water moves as the Magistrate: navigable law, order that flows. You govern the way good rivers govern valleys, setting course without shouting, adjusting to terrain while staying a river. Your rules bend around cases and still arrive at the sea. It is the subtlest authority, and people obey it thinking they chose to.',
    functional: 'Your sense of order works like a canal. You dig it once with care, and it carries other people’s traffic for decades.',
    adj: adjOf('水', '正官'),
    fnReading: fnReadingOf('水', '正官'),
    domain_readings: {
      Career: 'You move up in a career by navigating. You read the currents, time your moves, and reach rank without visible strain. Diplomacy, coordination, and harbor-master roles suit you. Your progress is quiet and it compounds.',
      Status: 'Your reputation travels by word of mouth into places you have not been, the way water runs downstream. Look after the source, meaning how you actually behave. What people hear about you later carries the taste of it.',
      Order: 'The rules you set bend to the situation and still keep their direction. People find being managed by you easy. Write down how you do it, or the method disappears when you leave.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '正官'),
  },
  '水_偏印': {
    overview: 'Your Water moves as the Alchemist: depth studying itself. Knowledge does not sit in you, it dissolves, becoming a dark solution where fields merge and strange clarities precipitate. You understand what people have not said yet. The depth is real and isolating. Surface on a schedule, carrying one crystal at a time.',
    functional: 'You think by dissolving things together. You let the pieces mix until a pattern settles out.',
    adj: adjOf('水', '偏印'),
    fnReading: fnReadingOf('水', '偏印'),
    domain_readings: {
      Learning: 'You learn by going under completely, until you are soaked in a field and the understanding arrives whole. An interruption costs you the lot, so protect those long stretches. Come up for air between them.',
      Intuition: 'Your intuition works like sonar. You read what moves beneath what people say and sense the shape of what they leave out. You are uncannily accurate about people. Check before you act, because you get the outline and not the detail.',
      Solitude: 'Being alone is where you live at depth and do your truest thinking. The danger is that you forget life at the surface is worth feeling too. Plan your return, and bring someone a thing you found down there.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '偏印'),
  },
  '水_正印': {
    overview: 'Your Water moves as the Sage: the source spring, nourishment that never announces itself. Care flows from you the way aquifers feed valleys, invisibly, constantly, taken for granted precisely because it never fails. You absorb others’ storms and hand back calm. Watch your own water table. Springs fail silently first.',
    functional: 'You learn by soaking knowledge up whole. Later it comes back to you as instinct.',
    adj: adjOf('水', '正印'),
    fnReading: fnReadingOf('水', '正印'),
    domain_readings: {
      Knowledge: 'You soak up what you know from each source you touch, more than you study it. You know more than your credentials show. Let it come to the surface where people will find it.',
      Shelter: 'People pour out their storms to you and you hand them back calm. Taking all that in costs more the longer you do it. Find somewhere safe to let out what you have absorbed.',
      Nurture: 'Care runs under your life like groundwater. If you were looked after early, you use that supply without thinking. In the places it ran dry, you do the refilling yourself.',
    },
    // THE EDGE (owner 2026-10-16, v9): two sentences, the energy and its ruling domains, a clause per domain; the bar it draws on.
    edge: edgeOf('水', '正印'),
  },
};
