const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const images = path.join(__dirname, '..', 'assets', 'images');
const load = () => import('../js/local-images.js');

test('every source of a picture leads to the same copy', async () => {
  const { imageKey } = await load();
  const jsdelivr = 'https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/icon/item/1.png';
  assert.equal(imageKey(jsdelivr), 'starrail/icon/item/1');
  assert.equal(imageKey(jsdelivr.replace('@master', '@dbe8cdf')), 'starrail/icon/item/1');
  assert.equal(imageKey('https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/item/1.png'), 'starrail/icon/item/1');
  assert.equal(imageKey('https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1001_BP.webp'), 'nanoka/skillicons/skillicon_1001_bp');
  assert.equal(imageKey('https://cdn.punklorde.org/asbres/spriteoutput/skillicons/avatar/1001/skillicon_1001_bp.webp'), 'nanoka/skillicons/skillicon_1001_bp');
  assert.equal(imageKey('https://static.nanoka.cc/assets/hsr/monsterfigure/Monster_1002020.webp'), 'monsters/monster_1002020');
  assert.equal(imageKey('https://cdn.punklorde.org/asbres/spriteoutput/itemicon/lightconeicons/23070.webp'), 'punklorde/itemicon/lightconeicons/23070');
  assert.equal(imageKey('https://cdn.gachabase.net/hsr/assets/09ee.png'), 'gachabase/09ee');
});

test('only pictures we have are read from the site', async () => {
  const { localImage } = await load();
  const known = 'https://cdn.jsdelivr.net/gh/Mar-7th/StarRailRes@master/image/character_portrait/1001.png';
  assert.equal(localImage(known), './assets/images/starrail/image/character_portrait/1001.webp');
  for (const other of [known.replace('1001', '999999'), known.replace('1001', '../1001'), 'https://example.com/a.png', './assets/logo.png', 'data:,', '']) {
    assert.equal(localImage(other), other);
  }
});

test('the index lists exactly the files in assets/images', () => {
  const index = JSON.parse(fs.readFileSync(path.join(images, 'index.json'), 'utf8'));
  const listed = Object.entries(index).flatMap(([folder, names]) => names.split(' ').map((name) => `${folder}/${name}.webp`)).sort();
  const files = fs.readdirSync(images, { recursive: true }).map((name) => name.replaceAll('\\', '/')).filter((name) => name.endsWith('.webp')).sort();
  assert.deepEqual(files, listed);
});
