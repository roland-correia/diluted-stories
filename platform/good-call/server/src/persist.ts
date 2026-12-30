// Keeps the store on disk as one JSON file, so data survives a restart. Each save
// writes a new file and renames it over the old one, so a crash mid-save never
// leaves a half-written file. Fine for one server and a pilot; the Postgres store
// (db/migrations) is the way to grow past that.

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { MemoryStore, Snapshot } from './store.ts';

/** Anything that can hand over all it holds: the school store, or the community's (community/store.ts). */
interface Kept {
  snapshot(): unknown;
}

export function loadStore(store: MemoryStore, file: string): boolean {
  if (!existsSync(file)) return false;
  store.restore(JSON.parse(readFileSync(file, 'utf8')) as Snapshot);
  return true;
}

/** Saves straight away, holding everything else up. For tests and for the last save before exiting. */
export function saveStore(store: Kept, file: string) {
  mkdirSync(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  writeFileSync(temporary, JSON.stringify(store.snapshot()), { mode: 0o600 });
  renameSync(temporary, file);
}

/**
 * Saves in the background, a short while after a change. Changes made while a save is
 * being written are gathered into the next one, so a busy lesson costs a save every
 * `delayMs` or so, not one per answer, and requests don't wait for the disk.
 *
 * The cost: if the process is killed outright (not stopped), up to about `delayMs` of
 * changes can be lost. Stopping it normally (SIGTERM, Ctrl-C) saves first: see main.ts.
 */
export class Saver {
  store: Kept;
  file: string;
  delayMs: number;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private writing: Promise<void> | null = null;
  private changedSinceWrite = false;
  /** The last save's error, until a save works again. */
  lastError: Error | null = null;
  lastSavedAt: Date | null = null;

  constructor(store: Kept, file: string, delayMs = 1000) {
    this.store = store;
    this.file = file;
    this.delayMs = delayMs;
  }

  /** Notes a change, and makes sure a save follows it. */
  changed() {
    this.changedSinceWrite = true;
    if (!this.timer && !this.writing) this.timer = setTimeout(() => this.write(), this.delayMs);
  }

  private write(): Promise<void> {
    this.timer = null;
    this.changedSinceWrite = false;
    // The snapshot is taken now, in one go, so it is always a consistent picture.
    const json = JSON.stringify(this.store.snapshot());
    const temporary = `${this.file}.${process.pid}.tmp`;
    this.writing = (async () => {
      try {
        await mkdir(dirname(this.file), { recursive: true });
        await writeFile(temporary, json, { mode: 0o600 });
        await rename(temporary, this.file);
        this.lastError = null;
        this.lastSavedAt = new Date();
      } catch (error) {
        this.lastError = error as Error;
        this.changedSinceWrite = true; // try again
        console.error('Could not save data; will try again', error);
      }
    })().finally(() => {
      this.writing = null;
      if (this.changedSinceWrite && !this.timer) this.timer = setTimeout(() => this.write(), this.lastError ? Math.max(this.delayMs, 5000) : this.delayMs);
    });
    return this.writing;
  }

  /** Writes anything not yet saved, and waits for it. Throws if it can't be saved. */
  async flush() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.writing) await this.writing;
    if (this.changedSinceWrite || this.lastError) {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      await this.write();
    }
    if (this.lastError) throw this.lastError;
  }
}
