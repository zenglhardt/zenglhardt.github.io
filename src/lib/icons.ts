/**
 * Cohesive 24x24, 1.75px-stroke SVG icon registry (Lucide-inspired academic & UI icons).
 * Users can override or extend via `site.config.ts` (`customIcons`) or by dropping
 * `.svg` files into `src/assets/icons/<name>.svg`.
 */
import siteConfig from '../../site.config';

export interface IconDef {
  body: string;
  viewBox?: string;
  /** Filled icons (like the award star) use fill="currentColor" instead of stroke. */
  filled?: boolean;
  /** Raw full <svg>...</svg> string when provided via file or full custom markup. */
  rawSvg?: string;
}

export const BUILTIN_ICONS: Record<string, IconDef> = {
  mail: {
    body: '<rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />',
  },
  scholar: {
    body: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  },
  github: {
    body: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />',
  },
  linkedin: {
    body: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />',
  },
  orcid: {
    body: '<circle cx="12" cy="12" r="9.5" /><path d="M8.5 10.2V16" /><circle cx="8.5" cy="7.5" r="0.6" fill="currentColor" stroke="none" /><path d="M12 16V8.5h2.2a3.75 3.75 0 0 1 0 7.5H12Z" />',
  },
  x: {
    body: '<path d="M4 4l16 16" /><path d="M20 4L4 20" />',
  },
  bluesky: {
    body: '<path d="M12 11.5C10.2 7.5 6.8 4.5 4.5 4.5c-1.1 0-1.5.9-1.5 2.2 0 2.5.9 5.5 2.4 6.5 1.1.7 2.8.8 4.1.4-2.1.6-3.7 1.8-2.9 3.6.7 1.6 2.8 1.9 4.4.4.6-.5 1-1.3 1-1.3s.4.8 1 1.3c1.6 1.5 3.7 1.2 4.4-.4.8-1.8-.8-3-2.9-3.6 1.3.4 3 .3 4.1-.4 1.5-1 2.4-4 2.4-6.5 0-1.3-.4-2.2-1.5-2.2-2.3 0-5.7 3-7.5 7z" />',
  },
  mastodon: {
    body: '<path d="M20 11.5c0 4.5-3.2 5.7-6.8 5.7-1.5 0-3.2-.2-4.2-.5v1.3c1.1 1.4 3.4 1.8 5.8 1.5" /><path d="M20 11.5V8.8C20 5.5 17.5 4 12 4S4 5.5 4 8.8v4.7c0 3.7 2.2 6.5 6 6.5" /><path d="M8.5 13V9.8a1.75 1.75 0 0 1 3.5 0V12v-2.2a1.75 1.75 0 0 1 3.5 0V13" />',
  },
  arxiv: {
    body: '<path d="M6.5 4.5L17.5 19.5" /><path d="M17.5 4.5L6.5 19.5" /><path d="M5 10.5l7-4.5 7 4.5" />',
  },
  'semantic-scholar': {
    body: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 16.5z" /><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 0 2.5-2.5z" />',
  },
  huggingface: {
    body: '<circle cx="12" cy="11.5" r="7.5" /><path d="M9 13.5c.8 1.2 2 1.8 3 1.8s2.2-.6 3-1.8" /><path d="M9 9.5h.01" /><path d="M15 9.5h.01" /><path d="M4.5 15.5c-.8.5-1.5 1.5-1.5 2.5 0 1.2 1 2 2.2 2 1 0 1.8-.5 2.3-1.2" /><path d="M19.5 15.5c.8.5 1.5 1.5 1.5 2.5 0 1.2-1 2-2.2 2-1 0-1.8-.5-2.3-1.2" />',
  },
  youtube: {
    body: '<rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9.25l5 2.75-5 2.75z" />',
  },
  globe: {
    body: '<circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19" /><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19" />',
  },
  cv: {
    body: '<path d="M14.5 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-12z" /><path d="M14 2.5v5h5" /><path d="M8.5 12.5h7" /><path d="M8.5 16h5" />',
  },
  rss: {
    body: '<path d="M4 11a9 9 0 0 1 9 9" /><path d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.2" />',
  },
  calendar: {
    body: '<rect width="18" height="17" x="3" y="4.5" rx="2" /><path d="M16 2.5v4" /><path d="M8 2.5v4" /><path d="M3 10h18" />',
  },
  location: {
    body: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
  },
  external: {
    viewBox: '0 0 16 16',
    body: '<path d="M5 11L11 5M11 5H6.5M11 5V9.5" />',
  },
  award: {
    viewBox: '0 0 16 16',
    filled: true,
    body: '<path d="M8 1.5l1.9 3.85 4.25.62-3.07 3 .72 4.23L8 11.2l-3.8 2 .72-4.23-3.07-3 4.25-.62L8 1.5z" />',
  },
  chevron: {
    viewBox: '0 0 16 16',
    body: '<path d="M6 3.5L10.5 8L6 12.5" />',
  },
};

// Optional user-dropped SVG files in src/assets/icons/<name>.svg
const customSvgFiles = import.meta.glob<string>('../assets/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const fileIcons: Record<string, IconDef> = {};
for (const [filePath, raw] of Object.entries(customSvgFiles)) {
  const name = filePath.split('/').pop()?.replace(/\.svg$/i, '');
  if (name) fileIcons[name] = { body: '', rawSvg: raw.trim() };
}

export function resolveIcon(name: string): IconDef {
  // Precedence: site.config.ts customIcons > src/assets/icons/<name>.svg > built-in registry
  const custom = siteConfig.customIcons[name];
  if (custom !== undefined) {
    const trimmed = custom.trim();
    if (/^<svg\b/i.test(trimmed)) return { body: '', rawSvg: trimmed };
    return { body: trimmed };
  }
  if (fileIcons[name]) return fileIcons[name];
  if (BUILTIN_ICONS[name]) return BUILTIN_ICONS[name];

  const available = [
    ...new Set([...Object.keys(BUILTIN_ICONS), ...Object.keys(fileIcons), ...Object.keys(siteConfig.customIcons)]),
  ].sort();
  throw new Error(
    `Unknown icon "${name}". Available icons: ${available.join(', ')}. You can also add custom SVGs in site.config.ts (customIcons) or src/assets/icons/<name>.svg.`,
  );
}
