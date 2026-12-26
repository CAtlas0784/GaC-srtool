const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(path.join(__dirname, '../js/endgame.js'));

async function load() {
  return import(moduleUrl.href);
}

function sampleCatalog() {
  return {
    modes: {
      moc: {
        groups: [
          {
            id: 1000,
            name: { en: 'Old season' },
            levels: [
              {
                id: 5001,
                floor: 10,
                turnLimit: 24,
                buffs: [{ id: 900 }],
                sides: [{ side: 'firstNode', stageId: 9001, level: 80, waves: [[11]] }]
              }
            ]
          },
          {
            id: 1037,
            name: { en: 'Echo of Darkness' },
            levels: [
              {
                id: 5612,
                floor: 12,
                turnLimit: 30,
                buffs: [{ id: 1001 }],
                sides: [
                  {
                    side: 'firstNode',
                    stageId: 30127111,
                    level: 92,
                    waves: [[4033010, 4033020], [4044010]],
                    invasionBuffId: 3034002
                  },
                  { side: 'secondNode', stageId: 30127112, level: 95, waves: [[1003010]] }
                ]
              }
            ]
          }
        ]
      },
      pf: { groups: [] },
      as: { groups: [] },
      peak: {
        groups: [
          {
            id: 9,
            name: { en: 'Return of the Legion' },
            stages: [
              { kind: 'pre', stageId: 4001, level: 80, waves: [[11]], buffs: [] },
              { kind: 'boss', stageId: 4002, level: 90, waves: [[22]], buffs: [{ id: 2001 }] },
              { kind: 'hard', stageId: 4003, level: 95, waves: [[33]], buffs: [{ id: 2002 }] }
            ]
          }
        ]
      }
    },
    monsters: {
      11: { name: { en: 'Monster 11' }, icon: 'https://cdn.test/11.webp' },
      4033010: { name: { en: 'Monster 4033010' }, icon: 'https://cdn.test/4033010.webp' }
    }
  };
}

test('defaultEndgameSelection picks the newest season, highest floor and first side', async () => {
  const { defaultEndgameSelection } = await load();
  const selection = defaultEndgameSelection(sampleCatalog(), 'moc');
  assert.equal(selection.mode, 'moc');
  assert.equal(selection.groupId, 1037);
  assert.equal(selection.levelId, 5612);
  assert.equal(selection.side, 'firstNode');
  assert.equal(selection.useCycle, true);
  assert.equal(selection.useBuff, true);
});

test('defaultEndgameSelection defaults peak to the boss stage', async () => {
  const { defaultEndgameSelection } = await load();
  const selection = defaultEndgameSelection(sampleCatalog(), 'peak');
  assert.equal(selection.mode, 'peak');
  assert.equal(selection.groupId, 9);
  assert.equal(selection.stageIndex, 1);
});

test('buildFireflyBattleConfig builds the FireflyGo battle_config shape', async () => {
  const { buildFireflyBattleConfig, defaultEndgameSelection } = await load();
  const catalog = sampleCatalog();
  const config = buildFireflyBattleConfig(catalog, defaultEndgameSelection(catalog, 'moc'));

  assert.equal(config.battle_type, 'MOC');
  assert.equal(config.stage_id, 30127111);
  assert.equal(config.cycle_count, 30);
  assert.equal(config.path_resonance_id, 0);
  assert.deepEqual(config.custom_stats, []);
  assert.deepEqual(config.blessings, [
    { id: 1001, level: 1 },
    { id: 3034002, level: 1 }
  ]);
  assert.deepEqual(config.monsters, [
    [
      { monster_id: 4033010, level: 92, amount: 1 },
      { monster_id: 4033020, level: 92, amount: 1 }
    ],
    [{ monster_id: 4044010, level: 92, amount: 1 }]
  ]);
});

test('cycle and buff toggles remove the corresponding values', async () => {
  const { buildFireflyBattleConfig } = await load();
  const config = buildFireflyBattleConfig(sampleCatalog(), {
    mode: 'moc',
    groupId: 1037,
    levelId: 5612,
    side: 'secondNode',
    useCycle: false,
    useBuff: false
  });
  assert.equal(config.battle_type, 'MOC');
  assert.equal(config.stage_id, 30127112);
  assert.equal(config.cycle_count, 0);
  assert.deepEqual(config.blessings, []);
  assert.deepEqual(config.monsters, [[{ monster_id: 1003010, level: 95, amount: 1 }]]);
});

