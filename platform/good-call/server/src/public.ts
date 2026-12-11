// Content anyone may read, for the free trial.
//
// Trying Good Call needs no account and keeps nothing on the server: the answers stay
// on the device. So these replies are the same for everyone of an age. Each is made
// once, kept while the server runs, and marked so a CDN and the phone can keep it too.
// They need no data and no other server, so any number of these servers can run side
// by side (npm run start:public, see public-main.ts) behind a CDN, however many
// people try it.

import { createHash } from 'node:crypto';
import { HttpError, type Request, type Router } from './http.ts';
import { type AgeBand, type Content, ageOf, visibleCourses } from './content.ts';

const AGE_BANDS: AgeBand[] = ['under13', '13to15', '16to17', 'adult'];

/** Five minutes fresh; a CDN may keep serving it for a day while it checks for a newer one. */
export const PUBLIC_CACHE = 'public, max-age=300, stale-while-revalidate=86400';

/**
 * Whether an If-None-Match header names this ETag. It may list several, and a CDN
 * that compresses a reply often marks its ETag weak (W/"…"), which still matches.
 */
export function matches(header: string | undefined, etag: string): boolean {
  if (!header) return false;
  return header.split(',').some((t) => {
    const tag = t.trim();
    return tag === '*' || tag.replace(/^W\//, '') === etag;
  });
}

export function addPublicRoutes(router: Router, content: Content) {
  const made = new Map<string, { raw: string; etag: string }>();

  /** A reply for anyone: made the first time it's asked for, then sent as it is. */
  function reply(req: Request, key: string, make: () => unknown) {
    let r = made.get(key);
    if (!r) {
      const raw = JSON.stringify(make());
      r = { raw, etag: `"${createHash('sha256').update(raw).digest('base64url').slice(0, 27)}"` };
      made.set(key, r);
    }
    const headers = { 'cache-control': PUBLIC_CACHE, etag: r.etag, vary: 'Origin' };
    if (matches(req.ifNoneMatch, r.etag)) return { status: 304, headers };
    return { raw: r.raw, headers };
  }

  const bandOf = (req: Request): AgeBand => {
    const band = req.query.get('ageBand') ?? '13to15';
    if (!(AGE_BANDS as string[]).includes(band)) throw new HttpError(400, 'invalid_field', 'ageBand');
    return band as AgeBand;
  };
  const coursesFor = (band: AgeBand) => visibleCourses(content, { hiddenCourses: [], orgAge: 18, userAge: ageOf(band), withdrawnFromSexEducation: false });

  router.add('GET', '/v1/public/catalogue', (req) => {
    const band = bandOf(req);
    return reply(req, `catalogue:${band}`, () => ({
      version: content.version,
      // Each course's first episode is open; the rest shows what it holds, locked.
      courses: coursesFor(band).map((c) => ({
        id: c.id,
        name: c.name,
        modules: c.modules.map((m, i) => ({ id: m.id, name: m.name, blurb: m.blurb, open: i === 0, words: i === 0 ? m.words : undefined })),
      })),
    }));
  });

  router.add('GET', '/v1/public/episodes/:course/:module', (req) => {
    const band = bandOf(req);
    const { course, module } = req.params;
    const found = coursesFor(band).find((c) => c.id === course);
    // Only each course's first episode is open without an account.
    if (!found?.modules.some((m) => m.id === module)) throw new HttpError(404, 'not_found');
    const first = found.modules[0];
    if (first.id !== module) throw new HttpError(403, 'locked');
    return reply(req, `episode:${band}:${course}:${module}`, () => ({ module: first, scenarios: first.scenarios.map((id) => content.scenarios[id]) }));
  });
}
