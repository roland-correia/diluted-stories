// Runs db/migrations in PGlite (Postgres compiled to WebAssembly, in this process)
// and checks the row-level security as the API would meet it: every query runs as
// the app_api role, with the signed-in user set the way the API sets it.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';

const migrations = resolve(import.meta.dirname, '../db/migrations');
const HASH = 'scrypt$65536$8$2$c2FsdA$a2V5';

async function database() {
  const db = await PGlite.create({ extensions: { pgcrypto } });
  for (const file of readdirSync(migrations).filter((f) => f.endsWith('.sql')).sort()) {
    await db.exec(readFileSync(resolve(migrations, file), 'utf8'));
  }
  /** Runs one query as the API, signed in as `user` (or no one). */
  const as = async <T = any>(user: string | null, sql: string, params: unknown[] = []) =>
    db.transaction(async (tx) => {
      await tx.query('set local role app_api');
      await tx.query("select set_config('app.user_id', $1, true)", [user ?? '']);
      return (await tx.query<T>(sql, params)).rows;
    });
  const fails = async (promise: Promise<unknown>, pattern: RegExp, message?: string) => assert.rejects(promise, (e: Error) => pattern.test(e.message), message);
  return { db, as, fails };
}

async function school(as: Awaited<ReturnType<typeof database>>['as'], name: string, email: string) {
  const [row] = await as(null, 'select * from register_school($1, $2, $3, $4, $5, $6)', [name, 'school', '13+', 'Head', email, HASH]);
  return row as { user_id: string; org_id: string };
}

test('the migrations apply, and a school registers before anyone is signed in', async () => {
  const { as, fails } = await database();
  const a = await school(as, 'Hillside', 'Head@Hillside.example ');
  assert.ok(a.user_id && a.org_id);

  const [found] = await as(null, 'select * from credential_for($1)', ['head@hillside.example']);
  assert.equal(found.user_id, a.user_id, 'emails are stored in lower case');
  assert.deepEqual(await as(null, 'select * from credential_for($1)', ['nobody@hillside.example']), []);
  await fails(school(as, 'Again', 'head@hillside.example'), /duplicate key/);

  // Nobody reads sign-ins or reset codes directly, not even their owner.
  await fails(as(a.user_id, 'select * from staff_credentials'), /permission denied/);
  await fails(as(a.user_id, 'select * from reset_codes'), /permission denied/);
  const [me] = await as(a.user_id, 'select display_name, age_band from users where id = $1', [a.user_id]);
  assert.deepEqual(me, { display_name: 'Head', age_band: 'adult' });
});

test('invitations: admins of the school only; each makes one account, while it is open', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');

  await as(a.user_id, 'insert into invites (org_id, code_hash, role, created_by) values ($1, $2, $3, $4)', [a.org_id, 'h1', 'teacher', a.user_id]);
  await fails(as(b.user_id, 'insert into invites (org_id, code_hash, role, created_by) values ($1, $2, $3, $4)', [a.org_id, 'h2', 'admin', b.user_id]), /row-level security/);
  assert.equal((await as(b.user_id, 'select * from invites')).length, 0, "another school's admin sees none");
  assert.equal((await as(a.user_id, 'select * from invites')).length, 1);

  const [{ accept_invite: teacher }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['h1', 'Teach', 'teach@hillside.example', HASH]);
  await fails(as(null, 'select accept_invite($1, $2, $3, $4)', ['h1', 'Again', 'again@hillside.example', HASH]), /unknown_invite/);
  const [m] = (await db.query<any>('select role, org_id from memberships where user_id = $1', [teacher])).rows;
  assert.deepEqual(m, { role: 'teacher', org_id: a.org_id });

  // A teacher can't see or make invitations.
  assert.equal((await as(teacher, 'select * from invites')).length, 0);
  await fails(as(teacher, 'insert into invites (org_id, code_hash, role, created_by) values ($1, $2, $3, $4)', [a.org_id, 'h3', 'admin', teacher]), /row-level security/);

  // Expired ones don't work.
  await db.query("insert into invites (org_id, code_hash, role, expires_at) values ($1, 'old', 'teacher', now() - interval '1 minute')", [a.org_id]);
  await fails(as(null, 'select accept_invite($1, $2, $3, $4)', ['old', 'Late', 'late@hillside.example', HASH]), /unknown_invite/);
});

