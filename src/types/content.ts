export type EcosystemStatus = 'live' | 'development' | 'planned';

export interface Game {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  isPlaceholderImage?: boolean;
  status: EcosystemStatus;
}

export interface GamingPlatform {
  id: string;
  name: string;
  description: string;
  status: EcosystemStatus;
  accent: 'primary' | 'secondary' | 'gold';
  games: Game[];
}

export type RoadmapStatus = 'completed' | 'in-progress' | 'planned';

export interface RoadmapMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  status: RoadmapStatus;
  date?: string;
  deliverables: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: 'gamepad' | 'chart' | 'ledger' | 'pool' | 'trophy';
}

export interface TokenomicsConfig {
  revenueAllocation: {
    platformFeeShare: number;
    operatingReserveShare: number;
    rewardPoolShare: number;
  };
  rewardPoolSplit: {
    contributionRewardsShare: number;
    luckyRewardsShare: number;
  };
  luckyPrizesOfRewardPool: {
    firstPrizeShare: number;
    secondPrizeShare: number;
    thirdPrizeShare: number;
  };
  accounting: {
    referencePriceUsd: number;
    seasonDurationIllustrativeDays: number;
    luckyClaimPeriodDays: number;
    initialBlockchain: string;
    initialDistributionPlatform: string;
  };
}
