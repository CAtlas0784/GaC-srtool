const test = require('node:test');
const assert = require('node:assert/strict');

const load = () => import('../js/odyssey.js');
const [group] = require('../assets/firefly-endgame.json').modes.horiz.groups;
const team = [{ id: 1602, role: 'Assist', level: 2 }, { id: 1510, role: 'DPS', level: 4 }];

test('own effects stay with their character, team effects reach everyone', async () => {
  const { effectsOn } = await load();
  const texts = (id) => effectsOn(group, team, id).map(({ from, tier }) => [from, tier.desc.en]);
  assert.deepEqual(texts(1602), [[1602, "All allies' Independent DMG increases by 25%."]]);
  assert.deepEqual(texts(1510), [
    [1602, "All allies' Independent DMG increases by 25%."],
    [1510, 'Independent DMG increases by 107%.'],
    [1510, 'Independent DMG increases by 25%.']
  ]);
});

test('RobinSR and ppSR get the enhancements in the format of their own SrTools', async () => {
  const { withIseesOdyssey } = await load();
  const { buildRobinPayload } = await import('../js/robin.js');
  const save = (stage) => ({
    avatars: { 1602: { avatar_id: 1602, techniques: [160201], data: {} } }, lightcones: [], relics: [],
    battle_config: { battle_type: 'DEFAULT', stage_id: stage, cycle_count: 5, monsters: [[{ monster_id: 1002020, level: 60 }]], blessings: [{ id: 3035017, level: 1 }, { id: 3035132, level: 1 }] }
  });
  const room = save(group.levels[0].sides[0].stageId);
  const before = JSON.stringify(room);
  const members = [...team, { id: 1202, role: 'Assist', level: 2 }, { id: 1005, role: 'DPS', level: 0 }];
  const { avatars, battle_config: config } = buildRobinPayload(withIseesOdyssey(room, group, members));
  // For the team: a blessing. A second one of the same level and a DPS one: per character.
  assert.deepEqual(config.blessings.map((buff) => buff.id), [3035017, 3035145]);
  assert.deepEqual(config.isees_odyssey.benedictions, [{ avatar_id: 1510, level: 4, buff_id: 3035132 }, { avatar_id: 1202, level: 2, buff_id: 3035145 }]);
  // Fortune comes with the season, for characters outside the team as well.
  assert.equal(config.isees_odyssey.fortunes.length, Object.keys(group.lucky).length);
  assert.deepEqual(config.isees_odyssey.fortunes.find((buff) => buff.avatar_id === 1222), { avatar_id: 1222, level: 1, buff_id: 3035126 });
  assert.deepEqual(avatars[1602].techniques, [160201]);
  assert.equal(JSON.stringify(room), before);
  // The game limits the cycles of these stages itself; other rooms keep theirs.
  assert.equal(config.cycle_count, 0);
  const other = buildRobinPayload(withIseesOdyssey(save(30129121), group, members)).battle_config;
  assert.equal(other.cycle_count, 5);
  assert.equal('isees_odyssey' in other, false);
});

test('without a team the enhancements of the save stay', async () => {
  const { withIseesOdyssey } = await load();
  const benedictions = [{ avatar_id: 1510, level: 2, buff_id: 3035130 }];
  const config = { stage_id: group.levels[0].sides[0].stageId, blessings: [{ id: 3035148, level: 1 }], isees_odyssey: { benedictions, fortunes: [] } };
  const sent = withIseesOdyssey({ battle_config: config }, group).battle_config;
  assert.deepEqual(sent.blessings, config.blessings);
  assert.deepEqual(sent.isees_odyssey.benedictions, benedictions);
});

test('a stage has as many levels as the run could have given', async () => {
  const { enhancementLimit } = await load();
  const limit = (floor) => enhancementLimit(group, group.levels.find((level) => level.floor === floor));
  const last = group.levels.filter((level) => level.floor > 400);
  assert.equal(limit(101), 3);
  assert.equal(limit(103), 5);
  // Journey 07 parts in two and a run takes one side, so 9 stages come before a Final Trial.
  assert.equal(limit(408), limit(407));
  assert.equal(limit(409), 10);
  assert.equal(limit(last.at(-1).floor), 12);
});

