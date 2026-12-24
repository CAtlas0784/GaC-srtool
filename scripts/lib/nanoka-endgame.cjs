// Adds endgame seasons that the main source does not have yet.
//
// srtools.punklorde.org is updated by hand and can lag weeks behind;
// static.nanoka.cc follows the game data, beta versions included. Only seasons
// that are missing, or that are still nameless placeholders in the catalog,
// are taken from nanoka. The rest keeps its Thai names and extra details.

const NANOKA = 'https://static.nanoka.cc';
// mode -> [season list, season details]
const TABLES = { moc: ['maze', 'maze'], pf: ['maze_extra', 'story'], as: ['maze_boss', 'boss'], peak: ['maze_peak', 'peak'] };
// Cycle limits of Anomaly Arbitration, which nanoka does not list.
const PEAK_TURN_LIMIT = 6;
const PEAK_HARD_TURN_LIMIT = 2;

const TIERS = ['Minion', 'MinionLv2', 'Elite', 'LittleBoss', 'BigBoss'];

const text = (value) => String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const wavesOf = (stage) => (stage.monster_list || [])
  .map((wave) => Object.values(wave).map(Number).filter((id) => id > 0))
  .filter((wave) => wave.length);

/** A buff description with its #1[i]% placeholders filled in and the colour tags removed. */
const describe = (desc, params = []) => text(String(desc ?? '')
  .replace(/#(\d+)\[(?:i|f(\d))\](%?)/g, (_, index, digits, percent) =>
    String(Number((Number(params[index - 1]) * (percent ? 100 : 1)).toFixed(Number(digits) || 0))) + percent)
  .replace(/<\/?(?:color|unbreak|u)[^>]*>/g, ''));

/** The buffs the player picks one of on the final stage of Anomaly Arbitration. */
const nanokaBuffOptions = (detail) => (detail?.boss_config?.buff_list || []).map((buff) => ({
  id: Number(buff.id), name: { en: text(buff.name) }, desc: { en: describe(buff.desc, buff.param) }
}));

/**
 * Gives every Anomaly Arbitration boss stage its buff choices when the source
 * of the catalog did not carry them. A season nanoka cannot serve stays as is.
 */
async function fillPeakBuffOptions(modes, getJson) {
  const finalStages = (group) => group.stages.filter((stage) => stage.kind !== 'pre');
  const wanted = modes.peak.groups.filter((group) => finalStages(group).some((stage) => !stage.buffOptions));
  if (!wanted.length) return [];
  const { latest } = (await getJson(`${NANOKA}/manifest.json`)).hsr;
  const filled = [];
  for (const group of wanted) {
    let options;
    try {
      options = nanokaBuffOptions(await getJson(`${NANOKA}/hsr/${latest}/en/peak/${group.id}.json`));
    } catch (error) {
      console.warn(`No buff choices for Anomaly Arbitration ${group.id}: ${error.message}`);
      continue;
    }
    for (const stage of finalStages(group)) stage.buffOptions = stage.buffOptions || options;
    if (options.length) filled.push(group.id);
  }
  return filled;
}

/** Seasons to add: { mode, id, entry } for every named one the catalog lacks. */
function missingSeasons(modes, lists) {
  return Object.keys(TABLES).flatMap((mode) => Object.entries(lists[mode] || {})
    .filter(([id, entry]) => entry?.en && !modes[mode].groups.some((group) => group.id === Number(id) && group.name.en))
    .map(([id, entry]) => ({ mode, id: Number(id), entry })));
}

/**
 * When each season opens on the test servers: { moc|pf|as: { id: [begin, end] } }.
 * The live dates are the separate live_begin / live_end.
 */
function scheduleFromLists(lists) {
  return Object.fromEntries(['moc', 'pf', 'as'].map((mode) => [mode, Object.fromEntries(Object.entries(lists[mode] || {})
    .filter(([, entry]) => entry?.begin && entry?.end).map(([id, entry]) => [id, [entry.begin, entry.end]]))]));
}

/**
 * One nanoka season in the catalog's shape. `lookup.boss(wave)` names a stage
 * after the main enemy of its last wave; `lookup.buff(name)` finds a known buff.
 */
