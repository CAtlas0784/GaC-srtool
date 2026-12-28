const test = require('node:test');
const assert = require('node:assert/strict');

async function setup(answer = () => ({ lease_seconds: 30 })) {
  const { createToolSession } = await import('../js/tool-session.js');
  const log = [];
  const clock = { time: 0, timer: null };
  const session = createToolSession({
    post: async (base) => { log.push(`post ${base}`); return answer(log.length); },
    end: (base) => log.push(`end ${base}`),
    now: () => clock.time,
    setTimer: (run, ms) => { clock.timer = { run, ms }; return clock.timer; },
    clearTimer: (timer) => { if (timer && timer === clock.timer) clock.timer = null; }
  });
  return { session, log, clock };
}

test('the custom battle connection is renewed well before it ends', async () => {
  const { session, log, clock } = await setup();
  await session.open('a');
  assert.equal(session.status, 'on');
  assert.equal(clock.timer.ms, 10000);
  session.open('a');
  assert.deepEqual(log, ['post a']);
  const long = await setup(() => ({ lease_seconds: 14400 }));
  await long.session.open('a');
  assert.equal(long.clock.timer.ms, 60000);
});

test('a missed renewal is tried again', async () => {
  const { session, clock } = await setup((n) => { if (n === 2 || n === 3) throw new Error('timeout'); return { lease_seconds: 30 }; });
  await session.open('a');
  clock.time = 10000;
  await clock.timer.run();
  assert.equal(session.status, 'on');
  clock.time = 31000;
  await clock.timer.run();
  assert.equal(session.status, 'off');
  await clock.timer.run();
  assert.equal(session.status, 'on');
});

test('a server that does not answer is not told to end the custom battle', async () => {
  const { session, log, clock } = await setup();
  await session.open('a');
  session.lost();
  assert.equal(session.status, 'off');
  assert.equal(clock.timer, null);
  await session.open('a');
  assert.deepEqual(log, ['post a', 'post a']);
  session.lost();
  session.close();
  assert.equal(log.at(-1), 'end a');
});

test('leaving a server ends the custom battle there, once', async () => {
  const { session, log } = await setup();
  await session.open('a');
  await session.open('b');
  session.close();
  session.close();
  assert.deepEqual(log, ['post a', 'end a', 'post b', 'end b']);
  await session.renew();
  assert.equal(log.length, 4);
});

test('an answer that arrives after leaving changes nothing', async () => {
  const { session, clock } = await setup();
  const opening = session.open('a');
  session.close();
  await opening;
  assert.equal(session.status, 'off');
  assert.equal(clock.timer, null);
});

test('an older server is left alone', async () => {
  const { session, log, clock } = await setup(() => { throw new Error('HTTP 404: Not Found'); });
  await session.open('a');
  assert.equal(session.status, 'unsupported');
  assert.equal(clock.timer, null);
  session.close();
  assert.deepEqual(log, ['post a']);
});
