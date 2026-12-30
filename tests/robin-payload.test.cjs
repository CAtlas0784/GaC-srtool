const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(path.join(__dirname, '../js/robin.js'));

async function load() {
  return import(moduleUrl.href);
}

function sampleFreesr() {
  return {
    // Top-level keys RobinSR skips on deserialize must not be sent.
    lineups: { 0: 1506 },
    scene: { plane_id: 1 },
    loadout: [{ name: 'x' }],
    avatars: {
      1506: {
        avatar_id: 1506,
        owner_uid: 800000000,
        level: 80.7,
        promotion: 6,
        sp_value: 70,
        sp_max: 140,
        techniques: [1, '2', null],
        enhanced_id: 0,
        data: {
          rank: -1,
          skills: { 1506001: 6, 1506002: '10' },
          ex_rank_id_list: [5501]
        }
      },
      1502: {
        avatar_id: 1502,
        level: 80,
        promotion: 6,
        techniques: [],
        data: { rank: 0, skills: {} }
      }
    },
    lightcones: [
      { item_id: 23001, level: 80, promotion: 6, rank: 1, equip_avatar: 1506, internal_uid: 0 }
    ],
    relics: [
      {
        relic_id: 61011, relic_set_id: 101, level: 15, main_affix_id: 1, equip_avatar: 1506, internal_uid: 3,
        sub_affixes: [{ sub_affix_id: 5, count: 2, step: 1 }, { sub_affix_id: 0, count: 1, step: 0 }]
      }
    ],
    battle_config: {
      battle_type: 'moc',
      blessings: [{ id: 100, level: 1, dynamic_key: { key: 7, value: 3 } }],
      custom_stats: [{ sub_affix_id: 4, count: 1, step: 2 }, 'junk'],
      cycle_count: 5,
      stage_id: 30101,
      path_resonance_id: 0,
      monsters: [[{ monster_id: 8001, level: 90, amount: 3, max_hp: 1000 }, { monster_id: 8002, level: 80 }]],
      custom_battle_lineup: [1506, 0, 1502]
    }
  };
}

test('robinSrtoolsUrl appends /srtools once', async () => {
  const { robinSrtoolsUrl } = await load();
  assert.equal(robinSrtoolsUrl('http://localhost:21000'), 'http://localhost:21000/srtools');
  assert.equal(robinSrtoolsUrl('http://localhost:21000/'), 'http://localhost:21000/srtools');
  assert.equal(robinSrtoolsUrl('http://localhost:21000/srtools'), 'http://localhost:21000/srtools');
  assert.equal(robinSrtoolsUrl(''), 'http://localhost:21000/srtools');
});

test('payload has RobinSR shape, plus Ex-Rank for servers that read it', async () => {
  const { buildRobinPayload } = await load();
  const payload = buildRobinPayload(sampleFreesr());
  assert.deepEqual(Object.keys(payload).sort(), ['avatars', 'battle_config', 'lightcones', 'relics']);
  // ppSR stores relic_set_id and treats 0 as "no set", so it must be sent.
  assert.equal(payload.relics[0].relic_set_id, 101);
  assert.equal('owner_uid' in payload.avatars['1506'], false);
  // Stock RobinSR ignores this key; it is sent for servers that read it.
  assert.deepEqual(payload.avatars['1506'].data.ex_rank_id_list, [5501]);
});

test('relic set id is derived from the relic id when the save has none', async () => {
  const { buildRobinPayload } = await load();
  const payload = buildRobinPayload({
    relics: [
      { relic_id: 61031, level: 15, main_affix_id: 1, equip_avatar: 1001, internal_uid: 7, sub_affixes: [] },
      { relic_id: 63281, relic_set_id: 0, level: 15, main_affix_id: 1, equip_avatar: 0, internal_uid: 7, sub_affixes: [] }
    ],
    lightcones: [
      { item_id: 21001, level: 80, promotion: 6, rank: 1, equip_avatar: 1001, internal_uid: 5 },
      { item_id: 21002, level: 80, promotion: 6, rank: 1, equip_avatar: 1002, internal_uid: 5 }
    ]
  });
  assert.deepEqual(payload.relics.map((r) => r.relic_set_id), [103, 328]);
  // Duplicate internal_uids would make one item replace another on the server.
  assert.deepEqual(payload.relics.map((r) => r.internal_uid), [0, 1]);
  assert.deepEqual(payload.lightcones.map((l) => l.internal_uid), [0, 1]);
});

