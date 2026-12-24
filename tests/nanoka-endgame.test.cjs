const test = require('node:test');
const assert = require('node:assert/strict');
const { addNanokaSeasons, seasonFromNanoka } = require('../scripts/lib/nanoka-endgame.cjs');

const stage = (id, ...waves) => [{ stage_id: id, level: 95, monster_list: waves.map((wave) => Object.fromEntries(wave.map((monster, i) => [`monster${i}`, monster]))) }];
const known = { id: 1, name: { en: 'Old season', th: 'ซีซันเก่า' }, levels: [{ id: 11, buffs: [{ id: 77, name: { en: 'Known buff' } }], sides: [] }] };
const modes = () => ({
  moc: { groups: [known] }, pf: { groups: [] }, as: { groups: [{ id: 5, name: {}, levels: [] }] }, peak: { groups: [] }
});
const files = {
  '/manifest.json': { hsr: { latest: '2', live: '1' } },
  '/hsr/2/maze.json': { 1: { en: 'Old season' }, 2: { en: 'New season', begin: 'a', end: 'b' }, 3: { en: null } },
  '/hsr/1/maze.json': { 1: { en: 'Old season' } },
  '/hsr/2/maze_extra.json': {},
  '/hsr/2/maze_boss.json': { 5: { en: 'Named now', begin: 'a', end: 'b', live_begin: 'c', live_end: 'd' } },
  '/hsr/1/maze_boss.json': { 5: { en: 'Named now' } },
  '/hsr/2/maze_peak.json': {},
  '/hsr/2/monster.json': { 100: { en: 'Grunt', rank: 'Minion', icon: 'a/Monster_100.png' }, 200: { en: 'Boss', rank: 'LittleBoss', icon: 'a/Monster_200.png', child: [20001], weak: ['Ice'] } },
  '/hsr/2/en/maze/2.json': [
    { id: 21, name: 'New season (I)', countdown: 30, event_id_list1: stage(1001, [100], [20001, 100]), event_id_list2: stage(1002, [100]) },
    { id: 22, event_id_list: stage(1003, [200]) }
  ],
  '/hsr/2/en/boss/5.json': { buff: { name: 'Known buff' }, level: [{ id: 51, event_id_list1: stage(2001, [200]), event_id_list2: stage(2002, [200]) }] }
};
const getJson = async (url) => {
  const file = files[new URL(url).pathname];
  if (!file) throw new Error(`unexpected request ${url}`);
  return file;
};

test('seasons the main source lacks or has not named are added, the rest stays', async () => {
  const catalog = modes();
  const { added, monster } = await addNanokaSeasons(catalog, () => null, getJson);
  assert.deepEqual(added, ['moc 2 New season (Beta)', 'as 5 Named now']);
  assert.equal(catalog.moc.groups[0], known);
  const [floor] = catalog.moc.groups[1].levels;
  assert.equal(catalog.moc.groups[1].levels.length, 1);
  assert.equal(floor.turnLimit, 30);
  assert.deepEqual(floor.sides.map((side) => [side.side, side.stageId]), [['firstNode', 1001], ['secondNode', 1002], ['thirdNode', 1003]]);
  assert.deepEqual(floor.sides[0].waves, [[100], [20001, 100]]);
  assert.equal(floor.sides[0].name.en, 'Boss', 'named after the strongest enemy of the last wave');
  assert.equal(catalog.as.groups.length, 1);
  assert.equal(catalog.as.groups[0].begin, 'c');
  assert.deepEqual(catalog.as.groups[0].levels[0].buffs, [{ id: 77, name: { en: 'Known buff' } }]);
  assert.match(monster(20001).icon, /Monster_200\.webp$/);
});

test('an Anomaly Arbitration season keeps its boss and hard form on one id', () => {
  const lookup = { boss: () => ({ en: 'Boss' }), buff: () => null };
  const level = (id, stageId) => ({ id, event_id_list: stage(stageId, [200]), tag_list: [{ id: 9, name: 'Tag' }] });
  const season = seasonFromNanoka('peak', 13, { en: 'Peak' }, { pre_level: [level(1301, 1)], boss_level: level(1304, 2), boss_config: level(undefined, 3) }, false, lookup);
  assert.deepEqual(season.stages.map((s) => [s.id, s.stageId, s.kind, s.turnLimit]), [[1301, 1, 'pre', 6], [1304, 2, 'boss', 6], [1304, 3, 'hard', 2]]);
});
