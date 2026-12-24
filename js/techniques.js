// A server only applies a technique in battle when the save lists its maze
// buffs under `techniques`. The IDs follow the character ID (1310 -> 131001),
// so new characters work without a data update; these are the exceptions.
const EXCEPTIONS = {
  1310: [131001, 131002],
  1602: [], // the technique has no battle buff
  8010: [800901, 800902]
};

export function techniqueBuffIds(avatarId) {
  const id = Number(avatarId);
  if (EXCEPTIONS[id]) return [...EXCEPTIONS[id]];
  // Both Trailblazers of a path share the odd ID's buff.
  const base = id >= 8001 && id % 2 === 0 ? id - 1 : id;
  return [base * 100 + 1];
}

/** The list to save: what the save already names wins over the default. */
export function techniquesFor(avatar, avatarId, on) {
  if (!on) return [];
  return avatar?.techniques?.length ? avatar.techniques : techniqueBuffIds(avatarId);
}
