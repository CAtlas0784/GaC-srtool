// Adds endgame seasons that the main source does not have yet.
//
// srtools.punklorde.org is updated by hand and can lag weeks behind;
// static.nanoka.cc follows the game data, beta versions included. Only seasons
// that are missing, or that are still nameless placeholders in the catalog,
// are taken from nanoka whole. The newest of the others follow the beta too
// (refreshSeasons): rooms, enemies and buffs are brought up to date in place,
// while Thai names and details nanoka does not have stay.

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

// A beta only touches seasons that are still to come, so only the newest are read.
const REFRESHED_SEASONS = 4;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// The two sources put spaces around the colour tags in different places.
const unspaced = (value) => String(value ?? '').replace(/\s+/g, '');

/**
 * Brings an English text up to date. A Thai name stays; a Thai description of
 * another text goes. Returns whether more than the spacing is different.
 */
function updateText(target, key, en, { keepThai = true } = {}) {
  if (!en || target[key]?.en === en) return false;
  const changed = unspaced(target[key]?.en) !== unspaced(en);
  target[key] = keepThai || !changed ? { ...target[key], en } : { en };
  return changed;
}

/** The new buffs in the shape of the old ones. A buff without a text keeps the text it had. */
function mergeBuffs(old = [], fresh = []) {
  return fresh.map((buff) => {
    const known = old.find((entry) => entry.id === buff.id);
    if (!known) return buff;
    const merged = { ...known };
    // An English name taken from another language, or an older one, is replaced.
    updateText(merged, 'name', buff.name?.en);
    if (known.desc || buff.desc?.en) updateText(merged, 'desc', buff.desc?.en, { keepThai: false });
    return merged;
  });
}

function mergeBattle(old, fresh, note) {
  if (!fresh.waves.length) return;
  for (const field of ['stageId', 'level', 'waves']) {
    if (same(old[field], fresh[field])) continue;
    note(`${field} ${JSON.stringify(old[field])} -> ${JSON.stringify(fresh[field])}`);
    // The room is named after its main enemy, which may be another one now.
    if (field === 'waves' && !same(old.waves.at(-1), fresh.waves.at(-1)) && fresh.name?.en) old.name = fresh.name;
    old[field] = fresh[field];
  }
}

/** Brings one season up to date in place. Nothing is ever removed because nanoka lacks it. */
function mergeSeason(mode, old, fresh, note) {
  const kind = (entry) => `${entry.id}/${entry.kind || ''}`;
  for (const next of fresh.levels || fresh.stages) {
    const level = (old.levels || old.stages).find((entry) => kind(entry) === kind(next));
    if (!level) { note(`room ${next.id} is new and not added`); continue; }
    const say = (text) => note(`${next.id}: ${text}`);
    if (mode === 'peak') mergeBattle(level, next, say);
    for (const side of next.sides || []) {
      const known = level.sides.find((entry) => entry.side === side.side);
      if (known) mergeBattle(known, side, say);
      else { level.sides.push(side); say(`${side.side} added`); }
    }
    if (mode === 'moc' && next.turnLimit && next.turnLimit !== level.turnLimit) {
      say(`cycles ${level.turnLimit} -> ${next.turnLimit}`);
      level.turnLimit = next.turnLimit;
    }
    // Only these two lists carry buff IDs; a Pure Fiction or Apocalyptic Shadow
    // season has just the name of its buff.
    for (const list of mode === 'peak' ? ['buffs', 'buffOptions'] : mode === 'horiz' ? ['buffs'] : []) {
      if (!next[list] || (!next[list].length && list === 'buffOptions')) continue;
      const merged = mergeBuffs(level[list], next[list]);
      if (unspaced(JSON.stringify(merged)) !== unspaced(JSON.stringify(level[list] || []))) say(`${list} ${(level[list] || []).map((buff) => buff.id)} -> ${merged.map((buff) => buff.id)}`);
      level[list] = merged;
    }
    if (mode !== 'horiz') continue;
    if (updateText(level, 'name', next.name.en)) say(`name -> ${next.name.en}`);
    // Which stages of its difficulty it opens after.
    if (next.after) level.after = next.after;
    if (!same(level.weak, next.weak)) { say(`weakness -> ${next.weak}`); level.weak = next.weak; }
    next.goals.forEach((goal, index) => {
      if (level.goals[index]?.en !== goal.en) { say(`goal -> ${goal.en}`); level.goals[index] = goal; }
    });
  }
}

