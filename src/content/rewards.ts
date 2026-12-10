export type HexCoinVariantId = 'contribution' | 'first-prize' | 'second-prize' | 'third-prize';

export interface HexCoinDescriptor {
  id: HexCoinVariantId;
  label: string;
  shareLabel: string;
  description: string;
  accentHex: string;
}

export const HEX_COIN_DESCRIPTORS: HexCoinDescriptor[] = [
  {
    id: 'contribution',
    label: 'Contribution Rewards',
    shareLabel: '95% of Reward Pool',
    description:
      'Distributed proportionally across participating games based on validated gameplay Reward Points.',
    accentHex: '#5CCDBB',
  },
  {
    id: 'first-prize',
    label: 'First Prize',
    shareLabel: '2.5% of Reward Pool',
    description:
      'Top seasonal Lucky Rewards tier. Claimable within 7 calendar days; rolls over if unclaimed.',
    accentHex: '#E5BB70',
  },
  {
    id: 'second-prize',
    label: 'Second Prize',
    shareLabel: '1.5% of Reward Pool',
    description:
      'Second seasonal Lucky Rewards tier funded directly from the 5% Lucky Rewards allocation.',
    accentHex: '#C2CDE0',
  },
  {
    id: 'third-prize',
    label: 'Third Prize',
    shareLabel: '1.0% of Reward Pool',
    description:
      'Third seasonal Lucky Rewards tier rounding out the 5% seasonal random prize allocation.',
    accentHex: '#C98B5B',
  },
];
