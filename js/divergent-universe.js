// Divergent Universe: the lists of assets/divergent-universe.json, and the
// blessings a battle_config carries. No DOM.

/** The kinds a battle takes as a blessing, and those that are only a list. */
export const DU_USABLE = ['blessings', 'equations'];
export const DU_KINDS = [...DU_USABLE, 'curios', 'boons', 'masks'];

/** The ID a battle knows an entry by: an Equation has a buff of its own. */
export const battleId = (kind, entry) => (kind === 'equations' ? entry.buff : entry.id);
export const maxLevel = (kind, entry) => (kind === 'blessings' ? entry.text.length : 1);

/** Entries of one kind that match the words or the ID, and the Path when one is given. */
export function findEntries(data, kind, query = '', path = '') {
  const typed = query.trim().toLowerCase();
  return data[kind].filter((entry) => (!path || entry.path === path || entry.needs?.some((need) => need.path === path))
    && (!typed || entry.name.toLowerCase().includes(typed) || String(entry.id).startsWith(typed)
      || String(battleId(kind, entry)).startsWith(typed) || [entry.text].flat().some((text) => text?.toLowerCase().includes(typed))));
}

/** What a saved blessing is: { kind, entry }, or null for one from another mode. */
export function describeBlessing(data, id) {
  for (const kind of DU_USABLE) {
    const entry = data[kind].find((item) => battleId(kind, item) === Number(id));
    if (entry) return { kind, entry };
  }
  return null;
}

/** The list with this entry at that level; level 0 takes it out. Everything else stays as it was. */
export function withBlessing(blessings, id, level) {
  const at = blessings.findIndex((item) => Number(item.id) === id);
  if (!level) return blessings.filter((_, index) => index !== at);
  if (at < 0) return [...blessings, { id, level }];
  return blessings.map((item, index) => (index === at ? { ...item, level } : item));
}
