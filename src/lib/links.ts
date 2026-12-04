/**
 * Shared link helpers used by both astro.config.ts (Markdown HAST plugin)
 * and Astro components/layouts. Pure TypeScript with no Astro runtime imports.
 */

const EXTERNAL_RE = /^https?:\/\/|\.pdf(?:$|[?#])/i;

/** Returns true for external http(s) URLs and PDF links (opened in a new tab). */
export function isExternalHref(href: string): boolean {
  return EXTERNAL_RE.test(href);
}

/** HTML attributes for links that should open in a new tab safely. */
export function externalAttrs(href: string) {
  return isExternalHref(href) ? ({ target: '_blank', rel: 'noopener noreferrer' } as const) : {};
}
