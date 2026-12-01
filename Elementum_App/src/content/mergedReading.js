// ===================================================================
// ELEMENTUM · the merged "Your reading" (owner 2026-10-18 →)
// ===================================================================
// The station fields opened for the merged journey (owner 2026-10-18:
// "map all fields"), transcribed by hand from
// Reading/Database/templates/by_axis/json/ (the station is the editing
// surface; export-reading-templates --check keeps the two in sync).
// Status per field lives in the station's field_status: the relation labels
// are LOCKED (2026-10-20); the rest were ruled 2026-11-29 (owner CC1 A, CC2 A)
// for every stem and condition.
// ===================================================================

// STEM.who — retired 2026-11-29 (owner CC5 A): the ladder's "who" card replaced it. The 庚 draft is in the station's ore.
export const STEM_WHO = {};

// CONDITION.run_line / run_short / run_headline. Ruled 2026-11-29 (owner CC2 A).
export const RUN_LINES = {
  Overfueled: { line: 'Your {Core} takes in more than it spends.', short: 'Takes in more than it spends', headline: 'You run Overfueled: your {Core} takes in more than it spends.' },
  Underfueled: { line: 'Your {Core} spends more than it takes in.', short: 'Spends more than it takes in', headline: 'You run Underfueled: your {Core} spends more than it takes in.' },
  Balanced: { line: 'Your {Core} takes in about what it spends.', short: 'Takes in about what it spends', headline: 'You run Balanced: your {Core} takes in about what it spends.' },
};