function seasonFromNanoka(mode, id, entry, detail, beta, lookup) {
  const name = { en: `${text(entry.en)}${beta ? ' (Beta)' : ''}` };
  const stageOf = (events) => {
    const stage = events?.[0];
    const waves = stage ? wavesOf(stage) : [];
    if (!waves.length) return null;
    return { stageId: Number(stage.stage_id), level: Number(stage.level), name: lookup.boss(waves.at(-1)), waves };
  };
  if (mode === 'peak') {
    const stage = (level, kind, stageId, turnLimit) => {
      const battle = stageOf(level?.event_id_list);
      if (!battle) return null;
      const buffs = (level.tag_list || []).map((buff) => ({ id: Number(buff.id), name: { en: text(buff.name) } }));
      const choices = kind === 'pre' ? {} : { buffOptions: nanokaBuffOptions(detail) };
      return { id: Number(stageId), ...battle, turnLimit, buffs, ...choices, kind };
    };
    const stages = [
      ...(detail.pre_level || []).map((level) => stage(level, 'pre', level.id, PEAK_TURN_LIMIT)),
      stage(detail.boss_level, 'boss', detail.boss_level?.id, PEAK_TURN_LIMIT),
      stage(detail.boss_config, 'hard', detail.boss_level?.id, PEAK_HARD_TURN_LIMIT)
    ].filter(Boolean);
    return stages.length ? { id, name, stages } : null;
  }

  const rows = Array.isArray(detail) ? detail : detail.level || [];
  // The extra third node is a row of its own; every floor offers it.
  const third = stageOf(rows.find((row) => row.event_id_list)?.event_id_list);
  const seasonBuff = detail.buff?.name ? lookup.buff(text(detail.buff.name)) : null;
  const levels = rows.filter((row) => row.event_id_list1).map((row, index) => ({
    id: Number(row.id), floor: index + 1, name: row.name ? { en: text(row.name) } : {},
    turnLimit: Number(row.countdown) || 0, buffs: seasonBuff ? [seasonBuff] : [],
    sides: [['firstNode', stageOf(row.event_id_list1)], ['secondNode', stageOf(row.event_id_list2)], ['thirdNode', third]]
      .filter(([, battle]) => battle).map(([side, battle]) => ({ side, ...battle }))
  })).filter((level) => level.sides.length);
  return levels.length ? { id, name, begin: entry.live_begin || entry.begin || '', end: entry.live_end || entry.end || '', levels } : null;
}

/** nanoka's monster list with every variant ID pointing at its monster. */
function monsterLookup(table) {
  const byId = {};
  for (const [id, monster] of Object.entries(table)) {
    for (const child of monster.child || []) byId[child] = byId[child] || monster;
    byId[id] = monster;
  }
  return (id) => {
    const monster = byId[id];
    if (!monster) return null;
    const file = /([^/]+)\.png$/.exec(monster.icon || '')?.[1];
    return {
      name: { en: text(monster.en) }, tier: TIERS.indexOf(monster.rank), rank: 0, stance: 0, weak: monster.weak || [],
      icon: file ? `${NANOKA}/assets/hsr/monstermiddleicon/${file}.webp` : ''
    };
  };
}

/**
 * Fills `modes` in place. `knownMonster(id)` is the main source's monster.
 * Returns the added seasons, a lookup for monsters only nanoka has, and the
 * schedule of all seasons.
 */
async function addNanokaSeasons(modes, knownMonster, getJson) {
  const game = (await getJson(`${NANOKA}/manifest.json`)).hsr;
  const base = `${NANOKA}/hsr/${game.latest}`;
  const lists = {};
  for (const [mode, [list]] of Object.entries(TABLES)) lists[mode] = await getJson(`${base}/${list}.json`);
  const wanted = missingSeasons(modes, lists);
  const schedule = scheduleFromLists(lists);
  if (!wanted.length) return { added: [], monster: () => null, schedule };

  const monster = monsterLookup(await getJson(`${base}/monster.json`));
  const buffs = new Map(Object.values(modes).flatMap((mode) => mode.groups)
    .flatMap((group) => (group.levels || group.stages).flatMap((level) => level.buffs))
    .map((buff) => [buff.name.en, buff]));
  const lookup = {
    boss: (wave) => {
      const id = [...wave].sort((a, b) => (monster(b)?.tier ?? -1) - (monster(a)?.tier ?? -1))[0];
      return (knownMonster(id) || monster(id))?.name || {};
    },
    buff: (name) => buffs.get(name) || null
  };
  const added = [];
  for (const { mode, id, entry } of wanted) {
    const [list, details] = TABLES[mode];
    const live = game.live === game.latest ? lists[mode] : await getJson(`${NANOKA}/hsr/${game.live}/${list}.json`);
    const detail = await getJson(`${base}/en/${details}/${id}.json`);
    const season = seasonFromNanoka(mode, id, entry, detail, !live[id]?.en, lookup);
    if (!season) continue;
    modes[mode].groups = [...modes[mode].groups.filter((group) => group.id !== id), season].sort((a, b) => a.id - b.id);
    added.push(`${mode} ${id} ${season.name.en}`);
  }
  return { added, monster, schedule };
}

module.exports = { addNanokaSeasons, describe, fillPeakBuffOptions, missingSeasons, monsterLookup, seasonFromNanoka };
