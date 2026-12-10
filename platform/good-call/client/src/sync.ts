// The app's link to the API, written without React Native so it runs and is tested
// in Node. The Expo app passes in its own storage (AsyncStorage) and fetch.
//
// Answers are saved on the device first and sent when there is a connection. Each
// carries an id made on the device, so sending one twice never counts it twice.

export interface KeyValue {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

export interface PendingAttempt {
  id: string;
  scenarioId: string;
  optionIndex: number;
  msToAnswer?: number;
  /** When it was answered on the device, for showing it in order before it is sent. */
  answeredAt: string;
}

type Fetch = (url: string, init: { method: string; headers: Record<string, string>; body?: string }) => Promise<{ status: number; json(): Promise<any> }>;

const QUEUE_KEY = 'gc-pending-attempts';
const TOKEN_KEY = 'gc-token';

export interface FlushResult {
  sent: number;
  /** Refused for good (for example a scenario no longer visible); dropped from the queue. */
  dropped: number;
  /** Still waiting: offline, or the server was unavailable. */
  waiting: number;
}

export class SyncClient {
  base: string;
  storage: KeyValue;
  fetch: Fetch;
  newId: () => string;
  flushing: Promise<FlushResult> | null = null;
  followUp: Promise<FlushResult> | null = null;
  /** Every change to the queue waits its turn, so two changes never overwrite each other. */
  private queueLock: Promise<unknown> = Promise.resolve();

  constructor(options: { base: string; storage: KeyValue; fetch: Fetch; newId: () => string }) {
    this.base = options.base.replace(/\/$/, '');
    this.storage = options.storage;
    this.fetch = options.fetch;
    this.newId = options.newId;
  }

  async token() {
    return this.storage.getItem(TOKEN_KEY);
  }

  async setToken(token: string | null) {
    if (token) await this.storage.setItem(TOKEN_KEY, token);
    else await this.storage.removeItem(TOKEN_KEY);
  }

  async request(method: string, path: string, body?: unknown) {
    const token = await this.token();
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (token) headers.authorization = `Bearer ${token}`;
    const res = await this.fetch(`${this.base}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const data = res.status === 204 ? null : await res.json();
    return { status: res.status, data };
  }

  async joinClass(code: string, displayName: string, ageBand: string) {
    const { status, data } = await this.request('POST', '/v1/auth/class-code', { code, displayName, ageBand });
    if (status !== 201) throw new Error(data?.error ?? `status ${status}`);
    await this.setToken(data.token);
    return data.userId as string;
  }

  async pending(): Promise<PendingAttempt[]> {
    const raw = await this.storage.getItem(QUEUE_KEY);
    if (!raw) return [];
    try {
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  async savePending(list: PendingAttempt[]) {
    if (list.length) await this.storage.setItem(QUEUE_KEY, JSON.stringify(list));
    else await this.storage.removeItem(QUEUE_KEY);
  }

  private changeQueue<T>(change: (list: PendingAttempt[]) => { list: PendingAttempt[]; result: T }): Promise<T> {
    const run = this.queueLock.then(async () => {
      const { list, result } = change(await this.pending());
      await this.savePending(list);
      return result;
    });
    this.queueLock = run.catch(() => undefined);
    return run;
  }

  /** Records an answer on the device straight away, then tries to send everything waiting. */
  async answer(scenarioId: string, optionIndex: number, msToAnswer?: number): Promise<PendingAttempt> {
    const attempt: PendingAttempt = { id: this.newId(), scenarioId, optionIndex, msToAnswer, answeredAt: new Date().toISOString() };
    await this.changeQueue((list) => ({ list: [...list, attempt], result: undefined }));
    this.flush().catch(() => {});
    return attempt;
  }

  /**
   * Sends waiting answers, oldest first. One flush runs at a time; a call made while one
   * is running gets a single follow-up flush, which picks up anything added meanwhile.
   */
  flush(): Promise<FlushResult> {
    if (!this.flushing) {
      this.flushing = this.doFlush().finally(() => (this.flushing = null));
      return this.flushing;
    }
    if (!this.followUp) {
      this.followUp = this.flushing
        .catch(() => undefined)
        .then(() => {
          this.followUp = null;
          return this.flush();
        });
    }
    return this.followUp;
  }

  private async doFlush(): Promise<FlushResult> {
    const queue = await this.pending();
    const done = new Set<string>();
    let sent = 0;
    let dropped = 0;
    for (const attempt of queue) {
      let status: number;
      try {
        ({ status } = await this.request('POST', '/v1/attempts', {
          id: attempt.id,
          scenarioId: attempt.scenarioId,
          optionIndex: attempt.optionIndex,
          msToAnswer: attempt.msToAnswer,
        }));
      } catch {
        break; // Offline: keep this and everything after it, in order.
      }
      if (status === 200 || status === 201) {
        sent += 1;
        done.add(attempt.id);
      } else if (status === 401 || status === 429 || status >= 500) {
        break; // Signed out, or the server is busy: try again later.
      } else {
        // 400, 403, 404, 409: sending it again would get the same answer.
        dropped += 1;
        done.add(attempt.id);
      }
    }
    // Answers made while this flush ran are kept, as are any not reached.
    const waiting = await this.changeQueue((list) => {
      const remaining = list.filter((a) => !done.has(a.id));
      return { list: remaining, result: remaining.length };
    });
    return { sent, dropped, waiting };
  }
}

/** For tests and the web: a KeyValue kept in memory. */
export class MemoryKeyValue implements KeyValue {
  map = new Map<string, string>();
  async getItem(key: string) {
    return this.map.get(key) ?? null;
  }
  async setItem(key: string, value: string) {
    this.map.set(key, value);
  }
  async removeItem(key: string) {
    this.map.delete(key);
  }
}
