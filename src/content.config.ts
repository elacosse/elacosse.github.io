import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['product', 'research', 'artcade', 'dispatches']),
    publishedDate: z.string(),
    displayDate: z.string().optional(),
    yearLabel: z.string().optional(),
    coverImage: z.string().optional(),
    coverAnimation: z.string().optional(),
    coverCaption: z.string().optional(),
    authors: z.array(
      z.object({
        name: z.string(),
        role: z.string(),
        avatar: z.string(),
        bio: z.string(),
        links: z
          .array(
            z.object({
              label: z.string(),
              url: z.string(),
            })
          )
          .optional(),
      })
    ),
    actions: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  work,
};
