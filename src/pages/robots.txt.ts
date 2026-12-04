import type { APIRoute } from 'astro';
import siteConfig from '../../site.config';
import { withBase } from '../lib/config';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(siteConfig.url);
  const sitemapUrl = new URL(withBase('/sitemap.xml', siteConfig.base), origin).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
