/**
 * Site configuration schema, defaults, runtime validation, and base-path helpers.
 * Pure TypeScript (no `astro:*` imports) so `astro.config.ts` and `src/**` can both import it.
 */
export { isExternalHref, externalAttrs } from './links';

export interface NavItem {
  label: string;
  href: string;
  /** Set true to open this nav item in a new tab with an external-link arrow (↗) and no active underline. */
  external?: boolean;
}

export interface ProfileLink {
  label: string;
  href: string;
  /** Built-in icon key (see src/lib/icons.ts), customIcons key, or src/assets/icons/<name>.svg. */
  icon?: string;
}

export interface FooterCredit {
  prefix?: string;
  label: string;
  href: string;
}

const DEFAULT_FOOTER_CREDIT: FooterCredit = {
  prefix: 'Built with ',
  label: 'astro-academic',
  href: 'https://github.com/zenglhardt/astro-academic',
};

export interface SiteConfigInput {
  /** Production site URL (origin, or full URL for canonical/OG/sitemap/robots). Can be overridden at build time via `SITE_URL`. */
  url: string;
  /** Deployment base path: '/' for user/custom-domain sites, '/repo-name' for GitHub project pages. Can be overridden at build time via `SITE_BASE`. */
  base?: string;

  profile: {
    name: string;
    shortName?: string;
    /** Author name variants to highlight in bold on the Publications page. Defaults to [profile.name]. */
    authorNames?: string[];
    title?: string;
    location?: string;
    affiliation?: string;
    email?: string;
    /** Filename inside src/assets/ (e.g. 'headshot.jpg'), or null to omit the profile photo. */
    photo?: string | null;
    photoAlt?: string;
    links?: ProfileLink[];
  };

  nav: NavItem[];

  news?: {
    enabled?: boolean;
    heading?: string;
    initialCount?: number;
  };

  publications?: {
    enabled?: boolean;
    heading?: string;
    /** Optional Google Scholar (or profile) URL shown in the Publications page header. */
    scholarUrl?: string;
    /** Topic filter tabs in display order; keys match `tags` in publications.bib. Empty {} hides filters. */
    tags?: Record<string, string>;
  };

  seo?: {
    description?: string;
    /** Browser theme-color & webmanifest background/theme color; should match --color-paper in theme.css. */
    themeColor?: string;
    /** Optional filename inside src/assets/ for social preview image; defaults to profile.photo. */
    ogImage?: string | null;
    /** Optional Google Analytics 4 measurement ID (e.g. 'G-XXXXXXXXXX'); loads in production builds only. */
    googleAnalyticsId?: string;
  };

  fonts?: {
    /** Optional Google Fonts CSS2 stylesheet URL (alternative to self-hosted @fontsource in theme.css). */
    googleFontsUrl?: string;
    /** Optional font file URLs (e.g. '/fonts/myfont.woff2') to emit <link rel="preload" as="font">. */
    preload?: string[];
  };

  /** Optional custom SVG icons (24x24 viewBox inner markup or full <svg>...</svg>) usable in profile.links. */
  customIcons?: Record<string, string>;

  footer?: {
    copyrightName?: string;
    /** Optional subtle right-aligned note in the footer. */
    note?: string;
    /** Optional right-aligned credit link; defaults to "Built with astro-academic". Set to `null` to hide. */
    credit?: FooterCredit | null;
  };
}

export interface SiteConfig {
  url: string;
  /** Normalized base path: '/' or '/subpath' (no trailing slash unless root). */
  base: string;
  profile: {
    name: string;
    shortName: string;
    authorNames: string[];
    title?: string;
    location?: string;
    affiliation?: string;
    email?: string;
    photo: string | null;
    photoAlt: string;
    links: ProfileLink[];
  };
  nav: NavItem[];
  news: {
    enabled: boolean;
    heading: string;
    initialCount: number;
  };
  publications: {
    enabled: boolean;
    heading: string;
    scholarUrl?: string;
    tags: Record<string, string>;
  };
  seo: {
    description: string;
    themeColor: string;
    ogImage: string | null;
    googleAnalyticsId?: string;
  };
  fonts: {
    googleFontsUrl?: string;
    preload: string[];
  };
  customIcons: Record<string, string>;
  footer: {
    copyrightName: string;
    note: string;
    credit: FooterCredit | null;
  };
}

