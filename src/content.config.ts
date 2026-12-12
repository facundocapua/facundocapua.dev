import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Long-form "about" copy, one file per locale (es.md, en.md). */
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

/** /now page, one file per locale (es.md, en.md). */
const now = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/now' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    /**
     * Open work. `branch` ties an item to a career branch (src/data/career.ts);
     * side projects have no branch and point to their public `repo` instead.
     */
    items: z
      .array(
        z.object({
          text: z.string(),
          branch: z.enum(['main', 'cloud', 'ai']).optional(),
          repo: z.string().url().optional(),
        }),
      )
      .min(1),
  }),
});

export const collections = { about, now };