test('the map follows the way of the game', async () => {
  const { odysseyRoute } = await load();
  const { layoutRoute, passedFloors, stageMark } = await import('../js/odyssey-map.js');
  const of = (number) => group.levels.filter((level) => Math.floor(level.floor / 100) === number);
  const kinds = (number) => odysseyRoute(of(number)).map((stop) => stop.kind[0]).join('');
  assert.deepEqual([1, 2, 3, 4].map(kinds), ['ssht', 'sshsht', 'sshshhtt', 'sshshshhhhttt']);
  const route = odysseyRoute(of(4));
  assert.deepEqual(route[8].from, [407, 408]);
  assert.deepEqual(route.slice(-3).map((stop) => stop.from), [[410], [410], [410]]);
  assert.deepEqual(of(4).slice(5, 11).map(stageMark), ['6', '7-1', '7-2', '8', '9', 'I']);
  for (const number of [1, 2, 3, 4]) {
    const { stops, width } = layoutRoute(of(number));
    assert.equal(new Set(stops.map(({ x, y }) => `${x},${y}`)).size, stops.length);
    assert.ok(stops.every(({ x }) => x > 0 && x < width - 40));
    // A view wider than the route is filled to its edge, a narrower one scrolls.
    for (const room of [375, 1893, 2750, 3800]) {
      const wide = layoutRoute(of(number), room);
      assert.equal(wide.width, Math.max(room, width));
      assert.ok(wide.stops.every(({ x }) => x > 0 && x < wide.width - 40));
      assert.ok(wide.heart > wide.trialsAt && wide.heart < wide.width);
    }
  }
  // On the way to 08 either side of 07 may have been taken; on the way to 07-2 not the other side.
  assert.deepEqual([...passedFloors(route, 409)].sort(), [401, 402, 403, 404, 405, 406, 407, 408]);
  assert.deepEqual([...passedFloors(route, 408)].sort(), [401, 402, 403, 404, 405, 406]);
  // A season whose way is not known yet is one line, and none of it is called hard.
  const plain = of(4).slice(0, 5).map(({ after, ...level }) => level);
  assert.deepEqual(odysseyRoute(plain).map((stop) => stop.kind), ['stage', 'stage', 'stage', 'stage', 'trial']);
});

test('characters a server overrides are left alone, and what comes back is clean', async () => {
  const { GAC_FIXED, packOdyssey, withOdyssey, withoutOdyssey } = await load();
  const save = { avatars: { 1602: { techniques: [160201] }, 1510: { techniques: [] } }, battle_config: { stage_id: group.levels[0].sides[0].stageId, blessings: [] } };
  const sent = withOdyssey(save, packOdyssey(group, team), GAC_FIXED);
  assert.deepEqual(sent.avatars[1602].techniques, [160201, 3035145]);
  assert.deepEqual(sent.avatars[1510].techniques, []);
  assert.deepEqual(withoutOdyssey(sent), { ...sent, avatars: save.avatars });
});

test('an enhancement does not count as a technique that needs an opener', async () => {
  const { withOpener } = await import('../js/techniques.js');
  const avatars = { 1602: { techniques: [3035145] }, 1005: { techniques: [] } };
  assert.equal(withOpener(avatars, 1005), avatars);
});

test('every stage of the known season has the label the game gives it', async () => {
  const { stageLabels, labelIcon, difficultyIcon, ODYSSEY_PICTURES } = await load();
  const { imageKey } = await import('../js/local-images.js');
  const named = (name, difficulty) => group.levels.find((level) => level.name.en === name && Math.floor(level.floor / 100) === difficulty);
  if (group.id === 4001) assert.ok(group.levels.every((level) => stageLabels(level).length));
  assert.deepEqual(stageLabels(named('Final Trial II', 4)), ['AoE']);
  assert.deepEqual(stageLabels(named('Final Trial III', 4)), ['ContraBreak']);
  assert.deepEqual(stageLabels({ id: 1 }), []);
  assert.equal(labelIcon('Fire'), '');
  // sync-images can keep all of them.
  assert.ok([...ODYSSEY_PICTURES, difficultyIcon(4), group.icon].every(imageKey));
});

test('the picture behind the map is whole for a route of any length', async () => {
  const { drawScene } = await import('../js/odyssey-scene.js');
  for (const [width, edge] of [[810, 584], [1893, 1365], [2600, 1900], [3800, 2740]]) {
    const picture = drawScene(width, 590, edge);
    assert.doesNotMatch(picture, /NaN|undefined|Infinity/);
    assert.ok(picture.startsWith(`<svg width="${width}" `));
    const ids = [...picture.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
    for (const [, used] of picture.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(used), used);
  }
});
