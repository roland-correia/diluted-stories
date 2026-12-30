// What the community keeps: made-up names, posts, reports and moderators' decisions.
// Kept apart from schools and pupils (../store.ts) in its own file and its own process,
// so nothing links a post to a school account.
//
// Nothing here identifies a member: no name, email, age, device or address. A member is
// a random id, a made-up name and the hash of the token their browser holds.

import { createHash, randomBytes, randomInt, randomUUID } from 'node:crypto';
import { aliasFrom, type ReportReason } from '../../../../../apps/good-call/src/lib/community.ts';

const hash = (token: string) => createHash('sha256').update(token).digest('base64url');
const DAY = 86_400_000;
/** A post that broke a rule is kept this long, so its writer can ask for another look. */
export const DECLINED_DAYS = 30;
/** A member who has posted nothing and not been back for this long is forgotten. */
export const QUIET_DAYS = 365;

export interface Member {
  id: string;
  alias: string;
  createdAt: string;
  lastSeen: string;
  blocked: boolean;
}

/**
 * waiting: nobody has read it yet. live: on show. hidden: reported, waiting for a
 * second look. declined: a moderator said no. withdrawn: its writer deleted it while a
 * report was open; its words go once a moderator has dealt with the report.
 */
export type Status = 'waiting' | 'live' | 'hidden' | 'declined' | 'withdrawn';

export interface Post {
  id: string;
  space: string;
  parentId?: string;
  memberId: string;
  alias: string;
  text: string;
  status: Status;
  createdAt: string;
  /** When it first appeared. The order posts are shown in. */
  liveAt?: string;
  /** The filter noticed that someone may be in danger: read first. */
  urgent: boolean;
  /** Which rule it broke, when declined. */
  rule?: string;
  /** A moderator has looked at a report and kept it: another report no longer hides it by itself. */
  cleared: boolean;
  appealed: boolean;
  reports: { memberId: string; reason: ReportReason; at: string }[];
}

export interface Decision {
  at: string;
  moderator: string;
  postId: string;
  action: 'approve' | 'decline' | 'block';
  rule?: string;
}

export interface CommunitySnapshot {
  version: 1;
  members: (Member & { tokenHash: string })[];
  posts: Post[];
  decisions: Decision[];
}

export class CommunityStore {
  now: () => Date;
  members = new Map<string, Member>();
  posts = new Map<string, Post>();
  decisions: Decision[] = [];
  private tokens = new Map<string, string>();
  private hashes = new Map<string, string>();
  /** Live posts of each space, oldest first, so a page is read off the end. */
  private live = new Map<string, Post[]>();
  private replies = new Map<string, Post[]>();
  private byMember = new Map<string, Set<Post>>();

  constructor(now: () => Date = () => new Date()) {
    this.now = now;
  }

  addMember(): { member: Member; token: string } {
    const token = randomBytes(32).toString('base64url');
    const at = this.now().toISOString();
    const member: Member = { id: randomUUID(), alias: aliasFrom(randomInt(1000), randomInt(1000), randomInt(1000)), createdAt: at, lastSeen: at, blocked: false };
    this.keepMember(member, hash(token));
    return { member, token };
  }

  private keepMember(member: Member, tokenHash: string) {
    this.members.set(member.id, member);
    this.tokens.set(tokenHash, member.id);
    this.hashes.set(member.id, tokenHash);
  }

  memberByToken(token: string | undefined): Member | undefined {
    const member = token ? this.members.get(this.tokens.get(hash(token)) ?? '') : undefined;
    if (member) member.lastSeen = this.now().toISOString();
    return member;
  }

  /** Forgets a member and everything they wrote. */
  removeMember(id: string) {
    for (const post of [...(this.byMember.get(id) ?? [])]) this.withdraw(post);
    this.members.delete(id);
    this.tokens.delete(this.hashes.get(id) ?? '');
    this.hashes.delete(id);
  }

  addPost(input: { space: string; parentId?: string; member: Member; text: string; urgent: boolean }): Post {
    const post: Post = {
      id: randomUUID(),
      space: input.space,
      parentId: input.parentId,
      memberId: input.member.id,
      alias: input.member.alias,
      text: input.text,
      status: 'waiting',
      createdAt: this.now().toISOString(),
      urgent: input.urgent,
      cleared: false,
      appealed: false,
      reports: [],
    };
    this.index(post);
    return post;
  }

  private index(post: Post) {
    this.posts.set(post.id, post);
    const own = this.byMember.get(post.memberId) ?? new Set();
    this.byMember.set(post.memberId, own.add(post));
    if (post.parentId) this.replies.set(post.parentId, [...(this.replies.get(post.parentId) ?? []), post]);
    if (post.status === 'live') this.show(post);
  }

