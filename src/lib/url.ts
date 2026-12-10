/**
 * Resolves a root-relative public asset path against Astro's configured BASE_URL
 * so assets work both at root (/) and on GitHub Pages subpaths (/repo-name/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
