import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Translatable text: { fr: "...", en: "..." }. */
const l10n = z.object({ fr: z.string(), en: z.string() });

/** "YYYY-MM" month string, e.g. "2025-01". */
const month = z.string().regex(/^\d{4}-\d{2}$/, 'Expected YYYY-MM');

/** One job per YAML file in src/content/experience/. Text fields are { fr, en }. */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    /** Logo file name (without extension) in src/assets/logos/. Monogram fallback if missing. */
    logo: z.string().optional(),
    role: l10n,
    location: l10n,
    start: month,
    /** Omit for a current position. */
    end: month.optional(),
    type: z.enum(['full-time', 'internship']).default('full-time'),
    /** `project`: slug of a related project; if it has an architecture diagram, a link to it is shown. */
    highlights: z.array(z.object({ title: l10n, description: l10n, project: z.string().optional() })),
    tech: z.array(z.string()).default([]),
  }),
});

/**
 * One Markdown file per project PER LANGUAGE: src/content/projects/fr/<slug>.md and .../en/<slug>.md
 * (same <slug> in both). Entry ids are "fr/<slug>" / "en/<slug>". The body becomes the detail page.
 */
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
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.json'),
  schema: z.object({
    school: z.string(),
    /** Logo file name (without extension) in src/assets/logos/. Monogram fallback if missing. */
    logo: z.string().optional(),
    degree: l10n,
    location: l10n,
    start: z.number(),
    end: z.number(),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({
    category: l10n,
    order: z.number(),
    items: z.array(z.string()),
  }),
});

export const collections = { experience, projects, education, skills };
