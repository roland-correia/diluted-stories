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
  dsl?: { name: string; email: string; confirmedAt: string };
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
export const newClassCode = () => Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('');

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

  /** Removes a person and everything that belongs to them (account deletion). */
  deleteUser(userId: string) {
    this.users.delete(userId);
    for (const [key, t] of this.refreshTokens) if (t.userId === userId) this.refreshTokens.delete(key);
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
}
