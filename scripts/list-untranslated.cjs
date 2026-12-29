// Lists the endgame texts that have no Thai yet. Write the Thai in
// scripts/data/endgame-th.json, then rebuild the catalog.
//
// Usage: npm run untranslated
const fs = require('node:fs');
const path = require('node:path');
const { untranslated } = require('./lib/endgame-thai.cjs');

const { modes } = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'firefly-endgame.json'), 'utf8'));
for (const [mode, texts] of Object.entries(untranslated(modes))) {
  console.log(`\n${mode}: ${texts.length}`);
  for (const text of texts) console.log(`  ${JSON.stringify(text)}: "",`);
}
