// March7thHoney transport helpers.
//
// March7thHoney is a push-only server: it exposes one endpoint,
// POST <base>/sr-tools, that takes { username, password, data? }. A request
// without `data` is the connect probe (it only checks the account); a request
// with `data` carries the FreeSR snapshot, in the same shape the FireflyGo
// reference client produces. There is no extra_data block and no read endpoint.
// Spec: docs/MARCH7TH_HONEY_API.md
//
// The same login also runs chat commands: POST <base>/console/exec with
// { username, password, command } answers { retcode, message, output }, and
// POST <base>/console/catalog lists the commands (WebServer/Controllers/
// ConsoleRoutes.cs of Mar7thDev/March7thHoney). The player has to be in the game.

import { buildSyncPayload } from './firefly.js?v=5';

export const MARCH7TH_PATH = '/sr-tools';
export const MARCH7TH_EXEC_PATH = '/console/exec';
export const MARCH7TH_CATALOG_PATH = '/console/catalog';
export const MARCH7TH_DEFAULT_BASE_URL = 'http://localhost:21000';

/**
 * The endpoint for whatever the user typed: adds http:// when no scheme is
 * given, drops trailing slashes and appends /sr-tools unless it is already
 * there (case-insensitive).
 */
export function march7thUrl(apiUrl) {
  let base = String(apiUrl ?? '').trim();
  if (!base) base = MARCH7TH_DEFAULT_BASE_URL;
  if (!/^https?:\/\//i.test(base)) base = `http://${base}`;
  base = base.replace(/\/+$/, '');
  if (/\/sr-tools$/i.test(base)) return base;
  return `${base}${MARCH7TH_PATH}`;
}

/** The address of a console endpoint on the same server. */
export function march7thConsoleUrl(apiUrl, path = MARCH7TH_EXEC_PATH) {
  return march7thUrl(apiUrl).replace(/\/sr-tools$/i, path);
}

/**
 * The command that sets the Calyx team, or the one that goes back to the team
 * in the game when every slot is empty. The server has no limit of four.
 */
export function march7thLineupCommand(lineup) {
  const ids = Object.keys(lineup || {}).sort((a, b) => a - b)
    .map((slot) => Number(lineup[slot])).filter((id) => Number.isInteger(id) && id > 0);
  return `/calyx lineup ${ids.length ? ids.join(' ') : 'reset'}`;
}

/**
 * What the console shows for the text typed so far, in the shape of
 * inspectCommand (command-assistant.mjs). `commands` is the server's own list.
 */
export function inspectMarch7thCommand(value = '', caret = value.length, commands = []) {
  const tokens = Array.from(value.matchAll(/\S+/g), (match) => ({ value: match[0], start: match.index, end: match.index + match[0].length }));
  let index = tokens.findIndex((token) => caret >= token.start && caret <= token.end);
  if (index < 0) index = tokens.filter((token) => token.end < caret).length;
  const start = tokens[index]?.start ?? caret;
  const end = tokens[index]?.end ?? caret;
  const query = value.slice(start, caret).toLowerCase();
  const typed = (tokens[0]?.value || '').replace(/^\//, '').toLowerCase();
  const allowed = commands.filter((entry) => entry?.name && entry.allowed !== false);
  const command = allowed.find((entry) => [entry.name, ...(entry.aliases || [])].some((name) => name.toLowerCase() === typed)) || null;
  let suggestions = [];
  if (index === 0) {
    const name = query.replace(/^\//, '');
    suggestions = allowed.filter((entry) => entry.name.toLowerCase().startsWith(name))
      .map((entry) => ({ value: `/${entry.name}`, label: '', description: entry.description || '' }));
  } else if (index === 1 && command) {
    suggestions = [...new Set((command.subcommands || []).map((entry) => entry.split(' ')[0]))]
      .filter((entry) => entry.toLowerCase().startsWith(query)).map((entry) => ({ value: entry, label: '', description: '' }));
  }
  return { command, index, start, end, suggestions, preview: value.trim(), hint: command?.usage || '' };
}

/**
 * The request body. The probe leaves `data` out entirely, which is how the
 * server tells a connection check from a sync.
 */
export function buildMarch7thBody({ username = '', password = '' } = {}, freesr) {
  const body = { username: String(username ?? ''), password: String(password ?? '') };
  if (freesr && typeof freesr === 'object') body.data = buildSyncPayload(freesr);
  return body;
}

/**
 * Decides what a reply means.
 *
 * Returns { kind, message } where kind is:
 *   'ok'      - accepted: HTTP 2xx, JSON or text, and no error field
 *   'error'   - the server reports a failure (error field, bad status or a
 *               non-zero retcode), even inside an HTTP 200
 *   'html'    - an HTML page (wrong server, Nginx or Cloudflare error page)
 *   'unknown' - a JSON value that is not an object
 */
export function inspectMarch7thReply(parsed, text = '') {
  if (String(text ?? '').trim().startsWith('<')) return { kind: 'html', message: '' };
  // A plain-text reply is accepted as long as the HTTP status was fine.
  if (parsed === null || parsed === undefined) return { kind: 'ok', message: '' };
  if (typeof parsed !== 'object' || Array.isArray(parsed)) return { kind: 'unknown', message: '' };

  const message = typeof parsed.message === 'string' ? parsed.message : '';
  if (typeof parsed.error === 'string' && parsed.error) return { kind: 'error', message: parsed.error };
  // The real server answers { retcode, message, data }: 0 is success, anything
  // else (-1 for an unknown account) is a failure, whatever the HTTP status was.
  if (typeof parsed.retcode === 'number' && parsed.retcode !== 0) {
    return { kind: 'error', message: message || `retcode ${parsed.retcode}` };
  }
  if (typeof parsed.status === 'number' && (parsed.status < 200 || parsed.status > 299)) {
    return { kind: 'error', message: message || `status ${parsed.status}` };
  }
  return { kind: 'ok', message };
}
