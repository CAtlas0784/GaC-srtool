// Several builds for one character, and copying a build to another. No DOM.
//
// A save holds one build for each character, and servers refuse fields they do not
// know, so the other builds stay in the browser: { [avatarId]: { active, list } }
// with list = [{ name, build }]. The entry of the active one is brought up to date
// when another is chosen; until then the save has the newest version of it.

const wornBy = (id) => (item) => Number(item.equip_avatar) === Number(id);
const loose = ({ internal_uid: _uid, unique_id: _unique, equip_avatar: _wearer, ...item }) => structuredClone(item);

/** The build a character has in the save, or null when the save lacks them. */
export function readBuild(freesr, avatarId) {
  const avatar = freesr?.avatars?.[avatarId];
  if (!avatar) return null;
  const cone = (freesr.lightcones || []).find(wornBy(avatarId));
  return {
    avatar: structuredClone(avatar),
    lightcone: cone ? loose(cone) : null,
    relics: (freesr.relics || []).filter(wornBy(avatarId)).map(loose)
  };
}

/** Takes off what a character wears and puts on these items. Changes the save. */
function wear(freesr, avatarId, { lightcone, relics }) {
  const id = Number(avatarId);
  const next = (items) => items.reduce((max, item) => Math.max(max, Number(item.internal_uid) || 0), 0) + 1;
  if (lightcone !== undefined) {
    freesr.lightcones = (freesr.lightcones || []).filter((item) => !wornBy(id)(item));
    if (lightcone) freesr.lightcones.push({ ...structuredClone(lightcone), internal_uid: next(freesr.lightcones), equip_avatar: id });
  }
  freesr.relics = (freesr.relics || []).filter((item) => !wornBy(id)(item));
  for (const relic of relics) freesr.relics.push({ ...structuredClone(relic), internal_uid: next(freesr.relics), equip_avatar: id });
}

/** Puts a build into the save in place of the current one. */
export function writeBuild(freesr, avatarId, build) {
  freesr.avatars[avatarId] = structuredClone(build.avatar);
  wear(freesr, avatarId, build);
}

/**
 * Copies level, relics and Light Cone to another character. The Light Cone only
 * goes along on the same Path, where it works. Eidolon and skills stay.
 */
export function copyBuild(freesr, from, to, { samePath }) {
  const build = readBuild(freesr, from);
  const target = freesr.avatars[to];
  target.level = build.avatar.level;
  target.promotion = build.avatar.promotion;
  wear(freesr, to, { relics: build.relics, lightcone: samePath && build.lightcone ? build.lightcone : undefined });
}

/** The profiles of a character: at least the one in the save. */
export const profilesOf = (profiles, avatarId, firstName) =>
  profiles[avatarId] || { active: 0, list: [{ name: firstName, build: null }] };

const withCurrent = (entry, build) => ({
  ...entry, list: entry.list.map((item, index) => (index === entry.active ? { ...item, build } : item))
});

/** Adds a copy of the current build under a name and makes it the active one. */
export function addProfile(entry, build, name) {
  const kept = withCurrent(entry, build);
  return { active: kept.list.length, list: [...kept.list, { name, build }] };
}

/** { entry, build }: the entry with another active profile, and what to write. */
export function chooseProfile(entry, build, index) {
  const kept = withCurrent(entry, build);
  return { entry: { ...kept, active: index }, build: kept.list[index].build };
}

/** Drops the active profile and falls back to the one before it. */
export function removeProfile(entry) {
  const list = entry.list.filter((_, index) => index !== entry.active);
  const active = Math.max(0, entry.active - 1);
  return { entry: { active, list }, build: list[active].build };
}

export const renameProfile = (entry, name) => ({
  ...entry, list: entry.list.map((item, index) => (index === entry.active ? { ...item, name } : item))
});
