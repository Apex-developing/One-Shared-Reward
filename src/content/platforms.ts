import type { GamingPlatform } from '@/types/content';

/**
 * Placeholder platform and game records for the initial landing page.
 * Actual game screenshots should replace the placeholder SVG previews under /public/games/
 * once final game portfolio media is supplied.
 */
export const GAMING_PLATFORMS: GamingPlatform[] = [
  {
    id: 'platform-arcade-hub',
    name: 'Telegram Arcade Hub',
    description:
      'Placeholder platform grouping fast-session puzzle and reflex Mini Apps operating under one shared Telegram player identity.',
    status: 'development',
    accent: 'primary',
    games: [
      {
        id: 'hex-shift-puzzle',
        name: 'Hex Shift Puzzle',
        description:
          'Placeholder title: strategic hexagonal tile-matching puzzle designed for sustained session retention.',
        category: 'Puzzle',
        image: '/games/placeholder-puzzle.svg',
        imageAlt: 'Placeholder preview artwork for Hex Shift Puzzle',
        isPlaceholderImage: true,
        status: 'development',
      },
      {
        id: 'signal-grid',
        name: 'Signal Grid',
        description:
          'Placeholder title: daily logic circuit puzzle rewarding consistent level progression.',
        category: 'Logic',
        image: '/games/placeholder-logic.svg',
        imageAlt: 'Placeholder preview artwork for Signal Grid',
        isPlaceholderImage: true,
        status: 'planned',
      },
    ],
  },
  {
    id: 'platform-trivia-arena',
    name: 'Trivia & Quiz Arena',
    description:
      'Placeholder platform focused on short-form competitive trivia and daily knowledge challenges inside Telegram.',
    status: 'development',
    accent: 'secondary',
    games: [
      {
        id: 'pulse-quiz',
        name: 'Pulse Quiz',
        description:
          'Placeholder title: timed multi-topic trivia sessions with validated completion milestones.',
        category: 'Quiz & Trivia',
        image: '/games/placeholder-quiz.svg',
        imageAlt: 'Placeholder preview artwork for Pulse Quiz',
        isPlaceholderImage: true,
        status: 'development',
      },
      {
        id: 'daily-cipher',
        name: 'Daily Cipher',
        description:
          'Placeholder title: daily word and pattern challenge built for high organic return rates.',
        category: 'Trivia',
        image: '/games/placeholder-cipher.svg',
        imageAlt: 'Placeholder preview artwork for Daily Cipher',
        isPlaceholderImage: true,
        status: 'planned',
      },
    ],
  },
  {
    id: 'platform-incremental-realm',
    name: 'Incremental & Adventure Realm',
    description:
      'Placeholder platform housing persistent progression and lightweight adventure titles with optional rewarded placements.',
    status: 'planned',
    accent: 'gold',
    games: [
      {
        id: 'orbital-relay',
        name: 'Orbital Relay',
        description:
          'Placeholder title: resource-routing incremental game with milestone-based Reward Points.',
        category: 'Incremental',
        image: '/games/placeholder-incremental.svg',
        imageAlt: 'Placeholder preview artwork for Orbital Relay',
        isPlaceholderImage: true,
        status: 'planned',
      },
      {
        id: 'sector-expedition',
        name: 'Sector Expedition',
        description:
          'Placeholder title: casual turn-based exploration Mini App connected to the shared Reward Pool.',
        category: 'Casual Adventure',
        image: '/games/placeholder-adventure.svg',
        imageAlt: 'Placeholder preview artwork for Sector Expedition',
        isPlaceholderImage: true,
        status: 'planned',
      },
    ],
  },
];
