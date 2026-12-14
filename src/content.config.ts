import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areaIds } from './data/site';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    area: z.enum(areaIds),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    year: z.number().int().optional(),
    featured: z.boolean().default(false),
    // Set draft: true to keep a project off the live site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