  private show(post: Post) {
    if (post.parentId) return;
    const list = this.live.get(post.space) ?? [];
    this.live.set(post.space, list);
    // Nearly always the newest; a post put back after a report goes to its old place.
    let at = list.length;
    while (at > 0 && list[at - 1].liveAt! > post.liveAt!) at -= 1;
    list.splice(at, 0, post);
  }

  private unshow(post: Post) {
    const list = this.live.get(post.space);
    const at = list?.indexOf(post) ?? -1;
    if (at >= 0) list!.splice(at, 1);
  }

  setStatus(post: Post, status: Status) {
    if (post.status === status) return;
    if (post.status === 'live') this.unshow(post);
    post.status = status;
    if (status === 'live') {
      post.liveAt ??= this.now().toISOString();
      this.show(post);
    }
  }

  /** Deletes a post for its writer. One under a report stays with the moderators, off show, until they decide. */
  withdraw(post: Post) {
    if (post.status === 'hidden') this.setStatus(post, 'withdrawn');
    else if (post.status !== 'withdrawn') this.erase(post);
  }

  /** Removes a post for good, with its replies: they make no sense without it. */
  erase(post: Post) {
    if (post.status === 'live') this.unshow(post);
    this.posts.delete(post.id);
    this.byMember.get(post.memberId)?.delete(post);
    for (const reply of this.replies.get(post.id) ?? []) this.erase(reply);
    this.replies.delete(post.id);
    if (post.parentId) {
      const rest = (this.replies.get(post.parentId) ?? []).filter((r) => r !== post);
      if (rest.length) this.replies.set(post.parentId, rest);
      else this.replies.delete(post.parentId);
    }
  }

  /** Up to `limit` live posts, newest first, that appeared before `before`. */
  page(space: string, before: { liveAt: string; id: string } | null, limit: number): { posts: Post[]; more: boolean } {
    const list = this.live.get(space) ?? [];
    let end = list.length;
    if (before) {
      let low = 0;
      while (low < end) {
        const mid = (low + end) >> 1;
        if (list[mid].liveAt! < before.liveAt) low = mid + 1;
        else end = mid;
      }
      // Several can share a moment: carry on from just before the last one seen.
      for (let i = low; i < list.length && list[i].liveAt === before.liveAt; i++) if (list[i].id !== before.id) end = i + 1;
        else break;
    }
    const start = Math.max(0, end - limit);
    return { posts: list.slice(start, end).reverse(), more: start > 0 };
  }

  repliesTo(id: string): Post[] {
    return this.replies.get(id) ?? [];
  }

  postsOf(memberId: string): Post[] {
    return [...(this.byMember.get(memberId) ?? [])];
  }

  /** What moderators have to read: someone in danger first, then reports, then the longest waiting. */
  queue(): Post[] {
    const rank = (p: Post) => (p.urgent || p.reports.some((r) => r.reason === 'danger') ? 0 : p.reports.length ? 1 : 2);
    return [...this.posts.values()]
      .filter((p) => p.status === 'waiting' || p.status === 'hidden' || p.status === 'withdrawn' || (p.status === 'live' && p.reports.length > 0))
      .sort((a, b) => rank(a) - rank(b) || (a.createdAt < b.createdAt ? -1 : 1));
  }

  /** Forgets declined posts past their time, and members long gone who left nothing behind. */
  purge() {
    const now = this.now().getTime();
    const older = (iso: string, days: number) => now - new Date(iso).getTime() > days * DAY;
    for (const post of [...this.posts.values()]) if (post.status === 'declined' && older(post.createdAt, DECLINED_DAYS)) this.erase(post);
    for (const member of [...this.members.values()])
      if (!member.blocked && older(member.lastSeen, QUIET_DAYS) && !this.byMember.get(member.id)?.size) this.removeMember(member.id);
  }

  snapshot(): CommunitySnapshot {
    return {
      version: 1,
      members: [...this.members.values()].map((m) => ({ ...m, tokenHash: this.hashes.get(m.id)! })),
      posts: [...this.posts.values()],
      decisions: this.decisions,
    };
  }

  restore(data: CommunitySnapshot) {
    if (data.version !== 1) throw new Error(`Unknown community data version ${data.version}`);
    for (const { tokenHash, ...member } of data.members) this.keepMember(member, tokenHash);
    for (const post of data.posts) this.index(post);
    this.decisions = data.decisions;
  }
}
