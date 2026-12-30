// Battle reports for the Damage Analyst page. No DOM.

// Firefly Analysis writes attack types as numbers, or as words in older files:
// src/types/attack.ts of https://git.kain.io.vn/Firefly-Shelter/Firefly_Sranalysis
// The names here are the ones GaCy GO uses. 10 covers Break and Super Break.
const TYPES = { 1: 'Normal', 2: 'BPSkill', 3: 'Ultra', 5: 'DOT', 6: 'Pursued', 7: 'Maze', 8: 'MazeNormal', 9: 'Insert', 10: 'BreakDamage', 12: 'Servant', 13: 'TrueDamage', 14: 'ElationDamage' };
const WORDS = {
  Basic: 'Normal', Skill: 'BPSkill', Ultimate: 'Ultra', DoT: 'DOT', Additional: 'Pursued', Technique: 'Maze', 'Follow-up': 'Insert', 'Follow-Up': 'Insert',
  ElementDamage: 'BreakDamage', 'Elemental Damage': 'BreakDamage', Break: 'BreakDamage', 'True Damage': 'TrueDamage', True: 'TrueDamage', 'Elation Damage': 'ElationDamage', Elation: 'ElationDamage'
};
const typeName = (type) => TYPES[type] || WORDS[type] || (Object.values(TYPES).includes(type) ? type : 'Other');

const sum = (list, value) => list.reduce((total, item) => total + (Number(value(item)) || 0), 0);

/**
 * A file saved by Firefly Analysis as a report, or null when it is something
 * else. What the file does not say stays null: nothing is filled in. `history`
 * holds every action in order, which GaCy GO's own reports do not have.
 */
export function parseFireflyReport(json) {
  if (!json || !(Array.isArray(json.skillHistory) || Array.isArray(json.lineup) || Array.isArray(json.turnHistory))) return null;
  const turns = json.turnHistory || [];
  const saved = Object.fromEntries((json.dataAvatar || []).map((avatar) => [avatar.avatar_id, avatar]));
  const history = (json.skillHistory || []).filter((skill) => skill.avatarId > 0).map((skill) => {
    const turn = turns[skill.turnBattleId] || {};
    const hits = (skill.damageDetail || []).map((hit) => ({ damage: Number(hit.damage) || 0, type: typeName(hit.damage_type ?? hit.type ?? skill.skillType) }));
    return {
      avatar_id: skill.avatarId, type: typeName(skill.skillType), damage: Number(skill.totalDamage) || 0, hits,
      av: Number(turn.actionValue) || 0, wave: turn.waveIndex || 1, cycle: turn.cycleIndex || 0
    };
  });
  const total = Number(json.totalDamage) || sum(history, (action) => action.damage);
  const ids = [...new Set([...(json.lineup || []).map((entry) => entry.avatarId), ...history.map((action) => action.avatar_id)])].filter((id) => id > 0);
  const avatars = ids.map((id) => {
    const actions = history.filter((action) => action.avatar_id === id);
    const damage = sum(actions, (action) => action.damage);
    const byType = {};
    const most = {};
    for (const action of actions) {
      for (const hit of action.hits.length ? action.hits : [action]) {
        byType[hit.type] = (byType[hit.type] || 0) + hit.damage;
        if (action.hits.length) most[hit.type] = Math.max(most[hit.type] || 0, hit.damage);
      }
    }
    return {
      avatar_id: id, level: saved[id]?.level ?? null, rank: saved[id]?.data?.rank ?? null,
      total_damage: damage, damage_percent: total ? (damage / total) * 100 : 0,
      total_break_damage: byType.BreakDamage || 0, total_turns: turns.filter((turn) => turn.avatarId === id).length,
      attack_type_damage: byType, attack_type_max_damage: most
    };
  });
  const monsters = Object.entries(json.enemyDetail || {}).map(([uid, enemy]) => {
    const max = Number(enemy.maxHP) || 0;
    const left = enemy.isDie ? 0 : Number(enemy.stats?.HP ?? max) || 0;
    return { entity_id: Number(uid), monster_id: enemy.id, name: enemy.name || '', level: enemy.level || null, wave: enemy.waveIndex || 1, order: enemy.positionIndex || 0, max_hp: max || null, hp: max ? left : null };
  }).sort((a, b) => a.wave - b.wave || a.order - b.order);
  return {
    timestamp: Date.now(), battle_id: null, stage_id: null, end_status: 'IMPORTED',
    total_battle_turns: turns.filter((turn) => turn.avatarId > 0).length, total_auto_turns: null,
    round_cnt: Number(json.cycleIndex) || 0, cost_time: null, total_av: Number(json.totalAV) || null,
    team_total_damage: total, avatars, monsters, history
  };
}

/** The entry of a monster in the endgame catalog. Elites of some rooms add two digits to the ID of the monster. */
export function reportMonster(catalog, id) {
  return catalog?.monsters?.[id] || (id > 1e8 && catalog?.monsters?.[Math.floor(id / 100)]) || null;
}

/** Damage so far of each character, for the chart: { id: [[av, total], …] }, starting at nothing. */
export function damageOverTime(history) {
  const lines = {};
  for (const { avatar_id: id, av, damage } of history) {
    const line = lines[id] ||= [[0, 0]];
    line.push([av, line.at(-1)[1] + damage]);
  }
  return lines;
}

/** [[wave, damage], …] in order. */
export function damageByWave(history) {
  const waves = new Map();
  for (const { wave, damage } of history) waves.set(wave, (waves.get(wave) || 0) + damage);
  return [...waves].sort((a, b) => a[0] - b[0]);
}

/** One entry for the same enemy of a wave, with how many there were and their HP and damage added up, the biggest of each wave first. */
export function groupMonsters(monsters) {
  const groups = new Map();
  for (const monster of monsters) {
    const key = [monster.monster_id || monster.name || monster.entity_id, monster.wave || 1, monster.level || 0].join();
    const group = groups.get(key);
    if (!group) { groups.set(key, { ...monster, count: 1 }); continue; }
    group.count += 1;
    for (const field of ['max_hp', 'hp', 'total_damage_taken', 'total_damage', 'total_turns']) {
      if (monster[field] != null) group[field] = (Number(group[field]) || 0) + Number(monster[field]);
    }
  }
  // By the HP of one, so a boss comes before a crowd of summons.
  for (const group of groups.values()) group.weight = (group.max_hp || group.total_damage_taken || 0) / group.count;
  return [...groups.values()].sort((a, b) => (a.wave || 1) - (b.wave || 1) || b.weight - a.weight);
}
