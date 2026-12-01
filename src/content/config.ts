import { defineCollection, z } from 'astro:content';

const notes = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    category: z.enum(['presence', 'systems', 'time', 'tools']),
    author: z.string().default('Douglas M. Galloway'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
