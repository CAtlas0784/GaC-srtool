// A character with several Paths has one avatar id per form (and Trailblazer per
// gender). Some servers look any of them up and crash when it is missing, so a
// save leaves the app with every form; the server picks which one to show.

import { maxAvatarSkills } from './skills.js?v=3';

const MARCH_7TH_IDS = [1001, 1224];

export const multipathIds = (avatarIds) => avatarIds
  .map(Number)
  .filter((id) => (id > 8000 && id < 8100) || MARCH_7TH_IDS.includes(id));

/**
 * Returns the save with the missing forms added and how many were added. The
 * input is not changed, and a form already in it is left exactly as it is.
 */
export function withMultipathAvatars(freesr, avatarIds, pathOf = () => '') {
  if (!freesr || typeof freesr !== 'object') return { freesr, added: 0 };
  const avatars = { ...(freesr.avatars || {}) };
  let added = 0;

  for (const id of multipathIds(avatarIds)) {
    if (avatars[id]) continue;
    // Level 80, no Eidolons, gear or chosen skills of its own; points at
    // maximum so the form is playable if the server switches to it.
    avatars[id] = {
      owner_uid: 0,
      avatar_id: id,
      level: 80,
      promotion: 6,
      techniques: [],
      sp_max: 140,
      sp_value: 70,
      data: maxAvatarSkills({ rank: 0 }, id, pathOf(id))
    };
    added += 1;
  }

  return added ? { freesr: { ...freesr, avatars }, added } : { freesr, added };
}