test('peak uses the selected stage index and reports PEAK', async () => {
  const { buildFireflyBattleConfig, buildFireflyChallenge } = await load();
  const catalog = sampleCatalog();
  const config = buildFireflyBattleConfig(catalog, {
    mode: 'peak',
    groupId: 9,
    stageIndex: 2,
    useCycle: true,
    useBuff: true
  });
  assert.equal(config.battle_type, 'PEAK');
  assert.equal(config.stage_id, 4003);
  assert.deepEqual(config.blessings, [{ id: 2002, level: 1 }]);

  assert.deepEqual(buildFireflyChallenge({ mode: 'peak', groupId: 9 }, { skip_node: 3, challenge_peak_group_id: 1 }), {
    skip_node: 3,
    challenge_peak_group_id: 9,
    challenge_peak_group_id_list: [9]
  });
  // Non-peak modes keep the existing challenge untouched.
  assert.deepEqual(buildFireflyChallenge({ mode: 'moc', groupId: 1037 }, { skip_node: 1, challenge_peak_group_id: 4 }), {
    skip_node: 1,
    challenge_peak_group_id: 4,
    challenge_peak_group_id_list: []
  });
});

test('findSelectionByStageId reopens the saved room', async () => {
  const { findSelectionByStageId } = await load();
  const catalog = sampleCatalog();
  assert.deepEqual(findSelectionByStageId(catalog, 'moc', 30127112), {
    mode: 'moc',
    groupId: 1037,
    levelId: 5612,
    side: 'secondNode',
    useCycle: true,
    useBuff: true
  });
  assert.deepEqual(findSelectionByStageId(catalog, 'peak', 4003, 9), {
    mode: 'peak',
    groupId: 9,
    stageIndex: 2,
    useCycle: true,
    useBuff: true
  });
  assert.equal(findSelectionByStageId(catalog, 'peak', 9999), null);
  assert.equal(findSelectionByStageId(catalog, 'custom', 4003), null);
});

test('custom mode keeps arbitrary waves and rejects empty input', async () => {
  const { buildFireflyBattleConfig, summarizeEndgameSelection } = await load();
  const catalog = sampleCatalog();
  const config = buildFireflyBattleConfig(catalog, {
    mode: 'custom',
    customCycle: 4,
    customWaves: [[{ monster_id: '4033010', level: '90', amount: '2' }], [{ monster_id: 22 }]]
  });
  assert.equal(config.battle_type, 'CE');
  assert.equal(config.stage_id, 0);
  assert.equal(config.cycle_count, 4);
  assert.deepEqual(config.monsters, [
    [{ monster_id: 4033010, level: 90, amount: 2 }],
    [{ monster_id: 22, level: 80, amount: 1 }]
  ]);

  assert.equal(buildFireflyBattleConfig(catalog, { mode: 'custom', customWaves: [[{ monster_id: 0 }]] }), null);
  assert.equal(buildFireflyBattleConfig(catalog, { mode: 'custom', customWaves: [] }), null);

  const summary = summarizeEndgameSelection(catalog, {
    mode: 'custom',
    customCycle: 4,
    customWaves: [[{ monster_id: '4033010' }], [{ monster_id: 22 }]]
  });
  assert.equal(summary.waveCount, 2);
  assert.equal(summary.monsterCount, 2);
  assert.equal(summary.cycleCount, 4);
});

test('unknown modes and empty catalogs resolve to null', async () => {
  const { buildFireflyBattleConfig, resolveEndgameSelection } = await load();
  assert.equal(resolveEndgameSelection({ modes: {} }, { mode: 'moc' }), null);
  assert.equal(buildFireflyBattleConfig(sampleCatalog(), { mode: 'su' }), null);
  assert.equal(buildFireflyBattleConfig(sampleCatalog(), { mode: 'pf' }), null);
});

test('custom mode carries the chosen stage id as the battle map', async () => {
  const { buildFireflyBattleConfig, summarizeEndgameSelection } = await load();
  const selection = {
    mode: 'custom',
    customWaves: [[{ monster_id: 1002030, level: 80, amount: 1 }]],
    customCycle: 5,
    customStageId: 30501011
  };
  assert.equal(buildFireflyBattleConfig({}, selection).stage_id, 30501011);
  assert.equal(summarizeEndgameSelection({}, selection).stageId, 30501011);
  // No stage chosen: 0 leaves it to the server.
  assert.equal(buildFireflyBattleConfig({}, { ...selection, customStageId: undefined }).stage_id, 0);
});

