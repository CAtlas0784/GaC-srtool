// The save that leaves the site (sync and download), and the check of such a
// file. No DOM, so scripts/check-save.mjs and the tests run the same code.
import { withRealEnergy } from './energy.js?v=1';
import { withAllAvatars } from './fill-roster.js?v=2';
import { repairTechniques, techniqueBuffIds } from './techniques.js?v=8';

const relicSetOf = (relic) => Math.floor((relic.relic_id % 10000) / 10);
const has = (list, id) => list.includes(Number(id));

/**
 * Leaves out what the game version of a server does not have. `target` is
 * { version, avatars, lightcones, relicSets } with the IDs of that version, or
 * null to keep everything.
 */
export function keepForGame(freesr, target) {
  if (!target || !freesr) return freesr;
  const avatars = Object.fromEntries(Object.entries(freesr.avatars || {}).filter(([id]) => has(target.avatars, id)));
  const wearerKnown = (item) => !Number(item.equip_avatar) || avatars[item.equip_avatar];
  const next = {
    ...freesr, avatars,
    lightcones: (freesr.lightcones || []).filter((cone) => has(target.lightcones, cone.item_id) && wearerKnown(cone)),
    relics: (freesr.relics || []).filter((relic) => has(target.relicSets, relicSetOf(relic)) && wearerKnown(relic))
  };
  const lineup = freesr.battle_config?.custom_battle_lineup;
  if (lineup && !Array.isArray(lineup)) {
    next.battle_config = {
      ...freesr.battle_config,
      custom_battle_lineup: Object.fromEntries(Object.entries(lineup).map(([slot, id]) => [slot, avatars[id] ? id : 0]))
    };
  }
  return next;
}

/** Every character, with repaired techniques and real energy: { freesr, added }. */
export function exportSave(freesr, { avatars, pathOf = () => '', target = null }) {
  const ids = Object.keys(avatars).filter((id) => !target || has(target.avatars, id));
  const all = withAllAvatars(repairTechniques(freesr), ids, pathOf);
  return { ...all, freesr: keepForGame(withRealEnergy(all.freesr, (id) => avatars[id]?.stats?.energy), target) };
}

/**
 * What is wrong with a save: [{ key, error, ids }]. An `error` breaks something
 * in the game; the rest is only worth knowing. With `source`, the save the file was
 * made from, gear that got lost on the way is found too.
 */
export function checkSave(freesr, { avatars, target = null, source = null }) {
  const found = [];
  const add = (key, error, ids) => { if (ids.length) found.push({ key, error, ids: [...new Set(ids.map(Number))] }); };
  const saved = freesr?.avatars || {};
  const cones = freesr?.lightcones || [];
  const relics = freesr?.relics || [];
  const wornBy = (items) => {
    const counts = {};
    for (const item of items) if (Number(item.equip_avatar)) counts[item.equip_avatar] = (counts[item.equip_avatar] || 0) + 1;
    return counts;
  };
  const conesOn = wornBy(cones);
  const relicsOn = wornBy(relics);
  const ids = Object.keys(saved);
  const wanted = Object.keys(avatars).filter((id) => !target || has(target.avatars, id));

  add('missing', true, wanted.filter((id) => !saved[id]));
  add('energy', true, ids.filter((id) => {
    const max = avatars[id]?.stats?.energy;
    return max && (saved[id].sp_max !== max || !(saved[id].sp_value >= 0 && saved[id].sp_value <= max));
  }));
  add('unknown', true, ids.filter((id) => (target ? !has(target.avatars, id) : !avatars[id])));
  if (target) {
    add('unknownCones', true, cones.map((cone) => cone.item_id).filter((id) => !has(target.lightcones, id)));
    add('unknownSets', true, relics.map(relicSetOf).filter((id) => !has(target.relicSets, id)));
  }
  add('strayGear', true, [...cones, ...relics].map((item) => item.equip_avatar).filter((id) => Number(id) && !saved[id]));
  const seen = new Set();
  add('sameUid', true, [...cones.map((item) => ['c', item]), ...relics.map((item) => ['r', item])].filter(([kind, item]) => {
    const key = `${kind}${item.internal_uid}`;
    if (item.internal_uid == null || !seen.has(key)) { seen.add(key); return false; }
    return true;
  }).map(([, item]) => item.equip_avatar || 0));
  if (source) {
    const before = [wornBy(source.lightcones || []), wornBy(source.relics || [])];
    add('lostGear', true, Object.keys(source.avatars || {}).filter((id) => saved[id]
      && ((before[0][id] || 0) > (conesOn[id] || 0) || (before[1][id] || 0) > (relicsOn[id] || 0))));
  }
  add('technique', false, ids.filter((id) => techniqueBuffIds(id).length && !saved[id].techniques?.length));
  add('noCone', false, ids.filter((id) => !conesOn[id]));
  add('fewRelics', false, ids.filter((id) => (relicsOn[id] || 0) < 6));
  return found;
}
