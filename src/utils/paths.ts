/**
 * Prefix an internal path with Astro's configured `base` (`/SouhaylHersi_Portfolio/`).
 * Works cleanly for root (`''` or `'/'`), sub-routes (`'fr/'`), and static assets
 * (`'images/image_SH.jpeg'`, `'Souhayl_Hersi_Resume.pdf'`, `'favicon.svg'`).
 */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const normalized = path.replace(/^\/+/, '');
  return `${base}${normalized}`;
}

/**
 * Strip a leading `/SouhaylHersi_Portfolio/` prefix when converting a stored path
 * back to a base-agnostic relative path before passing it through `withBase`.
 */
export function absoluteUrl(path = ''): string {
  const site = import.meta.env.SITE ?? 'https://so123456789.github.io';
  return new URL(withBase(path), site).toString();
}
