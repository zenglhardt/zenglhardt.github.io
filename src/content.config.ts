import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Publications: one Markdown file per paper in src/content/publications/.
 * Frontmatter holds the metadata; the Markdown body is the abstract.
 */
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    /** Authors (by name) who contributed equally; marked with * */
    equal_contribution: z.array(z.string()).optional(),
    venue: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.enum(['ai', 'health', 'hardware', 'sustainability'])).default([]),
    award: z.string().optional(),
    /** Paths are relative to public/, e.g. /pdfs/paper.pdf */
    pdf: z.string().optional(),
    thumbnail: z.string().optional(),
    video: z.string().url().optional(),
    project: z.string().url().optional(),
    code: z.string().url().optional(),
    citation: z.string().optional(),
    bibtex: z.string().optional(),
  }),
});

/** News: one short Markdown file per item in src/content/news/. */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),
  }),
});

/** Free-form Markdown sections (e.g. the bio) in src/content/pages/. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

export const collections = { publications, news, pages };
