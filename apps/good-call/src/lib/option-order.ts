// The order a scenario's answers are shown in.
//
// In the YAML files the good call is usually written second, so showing answers in
// file order would let people learn "it's usually the second one". Each scenario
// shows them in its own fixed shuffle instead, made from its id: the same on every
// visit and in every voice, different from one scenario to the next.
//
// Saved answers keep each option's place in the file (`choice` in src/scripts/progress.ts),
// not its place on screen, so changing the order never changes anyone's past answers.

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// The seed's prefix was chosen because, with the 277 scenarios written by November 2026,
// it puts the good call in each position almost exactly equally often (first, second,
// third or fourth of four: 56, 54, 56 and 54 times; of three: 19, 20 and 18). Changing it
// reshuffles every scenario, which is harmless for saved answers but changes the
// order people remember, so leave it alone.
const SEED = 'order338:';

/** File positions in the order they are shown: [2, 0, 3, 1] shows the third option first. */
export function optionOrder(id: string, count: number): number[] {
  let state = hash(`${SEED}${id}`) || 1;
  const next = () => {
    // xorshift32
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
