const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = (name) => import(pathToFileURL(path.join(__dirname, '../js', name)).href);

test('every push-only server receives the form that was picked', async () => {
  const { setEnhancedForm, maxAvatarSkills } = await load('skills.js');
  const { buildSyncPayload } = await load('firefly.js');
  const { buildRobinPayload } = await load('robin.js');
  const { buildMarch7thBody } = await load('march7th.js');
  const avatar = { avatar_id: 1222, level: 80, promotion: 6, data: { rank: 0 } };
  maxAvatarSkills(avatar.data, 1222, 'Abundance');
  const sent = () => {
    const save = { avatars: { 1222: structuredClone(avatar) }, lightcones: [], relics: [] };
    return [buildSyncPayload(save), buildRobinPayload(save), buildMarch7thBody({}, save).data].map((body) => body.avatars['1222']);
  };

  setEnhancedForm(avatar, 1222, true);
  for (const out of sent()) {
    assert.equal(out.enhanced_id, 1);
    assert.ok(Object.keys(out.data.skills).every((key) => key.startsWith('11222')));
    assert.equal(out.data.skills_by_anchor_type['2'], 10);
  }

  // These formats leave the field out for the original form.
  setEnhancedForm(avatar, 1222, false);
  for (const out of sent()) {
    assert.equal(out.enhanced_id, undefined);
    assert.ok(Object.keys(out.data.skills).every((key) => key.startsWith('1222')));
  }
});
