import type { RoadmapMilestone } from '@/types/content';

/**
 * Approved technical & product roadmap phases aligned with White Paper v1.0
 * and Reward Economy Specification v1.0. Unconfirmed dates are intentionally omitted.
 */
export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'phase-0',
    phase: 'Phase 0',
    title: 'Business & Compliance Validation',
    description:
      'Confirm advertising network policies, validate the full reward flow, and complete legal and Telegram Mini App compliance reviews before any token issuance.',
    status: 'in-progress',
    deliverables: [
      'Ad network written flow approval',
      'Telegram Mini App policy review',
      'Jurisdiction-specific legal & draw review',
    ],
  },
  {
    id: 'phase-1',
    phase: 'Phase 1',
    title: 'Proprietary Game Portfolio',
    description:
      'Launch an initial portfolio of 3–5 proprietary casual games to validate player retention, traffic quality, and actual advertising revenue.',
    status: 'in-progress',
    deliverables: [
      '3–5 proprietary Telegram Mini Apps',
      'Optional contextual rewarded ad integrations',
      'Gameplay event & retention telemetry',
    ],
  },
  {
    id: 'phase-2',
    phase: 'Phase 2',
    title: 'Shared Reward Backend & Ledgers',
    description:
      'Deploy unified Telegram player identity, Reward Points accounting, anti-fraud validation, and separate auditable financial ledgers.',
    status: 'planned',
    deliverables: [
      'Unified player identity & points ledger',
      'Weighted Contribution Engine',
      'Settled revenue reconciliation pipeline',
    ],
  },
  {
    id: 'phase-2a',
    phase: 'Phase 2A',
    title: 'Transparency Analytics Dashboard',
    description:
      'Publish aggregated, privacy-preserving reporting covering settled revenue, Reward Pool size, and seasonal distribution history.',
    status: 'planned',
    deliverables: [
      'Aggregated settled revenue metrics',
      'Per-game contribution breakdowns',
      'Public seasonal issuance archive',
    ],
  },
  {
    id: 'phase-3',
    phase: 'Phase 3',
    title: 'TON Token Issuance & Payouts',
    description:
      'Deploy initial token infrastructure on TON with revenue-backed seasonal issuance and threshold-based payouts subject to legal and operational readiness.',
    status: 'planned',
    deliverables: [
      'TON token contract deployment',
      'Seasonal issuance from settled Reward Pool',
      'Audited payout reconciliation',
    ],
  },
  {
    id: 'phase-4-6',
    phase: 'Phase 4–6',
    title: 'Ecosystem Utility & External SDK',
    description:
      'Evaluate expanded token utility, liquidity infrastructure, and third-party developer SDK onboarding only after the proprietary model is validated.',
    status: 'planned',
    deliverables: [
      'Optional ecosystem utility research',
      'Developer integration SDK (post-validation)',
      'Partner revenue reporting',
    ],
  },
];
