// Skill data of one character in one language: /api/skill-texts?id=1505&lang=th
//
// Firefly SRTools publishes one brotli file per character with every language
// and the game's own text colors. It sends no CORS headers and is large, so
// this reads it, keeps one language and lets Vercel's CDN cache the result.
// The page falls back to its other sources when this does not answer.
const { brotliDecompressSync } = require('node:zlib');

const SOURCE = 'https://git.kain.io.vn/Firefly-Shelter/Firefly_Srtools/raw/branch/master/data/avatar_detail';
const LANGS = new Set(['th', 'en', 'es', 'pt', 'ru', 'vi', 'de', 'fr', 'id', 'jp', 'kr', 'cn', 'cht']);

const isText = (value) => value && typeof value === 'object' && typeof value.en === 'string' && 'cn' in value;

/** Replaces every { en, cn, th, ... } by its text in `lang`, or in English. */
function localize(value, lang) {
  if (isText(value)) return value[lang] || value.en;
  if (Array.isArray(value)) return value.map((item) => localize(item, lang));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)]));
}

/** { translated, detail }: `translated` is false if a skill only has English text. */
function pickLanguage(detail, lang) {
  const translated = Object.values(detail.Skills || {})
    .every(({ Desc }) => !Desc?.en || !!Desc[lang]);
  return { translated, detail: localize(detail, lang) };
}

async function handler(req, res) {
  const query = new URL(req.url, 'http://localhost').searchParams;
  const id = query.get('id') || '';
  const lang = query.get('lang') || '';
  const send = (status, body, cache) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', cache);
    res.end(JSON.stringify(body));
  };
  if (!/^\d{4}$/.test(id) || !LANGS.has(lang)) return send(400, { error: 'bad_request' }, 'no-store');
  try {
    const upstream = await fetch(`${SOURCE}/${id}.json.br`, { signal: AbortSignal.timeout(8000) });
    if (upstream.status === 404) return send(404, { error: 'not_found' }, 'public, s-maxage=3600');
    if (!upstream.ok) throw new Error(`HTTP ${upstream.status}`);
    const file = brotliDecompressSync(Buffer.from(await upstream.arrayBuffer()), { maxOutputLength: 20e6 });
    return send(200, pickLanguage(JSON.parse(file), lang),
      'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
  } catch (err) {
    console.error('skill-texts:', err.message);
    return send(502, { error: 'source_failed' }, 'no-store');
  }
}

module.exports = handler;
module.exports.pickLanguage = pickLanguage;
