// A server only applies a technique in battle when the save lists its maze
// buffs under `techniques`.
import { CONDITIONAL_TECHNIQUE_BUFFS, TECHNIQUE_BUFFS } from './technique-table.js?v=3';

/** In the game this buff only comes to a battle the technique itself led into. */
export const isConditionalTechnique = (avatarId) => Number(avatarId) in CONDITIONAL_TECHNIQUE_BUFFS;

// These techniques act on the teammate who opened the battle: Hearthlorn uses his
// Skill on them, and the ones of Dahlia and Anaxa read them too.
const OPENER_TECHNIQUES = [1321, 1405, 1602];
export const needsOpener = (avatarId) => OPENER_TECHNIQUES.includes(Number(avatarId));

// The game marks the opener with the flag STAT_TriggerBattleCharacter. This buff
// (StageAbility_MazeCommon_EnterBattle_NoWeakness) sets the flag and nothing else.
const OPENER_BUFF = 1000120;

/**
 * Marks `opener` in a list of avatars by ID, for a server that starts Calyx
 * battles without one but sends every listed buff. Only one character may have the
 * mark: Hearthlorn's Skill is used once for each. The input is not changed.
 */
export function withOpener(avatars, opener) {
  const chosen = avatars[opener];
  const wanted = Object.entries(avatars).some(([id, avatar]) =>
    needsOpener(id) && Number(id) !== Number(opener) && techniqueBuffIds(id).some((buff) => avatar.techniques?.includes(buff)));
  if (!chosen || !wanted) return avatars;
  return { ...avatars, [opener]: { ...chosen, techniques: [...(chosen.techniques || []), OPENER_BUFF] } };
}

/** The buffs a character's technique gives a battle; none for an unknown one. */
export function techniqueBuffIds(avatarId) {
  const id = Number(avatarId);
  return [...(CONDITIONAL_TECHNIQUE_BUFFS[id] || TECHNIQUE_BUFFS[id] || [])];
}

/** The list to save. The game table wins; an unknown character keeps its own. */
export function techniquesFor(avatar, avatarId, on) {
  if (!on) return [];
  return TECHNIQUE_BUFFS[Number(avatarId)] ? techniqueBuffIds(avatarId) : (avatar?.techniques || []);
}

// Version 1.2.x built the ID from the character ID, which names the wrong buff
// for many of them. A save still holding such a guess is put right on the way out.
function guessed(id) {
  if (id === 1310) return '131001,131002';
  if (id === 8010) return '800901,800902';
  return String((id >= 8001 && id % 2 === 0 ? id - 1 : id) * 100 + 1);
}

/** The save with old guesses replaced; the input is not changed. */
export function repairTechniques(freesr) {
  const avatars = {};
  let repaired = 0;
  for (const [key, avatar] of Object.entries(freesr?.avatars || {})) {
    const id = Number(key);
    const table = TECHNIQUE_BUFFS[id] && techniqueBuffIds(id);
    const saved = (avatar.techniques || []).join();
    const wrong = table && saved === guessed(id) && saved !== table.join();
    avatars[key] = wrong ? { ...avatar, techniques: [...table] } : avatar;
    if (wrong) repaired += 1;
  }
  return repaired ? { ...freesr, avatars } : freesr;
}
