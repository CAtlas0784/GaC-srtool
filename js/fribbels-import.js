// Fribbels HSR Optimizer save file -> FreeSR builds. No DOM.
//
// The file is the one from its "Save data" button: every relic with its stat
// values, and the characters with the relics and Light Cone they wear.

import { unbuiltAvatar } from './fill-roster.js?v=1';
import { setExRank } from './exrank.js?v=1';
import { isEnhancedForm, setEnhancedForm } from './skills.js?v=3';

// The position in each list is the relic slot, or the affix ID, minus one.
const PARTS = ['Head', 'Hands', 'Body', 'Feet', 'PlanarSphere', 'LinkRope'];
export const MAIN_STATS = [
  ['HP'],
  ['ATK'],
  ['HP%', 'ATK%', 'DEF%', 'CRIT Rate', 'CRIT DMG', 'Outgoing Healing Boost', 'Effect Hit Rate'],
  ['HP%', 'ATK%', 'DEF%', 'SPD'],
  ['HP%', 'ATK%', 'DEF%', 'Physical DMG Boost', 'Fire DMG Boost', 'Ice DMG Boost', 'Lightning DMG Boost',
    'Wind DMG Boost', 'Quantum DMG Boost', 'Imaginary DMG Boost'],
  ['Break Effect', 'Energy Regeneration Rate', 'HP%', 'ATK%', 'DEF%']
];
export const SUBSTATS = ['HP', 'ATK', 'DEF', 'HP%', 'ATK%', 'DEF%', 'SPD', 'CRIT Rate', 'CRIT DMG', 'Effect Hit Rate',
  'Effect RES', 'Break Effect'];

// RelicSubAffixConfig: [lowest roll, one quality step] per rarity, in the order
// of SUBSTATS. A roll has 0 to 2 steps. Percent stats are in percent.
const ROLLS = {
  2: [[13.548016, 1.693502], [6.774008, 0.846751], [6.774008, 0.846751], [1.3824, 0.1728], [1.3824, 0.1728], [1.728, 0.216],
    [1, 0.1], [1.0368, 0.1296], [2.0736, 0.2592], [1.3824, 0.1728], [1.3824, 0.1728], [2.0736, 0.2592]],
  3: [[20.322023, 2.540253], [10.161012, 1.270126], [10.161012, 1.270126], [2.0736, 0.2592], [2.0736, 0.2592], [2.592, 0.324],
    [1.2, 0.1], [1.5552, 0.1944], [3.1104, 0.3888], [2.0736, 0.2592], [2.0736, 0.2592], [3.1104, 0.3888]],
  4: [[27.096031, 3.387004], [13.548016, 1.693502], [13.548016, 1.693502], [2.7648, 0.3456], [2.7648, 0.3456], [3.456, 0.432],
    [1.6, 0.2], [2.0736, 0.2592], [4.1472, 0.5184], [2.7648, 0.3456], [2.7648, 0.3456], [4.1472, 0.5184]],
  5: [[33.87004, 4.233755], [16.935019, 2.116877], [16.935019, 2.116877], [3.456, 0.432], [3.456, 0.432], [4.32, 0.54],
    [2, 0.3], [2.592, 0.324], [5.184, 0.648], [3.456, 0.432], [3.456, 0.432], [5.184, 0.648]]
};
// One substat line is its first roll plus at most one per three levels.
const MAX_ROLLS = 6;

/**
 * The rolls whose total is nearest to a substat value, fewest rolls first.
 * `exact` is false when the game cannot show that value, as after a hand edit.
 */
export function rollsForValue(affixId, value, rarity = 5) {
  const [base, step] = ROLLS[rarity][affixId - 1];
  let best = null;
  for (let count = 1; count <= MAX_ROLLS; count += 1) {
    const steps = Math.min(2 * count, Math.max(0, Math.round((value - base * count) / step)));
    const error = Math.abs(base * count + step * steps - value);
    if (!best || error < best.error - 1e-3) best = { count, step: steps, error };
  }
  // Scanners read the number on screen, which is cut to a whole or one decimal.
  const shown = affixId <= 3 || affixId === 7 ? 1 : 0.1;
  return { count: best.count, step: best.step, exact: best.error < shown };
}

