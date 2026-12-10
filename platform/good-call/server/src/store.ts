// The data the API keeps, in memory for local development and tests. Its shape
// follows db/migrations/0001_schema.sql, so a Postgres store can replace it
// method for method when the database exists.

import { createHash, randomBytes, randomUUID, randomInt } from 'node:crypto';
import type { AgeBand, Call, OrgAgeBand } from './content.ts';

export type Role = 'student' | 'teacher' | 'admin';
export type CoachStyle = 'encouraging' | 'coach' | 'calm';
export type Breaks = 'module' | '15' | '25' | 'off';

export interface Org {
  id: string;
  name: string;
  type: 'school' | 'college' | 'ngo';
}

export interface OrgSettings {
  orgId: string;
  hiddenCourses: string[];
  ageBand: OrgAgeBand;
  /** The designated safeguarding lead: a member of staff, who confirms the role themselves. */
  dsl?: { userId: string; name: string; email: string; confirmedAt: string };
  coachEnabled: boolean;
  perStudentDetail: boolean;
  sessionLimitMinutes: number;
}

export interface User {
  id: string;
  displayName: string;
  ageBand: AgeBand;
  authProvider: 'class-code' | 'email' | 'google' | 'microsoft' | 'apple' | 'dev';
  coachStyle: CoachStyle;
  breaks: Breaks;
  reminders: boolean;
  withdrawnFromSexEducation: boolean;
  createdAt: string;
}

export interface Membership {
  userId: string;
  orgId: string;
  role: Role;
  isDsl: boolean;
}

export interface Class {
  id: string;
  orgId: string;
  teacherId: string;
  name: string;
  code: string;
}

export interface Release {
  classId: string;
  courseId: string;
  moduleId: string;
  releaseAt: string;
}

export interface Attempt {
  id: string;
  userId: string;
  scenarioId: string;
  optionIndex: number;
  call: Call;
  isFirst: boolean;
  msToAnswer: number | null;
  contentVersion: string;
  createdAt: string;
}

export interface CoachSession {
  token: string;
  userId: string;
  style: CoachStyle;
  courseId?: string;
  moduleId?: string;
  strikes: number;
  paused: boolean;
  createdAt: string;
}

export interface CoachMessage {
  id: string;
  sessionToken: string;
  redactedText: string;
  reply: string;
  verdicts: string[];
  createdAt: string;
}

export interface Flag {
  id: string;
  orgId: string;
  messageId: string;
  category: string;
  status: 'new' | 'acknowledged';
  createdAt: string;
}

/** A member of staff's sign-in. Kept apart from User so it never appears in an API reply. */
export interface Credential {
  userId: string;
  /** Lower case. */
  email: string;
  passwordHash: string;
}

/** An invitation for a member of staff to join a school. Only the code's hash is kept. */
export interface Invite {
  id: string;
  codeHash: string;
  orgId: string;
  role: 'teacher' | 'admin';
  createdBy: string;
  createdAt: string;
  expiresAt: string;
  usedBy?: string;
}

export interface AuditEntry {
  actorId: string;
  orgId: string;
  action: string;
  target: string;
  at: string;
}

/** How long a device stays signed in without being used. */
export const REFRESH_DAYS = 60;
export const hashToken = (token: string) => createHash('sha256').update(token).digest('base64url');

