// Some servers look a character up in the save (a team member, a Trailblazer
// form) and crash when it is missing, so a save leaves the app with every
// character the app knows.

import { maxAvatarSkills } from './skills.js?v=3';
import { techniqueBuffIds } from './techniques.js?v=8';

// Level 80, no Eidolons or gear; points at maximum and the technique on, as in
// the saves that come with ppSR, so it is playable as is.
export const unbuiltAvatar = (id, path = '') => ({
  owner_uid: 0,
  avatar_id: id,
  level: 80,
  promotion: 6,
  techniques: techniqueBuffIds(id),
  sp_max: 140,
  sp_value: 70,
  data: maxAvatarSkills({ rank: 0 }, id, path)
});

/**
 * Returns the save with the missing characters added and how many were added.
 * The input is not changed, and a character already in it is left as it is.
 */
export function withAllAvatars(freesr, avatarIds, pathOf = () => '') {
  if (!freesr || typeof freesr !== 'object') return { freesr, added: 0 };
  const avatars = { ...(freesr.avatars || {}) };
  let added = 0;

  for (const id of avatarIds.map(Number)) {
    if (avatars[id]) continue;
    avatars[id] = unbuiltAvatar(id, pathOf(id));
    added += 1;
  }

  return added ? { freesr: { ...freesr, avatars }, added } : { freesr, added };
}
