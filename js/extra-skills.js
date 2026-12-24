// Skills with a level that only some Paths have. No DOM.
import { skillPointMaxLevel, skillPointSuffixes } from './skills.js?v=3';

// End of the point ID in the save -> i18n key of the skill's kind.
export const EXTRA_SKILL_LABELS = {
  420: 'modalSkillElation', 428: 'modalSkillFinality', 301: 'modalSkillMemosprite', 302: 'modalTalentMemosprite'
};

/** The extra skills of a character: [{ suffix, max }]. */
export const extraSkills = (avatarId, path = '') => skillPointSuffixes(avatarId, path)
  .filter((suffix) => EXTRA_SKILL_LABELS[suffix])
  .map((suffix) => ({ suffix, max: skillPointMaxLevel(suffix) }));

/**
 * The parts one point's text is shown in: [{ name, desc, params }]. A point can
 * hold several skills. Some repeat under another ID, and some have no text.
 */
export function uniqueTexts(texts) {
  const seen = new Set();
  return texts.filter((text) => text?.desc).filter((text) => {
    const key = JSON.stringify([text.name, text.desc, text.params]);
    return !seen.has(key) && seen.add(key);
  });
}
