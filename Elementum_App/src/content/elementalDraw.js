// ELEMENTUM · the Elemental Draw's decks (station: TEMPLATED/tpl_elemental_draw; moved out of the screen 2026-11-29, owner ST1 A, ST2 A).
// One deck per day element, two question and answer pairs each. tools/export-reading-templates.mjs --check (npm run check) holds it to the station.
// Deck name + question pool per element (DES_04 deck-name mapping).
export const DRAW_DECKS = {
  Wood:  { name: 'Growth & Vision', questions: [
    { q: 'What are you ready to begin that you have only been imagining?', a: 'Wood days favour the first move. The thing you keep picturing is asking to be started, not perfected. Begin it small and visible today — momentum is the only proof Wood respects.' },
    { q: 'Where is your reach exceeding your roots?', a: 'Growth without grounding spreads thin. Name the one commitment you have outgrown, and let it close so the rest can deepen.' },
  ] },
  Fire:  { name: 'Passion & Purpose', questions: [
    { q: 'What would you do today if you were not waiting for permission?', a: 'Fire reveals before it warms. The thing you would do unpermitted is usually the truest thing — bring a little of it into the light today.' },
    { q: 'Where does your light expose what others would rather leave hidden?', a: 'Your clarity is not cruelty, but it lands hot. Today, aim the flame at a problem, not a person.' },
  ] },
  Earth: { name: 'Stability & Wealth', questions: [
    { q: 'What foundation are you building whose top you cannot yet see?', a: 'Earth rewards the unglamorous middle. Trust the layer you are laying now even though no one is applauding it — that is where durable things are made.' },
    { q: 'Where are you holding steady when you might be holding on too long?', a: 'Stability becomes stuckness quietly. Ask whether the thing you are protecting still serves you, or only feels safe.' },
  ] },
  Metal: { name: 'Clarity & Career', questions: [
    { q: 'What decision have you already made but not admitted yet?', a: 'Metal cuts cleanly once you stop arguing with what you already know. You know. Say it today, at least to yourself — the relief is in the naming.' },
    { q: 'Where is your precision a gift, and where is it a wall?', a: 'The same edge that makes your work exact can keep people out. Notice where the standard is protecting quality, and where it is protecting you from being reached.' },
  ] },
  Water: { name: 'Depth & Relationships', questions: [
    { q: 'What are you feeling that you have not let yourself name?', a: 'Water knows before the mind admits it. The feeling you are stepping around is information — let it surface without needing to solve it today.' },
    { q: 'Where would yielding carry you further than pushing?', a: 'Water wins by flowing around, not through. Find the one place today where softening is the stronger move.' },
  ] },
};
