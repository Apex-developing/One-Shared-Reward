export const SITE_META = {
  brandName: 'Reward Economy',
  brandSuffix: 'Platform',
  title: 'Reward Economy Platform — Shared Infrastructure for Ad-Funded Games',
  description:
    'Multiple independent gaming platforms connected to one shared Reward Pool. Advertising revenue transformed into transparent seasonal player rewards on TON.',
  canonicalBase: 'https://apex-developing.github.io/One-Shared-Reward',
  ogImage: '/og-preview.svg',
} as const;

export const NAV_LINKS = [
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Economics', href: '#revenue-waterfall' },
  { label: 'Tokenomics', href: '#tokenomics' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Telegram Mini Apps · TON Ecosystem',
  headlineLine1: 'One Gaming Ecosystem.',
  headlineLine2: 'One Shared Reward Economy.',
  description:
    'Multiple games. Shared infrastructure. Advertising revenue transformed into seasonal player rewards.',
  primaryCta: {
    label: 'Explore the Ecosystem',
    href: '#ecosystem',
  },
  secondaryCta: {
    label: 'How It Works',
    href: '#how-it-works',
  },
} as const;

export const COMMUNITY_LINKS = [
  {
    label: 'Ecosystem Overview',
    href: '#ecosystem',
    external: false,
  },
  {
    label: 'Economic Model',
    href: '#revenue-waterfall',
    external: false,
  },
  {
    label: 'Transparency Principles',
    href: '#transparency',
    external: false,
  },
  {
    label: 'Roadmap',
    href: '#roadmap',
    external: false,
  },
] as const;
