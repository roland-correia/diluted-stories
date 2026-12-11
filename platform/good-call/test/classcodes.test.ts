// Class codes, end to end: many schools, classes and teachers, each code taking pupils
// to its own class only; teachers making new codes in the middle of a lesson; and the
// pupils who joined with an old code keeping everything (their place, their sign-in,
// their answers). Over real HTTP, as a school's devices would use it.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Agent, createServer, request, type Server } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { listener } from '../server/src/http.ts';
import { MemoryStore, newClassCode } from '../server/src/store.ts';
import { loadStore, saveStore } from '../server/src/persist.ts';
import { content, setup } from './helpers.ts';

async function serve(server: Server): Promise<string> {
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no port');
  return `http://127.0.0.1:${address.port}`;
}

/** A client over real HTTP, as from a school's devices behind its one address. */
function client(base: string, agent: Agent) {
  return (method: string, path: string, opts: { body?: unknown; token?: string; ip?: string } = {}) =>
    new Promise<{ status: number; data: any }>((done, fail) => {
      const text = opts.body === undefined ? '' : JSON.stringify(opts.body);
      const headers: Record<string, string> = { 'x-forwarded-for': opts.ip ?? '198.51.100.1' };
      if (text) {
        headers['content-type'] = 'application/json';
        headers['content-length'] = String(Buffer.byteLength(text));
      }
      if (opts.token) headers.authorization = `Bearer ${opts.token}`;
      const req = request(base + path, { method, headers, agent }, (res) => {
        let reply = '';
        res.setEncoding('utf8');
        res.on('data', (d) => (reply += d));
        res.on('end', () => done({ status: res.statusCode ?? 0, data: reply ? JSON.parse(reply) : null }));
      });
      req.on('error', fail);
      req.end(text);
    });
}

/** How pupils actually type a code: any case, with spaces or a dash, or as given. */
const typed = (code: string, i: number) => [code, code.toLowerCase(), `${code.slice(0, 3)} ${code.slice(3)}`, `${code.slice(0, 3)}-${code.slice(3)}`, ` ${code} `][i % 5];