// ELEMENT_PAIR.head / story (the Yang stem of each core element) and head_yin / story_yin (its Yin stem).
// Ruled 2026-11-29 (owner CC1 A): 50 cells, one headline and one nature picture per stem × energy.
export const PAIR_HEAD = {
  "金_土": "Earth feeds {the archetype}",
  "金_金": "Metal strengthens {the archetype}",
  "金_火": "Fire forges {the archetype}",
  "金_木": "Wood is shaped by {the archetype}",
  "金_水": "Water draws from {the archetype}",
  "木_水": "Water feeds {the archetype}",
  "木_木": "Wood shelters {the archetype}",
  "木_金": "Metal prunes {the archetype}",
  "木_土": "Earth is bound by {the archetype}",
  "木_火": "Fire is fed by {the archetype}",
  "火_木": "Wood rises for {the archetype}",
  "火_火": "Fire brightens {the archetype}",
  "火_水": "Water softens {the archetype}",
  "火_金": "Metal is heated by {the archetype}",
  "火_土": "Earth is baked by {the archetype}",
  "土_火": "Fire builds {the archetype}",
  "土_土": "Earth braces {the archetype}",
  "土_木": "Wood grips {the archetype}",
  "土_水": "Water is steered by {the archetype}",
  "土_金": "Metal grows inside {the archetype}",
  "水_金": "Metal seasons {the archetype}",
  "水_水": "Water widens {the archetype}",
  "水_土": "Earth shapes {the archetype}",
  "水_火": "Fire is cooled by {the archetype}",
  "水_木": "Wood grows in {the archetype}"
};
export const PAIR_STORY = {
  "金_土": "The Blade begins as ore inside the hill, where damp earth feeds it slowly until it is ready to be struck.",
  "金_金": "The Blade sharpens against other steel, and each edge grinds the next to a finer line.",
  "金_火": "The Blade is laid in the forge, where heat softens it just enough to be hammered into its shape.",
  "金_木": "The Blade meets the timber, and every log it splits gives its edge something real to do.",
  "金_水": "The Blade cools at dawn, and dew gathers on its edge and runs off into the ground.",
  "木_水": "The Oak stands beside a slow river, and its deep roots draw the water up into every new leaf.",
  "木_木": "The Oak grows in a stand of other trees, and their trunks break the wind before it reaches the crown.",
  "木_金": "The Oak meets the pruning saw in winter, and each dead limb it loses sends next year's growth straight up.",
  "木_土": "The Oak drives its roots down through the slope, and the loose soil knits together around them and stays put.",
  "木_火": "The Oak drops its dry branches each autumn, and they become the firewood that keeps a hearth burning all winter.",
  "火_木": "The Sun comes up over a forest, and a million leaves open to catch its light and carry it down.",
  "火_火": "The Sun burns through the last of the morning haze, and the whole sky fills with one clear, steady blaze.",
  "火_水": "The Sun shines through a passing shower, and the falling drops break its white glare into a full rainbow.",
  "火_金": "The Sun beats down on a tin roof at midday, and the metal grows too hot for a bare hand.",
  "火_土": "The Sun dries the wet clay of a riverbank all afternoon, and by evening the mud has set into firm ground.",
  "土_火": "The Mountain rises where a volcano once poured out, and each layer of cooled lava adds to its height.",
  "土_土": "The Mountain stands in a long range, and the peaks on either side shoulder the storms along with it.",
  "土_木": "The Mountain wears a pine forest on its flank, and the roots pin its loose scree in place through the thaw.",
  "土_水": "The Mountain catches the snowmelt in its valleys, and every stream runs down the line its ridges set.",
  "土_金": "The Mountain keeps a vein of silver deep in its rock, and a miner's lamp finds it glinting in the dark.",
  "水_金": "The Ocean takes in rivers that have run over bare rock, and the minerals they carry give it its salt.",
  "水_水": "The Ocean meets another current off the cape, and the two join into one broader, faster stream.",
  "水_土": "The Ocean reaches a long line of cliffs, and the rock turns each wave back and gives the sea its edge.",
  "水_火": "The Ocean meets a river of lava at the shore, and the glowing rock cracks and turns black in the surf.",
  "水_木": "The Ocean feeds a kelp forest in its shallows, and the long green stalks climb through it toward the surface."
};
export const PAIR_HEAD_YIN = {
  "木_水": "Water wakes {the archetype}",
  "木_木": "Wood lifts {the archetype}",
  "木_金": "Metal trims {the archetype}",
  "木_土": "Earth is opened by {the archetype}",
  "木_火": "Fire catches from {the archetype}",
  "火_木": "Wood feeds {the archetype}",
  "火_火": "Fire joins {the archetype}",
  "火_水": "Water tests {the archetype}",
  "火_金": "Metal glows under {the archetype}",
  "火_土": "Earth is warmed by {the archetype}",
  "土_火": "Fire enriches {the archetype}",
  "土_土": "Earth deepens {the archetype}",
  "土_木": "Wood loosens {the archetype}",
  "土_水": "Water is held by {the archetype}",
  "土_金": "Metal surfaces from {the archetype}",
  "金_土": "Earth cradles {the archetype}",
  "金_金": "Metal sets {the archetype}",
  "金_火": "Fire clears {the archetype}",
  "金_木": "Wood is engraved by {the archetype}",
  "金_水": "Water springs from {the archetype}",
  "水_金": "Metal gathers {the archetype}",
  "水_水": "Water swells {the archetype}",
  "水_土": "Earth channels {the archetype}",
  "水_火": "Fire is quieted by {the archetype}",
  "水_木": "Wood drinks {the archetype}"
};
export const PAIR_STORY_YIN = {
  "木_水": "The Vine drinks the morning mist off the garden fence, and by noon a fresh tendril has curled one hand higher.",
  "木_木": "The Vine winds up the trunk of an old tree, and the borrowed height carries its leaves into open light.",
  "木_金": "The Vine is cut back by the shears each winter, and the few stems that are left fruit twice as heavily.",
  "木_土": "The Vine spreads across an old stone wall, and its small roots work into the mortar and widen every crack.",
  "木_火": "The Vine dries on the trellis in late autumn, and its brittle stems are the kindling that starts the evening stove.",
  "火_木": "The Candle burns on its wick, a twist of plant fibre that gives the small flame a steady place to feed.",
  "火_火": "The Candle stands in a row of others along the table, and their shared glow carries to the far wall.",
  "火_水": "The Candle sputters as a raindrop from the open window strikes it, and the flame shrinks low and then recovers.",
  "火_金": "The Candle is held to the tip of a sewing needle, and the steel turns red and comes away clean.",
  "火_土": "The Candle sits inside a clay lantern, and the walls drink in its heat and stay warm to the hand.",
  "土_火": "The Field is burned off after harvest, and the ash sinks in and darkens the soil for next year's seed.",
  "土_土": "The Field takes a cartload of compost each spring, and the dark loam spreads out and thickens its top layer.",
  "土_木": "The Field is sown with clover, and the fine roots break up its hard crust and let the air in.",
  "土_水": "The Field is flooded for rice, and its low mud walls keep the water still and shallow around the shoots.",
  "土_金": "The Field turns red where iron lies in its clay, and the plough brings small dark stones of it up.",
  "金_土": "The Jewel forms in a pocket of clay far underground, and the slow weight of the earth grows its crystal.",
  "金_金": "The Jewel sits in a gold ring, and the metal claws lift it up to where the light reaches it.",
  "金_火": "The Jewel goes into the jeweller's flame, and the heat burns off its cloudy film and leaves it bright.",
  "金_木": "The Jewel is fixed to the tip of an engraver's tool, and its hard point cuts fine lines into a walnut box.",
  "金_水": "The Jewel lies in a seam of wet rock, and a thread of cold spring water seeps out past it.",
  "水_金": "The Rain forms where warm air meets a cold peak of bare rock, and the drops collect there and fall.",
  "水_水": "The Rain falls into a puddle already on the path, and drop by drop it spreads into a pond.",
  "水_土": "The Rain lands on a dirt road, and the wheel ruts catch it and lead it downhill in thin streams.",
  "水_火": "The Rain falls on the last embers of a campfire, and they hiss and go dark under a curl of steam.",
  "水_木": "The Rain soaks a dry garden overnight, and by morning the bean shoots have pushed up through the soil."
};

