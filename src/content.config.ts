import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      image: z.object({
        url: z.string(),
        alt: z.string().optional(),
      }).optional(),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
    }),
});

const recipes = defineCollection({
  loader: glob({ base: './src/content/recipes', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      image: z.object({
        url: z.string(),
        alt: z.string().optional(),
      }).optional(),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
    }),
});

const resources = defineCollection({
  loader: glob({ base: './src/content/resources', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      image: z.object({
        url: z.string(),
        alt: z.string().optional(),
      }).optional(),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
    }),
});

export const collections = { blog, recipes, resources };