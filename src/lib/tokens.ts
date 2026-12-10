/**
 * Shared design tokens and numeric hex colors for consistent styling
 * across CSS, UI components, and the procedural Three.js scene.
 */
export const PALETTE = {
  background: '#0B1020',
  backgroundAlt: '#11182B',
  surface: '#182238',
  surfaceRaised: '#202D46',
  primary: '#8979EE',
  secondary: '#5CCDBB',
  gold: '#E5BB70',
  textPrimary: '#F5F6FC',
  textSecondary: '#A6B1C6',
  border: '#303D56',
} as const;

export const PALETTE_HEX = {
  background: 0x0b1020,
  backgroundAlt: 0x11182b,
  surface: 0x182238,
  surfaceRaised: 0x202d46,
  primary: 0x8979ee,
  secondary: 0x5ccdbb,
  gold: 0xe5bb70,
  silver: 0xc2cde0,
  textPrimary: 0xf5f6fc,
  textSecondary: 0xa6b1c6,
  border: 0x303d56,
} as const;

export const TYPOGRAPHY = {
  displayFont: 'Space Grotesk Variable',
  bodyFont: 'Inter Variable',
  scale: {
    hero: 'text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-bold',
    h2: 'text-3xl sm:text-4xl leading-[1.15] font-bold',
    h3: 'text-xl sm:text-2xl leading-[1.25] font-semibold',
    h4: 'text-lg leading-[1.35] font-semibold',
    bodyLg: 'text-lg leading-[1.65]',
    body: 'text-base leading-[1.6]',
    bodySm: 'text-sm leading-[1.55]',
    eyebrow: 'text-xs font-semibold uppercase tracking-[0.14em]',
  },
} as const;
