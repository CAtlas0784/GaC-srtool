// The energy a character starts a battle with: sp_value of sp_max.

// For a character without ordinary energy (Castorice), or one not in the data yet.
const FALLBACK_MAX = 140;

/** `share` of a bar, as the whole number a save holds. */
export const energyAt = (max, share) => Math.floor(max * share + 1e-6);

/**
 * The avatar's energy on the character's real maximum. Saves from other tools
 * and older versions hold a placeholder (140, 100, 10000), so the share stays.
 * An avatar that says nothing starts half full.
 */
export function realEnergy(avatar, realMax) {
  const max = realMax || FALLBACK_MAX;
  const share = avatar?.sp_value == null ? 0.5 : Math.min(1, avatar.sp_value / (avatar.sp_max || FALLBACK_MAX));
  return { sp_value: energyAt(max, share), sp_max: max };
}

/** The save with every character on its real maximum; the input is not changed. */
export function withRealEnergy(freesr, maxOf) {
  if (!freesr?.avatars) return freesr;
  const avatars = Object.fromEntries(Object.entries(freesr.avatars)
    .map(([id, avatar]) => [id, { ...avatar, ...realEnergy(avatar, maxOf(id)) }]));
  return { ...freesr, avatars };
}
