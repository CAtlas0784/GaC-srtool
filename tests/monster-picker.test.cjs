const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/monster-picker.js')).href);
const catalog = {
  monster_ids: [100401003, 1004010, 1002030, 77],
  monsters: {
    1004010: { names: { en: 'Cocolia', ja: 'カカリア' } },
    100401003: { names: { en: 'Cocolia' }, icon_url: 'c.webp' },
    1002030: { names: { en: 'Silvermane Cannoneer' }, icon_url: 's.webp' }
  },
  modes: { as: [{ id: 2, stages: [{ battles: [{ waves: [[100401003]] }] }] }], moc: [{ id: 1, stages: [{ battles: [{ waves: [[1002030]] }] }] }] }
};

test('a monster is listed once, with every ID and a picture from any of them', async () => {
  const { groupMonsters } = await load();
  const cocolia = groupMonsters(catalog).find(entry => entry.names.en === 'Cocolia');
  assert.deepEqual(cocolia.ids, [1004010, 100401003]);
  assert.equal(cocolia.icon, 'c.webp');
  assert.deepEqual([...cocolia.modes], ['as']);
  assert.equal(groupMonsters(catalog).length, 3);
});

test('a full figure is swapped for the small icon, with the figure as fallback', async () => {
  const { tileIcons } = await load();
  const figure = 'https://static.nanoka.cc/assets/hsr/monsterfigure/Monster_4032020.webp';
  assert.equal(tileIcons(figure).length, 2);
  assert.match(tileIcons(figure)[0], /monster_4032020\.webp$/);
  assert.equal(tileIcons(figure)[1], figure);
  assert.deepEqual(tileIcons('other.webp'), ['other.webp']);
  assert.deepEqual(tileIcons(''), []);
});

test('monsters are found by part of a name in any language, by ID and by mode', async () => {
  const { groupMonsters, filterMonsters } = await load();
  const groups = groupMonsters(catalog);
  const ids = (query, mode) => filterMonsters(groups, query, mode).map(entry => entry.ids[0]);
  assert.deepEqual(ids('cannon silver'), [1002030]);
  assert.deepEqual(ids('カカ'), [1004010]);
  assert.deepEqual(ids('100401003'), [1004010]);
  assert.deepEqual(ids('', 'moc'), [1002030]);
  assert.deepEqual(ids('nobody'), []);
});
