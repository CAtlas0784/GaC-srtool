const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(path.join(__dirname, '../js/skills.js'));

async function load() {
  return import(moduleUrl.href);
}

test('point caps follow the game tables', async () => {
  const { skillPointMaxLevel } = await load();
  assert.equal(skillPointMaxLevel('1001001'), 6);
  assert.equal(skillPointMaxLevel('1001002'), 10);
  assert.equal(skillPointMaxLevel('1001004'), 10);
  assert.equal(skillPointMaxLevel('1001007'), 1);
  assert.equal(skillPointMaxLevel('1001201'), 1);
  // Memosprite skill/talent top out at 6; the Elation skill goes to 10.
  assert.equal(skillPointMaxLevel('1512301'), 6);
  assert.equal(skillPointMaxLevel('1512302'), 6);
  assert.equal(skillPointMaxLevel('1501420'), 10);
  assert.equal(skillPointMaxLevel('8007501'), 1);
  assert.equal(skillPointMaxLevel('1511601'), 1);
});

test('every character gets the 18 base and stat points, nothing else', async () => {
  const { maxAvatarSkills } = await load();
  const data = maxAvatarSkills({}, 1001, 'Preservation');
  assert.equal(Object.keys(data.skills).length, 18);
  assert.equal(data.skills['1001001'], 6);
  assert.equal(data.skills['1001002'], 10);
  assert.equal(data.skills['1001210'], 1);
  assert.deepEqual(Object.keys(data.skills_by_anchor_type).map(Number).sort((a, b) => a - b),
    Array.from({ length: 18 }, (_, i) => i + 1));
  assert.equal(data.skills_by_anchor_type['1'], 6);
  assert.equal(data.skills_by_anchor_type['18'], 1);
});

test('Elation characters get the Elation skill at level 10', async () => {
  const { maxAvatarSkills } = await load();
  const data = maxAvatarSkills({}, 1501, 'Elation');
  assert.equal(data.skills['1501420'], 10);
  assert.equal(data.skills_by_anchor_type['22'], 10);
  assert.equal('1501301' in data.skills, false);
});

test('Remembrance characters get the memosprite points, the Trailblazer one more', async () => {
  const { maxAvatarSkills } = await load();
  const robin = maxAvatarSkills({}, 1512, 'Remembrance');
  assert.equal(robin.skills['1512301'], 6);
  assert.equal(robin.skills['1512302'], 6);
  assert.equal(robin.skills_by_anchor_type['19'], 6);
  assert.equal(robin.skills_by_anchor_type['20'], 6);
  assert.equal('1512501' in robin.skills, false);

  const trailblazer = maxAvatarSkills({}, 8007, 'Remembrance');
  assert.equal(trailblazer.skills['8007501'], 1);
  assert.equal(trailblazer.skills_by_anchor_type['21'], 1);
});

test('Aha also gets its unique ability next to the Elation skill', async () => {
  const { maxAvatarSkills } = await load();
  const aha = maxAvatarSkills({}, 1511, 'Elation');
  assert.equal(aha.skills['1511420'], 10);
  assert.equal(aha.skills['1511601'], 1);
  assert.equal(aha.skills_by_anchor_type['23'], 1);
});

test('Finality characters get the Finality skill at level 10', async () => {
  const { maxAvatarSkills, registerSkillPoints } = await load();
  registerSkillPoints({ 1601: { points: { 428: [24, 10] } } });
  const data = maxAvatarSkills({}, 1601, 'Finality');
  assert.equal(data.skills['1601428'], 10);
  assert.equal(data.skills_by_anchor_type['24'], 10);
});

test('a kind of point that only the synced data knows is filled in too', async () => {
  const { maxAvatarSkills, registerSkillPoints, skillPointMaxLevel } = await load();
  registerSkillPoints({ 9901: { points: { 777: [40, 8] } }, 9902: {} });
  const data = maxAvatarSkills({}, 9901, 'BrandNewPath');
  assert.equal(data.skills['9901777'], 8);
  assert.equal(data.skills_by_anchor_type['40'], 8);
  assert.equal(skillPointMaxLevel('9901777'), 8);
  assert.equal('9902777' in maxAvatarSkills({}, 9902, '').skills, false);
});