test('the stage picker has every endgame room once, found by room, enemy or number', async () => {
  const { challengeCatalogFromEndgame } = await load();
  const { filterStages, listStages } = await import('../js/stage-picker.js');
  const endgame = require('../assets/firefly-endgame.json');
  const stages = listStages(challengeCatalogFromEndgame(endgame));
  const ids = new Set(stages.map(({ stageId }) => stageId));
  assert.equal(ids.size, stages.length);
  const { moc, pf, as, peak } = endgame.modes;
  const rooms = [...[moc, pf, as].flatMap(({ groups }) => groups.flatMap(({ levels }) => levels.flatMap(({ sides }) => sides))), ...peak.groups.flatMap(({ stages: list }) => list)];
  assert.ok(rooms.every(({ stageId }) => !stageId || ids.has(stageId)));
  assert.ok(stages.every(({ monsterId }) => monsterId > 0));
  const [first] = stages;
  assert.deepEqual(filterStages(stages, String(first.stageId)).map(({ stageId }) => stageId), [first.stageId]);
  const enemy = endgame.monsters[first.monsterId].name.en;
  assert.ok(filterStages(stages, enemy.toUpperCase(), first.mode).includes(first));
  // The plane of a map (Vortex of Genesis) is not a stage.
  assert.deepEqual([filterStages(stages, 'vortex of genesis'), listStages(null)], [[], []]);
});

test("Isee's Odyssey sends the room and its rules", async () => {
  const { buildFireflyBattleConfig, defaultEndgameSelection, findSelectionByStageId } = await import('../js/endgame.js');
  const catalog = require('../assets/firefly-endgame.json');
  const [group] = catalog.modes.horiz.groups;
  assert.deepEqual(Object.keys(group.roleBuffs).sort(), ['Assist', 'DPS', 'Healer']);
  const level = group.levels[2];
  const selection = { ...defaultEndgameSelection(catalog, 'horiz'), levelId: level.id };
  const config = buildFireflyBattleConfig(catalog, selection);
  assert.equal(config.battle_type, 'HORIZ');
  assert.equal(config.stage_id, level.sides[0].stageId);
  assert.equal(config.cycle_count, level.turnLimit);
  const ids = config.blessings.map(({ id }) => id);
  assert.deepEqual(ids, [...level.buffs.map(({ id }) => id)]);
  assert.deepEqual([group.paths, group.elements, level.party.length, level.goals.length > 0], [['Hunt'], ['Imaginary'], 2, true]);
  const { battleTypeForServer } = await import('../js/endgame.js');
  assert.deepEqual(['firefly', 'gac', 'robin', 'march7th'].map((mode) => battleTypeForServer('horiz', mode)), ['HORIZ', 'DEFAULT', 'DEFAULT', 'DEFAULT']);
  assert.equal(battleTypeForServer('peak', 'robin'), 'PEAK');
  // A saved room opens again as it was picked.
  assert.equal(findSelectionByStageId(catalog, 'horiz', config.stage_id).levelId, level.id);
  assert.doesNotMatch(JSON.stringify([group.roleBuffs, group.luckyBuffs, group.levels.map(({ goals }) => goals)]), /#\d|\{C|undefined/);
});

test('a room shows the enemy it is named after', async () => {
  const { mainMonsterId } = await load();
  const catalog = require('../assets/firefly-endgame.json');
  const nameOf = (id) => catalog.monsters[String(id)].name.en;
  const stages = catalog.modes.peak.groups.flatMap((group) => group.stages);
  const shown = (name) => nameOf(mainMonsterId(catalog, stages.find((stage) => stage.name.en === name)));
  assert.equal(shown('Ten Stonehearts: Opal of Usury'), 'Ten Stonehearts: Opal of Usury');
  assert.equal(shown('Lost Recordist'), 'Finale: Lost Recordist');
  assert.equal(shown('Swarm: True Sting (Complete)'), 'Swarm: True Sting');
  for (const stage of stages) {
    if (stage.waves.flat().some((id) => nameOf(id) === stage.name.en)) assert.equal(nameOf(mainMonsterId(catalog, stage)), stage.name.en);
  }
  assert.equal(mainMonsterId(catalog, { waves: [[1], [2, 3]] }), 2);
  assert.equal(mainMonsterId(catalog, null), undefined);
});
