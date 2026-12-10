// Keeps the store on disk as one JSON file, so data survives a restart. Each save
// writes a new file and renames it over the old one, so a crash mid-save never
// leaves a half-written file. Fine for one server and a pilot; the Postgres store
// (db/migrations) is the way to grow past that.

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { MemoryStore, Snapshot } from './store.ts';

export function loadStore(store: MemoryStore, file: string): boolean {
  if (!existsSync(file)) return false;
  store.restore(JSON.parse(readFileSync(file, 'utf8')) as Snapshot);
  return true;
}

export function saveStore(store: MemoryStore, file: string) {
  mkdirSync(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  writeFileSync(temporary, JSON.stringify(store.snapshot()), { mode: 0o600 });
  renameSync(temporary, file);
}