test('endgame picker battle types map to names RobinSR accepts', async () => {
  const { buildRobinPayload } = await load();
  const type = (battle_type) => buildRobinPayload({ battle_config: { battle_type, monsters: [[1002030]] } }).battle_config.battle_type;
  assert.equal(type('PEAK'), 'AA');
  assert.equal(type('CE'), 'DEFAULT');
  assert.equal(type('PF'), 'PF');
  assert.equal(type('AS'), 'AS');
});

test('custom waves get a real stage id so the client can load the battle', async () => {
  const { buildRobinPayload, ROBIN_DEFAULT_STAGE_ID } = await load();
  const config = buildRobinPayload({
    battle_config: {
      battle_type: 'CE', stage_id: 0, cycle_count: 10,
      monsters: [[{ monster_id: 1002030, level: 80, amount: 1 }, { monster_id: 4044010, level: 80, amount: 1 }]]
    }
  }).battle_config;
  assert.equal(config.stage_id, ROBIN_DEFAULT_STAGE_ID);
  assert.equal(config.battle_type, 'DEFAULT');
  assert.deepEqual(config.monsters, [[{ level: 80, monster_id: 1002030 }, { level: 80, monster_id: 4044010 }]]);
  // A stage picked from the endgame catalog is kept as is.
  assert.equal(buildRobinPayload({ battle_config: { stage_id: 30101, monsters: [[1002030]] } }).battle_config.stage_id, 30101);
});

test('skill levels are capped per point so the battle can start', async () => {
  const { buildRobinPayload } = await load();
  const { skillPointMaxLevel } = await import(pathToFileURL(path.join(__dirname, '../js/skills.js')).href);
  const skills = buildRobinPayload({
    avatars: { 1512: { avatar_id: 1512, level: 80, promotion: 6, techniques: [], data: { rank: 6, skills: {
      1512001: 10, 1512002: 10, 1512003: 10, 1512004: 10, 1512007: 10, 1512101: 10, 1512201: 10, 1512301: 10, 1512302: 10, 1512103: 0
    } } } }
  }).avatars['1512'].data.skills;
  assert.deepEqual(skills, {
    1512001: 6, 1512002: 10, 1512003: 10, 1512004: 10, 1512007: 1, 1512101: 1, 1512103: 1, 1512201: 1, 1512301: 6, 1512302: 6
  });
  // Enhanced characters prefix the point id; the cap still follows the suffix.
  assert.equal(skillPointMaxLevel('11217001'), 6);
  assert.equal(skillPointMaxLevel('11217210'), 1);
});

test('the Elation skill is not capped to a trace level and its anchor follows', async () => {
  const { buildRobinPayload } = await load();
  const data = buildRobinPayload({
    avatars: { 1501: { avatar_id: 1501, level: 80, promotion: 6, techniques: [], data: { rank: 0,
      skills: { 1501002: 10, 1501420: 10, 1501007: 7 }, skills_by_anchor_type: { 5: 7, 22: 3, 99: 4 } } } }
  }).avatars['1501'].data;
  assert.equal(data.skills['1501420'], 10);
  assert.equal(data.skills['1501007'], 1);
  // Anchors are recomputed from the capped skills; unknown ones pass through.
  assert.equal(data.skills_by_anchor_type['22'], 10);
  assert.equal(data.skills_by_anchor_type['5'], 1);
  assert.equal(data.skills_by_anchor_type['99'], 4);
});

