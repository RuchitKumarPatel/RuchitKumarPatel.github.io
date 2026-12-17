import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areaIds } from './data/site';
import { logoKeys } from './data/logos';

// "YYYY-MM" (e.g. "2025-04") or just "YYYY" when the month is unknown. Used for sorting and display.
const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY-MM or YYYY');

const link = z.object({ label: z.string(), href: z.string().url() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    area: z.enum(areaIds),
    tags: z.array(z.string()).default([]),
    // Where it was done, e.g. "TUM AMI Lab & Airbus" or "Independent".
    org: z.string().optional(),
    // Organization logos shown next to the org, keys from src/data/logos.ts.
    logos: z.array(z.enum(logoKeys)).default([]),
    start: yearMonth,
    end: yearMonth.optional(), // omit for a single-month project or one still running (see ongoing)
    ongoing: z.boolean().default(false),
    award: z.string().optional(), // e.g. "3rd place"
    repo: z.string().url().optional(), // primary code link
    demo: z.string().url().optional(),
    links: z.array(link).default([]), // extra links: paper, preprint, team repo...
    featured: z.boolean().default(false),
    // Set draft: true to keep a project off the live site.
    draft: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    // Organization logos shown next to the org, keys from src/data/logos.ts.
    logos: z.array(z.enum(logoKeys)).default([]),
    location: z.string().optional(),
    kind: z.enum(['work', 'research', 'thesis', 'volunteering']),
    start: yearMonth,
    end: yearMonth.optional(), // omit if ongoing or upcoming
    upcoming: z.boolean().default(false),
    grade: z.string().optional(),
    summary: z.string().max(400),
    stack: z.array(z.string()).default([]),
    // ids (file names without .md) of related entries in src/content/projects
    projects: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    // e.g. "M.Sc. Electrical Engineering and Information Technology"
    degree: z.string(),
    institution: z.string(),
    // Organization logos shown next to the institution, keys from src/data/logos.ts.
    logos: z.array(z.enum(logoKeys)).default([]),
    location: z.string().optional(),
    start: yearMonth,
    end: yearMonth.optional(), // omit while still studying
    grade: z.string().optional(), // final grade, as printed, e.g. "1.6" or "8.95/10 CPI"
    thesisGrade: z.string().optional(),
    thesis: z.string().optional(), // thesis title
    summary: z.string().max(400).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, experience, education };
