const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// The slider once disappeared in a redesign while the save code kept reading
// it, so every saved character went back to 70 of 140.
test('the character editor has every energy control app.js reads', () => {
  const html = read('index.html');
  const app = read('js/app.js');
  for (const id of ['range-char-energy', 'val-char-energy', 'btn-modal-energy-50', 'btn-modal-energy-100']) {
    assert.ok(html.includes(`id="${id}"`), `index.html lacks ${id}`);
    assert.ok(app.includes(`getElementById('${id}')`), `app.js does not read ${id}`);
  }
});

const energy = () => import(require('node:url').pathToFileURL(path.join(__dirname, '../js/energy.js')).href);

test('a character starts half full of its own maximum', async () => {
  const { realEnergy } = await energy();
  const avatars = JSON.parse(read('assets/data/avatars.json'));
  assert.deepEqual(realEnergy(undefined, avatars[1515].stats.energy), { sp_value: 120, sp_max: 240 });
  assert.deepEqual(realEnergy({ sp_max: 140 }, 100), { sp_value: 50, sp_max: 100 });
  // Castorice has no energy, and a new character may not be in the data yet.
  assert.equal(avatars[1407].stats.energy, 0);
  for (const max of [0, undefined]) assert.deepEqual(realEnergy(undefined, max), { sp_value: 70, sp_max: 140 });
});

test('a saved energy keeps its share on the real maximum', async () => {
  const { withRealEnergy } = await energy();
  const save = { relics: [], avatars: {
    1: { sp_value: 70, sp_max: 140 }, 2: { sp_value: 100, sp_max: 100 }, 3: { sp_value: 0, sp_max: 140 }, 4: { sp_value: 140 }, 5: { level: 80 }
  } };
  const { avatars } = withRealEnergy(save, () => 240);
  assert.deepEqual(Object.values(avatars).map(a => a.sp_value), [120, 240, 0, 240, 120]);
  assert.ok(Object.values(avatars).every(a => a.sp_max === 240));
  assert.equal(avatars[5].level, 80);
  assert.deepEqual(withRealEnergy({ avatars }, () => 240).avatars, avatars, 'a second pass changes nothing');
  assert.equal(save.avatars[1].sp_max, 140);
  assert.equal(withRealEnergy(null, () => 240), null);
});
