const test = require('node:test');
const assert = require('node:assert/strict');

test('skill texts are read from a nanoka record without any markup', async () => {
  const { skillTextsFromNanoka, nanokaTextLang } = await import('../js/skill-source.js');
  const texts = skillTextsFromNanoka({
    skills: {
      160102: { name: 'Galaxy', desc: 'Deals <color=#fff><unbreak>#1[i]%</unbreak></color> DMG.\\nThen <img src=x onerror=alert(1)>more', level: { 1: { param_list: [0.25] }, 2: { param_list: [0.5] } } },
      160109: { name: 'Enhanced', desc: 'x', level: {} }
    },
    ranks: { 1: { name: 'First', desc: 'Up <u>#1[i]%</u>', param_list: [0.2], icon: 'SkillIcon_1601_Rank1.png' } },
    skill_trees: {
      point02: { 1: { point_id: 1601002, icon: 'SkillIcon_1601_BP.png', level_up_skill_id: [160102, 160109] } },
      point06: { 1: { point_id: 1601101, icon: '../evil.png', point_name: 'Trace', point_desc: 'Gain #1[i]', param_list: [4] } }
    }
  });
  assert.deepEqual(texts.Skill, {
    name: 'Galaxy', desc: 'Deals #1[i]% DMG.\nThen more', params: [[0.25], [0.5]],
    icon: 'https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1601_BP.webp'
  });
  assert.equal(texts.A2.name, 'Trace');
  assert.equal(texts.A2.icon, '');
  assert.equal(texts.Basic, undefined);
  assert.equal(texts.eidolons[0].desc, 'Up #1[i]%');
  assert.deepEqual(skillTextsFromNanoka(null), { summary: [], points: {}, innate: [], eidolons: [] });
  assert.deepEqual(skillTextsFromNanoka({ descs: ['<icon SpriteName=x> <color=#fff>Gain</color>', null] }).summary, ['Gain']);
  assert.equal(nanokaTextLang('zh-TW'), 'zh');
  assert.equal(nanokaTextLang('th'), 'en');
});
