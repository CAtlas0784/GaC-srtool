// Rolls relic substats by the game's own rules. No DOM.
//
// A 5-star piece starts with 3 or 4 different substats and is enhanced five
// times to +15. The first enhancement of a 3-substat piece adds the fourth;
// every other one lands on a random substat. Each roll is low, mid or high.

const WEIGHTS = { 1: 10, 2: 10, 3: 10, 4: 10, 5: 10, 6: 10, 7: 4, 8: 6, 9: 6, 10: 8, 11: 8, 12: 8 };
const FOUR_LINE_CHANCE = 0.2;
// Pieces with the right set and main stat that a player picks the best one
// from. More pieces mean a luckier account; 1 keeps whatever drops first.
export const PIECES_TO_PICK_FROM = 4;

const pickIndex = (length, random) => Math.min(length - 1, Math.floor(random() * length));

function drawSubstat(taken, random) {
  const pool = Object.entries(WEIGHTS).filter(([id]) => !taken.includes(Number(id)));
  let left = random() * pool.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [id, weight] of pool) {
    left -= weight;
    if (left < 0) return Number(id);
  }
  return Number(pool.at(-1)[0]);
}

/** One +15 piece as it drops. `conflict` is the substat its main stat rules out. */
export function rollPiece(conflict, random = Math.random) {
  const subs = [];
  const addLine = () => subs.push({
    sub_affix_id: drawSubstat([conflict, ...subs.map((sub) => sub.sub_affix_id)], random), count: 1, step: pickIndex(3, random)
  });
  const lines = random() < FOUR_LINE_CHANCE ? 4 : 3;
  for (let i = 0; i < lines; i += 1) addLine();
  for (let i = 0; i < 5; i += 1) {
    if (subs.length < 4) { addLine(); continue; }
    const sub = subs[pickIndex(4, random)];
    sub.count += 1;
    sub.step += pickIndex(3, random);
  }
  return subs;
}

/** Quality for `count` rolls: the sum of a low (0), mid (1) or high (2) each. */
export const rollQuality = (count, random = Math.random) => {
  let step = 0;
  for (let i = 0; i < count; i += 1) step += pickIndex(3, random);
  return step;
};

/**
 * Changes how many rolls a substat has. Added rolls are rolled like the game's;
 * removed ones take their average share, so the rest keeps its quality.
 */
export function setRolls(sub, count, random = Math.random) {
  sub.step = count > sub.count
    ? sub.step + rollQuality(count - sub.count, random)
    : Math.round(sub.step * count / sub.count);
  sub.count = count;
}

/** How much a piece is worth to a build that wants `wanted`, best substat first. */
export function pieceScore(subs, wanted) {
  return subs.reduce((sum, sub) => {
    const rank = wanted.indexOf(sub.sub_affix_id);
    // A high roll is worth 1, a low one 0.8.
    return rank < 0 ? sum : sum + (rank === 0 ? 1.2 : rank === 1 ? 1 : 0.7) * (sub.count * 0.8 + sub.step * 0.1);
  }, 0);
}

/** The best of a few farmed pieces, ready for a save. */
export function farmSubstats(wanted, conflict, random = Math.random, pieces = PIECES_TO_PICK_FROM) {
  let best = null;
  for (let i = 0; i < pieces; i += 1) {
    const subs = rollPiece(conflict, random);
    const score = pieceScore(subs, wanted);
    if (!best || score > best.score) best = { subs, score };
  }
  return best.subs.map((sub) => ({ sub_affix_id: sub.sub_affix_id, cnt: sub.count, count: sub.count, step: sub.step }));
}