/** Normalize base path to '/' or '/segment[/segment]' (no trailing slash except root). */
export function normalizeBase(base?: string): string {
  if (!base || base === '/') return '/';
  const trimmed = base.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

/** Prefix root-relative internal paths with the configured `base` path. Leaves external, mailto, and hash links intact. */
export function withBase(href: string, base: string): string {
  if (!href) return href;
  if (/^(?:https?:|mailto:|tel:|data:|#|\/\/)/i.test(href)) return href;
  const normBase = normalizeBase(base);
  const path = href.startsWith('/') ? href : `/${href}`;
  if (normBase === '/') return path;
  if (path === normBase || path.startsWith(`${normBase}/`)) return path;
  return `${normBase}${path}`;
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid site.config.ts: ${message}`);
}

/** Validate user configuration and fill in sensible defaults for all optional fields. */
export function defineSiteConfig(input: SiteConfigInput): SiteConfig {
  assert(input && typeof input === 'object', 'config must be an object');
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const rawUrl = env?.SITE_URL?.trim() || input.url;
  const rawBase = env?.SITE_BASE?.trim() || input.base;

  assert(typeof rawUrl === 'string' && /^https?:\/\/.+/.test(rawUrl.trim()), '`url` must be a valid http(s) URL');
  assert(input.profile && typeof input.profile.name === 'string' && input.profile.name.trim().length > 0, '`profile.name` is required');
  assert(Array.isArray(input.nav), '`nav` must be an array of { label, href, external? } items');

  for (const [i, item] of input.nav.entries()) {
    assert(typeof item?.label === 'string' && item.label.trim().length > 0, `nav[${i}].label must be a non-empty string`);
    assert(typeof item?.href === 'string' && item.href.trim().length > 0, `nav[${i}].href must be a non-empty string`);
  }

  const links = input.profile.links ?? [];
  for (const [i, link] of links.entries()) {
    assert(typeof link?.label === 'string' && link.label.trim().length > 0, `profile.links[${i}].label must be a non-empty string`);
    assert(typeof link?.href === 'string' && link.href.trim().length > 0, `profile.links[${i}].href must be a non-empty string`);
  }

  const initialCount = input.news?.initialCount ?? 5;
  assert(Number.isInteger(initialCount) && initialCount >= 1, '`news.initialCount` must be a positive integer');

  if (input.fonts?.googleFontsUrl) {
    assert(/^https?:\/\/.+/.test(input.fonts.googleFontsUrl), '`fonts.googleFontsUrl` must be a valid http(s) URL');
  }

  const name = input.profile.name.trim();
  const base = normalizeBase(rawBase);
  const photo = input.profile.photo === undefined ? 'headshot.jpg' : input.profile.photo;
  const ogImage = input.seo?.ogImage === undefined ? photo : input.seo.ogImage;
  const authorNames =
    input.profile.authorNames && input.profile.authorNames.length > 0
      ? input.profile.authorNames.map((n) => n.trim()).filter(Boolean)
      : [name];

  const defaultDescription = [name, input.profile.title, input.profile.affiliation].filter(Boolean).join(' — ');

  let credit: FooterCredit | null;
  if (input.footer?.credit === null) {
    credit = null;
  } else if (input.footer?.credit === undefined) {
    credit = DEFAULT_FOOTER_CREDIT;
  } else {
    assert(
      typeof input.footer.credit.label === 'string' && input.footer.credit.label.trim().length > 0,
      '`footer.credit.label` must be a non-empty string',
    );
    assert(
      typeof input.footer.credit.href === 'string' && input.footer.credit.href.trim().length > 0,
      '`footer.credit.href` must be a non-empty string',
    );
    credit = {
      prefix: input.footer.credit.prefix ?? '',
      label: input.footer.credit.label.trim(),
      href: input.footer.credit.href.trim(),
    };
  }

  return {
    url: rawUrl.trim().replace(/\/+$/, ''),
    base,
    profile: {
      name,
      shortName: input.profile.shortName?.trim() || name,
      authorNames,
      title: input.profile.title?.trim() || undefined,
      location: input.profile.location?.trim() || undefined,
      affiliation: input.profile.affiliation?.trim() || undefined,
      email: input.profile.email?.trim() || undefined,
      photo,
      photoAlt: input.profile.photoAlt?.trim() || `Photo of ${name}`,
      links,
    },
    nav: input.nav,
    news: {
      enabled: input.news?.enabled ?? true,
      heading: input.news?.heading?.trim() || 'News',
      initialCount,
    },
    publications: {
      enabled: input.publications?.enabled ?? true,
      heading: input.publications?.heading?.trim() || 'Publications',
      scholarUrl: input.publications?.scholarUrl?.trim() || undefined,
      tags: input.publications?.tags ?? {},
    },
    seo: {
      description: input.seo?.description?.trim() || defaultDescription,
      themeColor: input.seo?.themeColor?.trim() || '#ffffff',
      ogImage,
      googleAnalyticsId: input.seo?.googleAnalyticsId?.trim() || undefined,
    },
    fonts: {
      googleFontsUrl: input.fonts?.googleFontsUrl?.trim() || undefined,
      preload: input.fonts?.preload ?? [],
    },
    customIcons: input.customIcons ?? {},
    footer: {
      copyrightName: input.footer?.copyrightName?.trim() || name,
      note: input.footer?.note?.trim() || '',
      credit,
    },
  };
}
