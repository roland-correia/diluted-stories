// Staff passwords, hashed with scrypt from Node's own crypto. The settings are one of
// OWASP's recommended scrypt configurations (N=2^16, r=8, p=2). Tests lower them.

import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

export const cost = { N: 2 ** 16, r: 8, p: 2 };
const KEY_LENGTH = 32;
export const MIN_PASSWORD = 10;
const MAX_PASSWORD = 200;

function derive(password: string, salt: Buffer, N: number, r: number, p: number): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    // scrypt needs about 128 * N * r bytes; allow twice that.
    scrypt(password.normalize('NFKC'), salt, KEY_LENGTH, { N, r, p, maxmem: 256 * N * r }, (error, key) => (error ? reject(error) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const { N, r, p } = cost;
  const key = await derive(password, salt, N, r, p);
  return ['scrypt', N, r, p, salt.toString('base64url'), key.toString('base64url')].join('$');
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, N, r, p, salt, key] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64url');
  const given = await derive(password, Buffer.from(salt, 'base64url'), Number(N), Number(r), Number(p));
  return given.length === expected.length && timingSafeEqual(given, expected);
}

let dummy: Promise<string> | undefined;
/**
 * Takes as long as checking a real password, for sign-ins with an unknown email, so
 * the time a reply takes doesn't tell anyone which emails have accounts.
 */
export async function verifyNothing(password: string): Promise<false> {
  dummy ??= hashPassword('not a real password');
  await verifyPassword(password, await dummy);
  return false;
}

/** Why a new password can't be used, or null if it can. */
export function passwordProblem(password: unknown): 'weak_password' | null {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD || password.length > MAX_PASSWORD) return 'weak_password';
  if (!password.trim()) return 'weak_password';
  return null;
}
