import { describe, expect, it } from 'vitest';
import { TOKENOMICS_CONFIG } from '@/content/tokenomics';
import { calculateRevenue, formatTokens, formatUsd } from '@/lib/revenue';

describe('Tokenomics configuration', () => {
  it('allocates gross revenue to 100%', () => {
    const { platformFeeShare, operatingReserveShare, rewardPoolShare } =
      TOKENOMICS_CONFIG.revenueAllocation;
    expect(platformFeeShare + operatingReserveShare + rewardPoolShare).toBeCloseTo(1, 6);
  });

  it('allocates reward pool to 100% and matches lucky prize tiers', () => {
    const { contributionRewardsShare, luckyRewardsShare } = TOKENOMICS_CONFIG.rewardPoolSplit;
    const { firstPrizeShare, secondPrizeShare, thirdPrizeShare } =
      TOKENOMICS_CONFIG.luckyPrizesOfRewardPool;
    expect(contributionRewardsShare + luckyRewardsShare).toBeCloseTo(1, 6);
    expect(firstPrizeShare + secondPrizeShare + thirdPrizeShare).toBeCloseTo(luckyRewardsShare, 6);
  });
});

describe('calculateRevenue', () => {
  it('computes the exact $10,000 example from the specification', () => {
    const result = calculateRevenue(10_000);
    expect(result.isValid).toBe(true);
    expect(result.platformFee).toBe(1_000);
    expect(result.operatingReserve).toBe(1_500);
    expect(result.rewardPool).toBe(7_500);
    expect(result.contributionRewards).toBe(7_125);
    expect(result.luckyRewards).toBe(375);
    expect(result.firstPrize).toBe(187.5);
    expect(result.secondPrize).toBe(112.5);
    expect(result.thirdPrize).toBe(75);
    expect(result.illustrativeTokenIssuance).toBe(750_000);
  });

  it('handles zero cleanly', () => {
    const result = calculateRevenue(0);
    expect(result.isValid).toBe(true);
    expect(result.platformFee).toBe(0);
    expect(result.operatingReserve).toBe(0);
    expect(result.rewardPool).toBe(0);
    expect(result.illustrativeTokenIssuance).toBe(0);
  });

  it('handles small and decimal values accurately', () => {
    const result = calculateRevenue(123.45);
    expect(result.isValid).toBe(true);
    expect(result.platformFee).toBe(12.35);
    expect(result.operatingReserve).toBe(18.52);
    expect(result.rewardPool).toBe(92.59);
  });

  it('handles large values', () => {
    const result = calculateRevenue(1_000_000);
    expect(result.isValid).toBe(true);
    expect(result.rewardPool).toBe(750_000);
    expect(result.illustrativeTokenIssuance).toBe(75_000_000);
  });

  it('safely normalizes invalid inputs to zero', () => {
    for (const bad of [-100, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      const result = calculateRevenue(bad);
      expect(result.isValid).toBe(false);
      expect(result.grossRevenue).toBe(0);
      expect(result.rewardPool).toBe(0);
    }
  });

  it('formats currency and tokens cleanly', () => {
    expect(formatUsd(7500)).toBe('$7,500.00');
    expect(formatTokens(750000)).toBe('750,000');
  });
});
