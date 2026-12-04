import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config';
import { withBase } from '../lib/config';

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL(siteConfig.url);
  const pages = await getCollection('pages');
  const slugRoutes = pages
    .filter((p) => p.id !== 'about' && !(siteConfig.publications.enabled && p.id === 'publications'))
    .map((p) => `/${p.id}/`)
    .sort();

  const routes = ['/', ...(siteConfig.publications.enabled ? ['/publications/'] : []), ...slugRoutes];
  const urls = routes
    .map((path) => `  <url>\n    <loc>${new URL(withBase(path, siteConfig.base), origin).href}</loc>\n  </url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
