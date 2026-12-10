export type EcosystemAnimationState =
  | 'IDLE'
  | 'PLATFORMS_ACTIVE'
  | 'REVENUE_FLOW'
  | 'HUB_CHARGING'
  | 'HUB_OPENING'
  | 'COIN_EMERGENCE'
  | 'REWARDS_DISPLAYED';

export const ECOSYSTEM_STATE_ORDER: EcosystemAnimationState[] = [
  'IDLE',
  'PLATFORMS_ACTIVE',
  'REVENUE_FLOW',
  'HUB_CHARGING',
  'HUB_OPENING',
  'COIN_EMERGENCE',
  'REWARDS_DISPLAYED',
];

const ALLOWED_TRANSITIONS: Record<EcosystemAnimationState, EcosystemAnimationState[]> = {
  IDLE: ['PLATFORMS_ACTIVE', 'REWARDS_DISPLAYED'],
  PLATFORMS_ACTIVE: ['REVENUE_FLOW', 'IDLE'],
  REVENUE_FLOW: ['HUB_CHARGING', 'IDLE'],
  HUB_CHARGING: ['HUB_OPENING', 'IDLE'],
  HUB_OPENING: ['COIN_EMERGENCE', 'IDLE'],
  COIN_EMERGENCE: ['REWARDS_DISPLAYED', 'IDLE'],
  REWARDS_DISPLAYED: ['IDLE'],
};

export interface StateHooks {
  onEnter?: (state: EcosystemAnimationState, previous: EcosystemAnimationState) => void;
  onExit?: (state: EcosystemAnimationState, next: EcosystemAnimationState) => void;
}

/**
 * Deterministic finite state machine governing the Reward Economy 3D sequence.
 * Prevents invalid state jumps and enforces explicit entry/exit behavior.
 */
export class EcosystemStateMachine {
  private currentState: EcosystemAnimationState = 'IDLE';
  private readonly listeners = new Set<(state: EcosystemAnimationState) => void>();
  private readonly hooks: StateHooks;

  constructor(hooks: StateHooks = {}) {
    this.hooks = hooks;
  }

  public getState(): EcosystemAnimationState {
    return this.currentState;
  }

  public canTransitionTo(next: EcosystemAnimationState): boolean {
    if (next === this.currentState) return false;
    return ALLOWED_TRANSITIONS[this.currentState].includes(next);
  }

  public transitionTo(next: EcosystemAnimationState): boolean {
    if (!this.canTransitionTo(next)) {
      return false;
    }

    const previous = this.currentState;
    this.hooks.onExit?.(previous, next);
    this.currentState = next;
    this.hooks.onEnter?.(next, previous);

    for (const listener of this.listeners) {
      listener(next);
    }
    return true;
  }

  public reset(): void {
    if (this.currentState === 'IDLE') return;
    this.transitionTo('IDLE');
  }

  public subscribe(listener: (state: EcosystemAnimationState) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}
