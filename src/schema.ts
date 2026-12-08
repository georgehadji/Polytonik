import { z } from 'astro/zod';

/** Text in both site languages. Both are required: the tests fail on a missing translation. */
export const t = z.object({ en: z.string().min(1), el: z.string().min(1) });

export const areas = ['ai', 'apps', 'android', 'web', 'science'] as const;

export const project = z.object({
  title: t,
  area: z.enum(areas),
  order: z.number(),
  flagship: z.boolean().default(false),
  years: z.string(),
  status: t,
  summary: t,
  problem: t,
  built: t,
  stack: z.array(z.string()).min(1),
  facts: z.array(z.object({ value: z.string(), label: t })).default([]),
  repo: z.string().url().optional(),
  repoPublic: z.boolean().default(false),
  live: z.string().url().optional(),
  image: z.object({ src: z.string().startsWith('/images/'), alt: t }),
  more: z.array(z.object({ src: z.string().startsWith('/images/'), alt: t })).default([]),
});

export type Project = z.infer<typeof project>;
