const test = require('node:test');
const assert = require('node:assert/strict');

const avatars = require('../assets/data/avatars.json');

test('every extra skill the game has is offered with its maximum level', async () => {
  const { registerSkillPoints } = await import('../js/skills.js?v=3');
  const { EXTRA_SKILL_LABELS, extraSkills } = await import('../js/extra-skills.js');
  registerSkillPoints(avatars);
  const of = (id) => extraSkills(id, avatars[id].path).map(({ suffix, max }) => [suffix, max]);
  assert.deepEqual(of(8011), [['428', 10]]);
  assert.deepEqual(of(1601), [['428', 10]]);
  assert.deepEqual(of(1505), [['420', 10]]);
  assert.deepEqual(of(1407), [['301', 6], ['302', 6]]);
  assert.deepEqual(of(1602), []);
  // A new kind of leveled point must get a row of its own, not stay hidden.
  for (const [id, { points }] of Object.entries(avatars)) {
    for (const [suffix, [, max]] of Object.entries(points || {})) {
      if (max > 1) assert.ok(EXTRA_SKILL_LABELS[suffix], `${id} has point ${suffix} without a row`);
    }
  }
});

test('nanoka texts cover a point with several skills and the innate trace', async () => {
  const { skillTextsFromNanoka } = await import('../js/skill-source.js');
  const { uniqueTexts } = await import('../js/extra-skills.js');
  const skill = (name, type) => ({ name, type, desc: name, level: { 1: { param_list: [1] } } });
  const texts = skillTextsFromNanoka({
    skills: { 1: skill('Chorus', 'Assist'), 2: skill('Never late', 'Assist'), 3: skill('Innate', null), 4: skill('Cancel', 'BPSkill') },
    skill_trees: { 24: { 1: { point_id: 8011428, level_up_skill_id: [1, 2, 1] } } }
  });
  assert.deepEqual(uniqueTexts(texts.points['428']).map((text) => text.name), ['Chorus', 'Never late']);
  assert.deepEqual(texts.innate.map((text) => text.name), ['Innate']);
});
