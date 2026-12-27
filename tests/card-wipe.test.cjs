const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = () => import(pathToFileURL(path.join(__dirname, '../js/card-wipe.js')).href);

test('the circle reaches the farthest corner', async () => {
  const { coverRadius } = await load();
  assert.equal(coverRadius(0, 0, 300, 400), 500);
  assert.equal(coverRadius(150, 200, 300, 400), 250);
});

test('the art starts exactly over the portrait', async () => {
  const { boxTransform } = await load();
  const portrait = { left: 100, top: 50, width: 64, height: 64 };
  const art = { left: 400, top: 200, width: 320, height: 320 };
  assert.equal(boxTransform(portrait, art), 'translate(-428px, -278px) scale(0.2)');
});

test('the cut starts empty at twelve, turns against the clock and ends as the whole page', async () => {
  const { slice } = await load();
  const points = turn => slice(400, 300, 500, 0, turn).slice(8, -1).split(', ').map(point => point.split(' ').map(parseFloat));
  const area = turn => {
    const p = points(turn);
    return Math.abs(p.reduce((sum, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return sum + x * b - a * y; }, 0)) / 2;
  };
  assert.equal(area(0), 0);
  // A quarter of the way it points to nine o'clock, not three.
  assert.ok(points(0.25).at(-1)[0] < -100);
  assert.ok(area(1) > Math.PI * 500 * 500 * 0.98);
  // Browsers can only blend shapes with the same number of points.
  assert.equal(points(0.1).length, points(0.9).length);
});

test('the hand makes one full turn, always forward, slowest halfway', async () => {
  const { handTurn } = await load();
  assert.equal(handTurn(0), 0);
  assert.equal(handTurn(0.5), 0.5);
  assert.equal(handTurn(1), 1);
  const speeds = Array.from({ length: 20 }, (_, i) => handTurn((i + 1) / 20) - handTurn(i / 20));
  assert.ok(Math.min(...speeds) > 0);
  assert.ok(speeds[0] > 2 * speeds[10] && speeds[19] > 2 * speeds[10]);
});

test('the erasing hand goes from twelve to six without turning back', async () => {
  const { eraseTurn } = await load();
  assert.equal(eraseTurn(0), 0);
  assert.equal(eraseTurn(1), 0.5);
  for (let i = 0; i < 40; i += 1) assert.ok(eraseTurn((i + 1) / 40) >= eraseTurn(i / 40));
});

test('every drawing of the clock is well formed', async () => {
  const read = name => import(pathToFileURL(path.join(__dirname, '../js', name)).href);
  const scene = await read('afterflare-scene.js');
  const vfx = await read('finality-vfx.js');
  const drawings = { ...await read('finality-clock.js'), ...scene, ...vfx, ...Object.fromEntries(scene.PETALS.map((petal, index) => [`petal ${index}`, petal[3]])) };
  for (const [name, markup] of Object.entries(drawings).filter(([, value]) => typeof value === 'string')) {
    assert.doesNotMatch(markup, /NaN|undefined|null/, name);
    assert.equal((markup.match(/<g\b/g) || []).length, (markup.match(/<\/g>/g) || []).length, name);
  }
});

test('vfx SVG IDs stay unique across modules and simulations are deterministic', async () => {
  const fs = require('node:fs');
  const read = name => import(pathToFileURL(path.join(__dirname, '../js', name)).href);
  const clock = await read('finality-clock.js');
  const scene = await read('afterflare-scene.js');
  const vfx = await read('finality-vfx.js');

  const uniqueDrawings = {
    FRAME: clock.FRAME,
    DIAL: clock.DIAL,
    ERASER: clock.ERASER,
    KEEPER: clock.KEEPER,
    GOLDEN: clock.GOLDEN,
    SHATTER: clock.SHATTER,
    BONE_HAND: scene.BONE_HAND,
    WING: scene.WING,
    GROVE: scene.GROVE,
    FINALITY_OUTER_CLOCK: vfx.FINALITY_OUTER_CLOCK,
    MC_ABYSS_BACKDROP: vfx.MC_ABYSS_BACKDROP
  };
  const seenIds = new Map();
  for (const [name, markup] of Object.entries(uniqueDrawings)) {
    for (const match of markup.matchAll(/\bid="([^"]+)"/g)) {
      const id = match[1];
      assert.equal(seenIds.has(id), false, `duplicate SVG id "${id}" in ${name} and ${seenIds.get(id)}`);
      seenIds.set(id, name);
    }
  }

  const hg = vfx.buildHgSimulation();
  assert.equal(hg.sparks.length, 48);
  assert.equal(hg.wisps.length, 12);
  assert.deepEqual(hg, vfx.buildHgSimulation());

  const mc = vfx.buildMcSimulation();
  assert.equal(mc.maelstrom.length, 65);
  assert.equal(mc.billboards.length, 28);
  assert.equal(mc.curtain.length, 24);
  assert.equal(mc.embers.length, 112);
  assert.deepEqual(mc, vfx.buildMcSimulation());

  const af = vfx.buildAfSimulation();
  assert.equal(af.mist.length, 56);
  assert.equal(af.fireflies.length, 88);
  assert.equal(af.flock.length, 22);
  assert.deepEqual(af, vfx.buildAfSimulation());

  const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  assert.match(app, /const FINALITY_MC = new Set\(\[8011, 8012\]\);/);
  assert.match(app, /isFinalityMc\s*=\s*FINALITY_MC\.has\(/);
});

test('touch screens and narrow pages get the light clock', async () => {
  const { isLight } = await load();
  assert.equal(isLight(true, 1200), true);
  assert.equal(isLight(false, 390), true);
  assert.equal(isLight(false, 1200), false);
});