test('password resets: an admin of the same school makes the code; it works once and signs out everywhere', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  await db.query("insert into invites (org_id, code_hash, role) values ($1, 'inv', 'teacher')", [a.org_id]);
  const [{ accept_invite: teacher }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['inv', 'Teach', 'teach@hillside.example', HASH]);
  await as(teacher, "insert into refresh_tokens (token_hash, user_id, expires_at) values ('rt', $1, now() + interval '1 day')", [teacher]);

  await fails(as(b.user_id, 'select create_reset_code($1, $2)', [teacher, 'reset']), /forbidden/);
  await fails(as(teacher, 'select create_reset_code($1, $2)', [a.user_id, 'reset']), /forbidden/, 'teachers cannot');
  await as(a.user_id, 'select create_reset_code($1, $2)', [teacher, 'reset']);

  const newHash = 'scrypt$65536$8$2$bmV3$bmV3';
  const [{ use_reset_code: who }] = await as(null, 'select use_reset_code($1, $2)', ['reset', newHash]);
  assert.equal(who, teacher);
  const [{ use_reset_code: again }] = await as(null, 'select use_reset_code($1, $2)', ['reset', newHash]);
  assert.equal(again, null, 'once only');
  const [{ password_hash }] = await as(null, 'select * from credential_for($1)', ['teach@hillside.example']);
  assert.equal(password_hash, newHash);
  assert.equal((await db.query('select * from refresh_tokens where user_id = $1', [teacher])).rows.length, 0);
});

test('the safeguarding lead: chosen by an admin, confirmed only by themselves, and the only one who sees flags', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  await db.query("insert into invites (org_id, code_hash, role) values ($1, 'inv', 'teacher')", [a.org_id]);
  const [{ accept_invite: lead }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['inv', 'Lead', 'lead@hillside.example', HASH]);

  await fails(as(lead, 'select choose_dsl($1, $2)', [a.org_id, lead]), /forbidden/, 'teachers cannot choose');
  await as(a.user_id, 'select choose_dsl($1, $2)', [a.org_id, lead]);
  await fails(as(a.user_id, 'update org_settings set coach_enabled = true where org_id = $1', [a.org_id]), /coach_needs_dsl/);
  await fails(as(a.user_id, 'update org_settings set dsl_user_id = $2 where org_id = $1', [a.org_id, a.user_id]), /permission denied/, 'only through choose_dsl');
  await fails(as(a.user_id, 'select confirm_dsl($1)', [a.org_id]), /forbidden/, 'only the lead confirms');
  await as(lead, 'select confirm_dsl($1)', [a.org_id]);
  await as(a.user_id, 'update org_settings set coach_enabled = true where org_id = $1', [a.org_id]);

  await db.query("insert into safeguarding_flags (org_id, category) values ($1, 'harm')", [a.org_id]);
  assert.equal((await as(lead, 'select * from safeguarding_flags')).length, 1);
  assert.equal((await as(a.user_id, 'select * from safeguarding_flags')).length, 0, 'the admin is not the lead');

  // Pupils and staff can't make themselves the lead.
  await fails(as(lead, 'update memberships set is_dsl = true where user_id = $1', [a.user_id]), /permission denied/);

  // When the lead's account goes, so does the lead, and the coach switches off.
  await db.query('delete from users where id = $1', [lead]);
  const [settings] = (await db.query<any>('select dsl_user_id, dsl_confirmed_at, coach_enabled from org_settings where org_id = $1', [a.org_id])).rows;
  assert.deepEqual(settings, { dsl_user_id: null, dsl_confirmed_at: null, coach_enabled: false });
});