test('many schools and classes at once: every code takes its pupils to its own class, and only there', async () => {
  const ctx = setup();
  const server = createServer(listener(ctx.router, { trustProxy: true }));
  const base = await serve(server);
  const agent = new Agent({ keepAlive: true, maxSockets: 32 });
  const call = client(base, agent);
  try {
    // Three schools, each with an admin, two teachers and two classes per teacher.
    const schools = [];
    for (let s = 0; s < 3; s++) {
      const reg = await call('POST', '/v1/schools', {
        body: { schoolName: `School ${s}`, type: 'school', ageBand: '13+', name: `Head ${s}`, email: `head${s}@school${s}.example`, password: 'correct horse battery' },
        ip: `203.0.113.${s + 1}`,
      });
      assert.equal(reg.status, 201, JSON.stringify(reg.data));
      const orgId = reg.data.orgId as string;
      const classes: { id: string; code: string; teacherId: string; orgId: string; ip: string }[] = [];
      for (let t = 0; t < 2; t++) {
        const teacher = ctx.store.createUser({ displayName: `Teacher ${s}${t}`, ageBand: 'adult', authProvider: 'dev' });
        ctx.store.addMember(teacher.id, orgId, 'teacher');
        for (let c = 0; c < 2; c++) {
          const made = await call('POST', '/v1/classes', { body: { orgId, name: `Class ${s}${t}${c}` }, token: ctx.tokens.sign(teacher.id, 'user'), ip: `203.0.113.${s + 1}` });
          assert.equal(made.status, 201, JSON.stringify(made.data));
          classes.push({ id: made.data.class.id, code: made.data.class.code, teacherId: teacher.id, orgId, ip: `203.0.113.${s + 1}` });
        }
      }
      schools.push({ orgId, classes });
    }
    const allClasses = schools.flatMap((s) => s.classes);
    assert.equal(new Set(allClasses.map((c) => c.code)).size, allClasses.length, 'every class has its own code');
    for (const c of allClasses) assert.match(c.code, /^[A-HJ-KM-NP-Z2-9]{6}$/, 'six letters and digits, none easily confused');

    // Every class's pupils join at the same moment, from their school's one address,
    // typing the code every way pupils do.
    const PER_CLASS = 25;
    const joined = await Promise.all(
      allClasses.flatMap((cls) =>
        Array.from({ length: PER_CLASS }, async (_, i) => {
          const res = await call('POST', '/v1/auth/class-code', { body: { code: typed(cls.code, i), displayName: `Pupil ${i}`, ageBand: '13to15' }, ip: cls.ip });
          assert.equal(res.status, 201, `${typed(cls.code, i)}: ${JSON.stringify(res.data)}`);
          return { cls, userId: res.data.userId as string, token: res.data.token as string };
        }),
      ),
    );

    // Each pupil is in exactly the class whose code they typed, in that class's school.
    for (const p of joined) {
      const me = await call('GET', '/v1/me', { token: p.token, ip: p.cls.ip });
      assert.deepEqual(me.data.classes.map((c: any) => c.id), [p.cls.id]);
      assert.deepEqual(me.data.memberships.map((m: any) => [m.orgId, m.role]), [[p.cls.orgId, 'student']]);
    }
    for (const cls of allClasses) {
      const detail = await call('GET', `/v1/classes/${cls.id}`, { token: ctx.tokens.sign(cls.teacherId, 'user'), ip: cls.ip });
      assert.equal(detail.status, 200);
      assert.equal(detail.data.students.length, PER_CLASS, 'every pupil in the right class, none in another');
    }

    // A teacher can't see another teacher's class, even in the same school.
    const [a, b] = schools[0].classes.filter((c, i, list) => list.findIndex((x) => x.teacherId === c.teacherId) === i);
    assert.equal((await call('GET', `/v1/classes/${b.id}`, { token: ctx.tokens.sign(a.teacherId, 'user'), ip: a.ip })).status, 403);

    // A code one letter out, or of the wrong length, matches nothing.
    const one = allClasses[0].code;
    const near = one.slice(0, 5) + (one[5] === 'A' ? 'B' : 'A');
    if (!allClasses.some((c) => c.code === near)) assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: near, displayName: 'X Y', ageBand: '13to15' }, ip: '192.0.2.9' })).status, 404);
    assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: one.slice(0, 5), displayName: 'X Y', ageBand: '13to15' }, ip: '192.0.2.9' })).status, 404);
  } finally {
    agent.destroy();
    server.close();
  }
});

