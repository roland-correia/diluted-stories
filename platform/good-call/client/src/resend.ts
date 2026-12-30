// Sends a pupil's waiting answers once the connection is back, without being asked:
// answering offline shouldn't depend on answering again, or reopening the app, to
// reach the class. Tries again after a while, waiting longer each time it fails, and
// never at exactly the same moment as every other phone in the school.

export const FIRST_WAIT = 20_000;
export const LONGEST_WAIT = 5 * 60_000;

interface Sends {
  pending(): Promise<unknown[]>;
  flush(): Promise<{ sent: number; waiting: number }>;
}

interface Clock {
  set: (run: () => void, ms: number) => unknown;
  clear: (timer: any) => void;
  random: () => number;
}

const realClock: Clock = { set: (run, ms) => setTimeout(run, ms), clear: (timer) => clearTimeout(timer), random: Math.random };

export class Resender {
  private wait = FIRST_WAIT;
  private timer: unknown = null;
  /** Counts starts, so a try still under way when the app is left doesn't start a second timer. */
  private run = 0;

  private client: Sends;
  private clock: Clock;

  constructor(client: Sends, clock: Clock = realClock) {
    this.client = client;
    this.clock = clock;
  }

  /** The app is on screen: try now, then keep trying. */
  start() {
    this.stop();
    this.wait = FIRST_WAIT;
    const run = this.run;
    return this.attempt(run);
  }

  /** The app is out of sight, or no pupil is signed in. */
  stop() {
    this.run += 1;
    if (this.timer !== null) this.clock.clear(this.timer);
    this.timer = null;
  }

  private async attempt(run: number): Promise<void> {
    try {
      const before = (await this.client.pending()).length;
      if (before === 0) this.wait = FIRST_WAIT;
      else {
        const { sent, waiting } = await this.client.flush();
        this.wait = waiting === 0 || sent > 0 ? FIRST_WAIT : Math.min(LONGEST_WAIT, this.wait * 2);
      }
    } catch {
      this.wait = Math.min(LONGEST_WAIT, this.wait * 2);
    }
    if (run !== this.run) return;
    this.timer = this.clock.set(() => void this.attempt(run), Math.round(this.wait * (0.75 + this.clock.random() * 0.5)));
  }
}
