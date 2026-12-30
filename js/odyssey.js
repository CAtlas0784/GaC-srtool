// Isee's Odyssey: the enhancements of each character. No DOM.
//
// An enhancement belongs to one character: "Independent DMG increases" is theirs
// alone, "All allies'" is for the team. In a FreeSR save that is a buff listed
// under the character's `techniques`, not a blessing, which everyone gets.

// Which buffs a character gets goes by role. The tables this site reads do not
// name it; these are the roles Sparkle SrTools uses (game version 4.8.51). A
// character who is not here has to be given one.
const ROLES = {
  DPS: [1002, 1003, 1005, 1008, 1013, 1014, 1015, 1102, 1103, 1107, 1108, 1109, 1111, 1201, 1204, 1205, 1206, 1209, 1210, 1212, 1213, 1214, 1220, 1221, 1223, 1302, 1305, 1308, 1310, 1314, 1315, 1317, 1401, 1402, 1404, 1405, 1407, 1408, 1410, 1505, 1506, 1508, 1509, 1510, 1513, 1514, 1601, 8001, 8002],
  Assist: [1004, 1006, 1009, 1101, 1106, 1112, 1202, 1207, 1215, 1218, 1224, 1225, 1303, 1306, 1307, 1309, 1312, 1313, 1321, 1403, 1406, 1412, 1413, 1415, 1501, 1502, 1504, 1507, 1511, 1512, 1515, 1602, 8005, 8006, 8007, 8008, 8009, 8010, 8011, 8012],
  Healer: [1001, 1104, 1105, 1110, 1203, 1208, 1211, 1217, 1222, 1301, 1304, 1409, 1414, 1503, 8003, 8004]
};

export const ODYSSEY_ROLES = Object.keys(ROLES);
export const roleOf = (avatarId) => ODYSSEY_ROLES.find((role) => ROLES[role].includes(Number(avatarId))) || '';

/** What one member brings: { enhancement, fortune }, each a tier or null. Fortune is fixed by the season. */
export function memberTiers(group, { id, role, level }) {
  const tier = (table, wanted) => table?.[role]?.find((entry) => entry.level === Number(wanted)) || null;
  return { enhancement: tier(group.roleBuffs, level), fortune: tier(group.luckyBuffs, group.lucky?.[id]) };
}

/** Whether the effect is for the whole team, going by its English text. */
export const isShared = (tier) => /\ball allies\b/i.test(tier?.desc?.en || '');

/** Everything that works on member `id`: [{ from, tier }]. */
export function effectsOn(group, team, id) {
  return team.flatMap((member) => Object.values(memberTiers(group, member))
    .filter((tier) => tier && (member.id === id || isShared(tier)))
    .map((tier) => ({ from: member.id, tier })));
}

// The hard stages (a diamond on the map) of each difficulty, by their place in it:
// ChallengeHorizStructure of client 4.8.51. No table on the web has them. They
// count only while the difficulty has as many stages as it had there.
const HARD = { 1: { of: 4, places: [3] }, 2: { of: 6, places: [3, 5] }, 3: { of: 8, places: [3, 5, 6] }, 4: { of: 13, places: [3, 5, 7, 8, 9, 10] } };
export const SAILING = { hardest: 4 };

// What the game recommends for a stage, on its green label: ChallengeHorizMazeConfig
// and RecommendLabelConfig of client 4.8.51, the same in 4.8.52. By stage ID, so a
// new season has no label until its table is read.
const STAGE_LABELS = {
  400111: ['Ice'], 400112: ['AoE'], 400113: ['Remembrance'], 400114: ['Break', 'ContraBreak'],
  400121: ['Ice'], 400122: ['AoE'], 400123: ['Remembrance'], 400124: ['Wind'], 400125: ['AoE'], 400126: ['Break', 'ContraBreak'],
  400131: ['Ice'], 400132: ['Physical'], 400133: ['DoT'], 400134: ['AoE'], 400135: ['Remembrance'], 400136: ['AoE'], 400137: ['Elation'], 400138: ['ContraBreak'],
  400141: ['Ice'], 400142: ['Physical'], 400143: ['DoT'], 400144: ['AoE'], 400145: ['Remembrance'], 400146: ['Lightning'], 400147: ['Fire'], 400148: ['Elation'],
  400149: ['Break', 'ContraBreak'], 400150: ['BasicAtk'], 400151: ['Elation'], 400152: ['AoE'], 400153: ['ContraBreak']
};
export const stageLabels = (level) => STAGE_LABELS[level.id] || [];

const ART = 'https://cdn.punklorde.org/asbres/spriteoutput';
const LABEL_ICONS = { AoE: 'aoe', Break: 'breakdamage', ContraBreak: 'finalitybreak', DoT: 'dotdamage', Remembrance: 'memory', Elation: 'elation', BasicAtk: 'normalskill' };
/** The icon of a label, or '' for an element, whose icon the site has. */
export const labelIcon = (label) => (LABEL_ICONS[label] ? `${ART}/recommendlabelicon/iconlabel${LABEL_ICONS[label]}.webp` : '');
/** The die of a difficulty, 1 to 4. */
export const difficultyIcon = (number) => `${ART}/challengehoriz/stagedifficultyicon/challengehorizstagedifficultyicon_s_${String(number).padStart(2, '0')}.webp`;
/** Every picture named here, for scripts/sync-images.mjs. */
export const ODYSSEY_PICTURES = [...Object.keys(LABEL_ICONS).map(labelIcon), ...[1, 2, 3, 4].map(difficultyIcon)];