test('keepExisting adds missing points but leaves chosen levels alone', async () => {
  const { maxAvatarSkills } = await load();
  const data = {
    skills: { 1501001: 3, 1501002: 10, 1501003: 99, 1501101: 0 },
    skills_by_anchor_type: { 1: 3, 2: 10 }
  };
  maxAvatarSkills(data, 1501, 'Elation', { keepExisting: true });
  assert.equal(data.skills['1501001'], 3);
  assert.equal(data.skills['1501101'], 0);
  // Levels above the cap are brought back to it.
  assert.equal(data.skills['1501003'], 10);
  // Missing points arrive at maximum, including the new Elation skill.
  assert.equal(data.skills['1501004'], 10);
  assert.equal(data.skills['1501420'], 10);
  // The anchor map follows the skills.
  assert.equal(data.skills_by_anchor_type['1'], 3);
  assert.equal(data.skills_by_anchor_type['6'], 0);
  assert.equal(data.skills_by_anchor_type['22'], 10);
});

test('without keepExisting every point is reset to its maximum', async () => {
  const { maxAvatarSkills } = await load();
  const data = { skills: { 1501001: 1, 1501420: 1 }, skills_by_anchor_type: { 22: 1 } };
  maxAvatarSkills(data, 1501, 'Elation');
  assert.equal(data.skills['1501001'], 6);
  assert.equal(data.skills['1501420'], 10);
  assert.equal(data.skills_by_anchor_type['22'], 10);
});

test('an enhanced character keeps the longer point prefix its save already uses', async () => {
  const { maxAvatarSkills } = await load();
  const data = { skills: { 11217001: 2 } };
  maxAvatarSkills(data, 1217, 'Abundance', { keepExisting: true });
  assert.equal(data.skills['11217001'], 2);
  assert.equal(data.skills['11217002'], 10);
  assert.equal('1217002' in data.skills, false);
});

test('bad input does not throw', async () => {
  const { maxAvatarSkills, skillPointSuffixes } = await load();
  assert.doesNotThrow(() => maxAvatarSkills(null, 1001, ''));
  assert.doesNotThrow(() => maxAvatarSkills({ skills: [], skills_by_anchor_type: 'x' }, 1001, undefined));
  assert.equal(skillPointSuffixes(9999, 'Unknown').length, 18);
});

test('switching form moves levels and leaves no second set behind', async () => {
  const { setEnhancedForm, isEnhancedForm } = await load();
  const av = { data: { skills: { '1222001': 5, '1222002': 9 } } };
  setEnhancedForm(av, 1222, true);
  assert.deepEqual(av.data.skills, { '11222001': 5, '11222002': 9 });
  assert.equal(av.enhanced_id, 1);
  setEnhancedForm(av, 1222, false);
  assert.deepEqual(av.data.skills, { '1222001': 5, '1222002': 9 });
  // "Off" stays explicit even where a server would turn the form on by itself.
  assert.equal(av.enhanced_id, 0);
  assert.equal(isEnhancedForm(av, 1222, true), false);
});

test('a save holding both forms keeps the enhanced levels', async () => {
  const { setEnhancedForm, maxAvatarSkills } = await load();
  const av = { enhanced_id: 1, data: { skills: { '1217001': 1, '11217001': 4 } } };
  maxAvatarSkills(av.data, 1217, 'Abundance', { keepExisting: true });
  assert.equal(av.data.skills_by_anchor_type['1'], 4);
  setEnhancedForm(av, 1217, true);
  assert.equal(av.data.skills['11217001'], 4);
  assert.equal(av.data.skills['1217001'], undefined);
});

test('an unsaid form follows the prefixed points, then the server default', async () => {
  const { isEnhancedForm } = await load();
  assert.equal(isEnhancedForm({ data: { skills: { '11004001': 6 } } }, 1004), true);
  assert.equal(isEnhancedForm({ data: { skills: {} } }, 1004), false);
  assert.equal(isEnhancedForm(undefined, 1004, true), true);
});
