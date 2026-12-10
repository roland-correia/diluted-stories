// Short-lived signed access tokens (JWT, HS256), made with Node's own crypto.
// In production the secret comes from the host's secret store, never the code.

import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { HttpError } from './http.ts';

export interface Claims {
  /** A user's id, or a trial session's id. */
  sub: string;
  kind: 'user' | 'trial';
  exp: number;
}

const ACCESS_SECONDS = 15 * 60;
const b64 = (value: Buffer | string) => Buffer.from(value).toString('base64url');

export class Tokens {
  secret: Buffer;
  now: () => number;

  constructor(secret: string | undefined, now: () => number = Date.now) {
    if (!secret && process.env.NODE_ENV === 'production') throw new Error('TOKEN_SECRET is required in production');
    this.secret = secret ? Buffer.from(secret) : randomBytes(32);
    this.now = now;
  }

  sign(sub: string, kind: Claims['kind'], seconds = ACCESS_SECONDS): string {
    const header = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = b64(JSON.stringify({ sub, kind, exp: Math.floor(this.now() / 1000) + seconds }));
    const signature = b64(createHmac('sha256', this.secret).update(`${header}.${payload}`).digest());
    return `${header}.${payload}.${signature}`;
  }

  verify(token: string | undefined): Claims {
    if (!token) throw new HttpError(401, 'unauthenticated');
    const [header, payload, signature] = token.split('.');
    if (!header || !payload || !signature) throw new HttpError(401, 'invalid_token');
    const expected = createHmac('sha256', this.secret).update(`${header}.${payload}`).digest();
    const given = Buffer.from(signature, 'base64url');
    // Decoding is lenient, so only the exact encoding this server issued is accepted.
    if (given.toString('base64url') !== signature) throw new HttpError(401, 'invalid_token');
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) throw new HttpError(401, 'invalid_token');
    let claims: Claims;
    try {
      claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
      if (JSON.parse(Buffer.from(header, 'base64url').toString('utf8')).alg !== 'HS256') throw new Error('alg');
    } catch {
      throw new HttpError(401, 'invalid_token');
    }
    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= this.now()) throw new HttpError(401, 'token_expired');
    return claims;
  }
}
