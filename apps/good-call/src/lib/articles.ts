// Articles: short reads for the spaces (src/lib/spaces.ts), on the website and in the app.
// Each space has its own file in src/lib/articles, with its newest articles first.
//
// Every fact comes from the sources listed under it, read on the day in `checked`.
// Written in our own words. A `draft` article is never published: it waits for a
// specialist to review it first (infant safety, health, anything that could do harm if wrong).
// To add one: write it at the top of its space's file, list its sources, and set `checked`
// to today. test/articles.test.ts checks the rest.

import { business } from './articles/business.ts';
import { driving } from './articles/driving.ts';
import { equality } from './articles/equality.ts';
import { living } from './articles/living.ts';
import { media } from './articles/media.ts';
import { money } from './articles/money.ts';
import { parenting } from './articles/parenting.ts';
import { relationships } from './articles/relationships.ts';
import { skills } from './articles/skills.ts';
import type { Article } from './articles/types';
import { wellbeing } from './articles/wellbeing.ts';
import { work } from './articles/work.ts';
import type { SpaceId } from './spaces';

export type { Article, Part } from './articles/types';

const all: Article[] = [...work, ...money, ...wellbeing, ...living, ...skills, ...driving, ...business, ...media, ...relationships, ...equality, ...parenting];

/** Everything published. Drafts wait for a specialist's review. */
export const articles: Article[] = all.filter((article) => !article.draft);
export const draftArticles: Article[] = all.filter((article) => article.draft);

/** A space's own articles, then the ones it shares with another. */
export const articlesIn = (space: SpaceId): Article[] => [...articles.filter((a) => a.spaces[0] === space), ...articles.filter((a) => a.spaces.slice(1).includes(space))];

/** Minutes to read, at a gentle 180 words a minute. */
export function minutesToRead(article: Article): number {
  const words = [article.summary, ...article.parts.flatMap((p) => [p.heading, ...(p.text ?? []), ...(p.list ?? []), p.after ?? '', ...(p.dos ?? []), ...(p.donts ?? [])])]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}
