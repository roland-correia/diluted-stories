// The community's API. Adults only, text only, and nothing is shown until a moderator
// has read it. The rules and the filter are the website's own files, so the page, the
// app and this server always agree.
//
//   POST   /v1/community/members                    a made-up name and a token
//   GET    /v1/community/members/me                 your made-up name
//   DELETE /v1/community/members/me                 forget me, and everything I wrote
//   GET    /v1/community/:space/posts?before=       what is live, plus your own
//   POST   /v1/community/:space/posts               write (parentId to reply)
//   DELETE /v1/community/posts/:id                  delete your own
//   POST   /v1/community/posts/:id/report           hide it until a moderator has looked
//   POST   /v1/community/posts/:id/appeal           ask for another look at yours, once
//   GET    /v1/community/moderation/queue           moderators only
//   POST   /v1/community/moderation/posts/:id       moderators only: approve or decline
//   GET    /moderate                                the moderators' page

import { createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkPost, MAX_POST } from '../../../../../apps/good-call/src/lib/post-filter.ts';
import { COMMUNITY_SPACES, REPORT_REASONS, rules, type ReportReason } from '../../../../../apps/good-call/src/lib/community.ts';
import { HttpError, Router, type Request } from '../http.ts';
import { RateLimiter } from '../ratelimit.ts';
import type { CommunityStore, Member, Post } from './store.ts';

export const PAGE = 20;
const MINUTE = 60_000;
const digest = (text: string) => createHash('sha256').update(text).digest();

export interface CommunityDeps {
  store: CommunityStore;
  /** Each moderator's own key, by the name that goes in the record of decisions. */
  moderators: Map<string, string>;
  limiter?: RateLimiter;
}

