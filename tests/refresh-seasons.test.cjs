const test = require('node:test');
const assert = require('node:assert/strict');
const { refreshSeasons } = require('../scripts/lib/nanoka-endgame.cjs');
const { addThai, untranslated } = require('../scripts/lib/endgame-thai.cjs');

const stage = (id, ...waves) => [{ stage_id: id, level: 95, monster_list: waves.map((wave) => Object.fromEntries(wave.map((monster, i) => [`monster${i}`, monster]))) }];
const side = (name, stageId, waves) => ({ side: name, stageId, level: 95, name: { en: 'Old boss', th: 'บอสเก่า' }, waves });
const odysseyLevel = (extra) => ({
  id: 400153, name: 'Final <unbreak>03</unbreak>-1', damage_type: ['Fire', 'Thunder'], event_id_list: stage(30701413, [100], [200]),
  target: { name: 'Win in #1[i] Cycles', param: 3 }, challenge_target: { name: '', param: 0 },
  buff: [{ id: 35, name: 'Gambit', desc: null, param: [300] }], debuff: [], ...extra
});
const files = (odyssey, moc = stage(1001, [100], [200])) => ({
  '/manifest.json': { hsr: { latest: '2', live: '1' } },
  '/hsr/2/monster.json': { 100: { en: 'Grunt', rank: 'Minion' }, 200: { en: 'New boss', rank: 'LittleBoss' } },
  '/hsr/2/en/maze/1.json': [{ id: 11, countdown: 20, event_id_list1: moc }],
  '/hsr/2/en/peak/1.json': {
    pre_level: [], boss_level: { id: 14, event_id_list: stage(2001, [200]), tag_list: [{ id: 9, name: 'Tag' }] },
    boss_config: {
      event_id_list: stage(2002, [200]), tag_list: [],
      buff_list: [{ id: 1, name: 'Same', desc: 'DMG +<unbreak>#1[i]%</unbreak>.', param: [0.5] }, { id: 2, name: 'Changed', desc: 'DMG +#1[i]%.', param: [0.6] }]
    }
  },
  '/hsr/2/en/odyssey/4001.json': {
    difficulty: [{ level: [odyssey] }], ban_path: ['Rogue'], ban_element: [], exempt_avatar: [7], fortune_avatar: [{ id: 8, level: 2 }],
    benediction: [{ id: 50, desc: 'DMG +#1[i]%{C1#(+#11[i]%)}.', param: [0.3] }], fortune: []
  }
});
const options = () => [
  { id: 1, name: { en: 'Same', th: 'เดิม' }, desc: { en: 'DMG + 50% .', th: 'ดาเมจ 50%' } },
  { id: 2, name: { en: 'Changed', th: 'เปลี่ยน' }, desc: { en: 'DMG +50%.', th: 'ดาเมจ 50%' } }
];
const catalog = () => ({
  moc: { groups: [{ id: 1, name: { en: 'Season', th: 'ซีซัน' }, levels: [{ id: 11, turnLimit: 30, buffs: [{ id: 77, name: {} }], sides: [side('firstNode', 1001, [[100], [100]]), side('secondNode', 1002, [[100]])] }] }] },
  pf: { groups: [] }, as: { groups: [] },
  peak: { groups: [{ id: 1, name: {}, stages: [
    { id: 14, kind: 'boss', stageId: 2001, level: 95, name: {}, waves: [[200]], buffs: [], buffOptions: options() },
    { id: 14, kind: 'hard', stageId: 2002, level: 95, name: {}, waves: [[200]], buffs: [], buffOptions: options() }] }] },
  horiz: { groups: [{
    id: 4001, name: { en: 'Voyage' }, paths: ['Hunt'], elements: ['Ice'], guests: [], lucky: {},
    roleBuffs: { DPS: [{ level: 1, id: 50, desc: { en: 'DMG +20%.', th: 'ดาเมจ 20%' } }] }, luckyBuffs: {},
    levels: [{ id: 400153, floor: 413, name: { en: 'Final 03 - 1', th: 'ด่าน' }, type: { en: 'Cycles Used' }, turnLimit: 5, weak: ['Fire'], goals: [{ en: 'Win in 4 Cycles' }],
      buffs: [{ id: 35, name: { en: 'Gambit', th: 'เดิมพัน' } }, { id: 36, name: { en: 'Low HP' } }], sides: [side('firstNode', 30701413, [[100], [200]])] }]
  }] }
});
const serve = (table) => async (url) => {
  const file = table[new URL(url).pathname];
  if (!file) throw new Error(`unexpected request ${url}`);
  return file;
};

