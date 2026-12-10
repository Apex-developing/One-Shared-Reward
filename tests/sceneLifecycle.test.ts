import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createSceneMaterials } from '@/components/3d/Core/Materials';
import { isWebGLAvailable } from '@/components/3d/Core/SceneManager';
import { EnergyPath } from '@/components/3d/Objects/EnergyPath';
import {
  createSharedCoinGeometries,
  HEX_COIN_DESCRIPTORS,
  HexCoin,
} from '@/components/3d/Objects/HexCoin';
import { ParticleField } from '@/components/3d/Objects/ParticleField';
import { PlatformHex } from '@/components/3d/Objects/PlatformHex';
import { RewardHub } from '@/components/3d/Objects/RewardHub';
import { computeResponsiveSceneLayout } from '@/components/3d/Systems/ResponsiveScene';

describe('3D Objects & WebGL Fallback Lifecycle', () => {
  it('safely detects WebGL as unavailable in non-DOM environments', () => {
    expect(isWebGLAvailable()).toBe(false);
  });

  it('constructs and disposes all procedural 3D objects cleanly', () => {
    const materials = createSceneMaterials();
    const sharedCoinGeo = createSharedCoinGeometries();

    const platform = new PlatformHex(
      {
        id: 'test-platform',
        label: 'Test Platform',
        radius: 1.0,
        accentColor: 0x8979ee,
        position: new THREE.Vector3(-2, 0, 1),
      },
      materials
    );

    const hub = new RewardHub(materials);
    const path = new EnergyPath({
      start: new THREE.Vector3(-2, 0.2, 1),
      end: new THREE.Vector3(0, 0.2, 0),
      color: 0x5ccdbb,
    });
    const particles = new ParticleField();
    const coins = HEX_COIN_DESCRIPTORS.map((desc) => new HexCoin(desc, sharedCoinGeo, materials));

    platform.setState('hover');
    platform.setState('selected');
    platform.update(0.016, 1.0, 0);

    hub.setChargeLevel(0.8);
    hub.setOpenProgress(1);
    hub.update(1.0, false);

    path.setIntensity(0.9);
    path.update(1.0, 0, false);

    particles.setMobileMode(true);
    particles.update(0.016, false);

    coins[0]?.setEmergenceProgress(1);
    coins[0]?.update(1.0, 0, false);
    expect(coins[0]?.group.visible).toBe(true);

    platform.dispose();
    hub.dispose();
    path.dispose();
    particles.dispose();
    for (const coin of coins) coin.dispose();
    sharedCoinGeo.dispose();
    materials.dispose();
  });

  it('computes distinct non-overlapping desktop and mobile layouts', () => {
    const mobile = computeResponsiveSceneLayout(375);
    const desktop = computeResponsiveSceneLayout(1280);

    expect(mobile.isMobile).toBe(true);
    expect(mobile.maxDpr).toBe(1.5);
    expect(desktop.isMobile).toBe(false);
    expect(desktop.maxDpr).toBe(2);

    // Ensure all 4 coins have unique positions
    const uniqueKeys = new Set(
      desktop.coinPositions.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}`)
    );
    expect(uniqueKeys.size).toBe(4);
  });
});
