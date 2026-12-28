// The list of every monster in the game, for the Custom page. No network here.

const RANKS = ['Minion', 'MinionLv2', 'Elite', 'LittleBoss', 'BigBoss'];

/** nanoka calls release 4.8.0 "4.8". */
export const fullVersion = (version) => (/^\d+\.\d+$/.test(version) ? `${version}.0` : version);
const byVersion = (a, b) => a.localeCompare(b, 'en', { numeric: true });

/**
 * One entry per monster name: { name, icon, rank, since, ids, story? }, newest first.
 *
 * `since` is the version the monster first appeared in. IDs do not follow time,
 * so it is only taken from comparing game data: `previous` (the last list)
 * against the versions that are still online. '' means it is not known, as for
 * everything that was already there in 2.6.0, the oldest data that was compared.
 *
 * `versions` is [[version, monsters], ...] of nanoka, oldest first and ending
 * with the newest; `details` is the table with names in every language, and
 * `nameOf(monster, detail)` puts both sources together.
 */
export function buildMonsterList({ versions, details, previous = [], nameOf }) {
  const groups = new Map();
  for (const [id, monster] of Object.entries(versions.at(-1)[1])) {
    // A battle needs one of the IDs under `child`: the client hangs on a black
    // screen with any other. A monster without them is only for a server that
    // knows how to start it (story).
    const story = !monster.child?.length;
    const ids = story ? [Number(id)] : monster.child.map(Number);
    const key = monster.en || `#${id}`;
    if (!groups.has(key)) groups.set(key, { name: {}, icon: '', rank: 0, since: '', ids: [], story: true, templates: [] });
    const group = groups.get(key);
    if (!story) group.story = false;
    group.ids.push(...ids);
    group.templates.push(id);
    group.rank = Math.max(group.rank, RANKS.indexOf(monster.rank));
    const detail = ids.map((each) => details[each]).find(Boolean);
    group.name = { ...nameOf(monster, detail), ...group.name, ...(monster.en ? { en: monster.en } : {}) };
    const icon = detail?.Image?.IconPath || '';
    if (icon && !/unknown/i.test(icon)) group.icon ||= `https://cdn.punklorde.org/asbres/${icon}`;
  }

  const sinceOfId = new Map(previous.flatMap((entry) => entry.ids.map((id) => [id, entry.since])));
  for (const group of groups.values()) {
    group.ids = [...new Set(group.ids)].sort((a, b) => a - b);
    const known = group.ids.filter((id) => sinceOfId.has(id)).map((id) => sinceOfId.get(id));
    if (known.length) group.since = known.includes('') ? '' : known.sort(byVersion)[0];
    else {
      const first = versions.findIndex(([, monsters]) => group.templates.some((id) => monsters[id]));
      // Already in the oldest version online: it can be older than that.
      group.since = first > 0 ? fullVersion(versions[first][0]) : '';
    }
    delete group.templates;
    if (!group.story) delete group.story;
  }
  return [...groups.values()].sort((a, b) => byVersion(b.since, a.since) || b.rank - a.rank
    || (a.name.en || '~').localeCompare(b.name.en || '~') || a.ids[0] - b.ids[0]);
}

/**
 * The room RobinSR gets when a save has no enemies: { stage_id, level, waves } of
 * the newest boss that is out on the live servers. It is a real room of the game,
 * so the stage and its enemies fit; a beta one would be missing in a live client.
 */
export function newestBossRoom(list, catalog, live) {
  const liveIds = new Set(Object.entries(live).flatMap(([id, monster]) => [Number(id), ...(monster.child || []).map(Number)]));
  const rooms = new Map();
  for (const mode of ['moc', 'peak']) {
    for (const group of catalog?.modes?.[mode]?.groups || []) {
      for (const holder of [...(group.levels || []), ...(group.stages || [])]) {
        for (const side of holder.sides || [holder]) {
          const waves = (side.waves || []).map((wave) => wave.filter(Boolean)).filter((wave) => wave.length);
          if (!side.stageId || !waves.length || !waves.flat().every((id) => liveIds.has(id))) continue;
          for (const id of waves.flat()) if (!rooms.has(id)) rooms.set(id, { stage_id: side.stageId, level: side.level, waves });
        }
      }
    }
  }
  const candidates = list.filter((entry) => entry.since && entry.rank >= RANKS.indexOf('LittleBoss') && entry.ids.some((id) => rooms.has(id)));
  const id = candidates[0]?.ids.find((each) => rooms.has(each));
  return id ? { ...rooms.get(id), boss: id } : null;
}