test('a new code mid-lesson: pupils who joined with the old code keep their place, sign-in and answers', async () => {
  const ctx = setup();
  const server = createServer(listener(ctx.router, { trustProxy: true }));
  const base = await serve(server);
  const agent = new Agent({ keepAlive: true, maxSockets: 32 });
  const call = client(base, agent);
  const teacherToken = ctx.tokens.sign(ctx.teacher.id, 'user');
  const scenarioIds = content.courses[0].modules[0].scenarios;
  const answer = (token: string, scenarioId: string) =>
    call('POST', '/v1/attempts', { token, body: { id: randomUUID(), scenarioId, optionIndex: content.scenarios[scenarioId].options[0].index } });
  try {
    const firstCode = ctx.cls.code;
    const before = ctx.store.studentsOf(ctx.cls.id).length;

    // Thirty pupils join with the first code and answer a question each.
    const early = await Promise.all(
      Array.from({ length: 30 }, async (_, i) => {
        const res = await call('POST', '/v1/auth/class-code', { body: { code: typed(firstCode, i), displayName: `Early ${i}`, ageBand: '13to15' } });
        assert.equal(res.status, 201);
        assert.equal((await answer(res.data.token, scenarioIds[0])).status, 201);
        return res.data as { userId: string; token: string; refreshToken: string };
      }),
    );

    // The teacher makes a new code while ten more are joining with the old one. Each of
    // those either got in first or is told the code has changed; none half-joins.
    const [racing, rotated] = await Promise.all([
      Promise.all(Array.from({ length: 10 }, (_, i) => call('POST', '/v1/auth/class-code', { body: { code: firstCode, displayName: `Racing ${i}`, ageBand: '13to15' } }))),
      call('POST', `/v1/classes/${ctx.cls.id}/codes`, { token: teacherToken }),
    ]);
    assert.equal(rotated.status, 200);
    const secondCode = rotated.data.code as string;
    assert.notEqual(secondCode, firstCode);
    for (const r of racing) assert.ok(r.status === 201 || (r.status === 410 && r.data.error === 'class_code_changed'), JSON.stringify(r));
    const racedIn = racing.filter((r) => r.status === 201).map((r) => r.data.userId as string);

    // Everyone who joined before is still in the class, still signed in, and can carry on.
    const inClass = new Set(ctx.store.studentsOf(ctx.cls.id));
    for (const p of early) {
      assert.ok(inClass.has(p.userId), 'still in the class');
      const me = await call('GET', '/v1/me', { token: p.token });
      assert.equal(me.status, 200);
      assert.deepEqual(me.data.classes.map((c: any) => c.id), [ctx.cls.id]);
      assert.equal((await call('GET', '/v1/catalogue', { token: p.token })).status, 200, 'their courses still load');
      assert.equal((await answer(p.token, scenarioIds[1])).status, 201, 'they can keep answering');
      const renewed = await call('POST', '/v1/auth/refresh', { body: { refreshToken: p.refreshToken } });
      assert.equal(renewed.status, 200, 'their sign-in renews as usual');
      assert.equal(ctx.store.attemptsOf(p.userId).length, 2, 'their earlier answer is kept');
    }

    // The old code now says it has changed, however it's typed. The new code works, for the same class.
    for (let i = 0; i < 5; i++) {
      const old = await call('POST', '/v1/auth/class-code', { body: { code: typed(firstCode, i), displayName: 'Late L', ageBand: '13to15' } });
      assert.equal(old.status, 410);
      assert.equal(old.data.error, 'class_code_changed');
    }
    const late = await Promise.all(
      Array.from({ length: 10 }, (_, i) => call('POST', '/v1/auth/class-code', { body: { code: typed(secondCode, i), displayName: `Late ${i}`, ageBand: '13to15' } })),
    );
    for (const r of late) assert.equal(r.status, 201);
    for (const r of late) assert.deepEqual(ctx.store.classesOf(r.data.userId).map((c) => c.id), [ctx.cls.id]);

    // The teacher sees every pupil: the first ones, those who raced in, and the late ones.
    const detail = await call('GET', `/v1/classes/${ctx.cls.id}`, { token: teacherToken });
    assert.equal(detail.data.students.length, before + early.length + racedIn.length + late.length);
    assert.equal(detail.data.class.code, secondCode);

    // A whole class trying the old code from the school's one address doesn't lock the
    // school out: those aren't wrong guesses, so the right code still works afterwards.
    for (let i = 0; i < 40; i++) assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: firstCode, displayName: 'Old O', ageBand: '13to15' }, ip: '198.51.100.77' })).status, 410);
    assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: secondCode, displayName: 'After A', ageBand: '13to15' }, ip: '198.51.100.77' })).status, 201);

    // A third code: both earlier codes are retired, and still nobody is moved.
    const third = (await call('POST', `/v1/classes/${ctx.cls.id}/codes`, { token: teacherToken })).data.code as string;
    for (const old of [firstCode, secondCode]) assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: old, displayName: 'X Y', ageBand: '13to15' } })).status, 410);
    assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: third, displayName: 'Third T', ageBand: '13to15' } })).status, 201);
    for (const p of early) assert.deepEqual(ctx.store.classesOf(p.userId).map((c) => c.id), [ctx.cls.id]);

    // Every change is in the school's activity.
    assert.equal(ctx.store.auditOf(ctx.org.id).filter((e) => e.action === 'class-code-changed').length, 2);
  } finally {
    agent.destroy();
    server.close();
  }
});

