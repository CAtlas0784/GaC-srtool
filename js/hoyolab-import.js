// HoYoLAB Battle Chronicle -> FreeSR builds. No DOM and no network: the visitor
// copies the reply of their own page (game_record/hkrpg/api/avatar/info), so no
// login, cookie or token ever comes near this site.

import { MAIN_STATS, SUBSTATS, levelOf, promotionFor, rollsForValue } from './fribbels-import.js?v=2';
import { unbuiltAvatar } from './fill-roster.js?v=1';
import { skillPointMaxLevel } from './skills.js?v=3';

// `property_type` is the game's AvatarPropertyType. A flat or base value and its
// total are the same stat on a relic.
const PROPERTIES = {
  1: 'HP', 26: 'HP', 27: 'HP', 2: 'ATK', 28: 'ATK', 29: 'ATK', 3: 'DEF', 30: 'DEF', 31: 'DEF', 32: 'HP%', 33: 'ATK%', 34: 'DEF%',
  4: 'SPD', 35: 'SPD', 51: 'SPD', 5: 'CRIT Rate', 52: 'CRIT Rate', 6: 'CRIT DMG', 53: 'CRIT DMG',
  7: 'Outgoing Healing Boost', 55: 'Outgoing Healing Boost', 9: 'Energy Regeneration Rate', 54: 'Energy Regeneration Rate',
  10: 'Effect Hit Rate', 56: 'Effect Hit Rate', 11: 'Effect RES', 57: 'Effect RES', 58: 'Break Effect', 59: 'Break Effect',
  12: 'Physical DMG Boost', 14: 'Fire DMG Boost', 16: 'Ice DMG Boost', 18: 'Lightning DMG Boost', 20: 'Wind DMG Boost',
  22: 'Quantum DMG Boost', 24: 'Imaginary DMG Boost'
};

const valueOf = (text) => Number(String(text ?? '').replace(/[%,\s]/g, ''));

function relicFrom(source, relicSets) {
  const [, tier, set, part] = /^([3-6])(\d{3})([1-6])$/.exec(String(source?.id ?? '')) || [];
  const mainAffixId = part ? MAIN_STATS[part - 1].indexOf(PROPERTIES[source.main_property?.property_type]) + 1 : 0;
  if (!relicSets[set] || !mainAffixId) return null;
  // The leading digit of a relic ID is its rarity plus one.
  const rarity = Number(tier) - 1;
  let exact = true;
  const subAffixes = [];
  for (const { property_type: type, value } of source.properties || []) {
    const affixId = SUBSTATS.indexOf(PROPERTIES[type]) + 1;
    const amount = valueOf(value);
    if (!affixId || !(amount > 0)) return null;
    const rolls = rollsForValue(affixId, amount, rarity);
    exact &&= rolls.exact;
    subAffixes.push({ sub_affix_id: affixId, count: rolls.count, step: rolls.step });
  }
  return {
    exact,
    relic: {
      level: Math.min(rarity * 3, Math.max(0, Math.trunc(Number(source.level) || 0))),
      relic_id: Number(source.id), relic_set_id: Number(set), main_affix_id: mainAffixId, sub_affixes: subAffixes
    }
  };
}

const listOf = (body) => [body?.data?.avatar_list, body?.avatar_list, body].find(Array.isArray) || [];

/**
 * Turns the reply into a FreeSR document for mergeFreeSR(), with the same kind of
 * `report` as fribbelsToFreeSR. What the reply does not say (techniques, Traces)
 * stays as it is in `base`, the current save.
 */
export function hoyolabToFreeSR(body, { base = null, avatars, lightcones, relicSets }) {
  const list = listOf(body).filter((item) => item?.id && ('level' in item));
  if (!list.length) throw new Error('HOYOLAB_INVALID');

  const uidAfter = (items) => (items || []).reduce((max, item) => Math.max(max, Number(item?.internal_uid) || 0), 0) + 1;
  let coneUid = uidAfter(base?.lightcones);
  let relicUid = uidAfter(base?.relics);
  const report = { unknownAvatars: 0, unknownCones: 0, badRelics: 0, adjusted: 0 };
  const out = { avatars: {}, lightcones: [], relics: [] };

  for (const source of list) {
    const id = Number(source.id);
    if (!avatars[id]) { report.unknownAvatars += 1; continue; }
    const saved = base?.avatars?.[id];
    const avatar = saved ? structuredClone(saved) : unbuiltAvatar(id, avatars[id].path);
    avatar.level = levelOf(source.level);
    avatar.promotion = promotionFor(avatar.level);
    avatar.data ??= {};
    avatar.data.rank = Math.min(6, Math.max(0, Math.trunc(Number(source.rank) || 0)));
    avatar.data.skills ??= {};
    for (const { point_id: point, level } of source.skills || []) {
      const max = point ? skillPointMaxLevel(point) : 0;
      // The page adds the levels of Eidolons; the save holds them without.
      if (max > 1 && level > 0) avatar.data.skills[point] = Math.min(max, Math.trunc(Number(level)));
    }
    out.avatars[id] = avatar;

    if (lightcones[source.equip?.id]) {
      const level = levelOf(source.equip.level);
      out.lightcones.push({
        level, item_id: Number(source.equip.id), equip_avatar: id,
        rank: Math.min(5, Math.max(1, Math.trunc(Number(source.equip.rank) || 1))),
        promotion: promotionFor(level), internal_uid: coneUid++
      });
    } else if (source.equip?.id) report.unknownCones += 1;

    for (const relic of [...(source.relics || []), ...(source.ornaments || [])]) {
      const converted = relicFrom(relic, relicSets);
      if (!converted) { report.badRelics += 1; continue; }
      if (!converted.exact) report.adjusted += 1;
      out.relics.push({ ...converted.relic, internal_uid: relicUid++, equip_avatar: id });
    }
  }
  if (!Object.keys(out.avatars).length) throw new Error('HOYOLAB_INVALID');
  return { freesr: out, report };
}
