import { TOKENOMICS_CONFIG } from '@/content/tokenomics';

export interface RevenueBreakdown {
  grossRevenue: number;
  platformFee: number;
  operatingReserve: number;
  rewardPool: number;
  contributionRewards: number;
  luckyRewards: number;
  firstPrize: number;
  secondPrize: number;
  thirdPrize: number;
  illustrativeTokenIssuance: number;
  isValid: boolean;
}

/**
 * Computes revenue waterfall and reward pool splits from centralized TOKENOMICS_CONFIG.
 * Invalid, negative, NaN, or non-finite inputs safely normalize to zero.
 */
export function calculateRevenue(rawGrossRevenue: number): RevenueBreakdown {
  const isValid = Number.isFinite(rawGrossRevenue) && rawGrossRevenue >= 0;
  const grossRevenue = isValid ? rawGrossRevenue : 0;

  const { platformFeeShare, operatingReserveShare, rewardPoolShare } =
    TOKENOMICS_CONFIG.revenueAllocation;
  const { contributionRewardsShare, luckyRewardsShare } = TOKENOMICS_CONFIG.rewardPoolSplit;
  const { firstPrizeShare, secondPrizeShare, thirdPrizeShare } =
    TOKENOMICS_CONFIG.luckyPrizesOfRewardPool;
  const { referencePriceUsd } = TOKENOMICS_CONFIG.accounting;

  const platformFee = roundCents(grossRevenue * platformFeeShare);
  const operatingReserve = roundCents(grossRevenue * operatingReserveShare);
  const rewardPool = roundCents(grossRevenue * rewardPoolShare);

  const contributionRewards = roundCents(rewardPool * contributionRewardsShare);
  const luckyRewards = roundCents(rewardPool * luckyRewardsShare);
  const firstPrize = roundCents(rewardPool * firstPrizeShare);
  const secondPrize = roundCents(rewardPool * secondPrizeShare);
  const thirdPrize = roundCents(rewardPool * thirdPrizeShare);

  const illustrativeTokenIssuance = Math.round(rewardPool / referencePriceUsd);

  return {
    grossRevenue,
    platformFee,
    operatingReserve,
    rewardPool,
    contributionRewards,
    luckyRewards,
    firstPrize,
    secondPrize,
    thirdPrize,
    illustrativeTokenIssuance,
    isValid,
  };
}

function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatTokens(tokens: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(tokens);
}
