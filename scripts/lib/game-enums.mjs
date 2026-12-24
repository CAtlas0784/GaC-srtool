// Names and icons of paths and elements the site does not know yet, read from
// the Gachabase character catalog. Pure helpers: no network, no file system.

import { cleanText } from './sync-core.mjs';

// Gachabase language -> app language. Its beta data only has en, chs, ja and
// ko; the others are published when the version goes live.
export const GACHABASE_LANGS = {
  en: 'en', th: 'th', chs: 'zh-CN', cht: 'zh-TW', ja: 'ja', ko: 'ko', ru: 'ru',
  vi: 'vi', id: 'id', es: 'es', fr: 'fr', de: 'de', pt: 'pt'
};

// The text of the {...} that starts at `start`, skipping over strings.
function balanced(text, start) {
  let depth = 0;
  let quoted = false;
  for (let i = start; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '\\') i += 1;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === '{') depth += 1;
    else if (char === '}' && (depth -= 1) === 0) return text.slice(start, i + 1);
  }
  return '';
}

function readTable(html, name, assets) {
  const start = html.search(new RegExp(`\\b${name}:\\{"\\d+":\\{id:\\d+,name:`));
  if (start < 0) return {};
  const table = balanced(html, html.indexOf('{', start));
  const out = {};
  for (const match of table.matchAll(/"(\d+)":\{id:\1,name:\{/g)) {
    const row = balanced(table, match.index + match[1].length + 3);
    const text = /name:\{key:"\d+",text:("(?:[^"\\]|\\.)*")/.exec(row)?.[1];
    let label = '';
    try { label = cleanText(JSON.parse(text)); } catch { /* no usable name */ }
    // Largest picture first.
    const icons = ['big_', 'medium_', 'small_', '']
      .map((size) => new RegExp(`[,{]${size}icon_path_hash:"(\\d+)"`).exec(row)?.[1])
      .map((hash) => assets.get(hash)).filter(Boolean);
    out[match[1]] = { name: /[<>"&]/.test(label) ? '' : label, icons };
  }
  return out;
}

/**
 * Reads the catalog embedded in a Gachabase characters page. The page is a
 * script, but it is only searched as text and never run.
 * Returns { characters: { id: { path, element } }, path, element } where the
 * last two map a Gachabase id to { name, icons: [url] }, or null.
 */
export function parseEnumCatalog(html) {
  const text = String(html || '');
  const assets = new Map([...text.matchAll(/"(\d+)":\{id:"\1",url:"(https:\/\/cdn\.gachabase\.net\/[A-Za-z0-9/_.-]+\.png)"/g)]
    .map((match) => [match[1], match[2]]));
  const characters = {};
  for (const match of text.matchAll(/\{id:(\d+),hash:"[0-9a-f]+",/g)) {
    const row = balanced(text, match.index);
    const path = /[,{]path_id:(\d+)/.exec(row)?.[1];
    const element = /[,{]type_id:(\d+)/.exec(row)?.[1];
    if (path && element) characters[match[1]] = { path, element };
  }
  const path = readTable(text, 'paths', assets);
  const element = readTable(text, 'types', assets);
  return Object.keys(characters).length && Object.keys(path).length ? { characters, path, element } : null;
}
