// Thai texts written by hand for the endgame catalog.
//
// scripts/data/endgame-th.json is { "English text": "ข้อความไทย" }. The key is the
// whole English text, so a translation stops being used by itself when the game
// changes the text, and the new text is listed as untranslated again. The game's
// own Thai text always wins.
const fs = require('node:fs');
const path = require('node:path');

const FILE = path.join(__dirname, '..', 'data', 'endgame-th.json');
const readThai = () => JSON.parse(fs.readFileSync(FILE, 'utf8'));

/** Calls visit for every { en } text without Thai. */
function eachUntranslated(value, visit) {
  if (!value || typeof value !== 'object') return;
  if (typeof value.en === 'string' && !value.th) visit(value);
  else Object.values(value).forEach((entry) => eachUntranslated(entry, visit));
}

function addThai(modes, thai) {
  eachUntranslated(modes, (text) => { if (thai[text.en]) text.th = thai[text.en]; });
}

/** The English texts still without Thai, each once: { mode: [text] }. */
function untranslated(modes) {
  const seen = new Set();
  return Object.fromEntries(Object.entries(modes).map(([mode, content]) => {
    const texts = [];
    eachUntranslated(content, ({ en }) => { if (!seen.has(en)) { seen.add(en); texts.push(en); } });
    return [mode, texts];
  }));
}

module.exports = { addThai, readThai, untranslated };