test('a room the beta changed is brought up to date, and the rest of it stays', async () => {
  const modes = catalog();
  const { changed } = await refreshSeasons(modes, () => null, serve(files(odysseyLevel())));
  const [floor] = modes.moc.groups[0].levels;
  assert.deepEqual(floor.sides[0].waves, [[100], [200]]);
  assert.deepEqual(floor.sides[0].name, { en: 'New boss' }, 'another main enemy names the room');
  assert.equal(floor.turnLimit, 20);
  assert.equal(floor.sides.length, 2, 'a side the beta source lacks stays');
  assert.deepEqual(floor.buffs, [{ id: 77, name: {} }]);
  assert.equal(modes.moc.groups[0].name.th, 'ซีซัน');
  assert.ok(changed.some((line) => line.startsWith('moc 1 11: waves')));
});

test('a changed buff loses its old Thai description, other spacing does not', async () => {
  const modes = catalog();
  await refreshSeasons(modes, () => null, serve(files(odysseyLevel())));
  for (const { buffOptions } of modes.peak.groups[0].stages) {
    assert.deepEqual(buffOptions[0].desc, { en: 'DMG +50%.', th: 'ดาเมจ 50%' });
    assert.deepEqual(buffOptions[1], { id: 2, name: { en: 'Changed', th: 'เปลี่ยน' }, desc: { en: 'DMG +60%.' } });
  }
  assert.deepEqual(modes.peak.groups[0].stages.map((entry) => entry.buffs.length), [1, 0]);
});

test("Isee's Odyssey follows the beta: a dropped buff goes, one without a text stays", async () => {
  const modes = catalog();
  await refreshSeasons(modes, () => null, serve(files(odysseyLevel())));
  const [season] = modes.horiz.groups;
  const [level] = season.levels;
  assert.deepEqual(level.buffs, [{ id: 35, name: { en: 'Gambit', th: 'เดิมพัน' } }]);
  assert.deepEqual([level.name, level.weak, level.goals, level.turnLimit], [{ en: 'Final 03-1', th: 'ด่าน' }, ['Fire', 'Lightning'], [{ en: 'Win in 3 Cycles' }], 5]);
  assert.deepEqual([season.guests, season.lucky, season.elements], [[7], { 8: 2 }, ['Ice']]);
  assert.deepEqual(season.roleBuffs.DPS[0].desc, { en: 'DMG +30%.' });
});

test('a season that cannot be read is left alone, and a second run changes nothing', async () => {
  const modes = catalog();
  await refreshSeasons(modes, () => null, serve(files(odysseyLevel({ debuff: undefined }))));
  assert.deepEqual(modes.horiz, catalog().horiz);
  const once = JSON.stringify(modes);
  assert.deepEqual((await refreshSeasons(modes, () => null, serve(files(odysseyLevel({ debuff: undefined }))))).changed, []);
  assert.equal(JSON.stringify(modes), once);
});

test('hand-written Thai fills gaps only, and stops when the English changes', () => {
  const modes = { moc: { a: { en: 'One' }, b: { en: 'Two', th: 'สองของเกม' }, c: { en: 'One, new' } } };
  addThai(modes, { One: 'หนึ่ง', Two: 'สอง' });
  assert.deepEqual(modes.moc, { a: { en: 'One', th: 'หนึ่ง' }, b: { en: 'Two', th: 'สองของเกม' }, c: { en: 'One, new' } });
  assert.deepEqual(untranslated(modes), { moc: ['One, new'] });
});
