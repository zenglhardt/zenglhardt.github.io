import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import siteConfig from './site.config';
import { isExternalHref, withBase } from './src/lib/config';

export default defineConfig({
  site: siteConfig.url,
  base: siteConfig.base,
  markdown: {
    processor: satteri({
      hastPlugins: [
        {
          // Prefix root-relative links with `base` and open external http(s)/PDF links in a new tab.
          name: 'site-links',
          element: {
            filter: ['a'],
            visit(node, ctx) {
              const href = node.properties?.href;
              if (typeof href === 'string') {
                const resolved = href.startsWith('/') ? withBase(href, siteConfig.base) : href;
                if (resolved !== href) ctx.setProperty(node, 'href', resolved);
                if (isExternalHref(resolved)) {
                  ctx.setProperty(node, 'target', '_blank');
                  ctx.setProperty(node, 'rel', 'noopener noreferrer');
                }
              }
            },
          },
        },
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
