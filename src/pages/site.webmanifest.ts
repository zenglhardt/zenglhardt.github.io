import type { APIRoute } from 'astro';
import siteConfig from '../../site.config';
import { withBase } from '../lib/config';

export const GET: APIRoute = () => {
  const { profile, seo, base } = siteConfig;
  const manifest = {
    name: profile.name,
    short_name: profile.shortName,
    start_url: withBase('/', base),
    icons: [
      {
        src: withBase('/favicon/android-chrome-192x192.png', base),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: withBase('/favicon/android-chrome-512x512.png', base),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    theme_color: seo.themeColor,
    background_color: seo.themeColor,
    display: 'standalone',
  };

  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
