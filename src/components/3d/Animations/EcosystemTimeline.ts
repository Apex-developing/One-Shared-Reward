import gsap from 'gsap';
import {
  EcosystemStateMachine,
  type EcosystemAnimationState,
} from '@/components/3d/Animations/EcosystemStateMachine';

export interface TimelineTargets {
  platformActivation: [number, number, number];
  flowIntensity: number;
  hubCharge: number;
  hubOpen: number;
  coinEmergence: [number, number, number, number];
}

export interface TimelineCallbacks {
  onStateChange?: (state: EcosystemAnimationState) => void;
  onUpdate?: (targets: TimelineTargets) => void;
}

/**
 * Single master GSAP timeline coordinating the 3D economic sequence:
 * IDLE -> PLATFORMS_ACTIVE -> REVENUE_FLOW -> HUB_CHARGING -> HUB_OPENING -> COIN_EMERGENCE -> REWARDS_DISPLAYED
 */
export class EcosystemTimeline {
  public readonly stateMachine: EcosystemStateMachine;
  public readonly targets: TimelineTargets;

  private timeline: gsap.core.Timeline;
  private readonly callbacks: TimelineCallbacks;
  private paused = false;

  constructor(callbacks: TimelineCallbacks = {}) {
    this.callbacks = callbacks;
    this.stateMachine = new EcosystemStateMachine({
      onEnter: (state) => {
        this.callbacks.onStateChange?.(state);
      },
    });

    this.targets = this.createInitialTargets();
    this.timeline = this.buildTimeline();
  }

  private createInitialTargets(): TimelineTargets {
    return {
      platformActivation: [0, 0, 0],
      flowIntensity: 0,
      hubCharge: 0,
      hubOpen: 0,
      coinEmergence: [0, 0, 0, 0],
    };
  }

  private resetTargets(): void {
    this.targets.platformActivation[0] = 0;
    this.targets.platformActivation[1] = 0;
    this.targets.platformActivation[2] = 0;
    this.targets.flowIntensity = 0;
    this.targets.hubCharge = 0;
    this.targets.hubOpen = 0;
    this.targets.coinEmergence[0] = 0;
    this.targets.coinEmergence[1] = 0;
    this.targets.coinEmergence[2] = 0;
    this.targets.coinEmergence[3] = 0;
  }

  private buildTimeline(): gsap.core.Timeline {
    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        this.callbacks.onUpdate?.(this.targets);
      },
    });

    // 1. PLATFORMS_ACTIVE — staggered platform accent activation
    tl.add(() => {
      this.stateMachine.transitionTo('PLATFORMS_ACTIVE');
    }, 0.15);

    tl.to(
      this.targets.platformActivation,
      {
        0: 1,
        1: 1,
        2: 1,
        duration: 0.9,
        ease: 'power2.out',
      },
      0.15
    );

    // 2. REVENUE_FLOW — luminous streams travel from platforms to Hub
    tl.add(() => {
      this.stateMachine.transitionTo('REVENUE_FLOW');
    }, 1.05);

    tl.to(
      this.targets,
      {
        flowIntensity: 1,
        duration: 1.0,
        ease: 'power2.inOut',
      },
      1.05
    );

    // 3. HUB_CHARGING — central core charges up
    tl.add(() => {
      this.stateMachine.transitionTo('HUB_CHARGING');
    }, 2.05);

    tl.to(
      this.targets,
      {
        hubCharge: 1,
        duration: 0.95,
        ease: 'power2.inOut',
      },
      2.05
    );

    // 4. HUB_OPENING — upper canopy separates to reveal inner chamber
    tl.add(() => {
      this.stateMachine.transitionTo('HUB_OPENING');
    }, 3.05);

    tl.to(
      this.targets,
      {
        hubOpen: 1,
        duration: 0.9,
        ease: 'power2.out',
      },
      3.05
    );

    // 5. COIN_EMERGENCE — four HexCoins rise into final display positions
    tl.add(() => {
      this.stateMachine.transitionTo('COIN_EMERGENCE');
    }, 3.9);

    tl.to(
      this.targets.coinEmergence,
      {
        0: 1,
        duration: 0.65,
        ease: 'back.out(1.25)',
      },
      3.95
    );
    tl.to(
      this.targets.coinEmergence,
      {
        1: 1,
        duration: 0.55,
        ease: 'back.out(1.2)',
      },
      4.15
    );
    tl.to(
      this.targets.coinEmergence,
      {
        2: 1,
        duration: 0.55,
        ease: 'back.out(1.2)',
      },
      4.3
    );
    tl.to(
      this.targets.coinEmergence,
      {
        3: 1,
        duration: 0.55,
        ease: 'back.out(1.2)',
      },
      4.45
    );

    // 6. REWARDS_DISPLAYED
    tl.add(() => {
      this.stateMachine.transitionTo('REWARDS_DISPLAYED');
    }, 5.1);

    return tl;
  }

  public start(): void {
    this.paused = false;
    this.timeline.play();
  }

  public pause(): void {
    this.paused = true;
    this.timeline.pause();
  }

  public resume(): void {
    if (!this.paused) return;
    this.paused = false;
    this.timeline.resume();
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public reset(): void {
    this.paused = false;
    this.timeline.pause(0);
    this.resetTargets();
    this.stateMachine.reset();
    this.callbacks.onUpdate?.(this.targets);
    this.callbacks.onStateChange?.('IDLE');
  }

  public replay(): void {
    this.reset();
    this.timeline.play(0);
  }

  public showFinalReducedMotionState(): void {
    this.timeline.pause(0);
    this.targets.platformActivation = [1, 1, 1];
    this.targets.flowIntensity = 0.85;
    this.targets.hubCharge = 0.9;
    this.targets.hubOpen = 1;
    this.targets.coinEmergence = [1, 1, 1, 1];
    this.stateMachine.reset();
    this.stateMachine.transitionTo('REWARDS_DISPLAYED');
    this.callbacks.onUpdate?.(this.targets);
  }

  public dispose(): void {
    this.timeline.kill();
  }
}
