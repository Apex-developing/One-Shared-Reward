/**
 * Responsive breakpoints aligned between Tailwind CSS defaults and
 * Three.js ResponsiveScene composition rules.
 *
 * - mobile: < 768px (single column, vertical 3D scene composition, reduced particle count)
 * - tablet: 768px .. 1023px (adapted grid, balanced framing)
 * - desktop: 1024px .. 1439px (full two-column hero, full 3D composition)
 * - wide: >= 1440px (constrained max container width 1280px, generous negative space)
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  wide: 1440,
} as const;

export type ViewportTier = 'mobile' | 'tablet' | 'desktop' | 'wide';

export function getViewportTier(width: number): ViewportTier {
  if (width < BREAKPOINTS.md) return 'mobile';
  if (width < BREAKPOINTS.lg) return 'tablet';
  if (width < BREAKPOINTS.wide) return 'desktop';
  return 'wide';
}
