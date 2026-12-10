import type { HowItWorksStep } from '@/types/content';

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    title: 'Players play games',
    description:
      'Players join participating Mini Apps using one shared Telegram identity and earn internal Reward Points for valid gameplay activity. Core gameplay stays playable without watching ads.',
    icon: 'gamepad',
  },
  {
    stepNumber: 2,
    title: 'Games generate advertising revenue',
    description:
      'Participating titles monetize through optional rewarded placements and approved ad formats. Gameplay events and advertising events are tracked in separate ledgers.',
    icon: 'chart',
  },
  {
    stepNumber: 3,
    title: 'Revenue is accounted for',
    description:
      'Only settled advertising revenue actually received from ad networks qualifies. Estimated and confirmed network figures are tracked for monitoring but never issued prematurely.',
    icon: 'ledger',
  },
  {
    stepNumber: 4,
    title: 'Reward Pool is calculated',
    description:
      'Settled gross revenue follows a fixed 10% / 15% / 75% waterfall: 10% Platform Fee, 15% Operating Reserve, and 75% into the shared global Reward Pool.',
    icon: 'pool',
  },
  {
    stepNumber: 5,
    title: 'Seasonal rewards are distributed',
    description:
      'At season close, 95% of the Reward Pool funds Contribution Rewards by weighted gameplay share and 5% funds three Lucky Reward prize tiers on TON.',
    icon: 'trophy',
  },
];