export function createCommunity({ store, moderators, limiter = new RateLimiter(() => store.now().getTime()) }: CommunityDeps): Router {
  const router = new Router();
  const keys = [...moderators].map(([name, key]) => ({ name, digest: digest(key) }));
  const page = readFileSync(resolve(import.meta.dirname, 'moderate.html'), 'utf8');

  const limit = (key: string, max: number, minutes: number) => {
    if (!limiter.take(key, max, minutes * MINUTE)) throw new HttpError(429, 'too_many_requests');
  };

  function memberOf(req: Request): Member {
    const member = store.memberByToken(req.token);
    if (!member) throw new HttpError(401, 'unauthenticated');
    return member;
  }
  function writerOf(req: Request): Member {
    const member = memberOf(req);
    if (member.blocked) throw new HttpError(403, 'blocked');
    return member;
  }
  function moderatorOf(req: Request): string {
    // Wrong keys are limited, so nobody can guess their way in.
    const given = digest(req.token ?? '');
    const found = keys.filter((k) => timingSafeEqual(k.digest, given))[0];
    if (!found) {
      limit(`moderator:${req.ip}`, 20, 10);
      throw new HttpError(401, 'unauthenticated');
    }
    return found.name;
  }
  function spaceOf(req: Request): string {
    if (!(COMMUNITY_SPACES as readonly string[]).includes(req.params.space)) throw new HttpError(404, 'not_found');
    return req.params.space;
  }
  function postOf(req: Request): Post {
    const post = store.posts.get(req.params.id);
    if (!post) throw new HttpError(404, 'not_found');
    return post;
  }

  /** What anyone may see. Only the writer learns that a post is waiting or was declined, and why. */
  const shown = (post: Post, me: Member | undefined) => {
    const mine = post.memberId === me?.id;
    const status = post.status === 'live' ? 'live' : post.status === 'declined' ? 'declined' : 'waiting';
    return { id: post.id, alias: post.alias, text: post.text, at: post.liveAt ?? post.createdAt, mine, status, ...(mine && status === 'declined' ? { rule: post.rule, appealed: post.appealed } : {}) };
  };
  const seenBy = (post: Post, me: Member | undefined) => post.status === 'live' || (post.memberId === me?.id && post.status !== 'withdrawn');

  // ------------------------------------------------------------ members

  router.add('POST', '/v1/community/members', (req) => {
    if (req.body?.adult !== true) throw new HttpError(400, 'adults_only');
    // Homes, workplaces and phone networks share addresses, so this allows for a crowd.
    limit(`members:${req.ip}`, 60, 60);
    const { member, token } = store.addMember();
    return { status: 201, body: { token, alias: member.alias } };
  });
  router.add('GET', '/v1/community/members/me', (req) => ({ body: { alias: memberOf(req).alias } }));
  router.add('DELETE', '/v1/community/members/me', (req) => {
    store.removeMember(memberOf(req).id);
    return { status: 204 };
  });

  // ------------------------------------------------------------ reading and writing

  router.add('GET', '/v1/community/:space/posts', (req) => {
    const space = spaceOf(req);
    const me = store.memberByToken(req.token);
    const given = req.query.get('before');
    const [liveAt, id] = given?.split('~') ?? [];
    if (given && (!id || Number.isNaN(Date.parse(liveAt)))) throw new HttpError(400, 'invalid_field', 'before');
    const { posts, more } = store.page(space, given ? { liveAt, id } : null, PAGE);
    const last = posts.at(-1);
    const own = !given && me ? store.postsOf(me.id).filter((p) => p.space === space && !p.parentId && p.status !== 'live' && seenBy(p, me)).reverse() : [];
    return {
      body: {
        posts: [...own, ...posts].map((p) => ({ ...shown(p, me), replies: store.repliesTo(p.id).filter((r) => seenBy(r, me)).map((r) => shown(r, me)) })),
        next: more && last ? `${last.liveAt}~${last.id}` : null,
      },
    };
  });

  router.add('POST', '/v1/community/:space/posts', (req) => {
    const space = spaceOf(req);
    const me = writerOf(req);
    const text = req.body?.text;
    if (typeof text !== 'string' || text.length > MAX_POST * 4) throw new HttpError(400, 'invalid_field', 'text');
    // Text and an optional parent, and nothing else: there is no way to attach a photo or file.
    if (Object.keys(req.body).some((key) => key !== 'text' && key !== 'parentId')) throw new HttpError(400, 'text_only');
    const parentId = req.body.parentId;
    if (parentId !== undefined) {
      const parent = store.posts.get(String(parentId));
      if (!parent || parent.status !== 'live' || parent.space !== space || parent.parentId) throw new HttpError(404, 'not_found');
    }
    const checked = checkPost(text);
    if (!checked.ok) return { status: 422, body: { error: 'filtered', problems: checked.problems, needsHelp: checked.needsHelp } };
    limit(`posts:${me.id}`, 6, 60);
    limit(`posts-day:${me.id}`, 30, 24 * 60);
    limit(`posts:${req.ip}`, 120, 60);
    const post = store.addPost({ space, parentId, member: me, text: text.trim(), urgent: checked.needsHelp });
    return { status: 201, body: { ...shown(post, me), needsHelp: checked.needsHelp } };
  });

  router.add('DELETE', '/v1/community/posts/:id', (req) => {
    const me = memberOf(req);
    const post = postOf(req);
    if (post.memberId !== me.id) throw new HttpError(403, 'forbidden');
    store.withdraw(post);
    return { status: 204 };
  });

  router.add('POST', '/v1/community/posts/:id/report', (req) => {
    const me = memberOf(req);
    const post = postOf(req);
    const reason = req.body?.reason;
    if (typeof reason !== 'string' || !Object.hasOwn(REPORT_REASONS, reason)) throw new HttpError(400, 'invalid_field', 'reason');
    if (post.status !== 'live') throw new HttpError(404, 'not_found');
    if (post.reports.some((r) => r.memberId === me.id)) return { status: 204 };
    limit(`reports:${me.id}`, 20, 60);
    post.reports.push({ memberId: me.id, reason: reason as ReportReason, at: store.now().toISOString() });
    // Hidden at once. A post a moderator has already read twice stays up, but is read again.
    if (!post.cleared) store.setStatus(post, 'hidden');
    return { status: 204 };
  });

  router.add('POST', '/v1/community/posts/:id/appeal', (req) => {
    const me = writerOf(req);
    const post = postOf(req);
    if (post.memberId !== me.id) throw new HttpError(403, 'forbidden');
    if (post.status !== 'declined' || post.appealed) throw new HttpError(409, 'cannot_appeal');
    post.appealed = true;
    store.setStatus(post, 'waiting');
    return { status: 204 };
  });

  // ------------------------------------------------------------ moderators

  router.add('GET', '/v1/community/moderation/queue', (req) => {
    const name = moderatorOf(req);
    const queue = store.queue();
    return {
      body: {
        moderator: name,
        waiting: queue.length,
        rules: rules.map((rule) => rule.title),
        posts: queue.slice(0, 50).map((p) => ({
          id: p.id,
          space: p.space,
          alias: p.alias,
          text: p.text,
          status: p.status,
          urgent: p.urgent,
          appealed: p.appealed,
          createdAt: p.createdAt,
          replyTo: p.parentId ? (store.posts.get(p.parentId)?.text ?? null) : null,
          reports: p.reports.map((r) => REPORT_REASONS[r.reason]),
        })),
      },
    };
  });

  router.add('POST', '/v1/community/moderation/posts/:id', (req) => {
    const moderator = moderatorOf(req);
    const post = postOf(req);
    const { decision, rule, block } = req.body ?? {};
    if (decision !== 'approve' && decision !== 'decline') throw new HttpError(400, 'invalid_field', 'decision');
    if (decision === 'decline' && !rules.some((r) => r.title === rule)) throw new HttpError(400, 'invalid_field', 'rule');
    // Two moderators on the same post: the second is told, and changes nothing.
    if (post.status === 'declined' || (post.status === 'live' && !post.reports.length)) throw new HttpError(409, 'already_decided');
    const at = store.now().toISOString();
    store.decisions.push({ at, moderator, postId: post.id, action: decision, ...(decision === 'decline' ? { rule } : {}) });
    if (decision === 'decline' && block === true) {
      const member = store.members.get(post.memberId);
      if (member) member.blocked = true;
      store.decisions.push({ at, moderator, postId: post.id, action: 'block' });
    }
    if (post.status === 'withdrawn') {
      store.erase(post);
    } else if (decision === 'approve') {
      if (post.reports.length) post.cleared = true;
      post.reports = [];
      store.setStatus(post, 'live');
    } else {
      post.rule = rule;
      post.reports = [];
      store.setStatus(post, 'declined');
    }
    return { status: 204 };
  });

  router.add('GET', '/moderate', () => ({
    raw: page,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'sha256-" + scriptHash(page) + "'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    },
  }));
  return router;
}

/** The page's one script, by its hash, so no other script can run there. */
function scriptHash(html: string): string {
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)![1];
  return createHash('sha256').update(script).digest('base64');
}
