import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** "YYYY-MM" month string, e.g. "2025-01". */
const month = z.string().regex(/^\d{4}-\d{2}$/, 'Expected YYYY-MM');

/** One job per YAML file in src/content/experience/. */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string(),
    start: month,
    /** Omit for a current position. */
    end: month.optional(),
    type: z.enum(['full-time', 'internship']).default('full-time'),
    highlights: z.array(z.object({ title: z.string(), description: z.string() })),
    tech: z.array(z.string()).default([]),
  }),
});

/** One project per Markdown file in src/content/projects/. The body becomes the detail page. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Where the project was done (company / school / personal). */
    context: z.string(),
    period: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    /** Lower comes first. */
    order: z.number().default(100),
    links: z
      .array(z.object({ label: z.string(), url: z.url() }))
      .default([]),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: z.object({
    school: z.string(),
    degree: z.string(),
    location: z.string(),
    start: z.number(),
    end: z.number(),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({
    category: z.string(),
    order: z.number(),
    items: z.array(z.string()),
  }),
});

export const collections = { experience, projects, education, skills };
