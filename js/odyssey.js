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

/** What a sync needs later without the endgame tables: { team, buffs, stages, all }. */
export function packOdyssey(group, team) {
  const ids = (table) => Object.values(table || {}).flat().map((tier) => tier.id);
  return {
    team,
    buffs: Object.fromEntries(team.map((member) => [member.id, Object.values(memberTiers(group, member)).filter(Boolean).map((tier) => tier.id)])),
    stages: group.levels.flatMap((level) => level.sides.map((side) => side.stageId)),
    all: [...ids(group.roleBuffs), ...ids(group.luckyBuffs)]
  };
}

/** The save with the enhancements on their characters, if its battle is an Odyssey room. The input is not changed. */
export function withOdyssey(freesr, pack) {
  const config = freesr?.battle_config;
  if (!config || !pack?.stages?.includes(Number(config.stage_id))) return freesr;
  const avatars = { ...freesr.avatars };
  for (const [id, buffs] of Object.entries(pack.buffs)) {
    if (avatars[id]) avatars[id] = { ...avatars[id], techniques: [...(avatars[id].techniques || []), ...buffs] };
  }
  const blessings = (config.blessings || []).filter((buff) => !pack.all.includes(Number(buff?.id)));
  return { ...freesr, avatars, battle_config: { ...config, blessings } };
}
