// The website's questions and code, for the scripts that build content from them
// (import-content.ts for the server, app-content.ts for the app). Import website-hooks.ts
// first, so plain Node can load the website's own files.

import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const web = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../apps/good-call');

/** One of the website's own modules, run as it is. */
export const lib = (file: string) => import(pathToFileURL(join(web, 'src/lib', file)).href);

export interface Entry {
  id: string;
  data: any;
}

const YAML = createRequire(join(web, 'package.json'))('yaml') as { parse: (text: string) => any };
const root = join(web, 'src/content/scenarios');

/** Every question on the live website, with the website's defaults (src/content.config.ts). */
const all: Entry[] = readdirSync(root, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.yaml'))
  .sort()
  .map((file) => ({
    id: file.slice(0, -5).replaceAll('\\', '/'),
    data: { question: 'What is the best call?', draft: true, ...YAML.parse(readFileSync(join(root, file), 'utf8')) },
  }))
  .filter((entry) => entry.data.draft === false);

/** A module's questions, in the order the website shows them. */
export const questions = (set: string, module: string): Entry[] =>
  all.filter(({ data }) => data.set === set && data.category === module).sort((a, b) => a.data.order - b.data.order);

export const slugOf = (entry: { id: string }) => entry.id.split('/').pop()!;

export const questionCount = all.length;
