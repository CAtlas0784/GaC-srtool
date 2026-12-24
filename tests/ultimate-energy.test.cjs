const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// The slider once disappeared in a redesign while the save code kept reading
// it, so every saved character went back to 70 of 140.
test('the character editor has every energy control app.js reads', () => {
  const html = read('index.html');
  const app = read('js/app.js');
  for (const id of ['range-char-energy', 'val-char-energy', 'btn-modal-energy-50', 'btn-modal-energy-100']) {
    assert.ok(html.includes(`id="${id}"`), `index.html lacks ${id}`);
    assert.ok(app.includes(`getElementById('${id}')`), `app.js does not read ${id}`);
  }
});
