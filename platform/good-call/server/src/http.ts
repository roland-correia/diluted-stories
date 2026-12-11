// A small router on Node's own http module: no framework, so nothing to install.

import type { IncomingMessage, ServerResponse } from 'node:http';

export class HttpError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message?: string) {
    super(message ?? code);
    this.status = status;
    this.code = code;
  }
}

export interface Request {
  method: string;
  path: string;
  query: URLSearchParams;
  params: Record<string, string>;
  body: any;
  token: string | undefined;
  /** The caller's address, for rate limits. */
  ip?: string;
  /** The ETag the caller already has, for replies that can be cached. */
  ifNoneMatch?: string;
}

export interface Response {
  status?: number;
  body?: unknown;
  /** The body already as JSON text, for replies made once and sent many times. */
  raw?: string;
  /** Extra headers, such as caching for content anyone may read. */
  headers?: Record<string, string>;
}

/** What a handled request comes to. */
export interface Result {
  status: number;
  body: unknown;
  raw?: string;
  headers?: Record<string, string>;
}

export type Handler = (req: Request) => Response | Promise<Response>;

interface Route {
  method: string;
  pattern: RegExp;
  keys: string[];
  handler: Handler;
}

export class Router {
  routes: Route[] = [];

  add(method: string, path: string, handler: Handler) {
    const keys: string[] = [];
    const pattern = new RegExp(
      '^' + path.replace(/:([a-zA-Z]+)/g, (_, key: string) => (keys.push(key), '([^/]+)')) + '$',
    );
    this.routes.push({ method, pattern, keys, handler });
  }

  async handle(req: Omit<Request, 'params'>): Promise<Result> {
    let pathMatched = false;
    for (const route of this.routes) {
      const match = route.pattern.exec(req.path);
      if (!match) continue;
      pathMatched = true;
      if (route.method !== req.method) continue;
      const params: Record<string, string> = {};
      try {
        route.keys.forEach((key, i) => (params[key] = decodeURIComponent(match[i + 1])));
      } catch {
        return { status: 400, body: { error: 'invalid_path' } };
      }
      try {
        const res = await route.handler({ ...req, params });
        return { status: res.status ?? 200, body: res.body ?? null, raw: res.raw, headers: res.headers };
      } catch (error) {
        if (error instanceof HttpError) return { status: error.status, body: { error: error.code, message: error.message } };
        console.error(error);
        return { status: 500, body: { error: 'server_error' } };
      }
    }
    return pathMatched
      ? { status: 405, body: { error: 'method_not_allowed' } }
      : { status: 404, body: { error: 'not_found' } };
  }
}

const MAX_BODY = 64 * 1024;

/** Sent with every reply. The API serves JSON only, never pages. */
const SECURITY_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
};

async function readBody(req: IncomingMessage): Promise<any> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY) throw new HttpError(413, 'body_too_large');
    chunks.push(chunk as Buffer);
  }
  if (size === 0) return undefined;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'invalid_json');
  }
}

/**
 * Turns a Router into a listener for http.createServer.
 * - `allowedOrigins`: web pages allowed to call the API from a browser (the phone apps
 *   don't need this).
 * - `trustProxy`: take the caller's address from X-Forwarded-For. Only behind a proxy
 *   that sets it; otherwise anyone could choose their own address.
 * - `onWrite`: called after every request that can change data, so it gets saved.
 * - `health`: answers GET /health, for the host's checks: 200 when all is well, 503
 *   when not. It says nothing about the data.
 */
export function listener(
  router: Router,
  options: { allowedOrigins?: string[]; trustProxy?: boolean; onWrite?: () => void; health?: () => { ok: boolean; [key: string]: unknown } } = {},
) {
  const allowed = new Set(options.allowedOrigins ?? []);
  return async (req: IncomingMessage, res: ServerResponse) => {
    let url: URL;
    try {
      url = new URL(req.url ?? '/', 'http://localhost');
    } catch {
      res.writeHead(400, SECURITY_HEADERS).end(JSON.stringify({ error: 'invalid_path' }));
      return;
    }
    if (options.health && url.pathname === '/health' && req.method === 'GET') {
      const health = options.health();
      res.writeHead(health.ok ? 200 : 503, SECURITY_HEADERS).end(JSON.stringify(health));
      return;
    }
    const origin = req.headers.origin;
    const cors: Record<string, string> =
      origin && allowed.has(origin)
        ? {
            'access-control-allow-origin': origin,
            'access-control-allow-headers': 'authorization, content-type',
            'access-control-allow-methods': 'GET, POST, PATCH, DELETE',
            'access-control-max-age': '600',
            vary: 'Origin',
          }
        : {};
    if (req.method === 'OPTIONS') {
      res.writeHead(origin && allowed.has(origin) ? 204 : 403, cors);
      res.end();
      return;
    }
    let result: Result;
    try {
      const auth = req.headers.authorization;
      const forwarded = options.trustProxy ? String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() : '';
      result = await router.handle({
        ip: forwarded || req.socket.remoteAddress || undefined,
        method: req.method ?? 'GET',
        path: url.pathname,
        query: url.searchParams,
        body: await readBody(req),
        token: auth?.startsWith('Bearer ') ? auth.slice(7) : undefined,
        ifNoneMatch: typeof req.headers['if-none-match'] === 'string' ? req.headers['if-none-match'] : undefined,
      });
    } catch (error) {
      result =
        error instanceof HttpError
          ? { status: error.status, body: { error: error.code } }
          : { status: 500, body: { error: 'server_error' } };
    }
    if (req.method !== 'GET' && options.onWrite) options.onWrite();
    res.writeHead(result.status, { ...cors, ...SECURITY_HEADERS, ...result.headers });
    res.end(result.status === 204 || result.status === 304 ? undefined : (result.raw ?? JSON.stringify(result.body)));
  };
}
