import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { bibLoader } from './loaders/bibtex';
import { newsLoader } from './loaders/news';
import siteConfig from '../site.config';

const tagKeys = Object.keys(siteConfig.publications.tags);
const tagSchema =
  tagKeys.length > 0 ? z.array(z.enum(tagKeys as [string, ...string[]])) : z.array(z.string());

/** Publications: every entry in src/data/publications.bib. */
const publications = defineCollection({
  loader: bibLoader('src/data/publications.bib'),
  schema: z.object({
    title: z.string().min(1),
    authors: z.array(z.string()).min(1),
    equal: z.array(z.string()),
    year: z.number().int().min(1500),
    month: z.number().int().min(0).max(12),
    venue: z.string().min(1),
    venueFull: z.string(),
    tags: tagSchema,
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

/** Free-form Markdown pages (about.md on home, plus any <slug>.md routed to /<slug>/). */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { publications, news, pages };