/**
 * The way through one difficulty: [{ level, step, from, kind }]. `from` is the
 * floors a stage opens after, any one of them being enough, `step` how many stages
 * are cleared by then. The stages nothing comes after are the Final Trials.
 */
export function odysseyRoute(levels) {
  const sorted = levels.slice().sort((a, b) => a.floor - b.floor);
  const known = sorted.every((level) => Array.isArray(level.after));
  const route = [];
  for (const [index, level] of sorted.entries()) {
    const base = level.floor - (level.floor % 100);
    const from = (known ? level.after.map((place) => base + place) : index ? [sorted[index - 1].floor] : [])
      .filter((floor) => route.some((stop) => stop.level.floor === floor));
    const step = from.length ? 1 + Math.max(...from.map((floor) => route.find((stop) => stop.level.floor === floor).step)) : 0;
    route.push({ level, step, from });
  }
  const hard = HARD[Math.floor(sorted[0]?.floor / 100)];
  return route.map((stop) => {
    const last = !route.some((other) => other.from.includes(stop.level.floor));
    const place = stop.level.floor % 100;
    return { ...stop, kind: last ? 'trial' : hard?.of === sorted.length && hard.places.includes(place) ? 'hard' : 'stage' };
  });
}

/**
 * The most levels a team can have on entering a stage: 3 at the start of a run,
 * as players report, and 1 for every stage cleared on the way, as the game's own
 * text says. Where the way parts a run takes one side only.
 */
export function enhancementLimit(group, level) {
  const same = group.levels.filter((other) => Math.floor(other.floor / 100) === Math.floor(level.floor / 100));
  return 3 + odysseyRoute(same).find((stop) => stop.level.floor === level.floor).step;
}

/** What a sync needs later without the endgame tables: { team, buffs, stages, all }. */
export function packOdyssey(group, team, free = false) {
  const ids = (table) => Object.values(table || {}).flat().map((tier) => tier.id);
  return {
    team,
    free,
    buffs: Object.fromEntries(team.map((member) => [member.id, Object.values(memberTiers(group, member)).filter(Boolean).map((tier) => tier.id)])),
    stages: group.levels.flatMap((level) => level.sides.map((side) => side.stageId)),
    all: [...ids(group.roleBuffs), ...ids(group.luckyBuffs)]
  };
}

// GaCy GO replaces the listed buffs of these characters with its own technique
// rules (technique_buffs in its BattleRules.json), so an enhancement is lost.
export const GAC_FIXED = [1208, 1224, 1304, 1306, 1308, 1309, 1310, 1412, 1414, 1503, 1510];

/**
 * The save with the enhancements on their characters, if its battle is an Odyssey
 * room. `skip` lists characters to leave alone. The input is not changed.
 */
export function withOdyssey(freesr, pack, skip = []) {
  const config = freesr?.battle_config;
  if (!config || !pack?.stages?.includes(Number(config.stage_id))) return freesr;
  const avatars = { ...freesr.avatars };
  for (const [id, buffs] of Object.entries(pack.buffs)) {
    if (avatars[id] && !skip.includes(Number(id))) avatars[id] = { ...avatars[id], techniques: [...(avatars[id].techniques || []), ...buffs] };
  }
  const blessings = (config.blessings || []).filter((buff) => !pack.all.includes(Number(buff?.id)));
  return { ...freesr, avatars, battle_config: { ...config, blessings } };
}

/**
 * The save as RobinSR and ppSR read it, in the format of their own SrTools: a
 * DPS enhancement and Fortune are listed per character in `isees_odyssey`, and
 * what is for the whole team is a blessing. Fortune is fixed by the season, so
 * every character who has it is listed. Without a team here, the enhancements
 * already in the save stay. The input is not changed.
 */
export function withIseesOdyssey(freesr, group, team = []) {
  const config = freesr?.battle_config;
  if (!config || !group) return freesr;
  const entry = (id, tier) => ({ avatar_id: Number(id), level: tier.level, buff_id: tier.id });
  const fortunes = Object.keys(group.lucky || {}).flatMap((id) => {
    const { fortune } = memberTiers(group, { id, role: roleOf(id) });
    return fortune ? [entry(id, fortune)] : [];
  });
  let blessings = config.blessings || [];
  let benedictions = config.isees_odyssey?.benedictions || [];
  if (team.length) {
    const own = Object.values({ ...group.roleBuffs, lucky: Object.values(group.luckyBuffs || {}).flat() }).flat().map((tier) => tier.id);
    blessings = blessings.filter((buff) => !own.includes(Number(buff?.id)));
    benedictions = [];
    for (const member of team) {
      const { enhancement } = memberTiers(group, member);
      if (!enhancement) continue;
      // The same blessing twice would count once, so the second goes by character.
      if (isShared(enhancement) && !blessings.some((buff) => buff.id === enhancement.id)) blessings.push({ id: enhancement.id, level: 1 });
      else benedictions.push(entry(member.id, enhancement));
    }
  }
  return { ...freesr, battle_config: { ...config, blessings, isees_odyssey: { benedictions, fortunes } } };
}

/** A save read back from a server, without the enhancements that were sent with it. */
export function withoutOdyssey(freesr) {
  const own = (id) => !(id > 3035000 && id < 3036000);
  const avatars = Object.fromEntries(Object.entries(freesr.avatars || {}).map(([id, avatar]) =>
    [id, avatar?.techniques?.every?.(own) === false ? { ...avatar, techniques: avatar.techniques.filter(own) } : avatar]));
  return { ...freesr, avatars };
}
