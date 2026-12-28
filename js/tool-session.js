// The connection that lets GaCy GO use the custom battle. The server ends it
// after `lease_seconds`, so it is renewed for as long as the page is open.

// Often enough to bring it back soon after another tab closed and ended it.
const RENEW_MS = 60000;
const RETRY_MS = 5000;

/**
 * post(base): opens or renews, resolves with the server's answer.
 * end(base): tells the server the visitor left; must work while the page closes.
 * onChange(status): 'on', 'off' or 'unsupported' (an older server).
 */
export function createToolSession({ post, end, onChange = () => {}, now = Date.now, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let base = '';
  let status = 'off';
  let wanted = false;
  let expires = 0;
  let timer = null;
  let request = 0;

  const show = (next) => {
    if (next === status) return;
    status = next;
    onChange(status);
  };
  const schedule = (ms) => {
    clearTimer(timer);
    timer = setTimer(renew, ms);
  };

  async function renew() {
    if (!wanted) return;
    const current = ++request;
    const target = base;
    try {
      const { lease_seconds: seconds } = await post(target);
      if (current !== request) return;
      const lease = Number(seconds) * 1000;
      if (!(lease > 0)) throw new Error('no lease');
      expires = now() + lease;
      schedule(Math.min(lease / 3, RENEW_MS));
      show('on');
    } catch (error) {
      if (current !== request) return;
      console.warn('Tool session unavailable:', error.message);
      if (/^HTTP 40[45]\b/.test(error.message)) {
        clearTimer(timer);
        show('unsupported');
        return;
      }
      // One missed renewal does not end it: the server counts to the end.
      schedule(RETRY_MS);
      show(now() < expires ? 'on' : 'off');
    }
  }

  function close() {
    clearTimer(timer);
    request += 1;
    if (base && status !== 'unsupported') end(base);
    base = '';
    wanted = false;
    expires = 0;
    show('off');
  }

  return {
    /** The server answers. Does nothing when the session is already open there. */
    open(address) {
      if (wanted && base === address) return undefined;
      if (base && base !== address) close();
      base = address;
      wanted = true;
      return renew();
    },
    /** The server did not answer. It is not told anything: it may only be busy. */
    lost() {
      clearTimer(timer);
      request += 1;
      wanted = false;
      show('off');
    },
    /** The visitor left this server. */
    close,
    renew,
    get status() { return status; }
  };
}
