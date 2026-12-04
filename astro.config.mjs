// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://zachary.englhardt.com',
  markdown: {
    processor: satteri({
      hastPlugins: [
        {
          // Open external http(s) links and PDFs in a new tab inside Markdown content.
          name: 'external-links',
          element: {
            filter: ['a'],
            visit(node, ctx) {
              const href = node.properties?.href;
              if (typeof href === 'string' && /^https?:\/\/|\.pdf(?:$|[?#])/i.test(href)) {
                ctx.setProperty(node, 'target', '_blank');
                ctx.setProperty(node, 'rel', 'noopener noreferrer');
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
