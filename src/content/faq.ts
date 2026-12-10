import type { FAQItem } from '@/types/content';

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-rep',
    question: 'What is Reward Economy Platform?',
    answer:
      'Reward Economy Platform is a multi-game ecosystem designed for Telegram Mini Apps and lightweight web games. Multiple participating games share one player identity and contribute advertising revenue into a single global Reward Pool that funds seasonal player rewards.',
  },
  {
    id: 'how-games-participate',
    question: 'How do games participate in the ecosystem?',
    answer:
      'The platform starts with a focused portfolio of 3–5 proprietary casual games across puzzle, trivia, incremental, and adventure genres. Each game maintains its own gameplay loop and revenue ledger while connecting players through one shared platform account.',
  },
  {
    id: 'how-rewards-funded',
    question: 'How are rewards funded?',
    answer:
      'Rewards are funded exclusively from settled advertising revenue actually received from approved ad networks. Under the confirmed waterfall, 10% covers the Platform Fee, 15% funds the Operating Reserve, and 75% enters the global Reward Pool. Estimated or unreceived revenue is never used for final issuance.',
  },
  {
    id: 'what-is-reward-pool',
    question: 'What is the Reward Pool?',
    answer:
      'The Reward Pool is the 75% share of settled gross advertising revenue reserved for seasonal player distributions. It is split into Contribution Rewards (95%) and Lucky Rewards (5%).',
  },
  {
    id: 'how-contribution-calculated',
    question: 'How are Contribution Rewards calculated?',
    answer:
      'Players earn non-transferable Reward Points for validated gameplay activity such as completing sessions, levels, or challenges—never directly for individual ad views. At season end, Contribution Rewards (95% of the Reward Pool) are allocated across games and distributed proportionally to each player’s validated Reward Points.',
  },
  {
    id: 'what-are-lucky-rewards',
    question: 'What are Lucky Rewards?',
    answer:
      'Lucky Rewards represent 5% of the entire Reward Pool distributed via a seasonal random draw across three tiers: First Prize (2.5%), Second Prize (1.5%), and Third Prize (1.0%). Winners have 7 calendar days to claim; unclaimed prizes roll over to the corresponding tier in the next season.',
  },
  {
    id: 'when-distributed',
    question: 'When are rewards distributed?',
    answer:
      'Rewards are calculated at the close of each accounting season (modeled at 30 days as an illustrative operating period) once advertising revenue is reconciled and settled. Automatic blockchain payouts on TON are planned once a defined balance threshold is finalized.',
  },
  {
    id: 'is-price-guaranteed',
    question: 'Is token price guaranteed?',
    answer:
      'No. The $0.01 reference price is strictly an internal accounting and seasonal issuance parameter. It is not a guaranteed market price, redemption value, buyback commitment, or liquidity guarantee, and token supply may grow over time based on settled revenue.',
  },
  {
    id: 'third-party-developers',
    question: 'Can third-party developers integrate games?',
    answer:
      'Not at launch. Third-party developer SDKs and external game onboarding are intentionally deferred until the proprietary game portfolio validates retention, traffic quality, and sustainable advertising economics.',
  },
];
