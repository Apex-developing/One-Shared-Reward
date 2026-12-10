import type { TokenomicsConfig } from '@/types/content';

/**
 * Centralized economic and tokenomics parameters.
 * Single source of truth referenced by copy, visualizations, and calculator logic.
 */
export const TOKENOMICS_CONFIG: TokenomicsConfig = {
  revenueAllocation: {
    platformFeeShare: 0.1,
    operatingReserveShare: 0.15,
    rewardPoolShare: 0.75,
  },
  rewardPoolSplit: {
    contributionRewardsShare: 0.95,
    luckyRewardsShare: 0.05,
  },
  luckyPrizesOfRewardPool: {
    firstPrizeShare: 0.025,
    secondPrizeShare: 0.015,
    thirdPrizeShare: 0.01,
  },
  accounting: {
    referencePriceUsd: 0.01,
    seasonDurationIllustrativeDays: 30,
    luckyClaimPeriodDays: 7,
    initialBlockchain: 'TON',
    initialDistributionPlatform: 'Telegram Mini Apps',
  },
} as const;

export const REVENUE_STATUS_DEFINITIONS = [
  {
    status: 'Estimated',
    usedForFinalIssuance: false,
    description:
      'Preliminary network estimate used solely for operational monitoring. Never treated as distributable funds.',
  },
  {
    status: 'Confirmed',
    usedForFinalIssuance: false,
    description:
      'Network-confirmed revenue pending settlement transfer. Still excluded from final seasonal issuance.',
  },
  {
    status: 'Settled',
    usedForFinalIssuance: true,
    description:
      'Advertising revenue actually received by the platform. Only Settled Revenue funds the final seasonal Reward Pool.',
  },
] as const;
