// What unlocks each level of an Innate Trace, by skill ID: that character at that
// Eidolon. Taken from the game's AvatarSeriesSkill table (4.8.51), not guessed:
// level 2 on the Path of Elation needs Aha's E2, not the character's own.
export const INNATE_UNLOCKS = {
  150129: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  150229: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  150329: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  150529: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  150629: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  151129: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  151329: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  160130: [{ avatar: 1601, eidolon: 0 }],
  160230: [{ avatar: 1602, eidolon: 0 }],
  800929: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  801029: [{ avatar: 1511, eidolon: 0 }, { avatar: 1511, eidolon: 2 }],
  801130: [{ avatar: 8011, eidolon: 0 }],
  801230: [{ avatar: 8012, eidolon: 0 }],
  1120330: [{ avatar: 1203, eidolon: 0 }],
  1122230: [{ avatar: 1222, eidolon: 0 }],
  1131530: [{ avatar: 1315, eidolon: 0 }],
  1131730: [{ avatar: 1317, eidolon: 0 }]
};

/**
 * { level, max, top } of an Innate Trace. `rankOf(avatarId)` is that character's
 * Eidolon, or undefined if the save lacks the character. `top` is what the
 * last level needs. A skill the table does not know gives null.
 */
export function innateLevel(skillId, rankOf) {
  const levels = INNATE_UNLOCKS[skillId];
  if (!levels) return null;
  const open = levels.filter(({ avatar, eidolon }) => rankOf(avatar) >= eidolon).length;
  return { level: open, max: levels.length, top: levels.at(-1) };
}
