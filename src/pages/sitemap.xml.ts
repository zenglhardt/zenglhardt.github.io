import type { APIRoute } from 'astro';

const ROUTES = ['/', '/publications/', '/contact/'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://zachary.englhardt.com');
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map(
    (path) => `  <url>\n    <loc>${new URL(path, base).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  ).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