// Class codes avoid letters and digits that are easy to confuse (0/O, 1/I/L).
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const randomCode = (length: number) => Array.from({ length }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('');
export const newClassCode = () => randomCode(6);

/**
 * A one-time code for a staff invitation or a password reset: ten characters, shown
 * as two groups of five. Only its hash is kept. Typing it with or without the dash,
 * in any case, works.
 */
export const newOneTimeCode = () => {
  const code = randomCode(10);
  return `${code.slice(0, 5)}-${code.slice(5)}`;
};
export const normaliseCode = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const hashCode = (code: string) => hashToken(normaliseCode(code));

export const INVITE_DAYS = 14;
export const RESET_HOURS = 24;
/** Coach messages are deleted after this many days (db/migrations/0001_schema.sql). */
export const COACH_MESSAGE_DAYS = 90;
const DAY = 86_400_000;

export class MemoryStore {
  now: () => Date;
  orgs = new Map<string, Org>();
  settings = new Map<string, OrgSettings>();
  users = new Map<string, User>();
  memberships: Membership[] = [];
  classes = new Map<string, Class>();
  classMembers: { classId: string; userId: string }[] = [];
  releases: Release[] = [];
  attempts = new Map<string, Attempt>();
  trialSessions = new Map<string, { id: string; createdAt: string }>();
  coachSessions = new Map<string, CoachSession>();
  coachMessages = new Map<string, CoachMessage>();
  coachReports: { messageId: string; reason: string; createdAt: string }[] = [];
  flags = new Map<string, Flag>();
  audit: AuditEntry[] = [];
  /** Refresh tokens, by the SHA-256 of the token: the token itself is never kept. */
  refreshTokens = new Map<string, { userId: string; expiresAt: number }>();
  /** Staff sign-ins, by user id. */
  credentials = new Map<string, Credential>();
  invites = new Map<string, Invite>();
  /** Password reset codes, by the hash of the code. */
  resetCodes = new Map<string, { userId: string; expiresAt: number }>();

  constructor(now: () => Date = () => new Date()) {
    this.now = now;
  }

  stamp = () => this.now().toISOString();

  // ------------------------------------------------------------ organisations

  createOrg(name: string, type: Org['type'], ageBand: OrgAgeBand = '13+'): Org {
    const org = { id: randomUUID(), name, type };
    this.orgs.set(org.id, org);
    this.settings.set(org.id, { orgId: org.id, hiddenCourses: [], ageBand, coachEnabled: false, perStudentDetail: false, sessionLimitMinutes: 15 });
    return org;
  }

  settingsOf(orgId: string): OrgSettings {
    const found = this.settings.get(orgId);
    if (!found) throw new Error(`no settings for ${orgId}`);
    return found;
  }

  log(actorId: string, orgId: string, action: string, target: string) {
    this.audit.push({ actorId, orgId, action, target, at: this.stamp() });
  }

  // ------------------------------------------------------------ people

  createUser(fields: Pick<User, 'displayName' | 'ageBand' | 'authProvider'>): User {
    const user: User = {
      id: randomUUID(),
      coachStyle: 'encouraging',
      breaks: 'module',
      reminders: false,
      withdrawnFromSexEducation: false,
      createdAt: this.stamp(),
      ...fields,
    };
    this.users.set(user.id, user);
    return user;
  }

  addMember(userId: string, orgId: string, role: Role, isDsl = false) {
    if (isDsl && role === 'student') throw new Error('only staff can be the DSL');
    this.memberships = this.memberships.filter((m) => !(m.userId === userId && m.orgId === orgId));
    this.memberships.push({ userId, orgId, role, isDsl });
  }

  membershipsOf = (userId: string) => this.memberships.filter((m) => m.userId === userId);
  membership = (userId: string, orgId: string) => this.memberships.find((m) => m.userId === userId && m.orgId === orgId);

  // ------------------------------------------------------------ refresh tokens

  /** A new refresh token for a user. Only its hash is kept. */
  issueRefreshToken(userId: string): string {
    const token = randomBytes(32).toString('base64url');
    this.refreshTokens.set(hashToken(token), { userId, expiresAt: this.now().getTime() + REFRESH_DAYS * 86_400_000 });
    return token;
  }

  /** Swaps a refresh token for a new one (each works once). Returns the user, or nothing if it is unknown, used or expired. */
  rotateRefreshToken(token: string): { userId: string; token: string } | undefined {
    const key = hashToken(token);
    const found = this.refreshTokens.get(key);
    this.refreshTokens.delete(key);
    if (!found || found.expiresAt <= this.now().getTime() || !this.users.has(found.userId)) return undefined;
    return { userId: found.userId, token: this.issueRefreshToken(found.userId) };
  }

  revokeRefreshToken(token: string) {
    this.refreshTokens.delete(hashToken(token));
  }

  // ------------------------------------------------------------ staff sign-in

  credentialByEmail = (email: string) => [...this.credentials.values()].find((c) => c.email === email.trim().toLowerCase());

  setCredential(userId: string, email: string, passwordHash: string) {
    this.credentials.set(userId, { userId, email: email.trim().toLowerCase(), passwordHash });
  }

  /** Signs a person out everywhere: every refresh token they have stops working. */
  revokeAllRefreshTokens(userId: string) {
    for (const [key, t] of this.refreshTokens) if (t.userId === userId) this.refreshTokens.delete(key);
  }

  createInvite(orgId: string, role: Invite['role'], createdBy: string): { invite: Invite; code: string } {
    const code = newOneTimeCode();
    const now = this.now().getTime();
    const invite: Invite = { id: randomUUID(), codeHash: hashCode(code), orgId, role, createdBy, createdAt: new Date(now).toISOString(), expiresAt: new Date(now + INVITE_DAYS * DAY).toISOString() };
    this.invites.set(invite.id, invite);
    return { invite, code };
  }

  /** An invitation that can still be used: not used, not expired. */
  openInvite(code: string): Invite | undefined {
    const hash = hashCode(code);
    const now = this.now().toISOString();
    return [...this.invites.values()].find((i) => i.codeHash === hash && !i.usedBy && i.expiresAt > now);
  }

  createResetCode(userId: string): { code: string; expiresAt: string } {
    // A new code replaces any earlier one for the same person.
    for (const [key, r] of this.resetCodes) if (r.userId === userId) this.resetCodes.delete(key);
    const code = newOneTimeCode();
    const expiresAt = this.now().getTime() + RESET_HOURS * 3_600_000;
    this.resetCodes.set(hashCode(code), { userId, expiresAt });
    return { code, expiresAt: new Date(expiresAt).toISOString() };
  }

  /** Uses up a reset code. Returns whose it was, or nothing if it is unknown or expired. */
  takeResetCode(code: string): string | undefined {
    const key = hashCode(code);
    const found = this.resetCodes.get(key);
    this.resetCodes.delete(key);
    if (!found || found.expiresAt <= this.now().getTime() || !this.users.has(found.userId)) return undefined;
    return found.userId;
  }

  /** Removes a person and everything that belongs to them (account deletion). */
  deleteUser(userId: string) {
    // If they were a school's safeguarding lead, the school has none until another is chosen.
    for (const m of this.membershipsOf(userId)) {
      const settings = this.settings.get(m.orgId);
      if (settings?.dsl?.userId === userId) {
        settings.dsl = undefined;
        settings.coachEnabled = false;
      }
    }
    this.users.delete(userId);
    this.credentials.delete(userId);
    this.revokeAllRefreshTokens(userId);
    for (const [key, r] of this.resetCodes) if (r.userId === userId) this.resetCodes.delete(key);
    this.memberships = this.memberships.filter((m) => m.userId !== userId);
    this.classMembers = this.classMembers.filter((m) => m.userId !== userId);
    for (const [id, attempt] of this.attempts) if (attempt.userId === userId) this.attempts.delete(id);
    for (const [token, session] of this.coachSessions) {
      if (session.userId !== userId) continue;
      this.coachSessions.delete(token);
      for (const [id, message] of this.coachMessages) if (message.sessionToken === token) this.coachMessages.delete(id);
    }
  }

  // ------------------------------------------------------------ classes

  createClass(orgId: string, teacherId: string, name: string): Class {
    let code = newClassCode();
    while ([...this.classes.values()].some((c) => c.code === code)) code = newClassCode();
    const cls = { id: randomUUID(), orgId, teacherId, name, code };
    this.classes.set(cls.id, cls);
    return cls;
  }

  classByCode = (code: string) => [...this.classes.values()].find((c) => c.code === code.trim().toUpperCase());
  studentsOf = (classId: string) => this.classMembers.filter((m) => m.classId === classId).map((m) => m.userId);
  classesOf = (userId: string) => this.classMembers.filter((m) => m.userId === userId).map((m) => this.classes.get(m.classId)!);

  joinClass(classId: string, userId: string) {
    if (!this.classMembers.some((m) => m.classId === classId && m.userId === userId)) this.classMembers.push({ classId, userId });
  }

  /** Deletes a class and its pupils' accounts: a pupil's account exists only for the class they joined. */
  deleteClass(classId: string) {
    for (const userId of this.studentsOf(classId)) {
      const onlyHere = this.membershipsOf(userId).every((m) => m.role === 'student');
      if (onlyHere) this.deleteUser(userId);
    }
    this.classMembers = this.classMembers.filter((m) => m.classId !== classId);
    this.releases = this.releases.filter((r) => r.classId !== classId);
    this.classes.delete(classId);
  }

  /** Deletes a school and everyone and everything in it. */
  deleteOrg(orgId: string) {
    for (const cls of [...this.classes.values()].filter((c) => c.orgId === orgId)) this.deleteClass(cls.id);
    for (const m of this.memberships.filter((m) => m.orgId === orgId)) this.deleteUser(m.userId);
    for (const [id, invite] of this.invites) if (invite.orgId === orgId) this.invites.delete(id);
    for (const [id, flag] of this.flags) if (flag.orgId === orgId) this.flags.delete(id);
    this.audit = this.audit.filter((e) => e.orgId !== orgId);
    this.settings.delete(orgId);
    this.orgs.delete(orgId);
  }

  setRelease(release: Release) {
    this.releases = this.releases.filter(
      (r) => !(r.classId === release.classId && r.courseId === release.courseId && r.moduleId === release.moduleId),
    );
    this.releases.push(release);
  }

  // ------------------------------------------------------------ attempts

  /**
   * Saves an attempt. The same id twice returns the saved one (a retried request).
   * The first attempt at a scenario is the one that counts; later ones are kept, marked not first.
   */
  recordAttempt(fields: Omit<Attempt, 'isFirst' | 'createdAt'>): { attempt: Attempt; duplicate: boolean } {
    const existing = this.attempts.get(fields.id);
    if (existing) {
      if (existing.userId !== fields.userId) throw new Error('attempt id belongs to someone else');
      return { attempt: existing, duplicate: true };
    }
    const isFirst = ![...this.attempts.values()].some((a) => a.userId === fields.userId && a.scenarioId === fields.scenarioId && a.isFirst);
    const attempt: Attempt = { ...fields, isFirst, createdAt: this.stamp() };
    this.attempts.set(attempt.id, attempt);
    return { attempt, duplicate: false };
  }

  /** Each person's first answer to each scenario: the one that counts. */
  firstAnswers(userId: string): Map<string, Attempt> {
    const out = new Map<string, Attempt>();
    for (const a of this.attempts.values()) if (a.userId === userId && a.isFirst) out.set(a.scenarioId, a);
    return out;
  }

  // ------------------------------------------------------------ keeping it on disk, and tidying up

  /** Everything the store holds, as plain JSON, for saving to disk. */
  snapshot(): Snapshot {
    return {
      version: 1,
      orgs: [...this.orgs.values()],
      settings: [...this.settings.values()],
      users: [...this.users.values()],
      memberships: this.memberships,
      classes: [...this.classes.values()],
      classMembers: this.classMembers,
      releases: this.releases,
      attempts: [...this.attempts.values()],
      trialSessions: [...this.trialSessions.values()],
      coachSessions: [...this.coachSessions.values()],
      coachMessages: [...this.coachMessages.values()],
      coachReports: this.coachReports,
      flags: [...this.flags.values()],
      audit: this.audit,
      refreshTokens: [...this.refreshTokens.entries()],
      credentials: [...this.credentials.values()],
      invites: [...this.invites.values()],
      resetCodes: [...this.resetCodes.entries()],
    };
  }

  /** Loads a snapshot made by snapshot(), replacing what the store holds. */
  restore(s: Snapshot) {
    if (s.version !== 1) throw new Error(`unknown data version ${s.version}`);
    const byKey = <T,>(list: T[], key: (x: T) => string) => new Map(list.map((x) => [key(x), x]));
    this.orgs = byKey(s.orgs, (o) => o.id);
    this.settings = byKey(s.settings, (o) => o.orgId);
    this.users = byKey(s.users, (u) => u.id);
    this.memberships = s.memberships;
    this.classes = byKey(s.classes, (c) => c.id);
    this.classMembers = s.classMembers;
    this.releases = s.releases;
    this.attempts = byKey(s.attempts, (a) => a.id);
    this.trialSessions = byKey(s.trialSessions, (t) => t.id);
    this.coachSessions = byKey(s.coachSessions, (c) => c.token);
    this.coachMessages = byKey(s.coachMessages, (m) => m.id);
    this.coachReports = s.coachReports;
    this.flags = byKey(s.flags, (f) => f.id);
    this.audit = s.audit;
    this.refreshTokens = new Map(s.refreshTokens);
    this.credentials = byKey(s.credentials, (c) => c.userId);
    this.invites = byKey(s.invites, (i) => i.id);
    this.resetCodes = new Map(s.resetCodes);
  }

  /**
   * Deletes what has run its course: expired sign-ins and codes, day-old trials,
   * used or expired invitations, and coach messages past their keeping time.
   */
  purge() {
    const now = this.now().getTime();
    for (const [key, t] of this.refreshTokens) if (t.expiresAt <= now) this.refreshTokens.delete(key);
    for (const [key, r] of this.resetCodes) if (r.expiresAt <= now) this.resetCodes.delete(key);
    for (const [id, t] of this.trialSessions) if (new Date(t.createdAt).getTime() <= now - DAY) this.trialSessions.delete(id);
    for (const [id, i] of this.invites) if (i.usedBy || new Date(i.expiresAt).getTime() <= now) this.invites.delete(id);
    const oldest = now - COACH_MESSAGE_DAYS * DAY;
    for (const [id, m] of this.coachMessages) if (new Date(m.createdAt).getTime() <= oldest) this.coachMessages.delete(id);
    for (const [token, session] of this.coachSessions) {
      const used = [...this.coachMessages.values()].some((m) => m.sessionToken === token);
      if (!used && new Date(session.createdAt).getTime() <= oldest) this.coachSessions.delete(token);
    }
  }
}

export interface Snapshot {
  version: 1;
  orgs: Org[];
  settings: OrgSettings[];
  users: User[];
  memberships: Membership[];
  classes: Class[];
  classMembers: { classId: string; userId: string }[];
  releases: Release[];
  attempts: Attempt[];
  trialSessions: { id: string; createdAt: string }[];
  coachSessions: CoachSession[];
  coachMessages: CoachMessage[];
  coachReports: { messageId: string; reason: string; createdAt: string }[];
  flags: Flag[];
  audit: AuditEntry[];
  refreshTokens: [string, { userId: string; expiresAt: number }][];
  credentials: Credential[];
  invites: Invite[];
  resetCodes: [string, { userId: string; expiresAt: number }][];
}
