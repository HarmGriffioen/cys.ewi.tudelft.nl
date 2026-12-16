import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** The three research areas. Keys are used in URLs and in people files. */
export const AREA_KEYS = ['network', 'systems', 'cryptography'] as const;

const people = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Which section of the People page this person appears in. */
      role: z.enum(['faculty', 'postdoc', 'phd', 'support']),
      /** Title as displayed, e.g. "Assistant Professor". */
      position: z.string(),
      /** Research areas. Leave empty for someone who works across all areas. */
      areas: z.array(z.enum(AREA_KEYS)).default([]),
      /** One line on what this person works on. */
      topic: z.string().optional(),
      photo: image().optional(),
      /** Where the card links to: personal homepage first, else TU Delft profile. */
      homepage: z.url().optional(),
      profile: z.url().optional(),
      email: z.email().optional(),
      /** Publication sources. ORCID is fetched automatically; DBLP is used when reachable. */
      orcid: z
        .string()
        .regex(/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/)
        .optional(),
      dblp: z.string().optional(),
      supervisors: z.array(reference('people')).default([]),
      /** Extra affiliation shown under the title, e.g. "Also at SIDN Labs". */
      note: z.string().optional(),
      /** Extra links shown on the card, e.g. a lab website. */
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      /** Lower comes first within a role. */
      order: z.number().default(100),
    }),
});

const areas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/areas' }),
  schema: z.object({
    title: z.string(),
    number: z.number(),
    /** One sentence, used on the home page and in the area header. */
    summary: z.string(),
    topics: z
      .array(
        z.object({
          name: z.string(),
          people: z.array(reference('people')).default([]),
        }),
      )
      .default([]),
  }),
});

const courses = defineCollection({
  loader: file('./src/content/courses.yaml'),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    level: z.enum(['BSc', 'MSc']),
    quarter: z.string().optional(),
    areas: z.array(z.enum(AREA_KEYS)).default([]),
    lecturers: z.array(reference('people')).default([]),
    /** Lecturers from outside the group, by name. Shown before group lecturers. */
    otherLecturers: z.array(z.string()).default([]),
    url: z.url().optional(),
    /** Shown in the "recommended for an MSc thesis in the group" list. */
    thesisPrep: z.boolean().default(false),
  }),
});

export const collections = { people, areas, courses };
