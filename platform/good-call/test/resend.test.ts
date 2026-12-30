import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FIRST_WAIT, LONGEST_WAIT, Resender } from '../client/src/resend.ts';

function setUp(random = 0.5) {
  const state = { waiting: 0, online: false, flushes: 0, timers: [] as { run: () => void; ms: number }[] };
  const client = {
    pending: async () => Array(state.waiting).fill(0),
    flush: async () => {
      state.flushes += 1;
      const sent = state.online ? state.waiting : 0;
      if (state.online) state.waiting = 0;
      return { sent, waiting: state.waiting };
    },
  };
  const clock = {
    set: (run: () => void, ms: number) => {
      const timer = { run, ms };
      state.timers.push(timer);
      return timer;
    },
    clear: (timer: unknown) => void (state.timers = state.timers.filter((t) => t !== timer)),
    random: () => random,
  };
  const tick = async () => {
    const timer = state.timers.shift();
    timer?.run();
    await new Promise((r) => setImmediate(r));
    return timer?.ms;
  };
  return { state, resender: new Resender(client, clock), tick };
}

test('an answer made offline is sent once the connection is back, with nothing else done', async () => {
  const { state, resender, tick } = setUp();
  state.waiting = 1;
  await resender.start();
  assert.equal(state.waiting, 1);
  state.online = true;
  await tick();
  assert.equal(state.waiting, 0);
});

test('with nothing waiting the server is never asked', async () => {
  const { state, resender, tick } = setUp();
  await resender.start();
  for (let i = 0; i < 10; i += 1) await tick();
  assert.equal(state.flushes, 0);
});

test('each failure doubles the wait, up to five minutes, and success brings it back', async () => {
  const { state, resender, tick } = setUp();
  state.waiting = 2;
  await resender.start();
  const waits = [];
  for (let i = 0; i < 6; i += 1) waits.push(await tick());
  assert.deepEqual(waits, [40_000, 80_000, 160_000, LONGEST_WAIT, LONGEST_WAIT, LONGEST_WAIT]);
  state.online = true;
  await tick();
  assert.equal(await tick(), FIRST_WAIT);
});

test('phones spread out, and only one timer ever runs', async () => {
  assert.equal(await (async (s) => (await s.resender.start(), s.state.timers[0].ms))(setUp(0)), FIRST_WAIT * 0.75);
  assert.equal(await (async (s) => (await s.resender.start(), s.state.timers[0].ms))(setUp(1)), FIRST_WAIT * 1.25);
  const { state, resender } = setUp();
  await Promise.all([resender.start(), resender.start(), resender.start()]);
  assert.equal(state.timers.length, 1);
  resender.stop();
  assert.equal(state.timers.length, 0);
});

test('leaving the app while a try is under way starts nothing afterwards', async () => {
  const { state, resender } = setUp();
  state.waiting = 1;
  const trying = resender.start();
  resender.stop();
  await trying;
  assert.equal(state.timers.length, 0);
});
