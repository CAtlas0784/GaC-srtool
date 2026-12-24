// Ex-Rank on servers without an Ex-Rank API: the choice is kept in the save as
// data.ex_rank_id_list and reaches the server with the next sync.

// Each character has one Ex-Rank so far, numbered from its avatar id.
export const exRankId = (avatarId) => Number(avatarId) * 100 + 1;

/** The same entries GaCy GO reports, read from the character data and the save. */
export const localExRanks = (catalog, freesr) => Object.keys(catalog)
  .filter((id) => catalog[id].hasExRank)
  .map((id) => ({
    avatar_id: Number(id),
    ex_rank_id: exRankId(id),
    unlocked: !!freesr?.avatars?.[id]?.data?.ex_rank_id_list?.includes(exRankId(id))
  }));

/** Turns a saved character's Ex-Rank on or off, keeping any other id in the list. */
export function setExRank(avatar, avatarId, unlocked) {
  const id = exRankId(avatarId);
  avatar.data ??= {};
  const others = (avatar.data.ex_rank_id_list || []).filter((other) => other !== id);
  avatar.data.ex_rank_id_list = unlocked ? [...others, id] : others;
  return avatar;
}
