// Made-up people for local development: one school, its admin (who is also the DSL),
// a teacher with one class, and three pupils. Never run against a real database.

import type { MemoryStore } from './store.ts';

export function seed(store: MemoryStore) {
  const org = store.createOrg('Example Academy', 'school', '13+');
  const admin = store.createUser({ displayName: 'Admin A', ageBand: 'adult', authProvider: 'dev' });
  const teacher = store.createUser({ displayName: 'Teacher T', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(admin.id, org.id, 'admin', true);
  store.addMember(teacher.id, org.id, 'teacher');
  const cls = store.createClass(org.id, teacher.id, 'Year 9 PSHE');
  const pupils = ['Pupil One', 'Pupil Two', 'Pupil Three'].map((displayName) => {
    const pupil = store.createUser({ displayName, ageBand: '13to15', authProvider: 'dev' });
    store.addMember(pupil.id, org.id, 'student');
    store.joinClass(cls.id, pupil.id);
    return pupil;
  });
  return { org, admin, teacher, cls, pupils };
}
