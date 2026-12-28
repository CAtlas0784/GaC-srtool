// Every monster of the game, newest first (assets/data/monsters.json, written by
// scripts/sync-data.mjs), and the room for a RobinSR save without enemies.
import { loadGameData } from './game-data.js?v=1';

let loading = null;
/** { bossRoom, monsters: [{ name, icon, rank, since, ids }] }; empty when the file cannot be read. */
export const loadMonsterList = () => loading ||= loadGameData('monsters.json');

/** The catalog with every monster of the list in it; the catalog is not changed. */
export function withAllMonsters(catalog, list) {
  if (!catalog || !list?.monsters) return catalog;
  const monsters = { ...catalog.monsters };
  for (const { name, icon, rank, since, ids } of list.monsters) {
    for (const id of ids) monsters[id] = { names: { ...monsters[id]?.names, ...name }, icon_url: monsters[id]?.icon_url || icon, rank, since };
  }
  return { ...catalog, monsters, monster_ids: [...new Set([...(catalog.monster_ids || []), ...Object.keys(monsters).map(Number)])].sort((a, b) => a - b) };
}