// The tables use the client's own names for a Path and for Lightning.
const PATH_NAMES = { Warrior: 'Destruction', Rogue: 'Hunt', Mage: 'Erudition', Shaman: 'Harmony', Warlock: 'Nihility', Knight: 'Preservation', Priest: 'Abundance', Memory: 'Remembrance', Elation: 'Elation', Finality: 'Finality' };
const elementNames = (list) => (list || []).map((name) => (name === 'Thunder' ? 'Lightning' : name));
const tierText = (desc, params) => describe(String(desc ?? '').replace(/\{C\d+#\([^)]*\)\}/g, ''), params).replace(/\s+([.,])/g, '$1');

/** Isee's Odyssey of nanoka: its rooms, and what the season says about the party. */
function odysseyFromNanoka(detail) {
  const buffs = (list) => (list || []).map((buff) => ({ id: Number(buff.id), name: { en: describe(buff.name) } }));
  return {
    levels: (detail.difficulty || []).flatMap((difficulty) => difficulty.level || []).map((level) => {
      const stage = level.event_id_list?.[0];
      return {
        id: Number(level.id), name: { en: describe(level.name) }, weak: elementNames(level.damage_type),
        ...(Array.isArray(level.pre_order) && { after: level.pre_order.map(Number) }),
        goals: [level.target, level.challenge_target].filter((goal) => goal?.name).map((goal) => ({ en: describe(goal.name, [goal.param]) })),
        buffs: buffs([...(level.buff || []), ...(level.debuff || [])]),
        sides: stage ? [{ side: 'firstNode', stageId: Number(stage.stage_id), level: Number(stage.level), waves: wavesOf(stage) }] : []
      };
    }),
    icon: detail.icon ? `https://cdn.punklorde.org/asbres/${detail.icon.toLowerCase().replace(/\.png$/, '.webp')}` : '',
    paths: (detail.ban_path || []).map((name) => PATH_NAMES[name] || name),
    elements: elementNames(detail.ban_element),
    guests: (detail.exempt_avatar || []).map(Number),
    lucky: Object.fromEntries((detail.fortune_avatar || []).map(({ id, level }) => [id, level])),
    tiers: new Map([...(detail.benediction || []), ...(detail.fortune || [])].map((buff) => [Number(buff.id), tierText(buff.desc, buff.param)]))
  };
}

function mergeOdyssey(old, detail, note) {
  const fresh = odysseyFromNanoka(detail);
  mergeSeason('horiz', old, fresh, note);
  for (const field of ['icon', 'paths', 'elements', 'guests', 'lucky']) {
    if (!Object.keys(fresh[field]).length || same(old[field], fresh[field])) continue;
    note(`${field} -> ${JSON.stringify(fresh[field])}`);
    old[field] = fresh[field];
  }
  for (const tier of [old.roleBuffs, old.luckyBuffs].flatMap((roles) => Object.values(roles || {}).flat())) {
    if (updateText(tier, 'desc', fresh.tiers.get(tier.id), { keepThai: false })) note(`buff ${tier.id} -> ${tier.desc.en}`);
  }
}

/**
 * Brings the newest seasons of the catalog up to date in place. One that nanoka
 * cannot serve stays as it is. Returns what changed, one line each.
 */
async function refreshSeasons(modes, knownMonster, getJson) {
  const { latest } = (await getJson(`${NANOKA}/manifest.json`)).hsr;
  const base = `${NANOKA}/hsr/${latest}`;
  const monster = monsterLookup(await getJson(`${base}/monster.json`));
  const lookup = bossLookup(knownMonster, monster);
  const changed = [];
  for (const mode of [...Object.keys(TABLES), 'horiz']) {
    for (const group of (modes[mode]?.groups || []).slice(-REFRESHED_SEASONS)) {
      const note = (text) => changed.push(`${mode} ${group.id} ${text}`);
      const details = mode === 'horiz' ? 'odyssey' : TABLES[mode][1];
      try {
        const detail = await getJson(`${base}/en/${details}/${group.id}.json`);
        // Without its buff lists a season would look as if it had lost every buff.
        const rooms = mode === 'horiz' ? detail.difficulty.flatMap((difficulty) => difficulty.level) : mode === 'peak' ? [...detail.pre_level, detail.boss_level, detail.boss_config] : [];
        if (!rooms.every((room) => Array.isArray(mode === 'horiz' ? room.buff && room.debuff : room.tag_list))) throw new Error('no buff lists');
        if (mode === 'horiz') mergeOdyssey(group, detail, note);
        else {
          const season = seasonFromNanoka(mode, group.id, {}, detail, false, { boss: lookup, buff: () => null });
          if (season) mergeSeason(mode, group, season, note);
        }
      } catch (error) {
        console.warn(`${mode} ${group.id} not compared with the beta: ${error.message}`);
      }
    }
  }
  return { version: latest, changed, monster };
}

/** Names a room after the main enemy of its last wave. */
const bossLookup = (knownMonster, monster) => (wave) => {
  const id = [...wave].sort((a, b) => (monster(b)?.tier ?? -1) - (monster(a)?.tier ?? -1))[0];
  return (knownMonster(id) || monster(id))?.name || {};
};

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
    boss: bossLookup(knownMonster, monster),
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

module.exports = {
  addNanokaSeasons, describe, elementNames, fillPeakBuffOptions, missingSeasons, monsterLookup, PATH_NAMES, refreshSeasons, seasonFromNanoka, tierText
};
