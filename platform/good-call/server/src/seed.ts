// Made-up people for local development: one school, its admin (who is also the
// safeguarding lead, already confirmed), a teacher with one class, and three pupils.
// Never run against a real database.

import type { MemoryStore } from './store.ts';
import { hashPassword } from './passwords.ts';

/** The made-up staff's password, for local development only. */
export const SEED_PASSWORD = 'example-password';

export async function seed(store: MemoryStore, options: { passwords?: boolean } = {}) {
  const s = seedSync(store);
  if (options.passwords) {
    store.setCredential(s.admin.id, 'admin@example.org', await hashPassword(SEED_PASSWORD));
    store.setCredential(s.teacher.id, 'teacher@example.org', await hashPassword(SEED_PASSWORD));
  }
  return s;
}

/** The same, without passwords: what the tests use. */
export function seedSync(store: MemoryStore) {
  const org = store.createOrg('Example Academy', 'school', '13+');
  const admin = store.createUser({ displayName: 'Admin A', ageBand: 'adult', authProvider: 'dev' });
  const teacher = store.createUser({ displayName: 'Teacher T', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(admin.id, org.id, 'admin', true);
  store.addMember(teacher.id, org.id, 'teacher');
  store.settingsOf(org.id).dsl = { userId: admin.id, name: admin.displayName, email: 'admin@example.org', confirmedAt: store.stamp() };
  const cls = store.createClass(org.id, teacher.id, 'Year 9 PSHE');
  const pupils = ['Pupil One', 'Pupil Two', 'Pupil Three'].map((displayName) => {
    const pupil = store.createUser({ displayName, ageBand: '13to15', authProvider: 'dev' });
    store.addMember(pupil.id, org.id, 'student');
    store.joinClass(cls.id, pupil.id);
    return pupil;
  });
  return { org, admin, teacher, cls, pupils };
}
