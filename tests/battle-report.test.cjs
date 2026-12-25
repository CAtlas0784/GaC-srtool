const test = require('node:test');
const assert = require('node:assert/strict');
const load = () => import('../js/battle-report.js');

// The shape Firefly Analysis saves (BattleDataStateJson in its src/types/mics.ts).
const file = {
  lineup: [{ avatarId: 1310 }, { avatarId: 1602 }], totalDamage: 1000, totalAV: 100, cycleIndex: 1,
  dataAvatar: [{ avatar_id: 1310, level: 80, data: { rank: 2 } }],
  turnHistory: [{ avatarId: -1, actionValue: 0, waveIndex: 1, cycleIndex: 0 }, { avatarId: 1310, actionValue: 40, waveIndex: 1, cycleIndex: 0 }, { avatarId: 1310, actionValue: 90, waveIndex: 2, cycleIndex: 1 }],
  skillHistory: [
    { avatarId: 1310, skillType: 2, totalDamage: 700, turnBattleId: 1, damageDetail: [{ damage: 200, damage_type: 2 }, { damage: 500, damage_type: 10 }] },
    { avatarId: 1310, skillType: 'Basic', totalDamage: 300, turnBattleId: 2, damageDetail: [] }
  ],
  enemyDetail: { 7: { id: 803402001, name: 'Opal', maxHP: 400, level: 95, isDie: false, waveIndex: 2, positionIndex: 0, stats: { HP: 100 } }, 6: { id: 8032020, maxHP: 50, isDie: true, waveIndex: 1, stats: {} } }
};

test('a Firefly Analysis file keeps its actions and enemies, and nothing is made up', async () => {
  const { parseFireflyReport, damageOverTime, damageByWave } = await load();
  const report = parseFireflyReport(file);
  assert.deepEqual(report.avatars[0].attack_type_damage, { BPSkill: 200, BreakDamage: 500, Normal: 300 });
  assert.deepEqual(report.avatars[0].attack_type_max_damage, { BPSkill: 200, BreakDamage: 500 });
  assert.deepEqual([report.avatars[0].rank, report.avatars[1].rank, report.avatars[1].level], [2, null, null]);
  assert.deepEqual([report.battle_id, report.stage_id, report.cost_time, report.end_status, report.total_battle_turns], [null, null, null, 'IMPORTED', 2]);
  assert.deepEqual(report.monsters.map(({ wave, hp, max_hp }) => [wave, hp, max_hp]), [[1, 0, 50], [2, 100, 400]]);
  assert.deepEqual(damageOverTime(report.history), { 1310: [[0, 0], [40, 700], [90, 1000]] });
  assert.deepEqual(damageByWave(report.history), [[1, 700], [2, 300]]);
  assert.equal(parseFireflyReport({ avatars: {} }), null);
});

test('enemies of a room are found by their long ID, or by the monster it is made from', async () => {
  const { reportMonster } = await load();
  const catalog = require('../assets/firefly-endgame.json');
  assert.equal(reportMonster(catalog, 803402001).name.en, 'Ten Stonehearts: Opal of Usury');
  assert.equal(reportMonster(catalog, 803402077).name.en, 'Ten Stonehearts: Opal of Usury');
  assert.equal(reportMonster(catalog, 5), null);
  for (const [id, monster] of Object.entries(catalog.monsters)) {
    const base = id.length === 9 && catalog.monsters[Math.floor(id / 100)];
    if (base) assert.equal(monster.name.en, base.name.en, id);
  }
});
