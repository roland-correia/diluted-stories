// Counts requests in fixed windows, in memory. Enough for one server; several servers
// behind a load balancer would need a shared counter instead (see README).

export class RateLimiter {
  hits = new Map<string, { count: number; resetAt: number }>();
  now: () => number;

  constructor(now: () => number = Date.now) {
    this.now = now;
  }

  /** Counts one request against `key`. False once there have been `limit` in the window. */
  take(key: string, limit: number, windowMs: number): boolean {
    const now = this.now();
    let entry = this.hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      this.hits.set(key, entry);
    }
    entry.count += 1;
    if (this.hits.size > 50_000) this.sweep();
    return entry.count <= limit;
  }

  /** Forgets windows that have ended. */
  sweep() {
    const now = this.now();
    for (const [key, entry] of this.hits) if (entry.resetAt <= now) this.hits.delete(key);
  }
}
