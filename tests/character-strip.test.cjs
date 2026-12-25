const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// app.js kept drawing this strip long after a redesign dropped its container.
test('the character editor has the strip app.js fills', () => {
  assert.ok(read('index.html').includes('id="modal-char-switcher"'));
  assert.ok(read('js/app.js').includes("getElementById('modal-char-switcher')"));
});

test('switching characters saves the edits before the next one opens', () => {
  const body = read('js/app.js').split('function switchAvatarDetail(')[1].split('\n}\n')[0];
  const save = body.indexOf('saveAvatarEdits()');
  assert.ok(save > 0 && save < body.indexOf('openAvatarDetailModal('));
});

test('another page in the menu closes the editor and keeps its edits', () => {
  const app = read('js/app.js');
  const leave = app.split('function leaveAvatarDetail(')[1].split('\n}\n')[0];
  assert.ok(leave.indexOf('saveAvatarEdits()') < leave.indexOf("remove('active')"));
  assert.ok(app.split('function setupTabs(')[1].split('\n}\n')[0].includes('leaveAvatarDetail()'));
});