// TEMPLATED/tpl_now_line — {fn_clause}, and {volume_clause}. (core: whole). Ruled 2026-11-29 (owner CC2 A).
export const NOW_LINE = {
  "fn_clause": {
    "Overfueled": {
      "mind": "It adds to a core that is already full",
      "order": "It gives your surplus a shape and a use",
      "action": "It puts your surplus to work",
      "expression": "It drains off your surplus"
    },
    "Underfueled": {
      "mind": "It refills a core that runs low",
      "order": "It asks more of a core that is already stretched",
      "action": "It spends strength you are short of",
      "expression": "It lets out energy you need to keep"
    },
    "Balanced": {
      "mind": "It keeps your core topped up",
      "order": "It gives your steady strength a shape",
      "action": "It gives your steady strength a job",
      "expression": "It lets your steady strength out"
    }
  },
  "core": {
    "Overfueled": "A full core needs outlets, and this only adds more of the same weight.",
    "Underfueled": "A core that runs low needs backing, and this is more of your own strength.",
    "Balanced": "Your core holds steady, and this keeps it that way."
  },
  "volume_clause": {
    "absent": "you have none of it",
    "thin": "you have very little of it",
    "present": "you have a fair share of it",
    "abundant": "you have plenty of it",
    "dominant": "you have more of it than of any other energy"
  }
};

// TEMPLATED/tpl_rx_ribbon. Ruled 2026-11-29 (owner CC2 A).
export const RX_RIBBON = {
  pattern: 'Release {ease}. Grow {seek}.',
  clauses: { balanced: 'Keep all five as they are.', start: 'Start with {El}, your {Function}.' },
};

// TEMPLATED/tpl_cycle_line.relation_labels — LOCKED 2026-10-20, read from
// the reader's core; the wheel never says "tames".
export const RELATION_LABELS = {
  own: 'more of you', feeds: 'feeds you', tames: 'shapes you', you_feed: 'you feed it', you_tame: 'you shape it',
};

// TEMPLATED/tpl_type — the Elementum Type (owner 2026-10-27, M1–M6 A): the
// archetype plus a plain mode, "The Blade · Mind mode", on the share card and
// the album hero. The mode is the function the chart holds most of; its phrase
// reads off the locked wheel words, keyed like RELATION_LABELS. The needs
// clause follows the needed energy's volume. All ruled 2026-10-27 (the needs
// clauses ×7, and "Your chart is heaviest in": the mode is the largest share,
// not always a majority).
export const TYPE_LINE = {
  name: '{Archetype} · {Fn} mode',
  pattern: '{Fn} mode. Your chart is heaviest in {mode}, {needs}',
  mode: { own: 'more of you', feeds: 'what feeds you', tames: 'what shapes you', you_feed: 'what you feed', you_tame: 'what you shape' },
  needs: {
    absent: 'and it holds none of the {El} you need.',
    thin: 'and it holds little of the {El} you need.',
    present: 'and it could use more of the {El} you need.',
    abundant: 'and the {El} you need is already there to use.',
    dominant: 'and the {El} you need is already there to use.',
    same: 'and that is the {El} you need.',
    balanced: 'and your five energies stay close to even.',
  },
  // the album's Your circle tile (K4 A, 2026-10-27); balanced ruled 2026-11-14 (BC1 A)
  circle: { head: '{Fuel} carry the {El} you need', balanced: 'Your chart is even. {Bond} is your closest match', cta: 'Who completes your chart?' },
  // the Day Master page's five energies (owner 2026-10-27, F1 A; the face by amount, F2 A)
  five: { lead: 'Each energy brings out a side of {the archetype}: a gift through the energies that grow you, a shadow through the ones to release.', balanced: 'Each energy brings out a side of {the archetype}, and in a balanced chart every side shows as a gift.' },
};

// TEMPLATED/tpl_codex_tests — needs chart.dayMaster.strengthTests. Ruled 2026-11-29 (owner CC2 A).
export const CODEX_TESTS = {
  "score": "You score {score} of 7. {reason} {Condition} means your core {run}.",
  "reason": {
    "season_and_root": "Your season and your root both feed your {Core}, and they are the two heaviest tests.",
    "neither": "Neither your season nor your root feeds your {Core}, and they are the two heaviest tests.",
    "season_only": "Your season feeds your {Core} and your root does not. They are the two heaviest tests, and you pass one.",
    "root_only": "Your root holds up your {Core} and your season does not. They are the two heaviest tests, and you pass one."
  },
  "season": {
    "pass": "You were born in {a} {MonthEl} month, and {MonthEl} feeds {Core}.",
    "pass_same": "You were born in {a} {MonthEl} month, the season of your own element.",
    "fail": "You were born in {a} {MonthEl} month, and {MonthEl} spends {Core}."
  },
  "root": {
    "pass": "{Core} sits in the lower half of your chart and holds you up.",
    "fail": "No {Core} sits in the lower half of your chart to hold you up."
  },
  "allies": {
    "pass": "{N} of your three other signs back {Core}.",
    "fail": "{N} of your three other signs backs {Core}. It takes two."
  }
};
