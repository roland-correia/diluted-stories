import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, sets, type SetId } from './lib/site';

// A scenario cannot be built without a reason for every answer.
// If a field below is missing or the wrong shape, `npm run build` fails and says which one.
const option = z.object({
  // What the person could do.
  text: z.string(),
  // 'best' = Good call, 'okay' = Could be better, 'risky' = Not the best call.
  call: z.enum(['best', 'okay', 'risky']),
  // The feedback: why this choice helps or harms. Required for every option, not just wrong ones.
  why: z.string().min(40),
});

const scenario = z.object({
  // The group and module it is in, as named in src/lib/site.ts.
  set: z.enum(Object.keys(sets) as [SetId, ...SetId[]]),
  category: z.string(),
  // Position within the module, lowest first.
  order: z.number().int().positive(),
  // The youngest age it is for: 13, 16 or 18.
  minAge: z.union([z.literal(13), z.literal(16), z.literal(18)]),
  // Only when another question takes its place for older people: the last age it is for.
  maxAge: z.union([z.literal(15), z.literal(17)]).optional(),
  title: z.string(),
  // What it is about, for search: "Touch", "Confidentiality".
  topic: z.string(),

  // What is happening. Leave a blank line between paragraphs.
  situation: z.string(),
  question: z.string().default('What is the best call?'),

  options: z
    .array(option)
    .min(3)
    .max(4)
    .refine((options) => options.filter((o) => o.call === 'best').length === 1, {
      message: 'A scenario needs exactly one option with call: best',
    }),

  // The idea to take away, shown once the best answer is found.
  principle: z.string(),

  // Optional. Where it happens, drawn as an illustration: 'cafe', or 'living:baby' to add a
  // baby. Without it, the module's scene is used (src/lib/scene-map.ts).
  scene: z.string().regex(/^[a-z]+(:baby)?$/).optional(),

  // Optional. For a scenario that happens in messages: the conversation, shown on a
  // phone screen in place of the scene. `from` is 'me', 'them' (the person named in
  // `with`), 'system' (a notice from the app) or, in a group chat, a name.
  chat: z
    .object({
      app: z.enum(['text', 'group', 'snap', 'dating', 'dm']),
      with: z.string(),
      status: z.string().optional(),
      messages: z.array(z.object({ from: z.string(), text: z.string(), time: z.string().optional() })).min(1),
    })
    .optional(),

  // New scenarios start as drafts. Drafts show in `npm run dev` but are left out of the live site.
  draft: z.boolean().default(true),
});

const scenarios = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/scenarios' }),
  schema: scenario
    .refine(({ set, category }) => category in categories[set], {
      path: ['category'],
      message: 'Use a module listed for this group in src/lib/site.ts',
    })
    .refine(({ minAge, maxAge }) => maxAge === undefined || maxAge > minAge, {
      path: ['maxAge'],
      message: 'maxAge has to be older than minAge',
    }),
});

export const collections = { scenarios };
