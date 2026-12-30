const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const bundled = JSON.parse(readFileSync(join(__dirname, '../assets/firefly-endgame.json'), 'utf8'));

test('GaCy GO gets every bundled endgame room without a server', async () => {
  const { challengeCatalogFromEndgame, mergeChallengeCatalogs } = await import('../js/endgame.js');
  const web = challengeCatalogFromEndgame(bundled);
  for (const [mode, key] of [['moc', 'moc'], ['pf', 'pf'], ['as', 'as'], ['aa', 'peak']]) {
    const ids = bundled.modes[key].groups.map((group) => group.id);
    assert.equal(web.modes[mode].length, ids.length, mode);
    assert.equal(web.modes[mode][0].id, Math.max(...ids), `${mode}: newest first`);
    for (const group of web.modes[mode]) {
      for (const stage of group.stages) assert.ok(stage.battles.length && stage.monster_ids.length, `${mode} ${stage.id}`);
    }
  }
  // The AA boss and its hard form are one stage with two battles.
  const boss = web.modes.aa[0].stages.find((stage) => stage.is_boss);
  assert.equal(boss.battles.length, 2);
  assert.equal(mergeChallengeCatalogs(web, null), web);
});

test('no English name of a season, room or enemy is Chinese', () => {
  const chinese = [];
  const visit = (value, path) => {
    if (!value || typeof value !== 'object') return;
    if (/\p{Script=Han}/u.test(value.en || '')) chinese.push(`${path}: ${value.en}`);
    for (const [key, entry] of Object.entries(value)) visit(entry, `${path}/${key}`);
  };
  visit(bundled.modes, '');
  visit(bundled.monsters, 'monsters');
  assert.deepEqual(chinese, []);
  assert.equal(bundled.modes.pf.groups.find((group) => group.id === 2027).name.en, 'Imagined Words');
});

test('monsterName is never handed to map as it is: the index would be its catalog', () => {
  assert.doesNotMatch(readFileSync(join(__dirname, '../js/app.js'), 'utf8'), /\.map\(monsterName\)/);
});

test('the server only adds to the web rooms', async () => {
  const { challengeCatalogFromEndgame, mergeChallengeCatalogs } = await import('../js/endgame.js');
  const web = challengeCatalogFromEndgame(bundled);
  const newest = web.modes.moc[0];
  const merged = mergeChallengeCatalogs(web, {
    modes: { moc: [{ id: newest.id, stages: [] }, { id: 999999, names: { en: 'Server only' }, stages: [{ id: 1, battles: [] }] }] },
    monsters: { 1002020: { names: { en: 'Server name' } }, 42: { names: { en: 'New' }, icon_url: 'x' } },
    monster_ids: [42], levels: [77]
  });
  assert.equal(merged.modes.moc.length, web.modes.moc.length + 1);
  assert.deepEqual(merged.modes.moc.find((group) => group.id === newest.id).stages, newest.stages);
  assert.equal(merged.monsters[1002020].names.en, 'Server name');
  assert.ok(merged.monsters[1002020].icon_url);
  assert.ok(merged.monster_ids.includes(42) && merged.levels.includes(77));
  assert.equal(merged.modes.pf.length, web.modes.pf.length);
});