test('every number is a non-negative integer', async () => {
  const { buildRobinPayload } = await load();
  const payload = buildRobinPayload(sampleFreesr());
  const avatar = payload.avatars['1506'];
  assert.equal(avatar.level, 80);
  assert.equal(avatar.data.rank, 0);
  assert.deepEqual(avatar.data.skills, { 1506001: 6, 1506002: 10 });
  assert.deepEqual(avatar.techniques, [1, 2]);
  assert.equal(avatar.sp_value, 70);
  assert.equal(avatar.sp_max, 140);
  assert.equal('enhanced_id' in avatar, false);
  // ppSR has no default for these: one character without them fails the save.
  assert.equal(payload.avatars['1502'].sp_value, 70);
  assert.equal(payload.avatars['1502'].sp_max, 140);
  assert.deepEqual(payload.relics[0].sub_affixes, [{ sub_affix_id: 5, count: 2, step: 1 }]);
});

test('battle_config matches the strict serde shape', async () => {
  const { buildRobinPayload } = await load();
  const config = buildRobinPayload(sampleFreesr()).battle_config;
  assert.equal(config.battle_type, 'MOC');
  assert.deepEqual(config.blessings, [{ level: 1, id: 100, dynamic_key: { key: '7', value: 3 } }]);
  assert.deepEqual(config.custom_stats, [{ sub_affix_id: 4, count: 1, step: 2 }]);
  // `amount` does not exist on RobinSR's Monster: a stack becomes repeats.
  assert.deepEqual(config.monsters, [[
    { level: 90, monster_id: 8001, max_hp: 1000 },
    { level: 90, monster_id: 8001, max_hp: 1000 },
    { level: 90, monster_id: 8001, max_hp: 1000 },
    { level: 80, monster_id: 8002 }
  ]]);
  // The lineup array becomes a { slot: avatarId } map; empty slots are dropped.
  assert.deepEqual(config.custom_battle_lineup, { 0: 1506, 2: 1502 });
});

test('a team of more than four is sent whole, an empty one not at all', async () => {
  const { buildRobinPayload } = await load();
  const send = (team) => buildRobinPayload({ battle_config: { custom_battle_lineup: team } }).battle_config;
  assert.deepEqual(send({ 0: 1506, 1: 1502, 2: 1511, 3: 1503, 4: 1405, 5: 1506 }).custom_battle_lineup,
    { 0: 1506, 1: 1502, 2: 1511, 3: 1503, 4: 1405, 5: 1506 });
  // RobinSR would start a battle with nobody in it for {}; without the key it uses its own team.
  assert.ok(!('custom_battle_lineup' in send({ 0: 0, 1: 0, 2: 0, 3: 0 })));
});

test('unknown battle types and empty saves fall back to safe defaults', async () => {
  const { buildRobinPayload } = await load();
  const odd = buildRobinPayload({ battle_config: { battle_type: 'APOC' } });
  assert.equal(odd.battle_config.battle_type, 'DEFAULT');
  const empty = buildRobinPayload(null);
  assert.deepEqual(empty, {
    lightcones: [],
    relics: [],
    avatars: {},
    battle_config: {
      battle_type: 'DEFAULT', blessings: [], custom_stats: [],
      cycle_count: 0, stage_id: 201012311, path_resonance_id: 0,
      monsters: [[{ level: 80, monster_id: 8001020 }, { level: 80, monster_id: 8003010 }, { level: 80, monster_id: 8001020 }]]
    }
  });
  // Nothing of a room whose enemies are gone stays behind.
  const leftover = { battle_type: 'MOC', stage_id: 30129121, cycle_count: 30, blessings: [{ id: 3034003, level: 1 }], monsters: [[{ monster_id: 0, level: 95 }], []] };
  assert.deepEqual(buildRobinPayload({ battle_config: leftover }).battle_config, empty.battle_config);
});