test('pupils and staff only see the people they should', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  await db.query("insert into invites (org_id, code_hash, role) values ($1, 'inv', 'teacher')", [a.org_id]);
  const [{ accept_invite: teacher }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['inv', 'Teach', 'teach@hillside.example', HASH]);
  const [cls] = await as(teacher, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', 'ABC234') returning id", [a.org_id, teacher]);
  const [{ join_class: pupil }] = await as(null, "select join_class('abc234', 'Sam', '13to15')");
  const [{ join_class: other }] = await as(null, "select join_class('ABC234', 'Alex', '13to15')");

  const names = async (user: string) => (await as<{ display_name: string }>(user, 'select display_name from users order by display_name')).map((r) => r.display_name);
  assert.deepEqual(await names(pupil), ['Sam'], 'a pupil sees only themselves');
  assert.deepEqual(await names(teacher), ['Alex', 'Sam', 'Teach'], 'a teacher sees their pupils');
  assert.deepEqual(await names(b.user_id), ['Head'], "another school's admin sees nobody here");
  assert.equal((await as(b.user_id, 'select * from classes')).length, 0);
  assert.equal((await as(pupil, 'select * from classes where id = $1', [cls.id])).length, 1);

  // A pupil can't change their own age band or withdrawal; the school records withdrawal.
  await fails(as(pupil, "update users set age_band = 'adult' where id = $1", [pupil]), /permission denied/);
  await fails(as(pupil, 'select set_withdrawal($1, true)', [pupil]), /forbidden/);
  await fails(as(b.user_id, 'select set_withdrawal($1, true)', [pupil]), /forbidden/);
  await as(teacher, 'select set_withdrawal($1, true)', [pupil]);

  // Answers are written by their owner, and never changed.
  const attempt = (user: string, owner: string) =>
    as(user, "insert into attempts (id, user_id, scenario_id, option_index, call, is_first, content_version) values (gen_random_uuid(), $1, 's1', 0, 'best', true, 'v1')", [owner]);
  await attempt(pupil, pupil);
  await fails(attempt(pupil, other), /row-level security/);
  await fails(as(pupil, "update attempts set call = 'risky'"), /permission denied/);
  assert.equal((await as(teacher, 'select * from attempts')).length, 1);
  assert.equal((await as(other, 'select * from attempts')).length, 0);
});

