// Every request from the page to a private server goes through psFetch.
//
// The site is https and the servers are http, on this device or in the same
// network. Chrome 142 and later asks the visitor before such a request (Local
// Network Access), and lets it past the mixed content check when the request says
// where it goes. Names of the values and permissions:
// https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Local_network_access

/** How long the visitor may take to answer the browser's question. */
export const PROMPT_MS = 60000;

const parse = (url) => { try { return new URL(url); } catch { return null; } };

/**
 * Where an address leads: 'loopback' (this device), 'local' (this network),
 * 'public', or '' for an address that cannot be read. Follows the table in
 * https://wicg.github.io/local-network-access/
 */
export function addressSpace(url) {
  const parsed = parse(url);
  if (!parsed || !/^https?:$/.test(parsed.protocol)) return '';
  const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
  if (host === 'localhost' || host.endsWith('.localhost')) return 'loopback';
  if (host.endsWith('.local')) return 'local';
  if (host.startsWith('[')) {
    if (host === '[::1]') return 'loopback';
    return /^\[(f[cd][0-9a-f]{2}|fe[89a-f][0-9a-f]):/.test(host) ? 'local' : 'public';
  }
  // The URL parser has already turned every way to write an IPv4 address into this one.
  const [a, b] = /^\d+\.\d+\.\d+\.\d+$/.test(host) ? host.split('.').map(Number) : [];
  if (a === 127) return 'loopback';
  const local = a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
    || (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127);
  return local ? 'local' : 'public';
}

/** The address as typed, where only the number of a computer is enough: "192.168.1.5" is http://192.168.1.5:21000. */
export function completeAddress(text) {
  const typed = String(text || '').trim().replace(/\/+$/, '');
  const [, host, port] = /^(localhost|\d{1,3}(?:\.\d{1,3}){3})(:\d+)?$/i.exec(typed) || [];
  return host ? `http://${host}${port || ':21000'}` : typed;
}

const RANK = { public: 0, local: 1, loopback: 2 };

/** Whether the browser may ask first: only for a step inwards, as from a site to this device. */
export const crossesInwards = (pageUrl, url) =>
  RANK[addressSpace(url)] > (RANK[addressSpace(pageUrl)] ?? 0);

/** { targetAddressSpace } for a request, or {} where it is not needed or not known. */
export function spaceOption(url, RequestClass = globalThis.Request) {
  const targetAddressSpace = addressSpace(url);
  if (targetAddressSpace !== 'loopback' && targetAddressSpace !== 'local') return {};
  try {
    // A browser that knows the option but not this value would refuse the request.
    new RequestClass('http://localhost/', { targetAddressSpace });
    return { targetAddressSpace };
  } catch {
    return {};
  }
}

/** The PermissionStatus for an address, or null when the browser cannot tell. */
export async function permissionStatus(url, permissions = globalThis.navigator?.permissions) {
  const space = addressSpace(url);
  if (!permissions || (space !== 'loopback' && space !== 'local')) return null;
  // Chrome 142 to 144 has one permission for both.
  for (const name of [`${space}-network`, 'local-network-access']) {
    try {
      return await permissions.query({ name });
    } catch { /* An unknown name: try the older one. */ }
  }
  return null;
}

/** `code`: 'address' (not a server address), 'ask' (waits for the connect button), 'denied', 'timeout' or 'network'. */
export class PsError extends Error {
  constructor(code, url, cause) {
    super(cause?.message || code);
    this.name = 'PsError';
    this.code = code;
    this.url = url;
  }
}

/**
 * fetch for a private server: { ok, status, statusText, text }, or a PsError.
 *
 * `ask` says the visitor started this. Without it a request that would bring up
 * the browser's question is not sent. `onPrompt` runs just before the question.
 */
export async function psFetch(url, options = {}, { timeoutMs = 8000, ask = false, onPrompt } = {}, env = globalThis) {
  // fetch would take "localhost21000" for a page of this very site.
  if (!addressSpace(url)) throw new PsError('address', url);
  const status = crossesInwards(env.location?.href, url) ? await permissionStatus(url, env.navigator?.permissions) : null;
  if (status?.state === 'denied') throw new PsError('denied', url);
  const asking = status?.state === 'prompt';
  if (asking && !ask) throw new PsError('ask', url);

  const controller = new AbortController();
  let timer;
  const limit = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => controller.abort(), ms);
  };
  // Once answered, the server has its usual time.
  const answered = () => limit(timeoutMs);
  limit(asking ? PROMPT_MS : timeoutMs);
  if (asking) {
    onPrompt?.();
    status.addEventListener?.('change', answered);
  }
  try {
    const res = await env.fetch(url, { ...options, ...spaceOption(url, env.Request), signal: controller.signal });
    return { ok: res.ok, status: res.status, statusText: res.statusText, text: await res.text() };
  } catch (error) {
    if (controller.signal.aborted) throw new PsError('timeout', url, error);
    const after = status && await permissionStatus(url, env.navigator?.permissions);
    throw new PsError(after?.state === 'denied' ? 'denied' : 'network', url, error);
  } finally {
    clearTimeout(timer);
    status?.removeEventListener?.('change', answered);
  }
}

/** What matters about the browser when a request fails. */
export function readBrowser(navigator = globalThis.navigator) {
  const agent = navigator?.userAgent || '';
  // An iPad says it is a Mac, but no Mac has a touch screen.
  const ios = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
  return { ios, mobile: ios || /Android|Mobile/.test(agent), brave: !!navigator?.brave };
}

/**
 * Why a request failed, as i18n keys: { certain, reasons }. The browser only says
 * "Failed to fetch", so most of it is a list of what it may be.
 */
export function failureReasons({ code, url, pageUrl, browser }) {
  if (code === 'ask') return { certain: true, reasons: ['psAsk'] };
  if (code === 'denied') return { certain: true, reasons: ['psDenied'] };
  const space = addressSpace(url);
  if (!space) return { certain: true, reasons: ['psBadAddress'] };
  const mixed = parse(pageUrl)?.protocol === 'https:' && parse(url).protocol === 'http:';
  if (mixed && space === 'public') return { certain: true, reasons: ['psPublicHttp'] };
  const reasons = [];
  if (mixed && browser.ios) reasons.push('psIos');
  else if (mixed && space === 'local') reasons.push('fireflyMixedContentHint');
  if (browser.brave && space === 'loopback') reasons.push('psBrave');
  if (browser.mobile && space === 'loopback') reasons.push('psPhoneLocalhost');
  reasons.push(code === 'timeout' ? 'psNoAnswer' : 'psClosedOrCors');
  return { certain: false, reasons };
}