test('only the class teacher or a school admin can make a new code', async () => {
  const { call, store, cls, org, admin, teacher, pupils } = setup();
  const otherTeacher = store.createUser({ displayName: 'Other T', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(otherTeacher.id, org.id, 'teacher');
  const elsewhere = store.createOrg('Elsewhere', 'school');
  const otherAdmin = store.createUser({ displayName: 'Other A', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(otherAdmin.id, elsewhere.id, 'admin');
  const code = cls.code;

  for (const who of [otherTeacher.id, otherAdmin.id, pupils[0].id]) {
    assert.equal((await call('POST', `/v1/classes/${cls.id}/codes`, { as: who })).status, 403);
  }
  assert.equal((await call('POST', `/v1/classes/${cls.id}/codes`)).status, 401, 'not signed in');
  assert.equal(store.classes.get(cls.id)!.code, code, 'unchanged by anyone without the right');

  assert.equal((await call('POST', `/v1/classes/${cls.id}/codes`, { as: teacher.id })).status, 200);
  assert.equal((await call('POST', `/v1/classes/${cls.id}/codes`, { as: admin.id })).status, 200);
  assert.equal((await call('POST', `/v1/classes/${randomUUID()}/codes`, { as: admin.id })).status, 404);
});

test('a new code, and the retired ones, survive a restart', async () => {
  const { call, store, cls, teacher, pupils } = setup();
  const oldCode = cls.code;
  const newCode = (await call('POST', `/v1/classes/${cls.id}/codes`, { as: teacher.id })).body as any;
  const dir = mkdtempSync(join(tmpdir(), 'gc-codes-'));
  try {
    const file = join(dir, 'store.json');
    saveStore(store, file);
    const again = new MemoryStore();
    loadStore(again, file);
    assert.equal(again.classByCode(newCode.code)?.id, cls.id);
    assert.equal(again.classByCode(oldCode), undefined);
    assert.equal(again.classByRetiredCode(oldCode)?.id, cls.id);
    for (const p of pupils) assert.deepEqual(again.classesOf(p.id).map((c) => c.id), [cls.id]);

    // A file saved before codes were kept aside still loads.
    const older = { ...store.snapshot() } as any;
    delete older.retiredCodes;
    const fromOlder = new MemoryStore();
    fromOlder.restore(older);
    assert.equal(fromOlder.classByCode(newCode.code)?.id, cls.id);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('codes never repeat: not between classes, and never a retired one', () => {
  const store = new MemoryStore();
  const org = store.createOrg('Big', 'school');
  const teacher = store.createUser({ displayName: 'T', ageBand: 'adult', authProvider: 'dev' });
  const classes = Array.from({ length: 2000 }, (_, i) => store.createClass(org.id, teacher.id, `Class ${i}`));
  const retired = new Set<string>();
  for (const cls of classes.slice(0, 500)) {
    for (let n = 0; n < 3; n++) {
      retired.add(cls.code);
      store.changeClassCode(cls.id);
    }
  }
  const live = classes.map((c) => c.code);
  assert.equal(new Set(live).size, live.length, 'every live code is different');
  for (const code of live) assert.ok(!retired.has(code), 'no class is given a retired code');
  for (const code of retired) assert.equal(store.classByCode(code), undefined);
  for (const cls of classes) assert.equal(store.classByCode(cls.code.toLowerCase())?.id, cls.id);

  // A deleted class's code is kept aside too, and matches nothing.
  const gone = classes[1999];
  store.deleteClass(gone.id);
  assert.equal(store.classByCode(gone.code), undefined);
  assert.equal(store.classByRetiredCode(gone.code), undefined, 'not "changed": the class has gone');
  assert.ok(store.retiredCodes.has(gone.code));
  assert.match(newClassCode(), /^[A-HJ-KM-NP-Z2-9]{6}$/);
});