test('classifyRobinReply tells RobinSR replies from other servers', async () => {
  const { classifyRobinReply } = await load();
  assert.equal(classifyRobinReply({ message: 'OK', status: 200 }), 'ok');
  assert.equal(classifyRobinReply({ message: 'failed to write freesr-data.json', status: 500 }), 'error');
  assert.equal(classifyRobinReply({ retcode: 0, message: 'OK', data: { token: 'x' } }), 'sdk-fallback');
  assert.equal(classifyRobinReply(null), 'unknown');
  assert.equal(classifyRobinReply({}), 'unknown');
  assert.equal(classifyRobinReply('OK'), 'unknown');
});

test('two of the same monster keep their own HP', async () => {
  const { buildRobinPayload } = await load();
  const waves = buildRobinPayload({ battle_config: { battle_type: 'DEFAULT', monsters: [
    [{ monster_id: 1004010, level: 95, amount: 1, max_hp: 500 }, { monster_id: 1004010, level: 95, amount: 2, max_hp: 900 }, { monster_id: 1002030, level: 95, max_hp: 0 }]
  ] } }).battle_config.monsters;
  assert.deepEqual(waves[0].map((monster) => monster.max_hp), [500, 900, 900, undefined]);
});

test('one chosen teammate is marked as the opener, and only when a technique needs it', async () => {
  const { buildRobinPayload } = await import('../js/robin.js');
  const avatar = (id, techniques = []) => ({ avatar_id: id, level: 80, promotion: 6, techniques, data: { rank: 0, skills: {} } });
  const send = (hearthlorn, opener) => buildRobinPayload({
    avatars: { 1602: avatar(1602, hearthlorn), 1407: avatar(1407, [140703]), 1101: avatar(1101) }, lightcones: [], relics: []
  }, { opener }).avatars;
  const marked = (avatars) => Object.values(avatars).filter(({ techniques }) => techniques.includes(1000120)).map(({ avatar_id: id }) => id);
  assert.deepEqual(marked(send([160201], 1407)), [1407]);
  assert.deepEqual(send([160201], 1407)[1407].techniques, [140703, 1000120]);
  assert.deepEqual(marked(send([], 1407)), []);
  assert.deepEqual(marked(send([160201], 0)), []);
  // He cannot open a battle for himself, and nobody else is marked.
  assert.deepEqual(marked(send([160201], 1602)), []);
  assert.deepEqual(marked(send([160201], 9999)), []);
});

test("Dahlia's Talent and Never Forget Her Flame need an opener without any technique", async () => {
  const { buildRobinPayload } = await import('../js/robin.js');
  const { openerUses } = await import('../js/techniques.js');
  const avatar = (id) => ({ avatar_id: id, level: 80, promotion: 6, techniques: [], data: { rank: 0, skills: {} } });
  const marked = (ids, opener, cones = []) => Object.values(buildRobinPayload({
    avatars: Object.fromEntries(ids.map((id) => [id, avatar(id)])), relics: [],
    lightcones: cones.map(([item_id, equip_avatar]) => ({ item_id, equip_avatar, level: 80, rank: 1, promotion: 6 }))
  }, { opener }).avatars).filter(({ techniques }) => techniques.includes(1000120)).map(({ avatar_id: id }) => id);
  assert.deepEqual(marked([1321, 1310], 1310), [1310]);
  assert.deepEqual(marked([1321, 1310], 1321), []);
  assert.deepEqual(marked([1225, 1310], 1310), []);
  assert.deepEqual(marked([1225, 1310], 1310, [[23050, 1225]]), [1310]);
  assert.deepEqual(marked([1225, 1310], 1310, [[23050, 1310]]), []);
  assert.deepEqual(openerUses(1321), ['talent', 'technique']);
  assert.deepEqual([openerUses(1602), openerUses(1225, 23050), openerUses(1001)], [['technique'], ['cone'], []]);
});
