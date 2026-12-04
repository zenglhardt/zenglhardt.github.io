import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { bibLoader } from './loaders/bibtex';
import { newsLoader } from './loaders/news';
import { tagLabels } from './site';

const tagKeys = Object.keys(tagLabels) as [string, ...string[]];

/** Publications: every entry in src/data/publications.bib. */
const publications = defineCollection({
  loader: bibLoader('src/data/publications.bib'),
  schema: z.object({
    title: z.string().min(1),
    authors: z.array(z.string()).min(1),
    equal: z.array(z.string()),
    year: z.number().int().min(1900),
    month: z.number().int().min(0).max(12),
    venue: z.string().min(1),
    venueFull: z.string(),
    tags: z.array(z.enum(tagKeys)),
    selected: z.boolean(),
    award: z.string().optional(),
    pdf: z.string().optional(),
    paper: z.url().optional(),
    video: z.url().optional(),
    project: z.url().optional(),
    code: z.url().optional(),
    slides: z.string().optional(),
    doi: z.string().optional(),
    abstract: z.string().optional(),
    bibtex: z.string(),
  }),
});

/** News: every item in src/data/news.yaml. `text` is Markdown. */
const news = defineCollection({
  loader: newsLoader('src/data/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    text: z.string().min(1),
    /** Optional citation key from publications.bib; adds a link to that paper. */
    pub: z.string().optional(),
  }),
});

/** Free-form Markdown sections (e.g. the bio) in src/content/pages/. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string().optional() }),
});

export const collections = { publications, news, pages };