/** One relic as FreeSR stores it, or null when a part of it is not known. */
export function relicFromFribbels(relic, setIds) {
  const slot = PARTS.indexOf(relic?.part) + 1;
  const setId = setIds.get(relic?.set);
  const rarity = Number(relic?.grade);
  const mainAffixId = slot ? MAIN_STATS[slot - 1].indexOf(relic.main?.stat) + 1 : 0;
  if (!setId || !mainAffixId || !ROLLS[rarity]) return null;

  let exact = true;
  const subAffixes = [];
  for (const sub of relic.substats || []) {
    const affixId = SUBSTATS.indexOf(sub?.stat) + 1;
    if (!affixId || !(sub.value > 0)) return null;
    const rolls = rollsForValue(affixId, sub.value, rarity);
    exact &&= rolls.exact;
    subAffixes.push({ sub_affix_id: affixId, count: rolls.count, step: rolls.step });
  }

  return {
    exact,
    relic: {
      level: Math.min(rarity * 3, Math.max(0, Math.trunc(Number(relic.enhance) || 0))),
      // The leading digit of a relic ID is its rarity plus one.
      relic_id: Number(`${rarity + 1}${setId}${slot}`),
      relic_set_id: setId,
      main_affix_id: mainAffixId,
      sub_affixes: subAffixes
    }
  };
}

export const levelOf = (value) => Math.min(80, Math.max(1, Math.trunc(Number(value) || 80)));
/** The lowest ascension that allows a level. */
export const promotionFor = (level) => Math.max(0, Math.ceil((level - 20) / 10));

export const isFribbelsSave = (body) => Array.isArray(body?.relics) && Array.isArray(body?.characters);

/**
 * Turns the worn builds of a Fribbels save into a FreeSR document for
 * mergeFreeSR(). `base` is the current save: the file has no Trace levels, so a
 * character keeps the ones it has there and a new one starts at the maximum.
 *
 * `report` counts what was left out: characters without a relic on, unknown
 * characters, unknown Light Cones, unreadable relics; and relics that were
 * moved to the nearest possible value.
 */
export function fribbelsToFreeSR(body, { base = null, avatars, lightcones, relicSets }) {
  if (!isFribbelsSave(body)) throw new Error('FRIBBELS_INVALID');

  const setIds = new Map(Object.entries(relicSets).map(([id, set]) => [set.names?.en, Number(id)]));
  const relicsById = new Map(body.relics.filter(Boolean).map((relic) => [relic.id, relic]));
  const report = { unequipped: 0, unknownAvatars: 0, unknownCones: 0, badRelics: 0, adjusted: 0 };

  // "1212b1" is the Nova Flare form of 1212. A save can hold both with a build;
  // FreeSR has one entry per character, so the Nova Flare one is taken.
  const builds = new Map();
  for (const character of body.characters) {
    const [, id, nova] = /^(\d+)(b\d+)?$/.exec(character?.id ?? '') || [];
    if (!id || !avatars[id]) { report.unknownAvatars += 1; continue; }
    const worn = Object.values(character.equipped || {}).map((relicId) => relicsById.get(relicId)).filter(Boolean);
    if (!worn.length) { report.unequipped += 1; continue; }
    if (!builds.has(id) || nova) builds.set(id, { form: character.form || {}, nova: !!nova, worn });
  }
  if (!builds.size) throw new Error('FRIBBELS_NO_BUILDS');

  const uidAfter = (items) => (items || []).reduce((max, item) => Math.max(max, Number(item?.internal_uid) || 0), 0) + 1;
  let coneUid = uidAfter(base?.lightcones);
  let relicUid = uidAfter(base?.relics);
  const out = { avatars: {}, lightcones: [], relics: [] };

  for (const [key, { form, nova, worn }] of builds) {
    const id = Number(key);
    const saved = base?.avatars?.[key];
    const avatar = saved ? structuredClone(saved) : unbuiltAvatar(id, avatars[key].path);
    avatar.data ??= {};
    avatar.level = levelOf(form.characterLevel);
    avatar.promotion = promotionFor(avatar.level);
    avatar.data.rank = Math.min(6, Math.max(0, Math.trunc(Number(form.characterEidolon) || 0)));
    if (nova && !isEnhancedForm(avatar, id)) setEnhancedForm(avatar, id, true);
    // Bit 1 is the first Ex-Rank. Older files do not have the field.
    if (avatars[key].hasExRank && form.characterEx != null) setExRank(avatar, id, (form.characterEx & 1) === 1);
    out.avatars[key] = avatar;

    if (lightcones[form.lightCone]) {
      const level = levelOf(form.lightConeLevel);
      out.lightcones.push({
        level,
        item_id: Number(form.lightCone),
        equip_avatar: id,
        rank: Math.min(5, Math.max(1, Math.trunc(Number(form.lightConeSuperimposition) || 1))),
        promotion: promotionFor(level),
        internal_uid: coneUid++
      });
    } else if (form.lightCone) report.unknownCones += 1;

    for (const relic of worn) {
      const converted = relicFromFribbels(relic, setIds);
      if (!converted) { report.badRelics += 1; continue; }
      if (!converted.exact) report.adjusted += 1;
      out.relics.push({ ...converted.relic, internal_uid: relicUid++, equip_avatar: id });
    }
  }

  return { freesr: out, report };
}
