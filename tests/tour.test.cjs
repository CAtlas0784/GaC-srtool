const test = require('node:test');
const assert = require('node:assert/strict');

test('the card stays on the screen and off what it explains', async () => {
  const { placeCard } = await import('../js/tour.js');
  const card = { width: 300, height: 200 };
  const phone = { width: 360, height: 700 };
  const inside = ({ left, top }, view) => left >= 0 && top >= 0 && left + card.width <= view.width && top + card.height <= view.height;
  // Room below, then only above.
  assert.equal(placeCard({ left: 10, top: 20, width: 100, height: 40 }, card, phone).top, 74);
  assert.equal(placeCard({ left: 10, top: 600, width: 100, height: 40 }, card, phone).top, 386);
  assert.deepEqual(placeCard(null, card, phone), { left: 30, top: 250 });
  for (const left of [-50, 0, 340]) for (const top of [0, 300, 690]) {
    assert.ok(inside(placeCard({ left, top, width: 40, height: 40 }, card, phone), phone), `${left},${top}`);
  }
});
