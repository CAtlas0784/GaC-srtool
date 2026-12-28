// A server only applies a technique in battle when the save lists its maze
// buffs under `techniques`.
import { CONDITIONAL_TECHNIQUE_BUFFS, TECHNIQUE_BUFFS } from './technique-table.js?v=4';

/** In the game this buff only comes to a battle the technique itself led into. */
export const isConditionalTechnique = (avatarId) => Number(avatarId) in CONDITIONAL_TECHNIQUE_BUFFS;

// Everything in client 4.8.51 that acts on the teammate who opened the battle:
// the techniques of Dahlia, Anaxa and Hearthlorn (his Skill is used on them),
// Dahlia's Talent (they become her Dance Partner, technique or not) and the
// Light Cone Never Forget Her Flame on anyone.
const OPENER_TECHNIQUES = [1321, 1405, 1602];
const OPENER_TALENTS = [1321];
const OPENER_CONES = [23050];

/** Which parts of a character need an opener: 'talent', 'technique', 'cone'. */
export function openerUses(avatarId, coneId = 0) {
  return [
    OPENER_TALENTS.includes(Number(avatarId)) && 'talent',
    OPENER_TECHNIQUES.includes(Number(avatarId)) && 'technique',
    OPENER_CONES.includes(Number(coneId)) && 'cone'
  ].filter(Boolean);
}

// The game marks the opener with the flag STAT_TriggerBattleCharacter. This buff
// (StageAbility_MazeCommon_EnterBattle_NoWeakness) sets the flag and nothing else.
const OPENER_BUFF = 1000120;

/**
 * Marks `opener` in a list of avatars by ID, for a server that starts Calyx
 * battles without one but sends every listed buff. Only one character may have the
 * mark: Hearthlorn's Skill is used once for each. The input is not changed.
 */
export function withOpener(avatars, opener, lightcones = []) {
  const chosen = avatars[opener];
  const needs = (id, coneId = 0) => openerUses(id, coneId).some((use) =>
    use !== 'technique' || techniqueBuffIds(id).some((buff) => avatars[id].techniques?.includes(buff)));
  const wanted = Object.keys(avatars).some((id) => Number(id) !== Number(opener) && needs(id))
    || lightcones.some((cone) => avatars[cone.equip_avatar] && Number(cone.equip_avatar) !== Number(opener) && needs(cone.equip_avatar, cone.item_id));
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

// Lists this site saved until 1.6.20: a part was missing, or held an effect of
// Simulated Universe or every one of several one-of-these results.
const OLD_LISTS = {
  1220: [122001], 1303: [130301, 130303], 1304: [130401, 130402, 130403], 1401: [140101, 140102],
  1407: [140703], 1506: [150602], 1514: [151402], 8009: [800901, 800902], 8010: [800901, 800902]
};

/** The save with old guesses replaced; the input is not changed. */
export function repairTechniques(freesr) {
  const avatars = {};
  let repaired = 0;
  for (const [key, avatar] of Object.entries(freesr?.avatars || {})) {
    const id = Number(key);
    const table = TECHNIQUE_BUFFS[id] && techniqueBuffIds(id);
    const saved = (avatar.techniques || []).join();
    const wrong = table && saved !== table.join()
      && (saved === guessed(id) || [...(avatar.techniques || [])].sort().join() === OLD_LISTS[id]?.join());
    avatars[key] = wrong ? { ...avatar, techniques: [...table] } : avatar;
    if (wrong) repaired += 1;
  }
  return repaired ? { ...freesr, avatars } : freesr;
}
