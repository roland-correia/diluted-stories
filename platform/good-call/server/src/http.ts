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
}

export interface Response {
  status?: number;
  body?: unknown;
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

  async handle(req: Omit<Request, 'params'>): Promise<{ status: number; body: unknown }> {
    let pathMatched = false;
    for (const route of this.routes) {
      const match = route.pattern.exec(req.path);
      if (!match) continue;
      pathMatched = true;
      if (route.method !== req.method) continue;
      const params: Record<string, string> = {};
      route.keys.forEach((key, i) => (params[key] = decodeURIComponent(match[i + 1])));
      try {
        const res = await route.handler({ ...req, params });
        return { status: res.status ?? 200, body: res.body ?? null };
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

/** Turns a Router into a listener for http.createServer. */
export function listener(router: Router) {
  return async (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let result: { status: number; body: unknown };
    try {
      const auth = req.headers.authorization;
      result = await router.handle({
        method: req.method ?? 'GET',
        path: url.pathname,
        query: url.searchParams,
        body: await readBody(req),
        token: auth?.startsWith('Bearer ') ? auth.slice(7) : undefined,
      });
    } catch (error) {
      result =
        error instanceof HttpError
          ? { status: error.status, body: { error: error.code } }
          : { status: 500, body: { error: 'server_error' } };
    }
    res.writeHead(result.status, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    });
    res.end(JSON.stringify(result.body));
  };
}
