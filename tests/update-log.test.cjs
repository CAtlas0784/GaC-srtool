const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('the current version leads the update log, in Thai and English', async () => {
  const { UPDATE_LOG, updateLogKey } = await import('../js/update-log.js');
  assert.equal(UPDATE_LOG[0].version, require('../package.json').version);
  assert.equal(require('../version.json').version, require('../package.json').version);
  const i18n = fs.readFileSync(path.join(__dirname, '../js/i18n.js'), 'utf8');
  for (const { version, date } of UPDATE_LOG) {
    assert.match(date, /^\d{4}-\d\d-\d\d$/);
    assert.equal(i18n.split(`${updateLogKey(version)}: `).length - 1, 2, version);
  }
});

test('only the versions after the last visit are new', async () => {
  const { unseenVersions } = await import('../js/update-log.js');
  const log = ['1.3', '1.2', '1.1'].map((version) => ({ version }));
  assert.deepEqual(unseenVersions('1.1', log).map(({ version }) => version), ['1.3', '1.2']);
  assert.deepEqual(unseenVersions('1.3', log), []);
  assert.deepEqual(unseenVersions(null, log).map(({ version }) => version), ['1.3']);
});
