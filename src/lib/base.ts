// GitHub Pages serves this project site from a sub-path (for example
// /google-portfolio/). Every internal link and asset reference goes through
// withBase() so the build also works unchanged if the site later moves to a
// custom domain or to the user-site root (base "/").
export const BASE: string = import.meta.env.BASE_URL || '/';

const TRIMMED_BASE = BASE.replace(/\/+$/, '');

/** Prefix a root-relative path ("/about/") with the configured base. */
export function withBase(path = '/'): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path; // external, mailto:, #anchor
  const rest = path.replace(/^\/+/, '');
  return rest ? `${TRIMMED_BASE}/${rest}` : `${TRIMMED_BASE}/`;
}
