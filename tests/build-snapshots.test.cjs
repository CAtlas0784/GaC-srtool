const test = require('node:test');
const assert = require('node:assert/strict');

test('the newest dated snapshot comes first, and the next is due a week after the next version', async () => {
  const { nextSnapshotDue, snapshotVersions } = await import('../scripts/lib/build-snapshots.mjs');
  const config = { '4.6.4': { collect_date: '05/11/2026' }, '4.10.1': { collect_date: '01/04/2027' }, '4.7.1': { collect_date: '18/11/2026', aa: { end: '23/12/2026' } } };
  assert.deepEqual(snapshotVersions(['4.6.4', '4.7.1', '4.10.1', '4.11.1', 'images'], config), ['4.10.1', '4.7.1', '4.6.4']);
  assert.equal(nextSnapshotDue(config['4.7.1']).toISOString().slice(0, 10), '2026-12-30');
  assert.equal(nextSnapshotDue({}), null);
});
