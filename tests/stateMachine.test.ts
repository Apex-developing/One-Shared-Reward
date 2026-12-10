import { describe, expect, it, vi } from 'vitest';
import {
  ECOSYSTEM_STATE_ORDER,
  EcosystemStateMachine,
} from '@/components/3d/Animations/EcosystemStateMachine';
import { EcosystemTimeline } from '@/components/3d/Animations/EcosystemTimeline';

describe('EcosystemStateMachine', () => {
  it('follows the approved sequential state progression', () => {
    const entered: string[] = [];
    const exited: string[] = [];
    const fsm = new EcosystemStateMachine({
      onEnter: (s) => entered.push(s),
      onExit: (s) => exited.push(s),
    });

    expect(fsm.getState()).toBe('IDLE');

    for (let i = 1; i < ECOSYSTEM_STATE_ORDER.length; i++) {
      const next = ECOSYSTEM_STATE_ORDER[i]!;
      expect(fsm.transitionTo(next)).toBe(true);
      expect(fsm.getState()).toBe(next);
    }

    expect(entered).toEqual(ECOSYSTEM_STATE_ORDER.slice(1));
    expect(exited).toEqual(ECOSYSTEM_STATE_ORDER.slice(0, -1));
  });

  it('rejects invalid state transitions', () => {
    const fsm = new EcosystemStateMachine();
    expect(fsm.transitionTo('HUB_OPENING')).toBe(false);
    expect(fsm.transitionTo('COIN_EMERGENCE')).toBe(false);
    expect(fsm.getState()).toBe('IDLE');

    expect(fsm.transitionTo('PLATFORMS_ACTIVE')).toBe(true);
    expect(fsm.transitionTo('REWARDS_DISPLAYED')).toBe(false);
    expect(fsm.getState()).toBe('PLATFORMS_ACTIVE');
  });

  it('supports resetting back to IDLE from any active state', () => {
    const listener = vi.fn();
    const fsm = new EcosystemStateMachine();
    const unsub = fsm.subscribe(listener);

    fsm.transitionTo('PLATFORMS_ACTIVE');
    fsm.transitionTo('REVENUE_FLOW');
    fsm.reset();

    expect(fsm.getState()).toBe('IDLE');
    expect(listener).toHaveBeenLastCalledWith('IDLE');
    unsub();
  });
});

describe('EcosystemTimeline', () => {
  it('supports pause, reset, replay, and reduced-motion immediate display', () => {
    const timeline = new EcosystemTimeline();

    expect(timeline.stateMachine.getState()).toBe('IDLE');
    timeline.start();
    timeline.pause();
    expect(timeline.isPaused()).toBe(true);

    timeline.showFinalReducedMotionState();
    expect(timeline.stateMachine.getState()).toBe('REWARDS_DISPLAYED');
    expect(timeline.targets.hubOpen).toBe(1);
    expect(timeline.targets.coinEmergence).toEqual([1, 1, 1, 1]);

    timeline.reset();
    expect(timeline.stateMachine.getState()).toBe('IDLE');
    expect(timeline.targets.hubOpen).toBe(0);
    expect(timeline.targets.coinEmergence).toEqual([0, 0, 0, 0]);

    timeline.dispose();
  });
});
