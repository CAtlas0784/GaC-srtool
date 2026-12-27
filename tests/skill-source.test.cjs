const test = require('node:test');
const assert = require('node:assert/strict');

test('skill texts are read from a nanoka record with only safe markup', async () => {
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
    id: '', name: 'Galaxy', params: [[0.25], [0.5]],
    desc: 'Deals #1[i]% DMG.\nThen more',
    tag: '', energy: 0, toughness: 0, points: 0, terms: [],
    icon: 'https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1601_BP.webp'
  });
  assert.equal(texts.A2.name, 'Trace');
  assert.equal(texts.A2.icon, '');
  assert.equal(texts.Basic, undefined);
  assert.equal(texts.eidolons[0].desc, 'Up <u>#1[i]%</u>');
  assert.deepEqual(skillTextsFromNanoka(null), { summary: [], icons: {}, points: {}, innate: [], eidolons: [], levelUps: [], exRanks: [] });
  assert.deepEqual(skillTextsFromNanoka({ descs: ['<icon SpriteName=x> <color=#fff>Gain</color>', null] }).summary, ['Gain']);
  assert.equal(nanokaTextLang('zh-TW'), 'zh');
  assert.equal(nanokaTextLang('th'), 'en');
});

test('game colors survive and nothing else gets into the HTML', async () => {
  const { richText } = await import('../js/skill-source.js');
  assert.equal(richText('a <color=#f29e38ff><unbreak>#1[i]%</unbreak></color> b'),
    'a <span class="game-color" style="--game-color:#f29e38ff">#1[i]%</span> b');
  assert.equal(richText('<color=#8492fa><u>x</u>'), '<span class="game-color" style="--game-color:#8492fa"><u>x</u></span>');
  assert.equal(richText('<color=red;x:url(1)>a</color><img src=x onerror=alert(1)><u onclick=x>b</u></color>'), 'ab');
  assert.equal(richText('<<script>script>c'), 'script&gt;c'.replace('&gt;', ''));
});

test('Eidolons add their levels to the right skills', async () => {
  const { eidolonLevels, skillTextsFromFirefly } = await import('../js/skill-source.js');
  const { pickLanguage } = require('../api/skill-texts.js');
  const text = (en, th = '') => ({ en, th, cn: en });
  const { detail, translated } = pickLanguage({
    Skills: {
      801128: { ID: 801128, Name: text('Finality', 'จบ'), Desc: text('x'), AttackType: 'Finality', SkillCategory: 'Finality',
        BPNeed: -1, SPBase: 5, Level: { 1: { Param: [1] } }, Extra: { 1: { Name: text('T'), Desc: text('d'), Param: [] } } },
      801130: { ID: 801130, Name: text('Innate'), Desc: text('y'), AttackType: 'Unknown', SkillCategory: 'SeriesFinality' }
    },
    SkillTrees: { Point24: { 1: { PointID: 8011428, LevelUpSkillID: [801128], Icon: 'a/skillicon_1.webp' } } },
    Ranks: { 801103: { Rank: 3, SkillAddLevelList: { 801128: 1 } }, 801105: { Rank: 5, SkillAddLevelList: { 801128: 1 } }, 801106: { Rank: 6, SkillAddLevelList: {} } }
  }, 'th');
  assert.equal(translated, false);
  const texts = skillTextsFromFirefly(detail);
  const [skill] = texts.points[428];
  assert.deepEqual([skill.name, skill.desc, skill.energy, skill.points, skill.terms.length], ['จบ', 'x', 5, 0, 1]);
  assert.deepEqual(texts.innate.map(({ name }) => name), ['Innate']);
  assert.equal(eidolonLevels(texts, skill.id, 2).bonus, 0);
  assert.equal(eidolonLevels(texts, skill.id, 3).bonus, 1);
  assert.equal(eidolonLevels(texts, skill.id, 6).bonus, 2);
  assert.deepEqual(eidolonLevels(texts, 'nope', 6), { sources: [], bonus: 0 });
});

test('ex_ranks and ExRanks parse safely from Nanoka and Firefly records', async () => {
  const { skillTextsFromNanoka, skillTextsFromFirefly } = await import('../js/skill-source.js');
  const nanoka = skillTextsFromNanoka({
    ex_ranks: {
      120401: {
        id: 120401,
        name: 'One Quiet Cup of Thunder',
        desc: 'Increases by <unbreak>#1[i]%</unbreak> <u>DMG</u><img src=x onerror=alert(1)>',
        tag: 'Enhance',
        param_list: [2.4],
        icon: 'SkillIcon_1204_ExRank01.png'
      }
    }
  });
  assert.deepEqual(nanoka.exRanks, [{
    id: '120401',
    name: 'One Quiet Cup of Thunder',
    desc: 'Increases by #1[i]% <u>DMG</u>',
    tag: 'Enhance',
    params: [[2.4]],
    icon: 'https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1204_ExRank01.webp'
  }]);

  const firefly = skillTextsFromFirefly({
    ExRanks: {
      130801: {
        Name: 'A Glance Through Rime to Bone',
        Desc: 'Triggers <unbreak>#1[i]</unbreak> time(s)',
        Tag: 'AoE',
        Param: [1],
        Icon: 'spriteoutput/skillicons/avatar/1308/skillicon_1308_exrank01.webp'
      }
    }
  });
  assert.equal(firefly.exRanks.length, 1);
  assert.equal(firefly.exRanks[0].id, '130801');
  assert.equal(firefly.exRanks[0].tag, 'AoE');
  assert.deepEqual(firefly.exRanks[0].params, [[1]]);
});
