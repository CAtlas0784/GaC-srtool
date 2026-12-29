// Every monster of the game, newest first (assets/data/monsters.json, written by
// scripts/sync-data.mjs), and the room for a RobinSR save without enemies.
import { loadGameData } from './game-data.js?v=1';

let loading = null;
/** { bossRoom, monsters: [{ name, icon, rank, since, ids }] }; empty when the file cannot be read. */
// The game and every server keep a monster's HP as a 32-bit whole number.
export const MAX_MONSTER_HP = 4294967295;

export const loadMonsterList = () => loading ||= loadGameData('monsters.json');

/**
 * The catalog with every monster of the list in it, and only those to choose from:
 * the client hangs on a black screen with any other ID. `story` adds the ones only
 * GaCy GO can start. The catalog is not changed.
 */
export function withAllMonsters(catalog, list, { story = false } = {}) {
  if (!catalog || !list?.monsters) return catalog;
  const monsters = { ...catalog.monsters };
  const playable = [];
  for (const { name, icon, rank, since, ids, story: storyOnly } of list.monsters) {
    if (!storyOnly || story) playable.push(...ids);
    for (const id of ids) monsters[id] = { names: { ...monsters[id]?.names, ...name }, icon_url: monsters[id]?.icon_url || icon, rank, since };
  }
  return { ...catalog, monsters, listed: true, monster_ids: playable.sort((a, b) => a - b) };
}

/** Whether a battle with this monster hangs the game. Unknown without the list. */
export const hangsGame = (catalog, id) => Boolean(catalog?.listed) && !catalog.monster_ids.includes(Number(id));