test('class codes: typed any way; a new code keeps every pupil and retires the old one for good', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  const [y9] = await as(a.user_id, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', 'abc-234') returning id, code", [a.org_id, a.user_id]);
  const [y10] = await as(a.user_id, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 10', 'DEF567') returning id, code", [a.org_id, a.user_id]);
  const [r9] = await as(b.user_id, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', 'GHJ892') returning id, code", [b.org_id, b.user_id]);
  assert.equal(y9.code, 'ABC234', 'stored without the dash, in capitals');

  const join = async (code: string, name: string) => (await as(null, 'select join_class($1, $2, $3)', [code, name, '13to15']))[0].join_class as string;
  const classOf = async (user: string) => (await db.query<any>('select class_id from class_members where user_id = $1', [user])).rows.map((r) => r.class_id);
  const sam = await join(' abc 234 ', 'Sam');
  const alex = await join('def-567', 'Alex');
  const kim = await join('ghj892', 'Kim');
  assert.deepEqual(await classOf(sam), [y9.id]);
  assert.deepEqual(await classOf(alex), [y10.id]);
  assert.deepEqual(await classOf(kim), [r9.id]);
  const [m] = (await db.query<any>('select org_id from memberships where user_id = $1', [kim])).rows;
  assert.equal(m.org_id, b.org_id, 'each code joins its own school');
  await fails(join('ABC235', 'Typo'), /unknown_class_code/);

  // A new code for Year 9: Sam stays; the old code says it has changed; the new one works.
  await as(a.user_id, "update classes set code = 'KMN345' where id = $1", [y9.id]);
  assert.deepEqual(await classOf(sam), [y9.id], 'pupils already in the class stay in it');
  await fails(join('ABC234', 'Late'), /class_code_changed/);
  const lee = await join('kmn345', 'Lee');
  assert.deepEqual(await classOf(lee), [y9.id]);

  // Another school can't change Hillside's code, and a retired code is never reused.
  assert.equal((await as(b.user_id, "update classes set code = 'PQR678' where id = $1 returning id", [y9.id])).length, 0);
  await fails(as(b.user_id, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Copy', 'ABC234')", [b.org_id, b.user_id]), /class_code_retired/);
  await fails(as(a.user_id, "update classes set code = 'abc234' where id = $1", [y10.id]), /class_code_retired/);
  await fails(as(a.user_id, "update classes set code = '--' where id = $1", [y10.id]), /invalid_class_code/);
  // Nobody reads the retired codes.
  await fails(as(a.user_id, 'select * from retired_class_codes'), /permission denied/);

  // A deleted class's codes stay retired, and simply don't match any more.
  await as(a.user_id, 'select delete_class($1)', [y10.id]);
  await fails(join('DEF567', 'Gone'), /unknown_class_code/);
  await fails(as(a.user_id, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'New', 'DEF567')", [a.org_id, a.user_id]), /class_code_retired/);
});

test('return codes: made by the class teacher or an admin; open the pupil once and sign out other devices', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  await db.query("insert into invites (org_id, code_hash, role) values ($1, 'i1', 'teacher'), ($1, 'i2', 'teacher')", [a.org_id]);
  const [{ accept_invite: teacher }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['i1', 'Teach', 'teach@hillside.example', HASH]);
  const [{ accept_invite: other }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['i2', 'Other', 'other@hillside.example', HASH]);
  const [cls] = await as(teacher, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', 'ABC234') returning id", [a.org_id, teacher]);
  const [{ join_class: sam }] = await as(null, "select join_class('ABC234', 'Sam', '13to15')");
  await as(sam, "insert into refresh_tokens (token_hash, user_id, expires_at) values ('old-phone', $1, now() + interval '1 day')", [sam]);

  const make = (user: string | null, hash: string, pupil = sam) => as(user, 'select create_return_code($1, $2, $3)', [cls.id, pupil, hash]);
  const use = async (hash: string) => (await as(null, 'select use_return_code($1)', [hash]))[0].use_return_code;
  for (const who of [other, b.user_id, sam, null]) await fails(make(who, 'no'), /forbidden/);
  await fails(make(a.user_id, 'no', teacher), /not_in_class/, 'never for staff');

  await make(a.user_id, 'by-admin');
  await make(teacher, 'by-teacher');
  assert.equal(await use('by-admin'), null, 'a newer code replaces it');
  assert.equal(await use('by-teacher'), sam);
  assert.equal(await use('by-teacher'), null, 'once only');
  assert.equal((await db.query('select * from refresh_tokens where user_id = $1', [sam])).rows.length, 0, 'the old phone is signed out');

  await make(teacher, 'late');
  await db.query("update return_codes set expires_at = now() - interval '1 minute'");
  assert.equal(await use('late'), null);
  await db.query('select purge_codes()');
  assert.equal((await db.query('select * from return_codes')).rows.length, 0);
  await fails(as(teacher, 'select * from return_codes'), /permission denied/);
  const log = (await db.query<any>("select action from audit_log where target = $1 order by action", [sam])).rows.map((r) => r.action);
  assert.deepEqual(log, ['pupil-returned', 'return-code-created', 'return-code-created', 'return-code-created']);
});

test('a replaced refresh token keeps working for a minute, so a lost reply never signs a pupil out', async () => {
  const { db, as } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  await as(a.user_id, "insert into refresh_tokens (token_hash, user_id, expires_at) values ('t1', $1, now() + interval '60 days')", [a.user_id]);
  const rotate = async (from: string, to: string) => (await as(null, 'select rotate_refresh_token($1, $2)', [from, to]))[0].rotate_refresh_token;
  assert.equal(await rotate('t1', 't2'), a.user_id);
  assert.equal(await rotate('t1', 't3'), a.user_id, 'again within the minute');
  const [{ left }] = (await db.query<any>("select extract(epoch from expires_at - now())::int as left from refresh_tokens where token_hash = 't1'")).rows;
  assert.ok(left > 0 && left <= 60, `${left}s left`);
  await db.query("update refresh_tokens set expires_at = now() where token_hash = 't1'");
  assert.equal(await rotate('t1', 't4'), null, 'after it, no');
  assert.equal(await rotate('t2', 't5'), a.user_id);
});

test('deleting: a class or a pupil takes the accounts and answers with it; a teacher leaves their classes behind', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  const teach = async (email: string) => {
    const code = `inv-${email}`;
    await db.query("insert into invites (org_id, code_hash, role) values ($1, $2, 'teacher')", [a.org_id, code]);
    return (await as(null, 'select accept_invite($1, $2, $3, $4)', [code, 'Teach', email, HASH]))[0].accept_invite as string;
  };
  const teacher = await teach('one@hillside.example');
  const colleague = await teach('two@hillside.example');
  const makeClass = async (code: string) => (await as(teacher, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', $3) returning id", [a.org_id, teacher, code]))[0].id as string;
  const join = async (code: string, name: string) => (await as(null, "select join_class($1, $2, '13to15')", [code, name]))[0].join_class as string;
  const users = async () => (await db.query<any>('select display_name from users order by display_name')).rows.map((r) => r.display_name);

  const kept = await makeClass('KEEP22');
  const going = await makeClass('GONE22');
  const sam = await join('KEEP22', 'Sam');
  const kim = await join('KEEP22', 'Kim');
  await join('GONE22', 'Zoe');
  await as(sam, "insert into attempts (id, user_id, scenario_id, option_index, call, is_first, content_version) values (gen_random_uuid(), $1, 's1', 0, 'best', true, 'v1')", [sam]);

  // Nothing is deleted, and nobody is added, except through the functions.
  await fails(as(teacher, 'delete from classes where id = $1', [going]), /permission denied/);
  await fails(as(sam, 'delete from users where id = $1', [sam]), /permission denied/);
  await fails(as(teacher, 'insert into class_members (class_id, user_id) values ($1, $2)', [kept, b.user_id]), /permission denied/);
  await fails(as(a.user_id, "insert into memberships (user_id, org_id, role) values ($1, $2, 'student')", [b.user_id, a.org_id]), /permission denied/);

  // Only the class's teacher or an admin of its school.
  for (const who of [colleague, b.user_id, sam, null]) {
    await fails(as(who, 'select remove_pupil($1, $2)', [kept, kim]), /forbidden/);
    await fails(as(who, 'select delete_class($1)', [going]), /forbidden/);
  }
  await fails(as(teacher, 'select remove_pupil($1, $2)', [going, sam]), /not_in_class/);
  await fails(as(teacher, 'select remove_pupil($1, $2)', [kept, teacher]), /not_in_class/);

  await as(teacher, 'select delete_class($1)', [going]);
  assert.deepEqual(await users(), ['Head', 'Head', 'Kim', 'Sam', 'Teach', 'Teach'], "the class's pupil has gone, and nobody else");
  await fails(join('GONE22', 'Late'), /unknown_class_code/);
  await as(teacher, 'select remove_pupil($1, $2)', [kept, sam]);
  assert.equal((await db.query('select 1 from attempts')).rows.length, 0, "a removed pupil's answers go too");

  // The teacher leaves: their class and its pupil stay, for the admin.
  await as(teacher, 'select delete_me()');
  const [cls] = await as(a.user_id, 'select teacher_id from classes where id = $1', [kept]);
  assert.equal(cls.teacher_id, null);
  assert.equal((await as(kim, 'select id from classes')).length, 1, 'the pupil is still in the class');
  await as(a.user_id, 'select remove_pupil($1, $2)', [kept, kim]);
  assert.deepEqual((await as(a.user_id, 'select action from audit_log order by id')).map((r) => r.action).slice(-3), ['class-deleted', 'pupil-removed', 'pupil-removed']);
});

test('deleting: a school always keeps an admin, and deleting it removes everyone in it and nobody else', async () => {
  const { db, as, fails } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  const b = await school(as, 'Riverside', 'head@riverside.example');
  await fails(as(a.user_id, 'select delete_me()'), /last_admin/);
  await fails(as(a.user_id, "update memberships set role = 'teacher' where user_id = $1", [a.user_id]), /last_admin/);
  await fails(as(null, 'select delete_me()'), /forbidden/);
  await fails(as(a.user_id, 'select needs_admin($1, $2)', [a.org_id, a.user_id]), /permission denied/);

  await db.query("insert into invites (org_id, code_hash, role) values ($1, 'adm', 'admin'), ($1, 'tea', 'teacher')", [a.org_id]);
  const [{ accept_invite: second }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['adm', 'Deputy', 'deputy@hillside.example', HASH]);
  const [{ accept_invite: teacher }] = await as(null, 'select accept_invite($1, $2, $3, $4)', ['tea', 'Teach', 'teach@hillside.example', HASH]);
  await fails(as(a.user_id, 'select remove_staff($1, $2)', [a.org_id, a.user_id]), /use_account_deletion/);
  for (const who of [teacher, b.user_id]) await fails(as(who, 'select remove_staff($1, $2)', [a.org_id, second]), /forbidden/);
  await fails(as(a.user_id, 'select remove_staff($1, $2)', [a.org_id, b.user_id]), /not_staff/);

  // With two admins, one may leave; the one left may not.
  await as(a.user_id, 'select delete_me()');
  await fails(as(second, 'select delete_me()'), /last_admin/);
  await as(second, "insert into classes (org_id, teacher_id, name, code) values ($1, $2, 'Year 9', 'ABC234')", [a.org_id, second]);
  await as(null, "select join_class('ABC234', 'Sam', '13to15')");

  for (const who of [teacher, b.user_id, null]) await fails(as(who, 'select delete_school($1)', [a.org_id]), /forbidden/);
  await as(second, 'select delete_school($1)', [a.org_id]);
  const left = async (table: string) => Number((await db.query<any>(`select count(*) as n from ${table}`)).rows[0].n);
  assert.deepEqual([await left('organisations'), await left('users'), await left('classes'), await left('memberships'), await left('staff_credentials')], [1, 1, 0, 1, 1]);
  assert.equal((await as(b.user_id, 'select name from organisations'))[0].name, 'Riverside');
});

test('tidying up: day-old trials go, and conversations go once their messages have', async () => {
  const { db, as } = await database();
  const a = await school(as, 'Hillside', 'head@hillside.example');
  await db.query("insert into trial_sessions (created_at) values (now()), (now() - interval '25 hours')");
  await db.query("insert into coach_sessions (token, user_id, style, created_at) values ('old', $1, 'calm', now() - interval '91 days'), ('busy', $1, 'calm', now() - interval '91 days'), ('new', $1, 'calm', now())", [a.user_id]);
  await db.query("insert into coach_messages (session_token, redacted_text, reply, created_at) values ('old', 'x', 'y', now() - interval '91 days'), ('busy', 'x', 'y', now())");
  await db.query('select purge_trial_sessions()');
  await db.query('select purge_coach_messages()');
  assert.equal((await db.query('select 1 from trial_sessions')).rows.length, 1);
  assert.deepEqual((await db.query<any>('select token from coach_sessions order by token')).rows.map((r) => r.token), ['busy', 'new']);
});
