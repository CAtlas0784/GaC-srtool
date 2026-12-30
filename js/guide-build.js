// What the Build Guide's picks mean for the relics a character wears. No DOM.
//
// A choice is { lc, cavern: [set of slot 1..4], planar, body, feet, sphere,
// rope, sub }. `sub` is the substat that gets the most rolls.

const MAIN_BY_SLOT = { 3: 'body', 4: 'feet', 5: 'sphere', 6: 'rope' };
const setOf = (relic) => Math.floor((relic.relic_id % 10000) / 10);
const inSlot = (relics, slot) => relics.find((relic) => relic.relic_id % 10 === slot);
const rollsOf = (sub) => sub.count || sub.cnt || 1;

/** The choice that matches what is worn; empty slots take the recommended build. */
export function currentChoice(relics, lcId, build) {
  const set = (slot, fallback) => { const relic = inSlot(relics, slot); return relic ? setOf(relic) : fallback; };
  const choice = {
    lc: lcId,
    cavern: [1, 2, 3, 4].map((slot) => set(slot, build.cavern)),
    planar: set(5, set(6, build.planar))
  };
  for (const [slot, key] of Object.entries(MAIN_BY_SLOT)) {
    choice[key] = inSlot(relics, Number(slot))?.main_affix_id ?? build[key];
  }
  // Head and hands: their flat main stat never rules out a substat in the guide.
  const sample = inSlot(relics, 1) || inSlot(relics, 2) || relics[0];
  const subs = [...(sample?.sub_affixes || [])].sort((a, b) => rollsOf(b) - rollsOf(a));
  choice.sub = subs[0]?.sub_affix_id ?? build.substats[0];
  return choice;
}

/** Two cavern picks are the same build when they hold the same pieces per set. */
export function sameCavern(a, b) {
  return [...a].sort().join() === [...b].sort().join();
}

/** The build to make relics from: the picked substat leads, the rest keep their order. */
export function buildFromChoice(choice, build) {
  return { ...build, ...choice, substats: [choice.sub, ...build.substats.filter((id) => id !== choice.sub)] };
}

/**
 * The slots that need a new relic. A piece that already fits stays as it is, so
 * hand-tuned substats survive a change somewhere else.
 */
export function slotsToReplace(relics, choice, before) {
  return [1, 2, 3, 4, 5, 6].filter((slot) => {
    const relic = inSlot(relics, slot);
    if (!relic) return true;
    if (choice.sub !== before.sub) return true;
    const main = MAIN_BY_SLOT[slot];
    if (main && choice[main] !== relic.main_affix_id) return true;
    if (slot > 4) return choice.planar !== before.planar && choice.planar !== setOf(relic);
    return !sameCavern(choice.cavern, before.cavern) && choice.cavern[slot - 1] !== setOf(relic);
  });
}

/**
 * What a character can pick: the recommended build first, then the game's own
 * list, then what players use. `usage` is { lc, cavern, planar } lists of IDs.
 */
export function buildOptions(build, record = {}, usage = {}) {
  const asSlots = (value) => (Array.isArray(value) ? value : [value, value, value, value]);
  const unique = (values) => [...new Set(values.filter(Boolean))];
  const cavern = [];
  for (const value of [build.cavern, ...(record.ingame?.cavern || []), ...(usage.cavern || [])]) {
    if (value && !cavern.some((known) => sameCavern(asSlots(known), asSlots(value)))) cavern.push(value);
  }
  return {
    lc: unique([record.signature, ...(record.lightcones || []), ...(usage.lc || [])]),
    cavern,
    planar: unique([build.planar, ...(record.ingame?.planar || []), ...(usage.planar || [])])
  };
}
