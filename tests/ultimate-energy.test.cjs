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

test('a character without energy values starts half full on every push-only server', async () => {
  const { pathToFileURL } = require('node:url');
  const load = name => import(pathToFileURL(path.join(__dirname, '../js', name)).href);
  const { buildSyncPayload } = await load('firefly.js');
  const { buildRobinPayload } = await load('robin.js');
  const avatar = (id, energy) => ({ avatar_id: id, level: 80, promotion: 6, data: { rank: 0, skills: {} }, ...energy });
  const save = {
    avatars: { 1001: avatar(1001, {}), 1002: avatar(1002, { sp_max: 200 }), 1003: avatar(1003, { sp_max: 140, sp_value: 0 }) },
    lightcones: [], relics: []
  };

  for (const { avatars } of [buildSyncPayload(save), buildRobinPayload(save)]) {
    assert.deepEqual([avatars[1001].sp_value, avatars[1001].sp_max], [70, 140]);
    assert.deepEqual([avatars[1002].sp_value, avatars[1002].sp_max], [100, 200]);
    assert.equal(avatars[1003].sp_value, 0, 'an energy the user set stays');
  }
});
