// The store keeps lookups by person and by class. Here they are checked against a
// plain scan of everything, after many joins, answers and deletions in a random order,
// and again after a save and restore.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { MemoryStore } from '../server/src/store.ts';

/** A small seeded random number generator, so a failure can be repeated. */
function random(seed: number) {
  return () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
}

function checkAgainstScans(store: MemoryStore) {
  for (const user of store.users.values()) {
    const memberships = store.memberships.filter((m) => m.userId === user.id);
    assert.deepEqual(store.membershipsOf(user.id).sort((a, b) => a.orgId.localeCompare(b.orgId)), memberships.sort((a, b) => a.orgId.localeCompare(b.orgId)));
    for (const m of memberships) assert.equal(store.membership(user.id, m.orgId), m);

    const classIds = store.classMembers.filter((m) => m.userId === user.id).map((m) => m.classId).sort();
    assert.deepEqual(store.classesOf(user.id).map((c) => c.id).sort(), classIds);

    const attempts = [...store.attempts.values()].filter((a) => a.userId === user.id);
    assert.deepEqual(store.attemptsOf(user.id).map((a) => a.id).sort(), attempts.map((a) => a.id).sort());
    const first = new Map(attempts.filter((a) => a.isFirst).map((a) => [a.scenarioId, a.id]));
    assert.deepEqual(new Map([...store.firstAnswers(user.id)].map(([k, a]) => [k, a.id])), first);
    // Exactly one first answer per scenario answered.
    assert.equal(first.size, new Set(attempts.map((a) => a.scenarioId)).size);
  }
  for (const cls of store.classes.values()) {
    const ids = store.classMembers.filter((m) => m.classId === cls.id).map((m) => m.userId).sort();
    assert.deepEqual(store.studentsOf(cls.id).sort(), ids);
  }
  // Nothing left behind for people or classes that are gone.
  for (const a of store.attempts.values()) assert.ok(store.users.has(a.userId), 'no answers from deleted people');
  for (const m of store.classMembers) assert.ok(store.users.has(m.userId) && store.classes.has(m.classId), 'no members of deleted classes');
  for (const m of store.memberships) assert.ok(store.users.has(m.userId), 'no memberships of deleted people');
  // Each school's activity, in order.
  for (const org of [...store.orgs.keys(), 'no-such-school']) {
    assert.deepEqual(store.auditOf(org), store.audit.filter((e) => e.orgId === org));
  }
}

test('lookups by person and class always match a full scan', () => {
  const next = random(7);
  const pick = <T,>(list: T[]) => list[Math.floor(next() * list.length)];
  const store = new MemoryStore();
  const orgs = [store.createOrg('North', 'school'), store.createOrg('South', 'school')];
  const teacher = store.createUser({ displayName: 'T', ageBand: 'adult', authProvider: 'email' });
  store.addMember(teacher.id, orgs[0].id, 'teacher');
  store.addMember(teacher.id, orgs[1].id, 'admin');
  const scenarios = Array.from({ length: 12 }, (_, i) => `course/s${i}`);

  for (let step = 0; step < 3000; step++) {
    const roll = next();
    const classes = [...store.classes.values()];
    const pupils = [...store.users.values()].filter((u) => u.id !== teacher.id);
    if (next() < 0.2) store.log(teacher.id, pick(orgs).id, 'something', `step ${step}`);
    if (roll < 0.05 || !classes.length) {
      store.createClass(pick(orgs).id, teacher.id, `Class ${step}`);
    } else if (roll < 0.3) {
      const cls = pick(classes);
      const pupil = store.createUser({ displayName: `P${step}`, ageBand: '13to15', authProvider: 'class-code' });
      store.addMember(pupil.id, cls.orgId, 'student');
      store.joinClass(cls.id, pupil.id);
      if (next() < 0.1) store.joinClass(cls.id, pupil.id); // joining twice changes nothing
    } else if (roll < 0.85 && pupils.length) {
      const pupil = pick(pupils);
      const id = randomUUID();
      store.recordAttempt({ id, userId: pupil.id, scenarioId: pick(scenarios), optionIndex: 0, call: 'best', msToAnswer: 1000, contentVersion: 'v' });
      if (next() < 0.2) assert.equal(store.recordAttempt({ id, userId: pupil.id, scenarioId: 'other', optionIndex: 1, call: 'risky', msToAnswer: 1, contentVersion: 'v' }).duplicate, true);
    } else if (roll < 0.93 && pupils.length) {
      store.deleteUser(pick(pupils).id);
    } else if (roll < 0.97 && classes.length) {
      store.deleteClass(pick(classes).id);
    } else if (pupils.length) {
      // Moving a pupil to another school replaces the membership there.
      const pupil = pick(pupils);
      store.addMember(pupil.id, pick(orgs).id, 'student');
    }
    if (step % 250 === 0) checkAgainstScans(store);
  }
  checkAgainstScans(store);
  assert.ok(store.attempts.size > 100 && store.users.size > 50, `the run left plenty to check: ${store.attempts.size} answers, ${store.users.size} people`);

  const copy = new MemoryStore();
  copy.restore(JSON.parse(JSON.stringify(store.snapshot())));
  checkAgainstScans(copy);
  for (const user of store.users.values()) assert.deepEqual([...copy.firstAnswers(user.id).keys()].sort(), [...store.firstAnswers(user.id).keys()].sort());

  store.deleteOrg(orgs[0].id);
  checkAgainstScans(store);
  assert.equal([...store.classes.values()].some((c) => c.orgId === orgs[0].id), false);
});

test('a replaced refresh token works for a minute, then stops', () => {
  let now = Date.parse('2026-12-10T09:00:00Z');
  const store = new MemoryStore(() => new Date(now));
  const user = store.createUser({ displayName: 'P', ageBand: '13to15', authProvider: 'class-code' });
  const first = store.issueRefreshToken(user.id);
  const a = store.rotateRefreshToken(first)!;
  const b = store.rotateRefreshToken(first)!;
  assert.ok(a && b && a.token !== b.token, 'two renewals at once both work, each with its own new token');
  now += 59_000;
  assert.ok(store.rotateRefreshToken(first), 'still within the minute');
  now += 2_000;
  assert.equal(store.rotateRefreshToken(first), undefined, 'a minute after it was first replaced');
  assert.ok(store.rotateRefreshToken(a.token), 'the new ones carry on');
  store.revokeAllRefreshTokens(user.id);
  assert.equal(store.rotateRefreshToken(b.token), undefined, 'signing out everywhere stops them all');
});
