import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import fs from 'node:fs';
import YAML from 'yaml';
import { loadBib } from './loaders/bibtex';

/** Publications: every entry in src/data/publications.bib. */
const publications = defineCollection({
  loader: async () => loadBib('src/data/publications.bib'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    equal: z.array(z.string()),
    year: z.number().int(),
    month: z.number().int().min(0).max(12),
    venue: z.string().min(1),
    venueFull: z.string(),
    tags: z.array(z.enum(['ai', 'health', 'hardware', 'sustainability'])),
    selected: z.boolean(),
    award: z.string().optional(),
    pdf: z.string().optional(),
    video: z.string().url().optional(),
    project: z.string().url().optional(),
    code: z.string().url().optional(),
    slides: z.string().optional(),
    doi: z.string().optional(),
    abstract: z.string().optional(),
    bibtex: z.string(),
  }),
});

/** News: every item in src/data/news.yaml. `text` is Markdown. */
const news = defineCollection({
  loader: {
    name: 'news-yaml',
    load: async ({ store, parseData, renderMarkdown }) => {
      store.clear();
      const items = YAML.parse(fs.readFileSync('src/data/news.yaml', 'utf8')) as any[];
      for (const [i, item] of items.entries()) {
        const id = `${item.date}-${i}`;
        const data = await parseData({ id, data: item });
        store.set({ id, data, rendered: await renderMarkdown(item.text) });
      }
    },
  },
  schema: z.object({
    date: z.coerce.date(),
    text: z.string(),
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
