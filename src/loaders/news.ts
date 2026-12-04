/** Astro content loader for src/data/news.yaml (a list of { date, text, pub? }). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';
import YAML from 'yaml';

const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>|\[|\]\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

export function newsLoader(relPath: string): Loader {
  return {
    name: 'news-yaml',
    load: async ({ store, parseData, renderMarkdown, config, watcher, logger }) => {
      const file = path.join(fileURLToPath(config.root), relPath);
      const sync = async () => {
        const raw = fs.readFileSync(file, 'utf8');
        const items = (raw.trim() ? YAML.parse(raw) : null) ?? [];
        if (!Array.isArray(items)) throw new Error(`${relPath} must be a list of news items`);
        const entries = [];
        const ids = new Set<string>();
        for (const item of items) {
          // Stable id from date + text, so adding an item doesn't renumber the others.
          let id = `${item?.date}-${slug(String(item?.text ?? ''))}`;
          while (ids.has(id)) id += '-x';
          ids.add(id);
          const data = await parseData({ id, data: item });
          entries.push({ id, data, rendered: await renderMarkdown(String(item.text)) });
        }
        store.clear(); // only after every item validated
        for (const e of entries) store.set(e);
      };
      await sync();
      watcher?.add(file);
      watcher?.on('change', async (changed) => {
        if (path.resolve(changed) !== file) return;
        try { await sync(); logger.info('Reloaded news.yaml'); } catch (e) { logger.error(String(e)); }
      });
    },
  };
}
