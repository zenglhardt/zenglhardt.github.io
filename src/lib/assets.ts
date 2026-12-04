/**
 * Dynamic asset resolver for user-owned images in src/assets/ (headshot, OG image).
 * Supports .jpg, .jpeg, .png, .webp, and .avif without hardcoding file extensions in templates.
 */
import type { ImageMetadata } from 'astro';

const rootAssets = import.meta.glob<{ default: ImageMetadata }>('../assets/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

export function resolveSiteAsset(filename: string | null | undefined): ImageMetadata | undefined {
  if (!filename) return undefined;
  const clean = filename.replace(/^\/+/, '');
  const match = Object.entries(rootAssets).find(([p]) => p.split('/').pop() === clean);
  if (!match) {
    const available = Object.keys(rootAssets)
      .map((p) => p.split('/').pop())
      .sort()
      .join(', ');
    throw new Error(
      `site.config.ts: asset "src/assets/${clean}" not found. Available in src/assets/: ${available || '(none)'}`,
    );
  }
  return match[1].default;
}
